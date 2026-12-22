#!/usr/bin/env python
"""Measure what a built prototype actually renders (fonts, sizes, weights, line-heights, positions, rules, radii, glass).

usage: python audit.py --html BUILT.html --ids 03 04 06 [--out DIR] [--json]
Prints, per screen, every visible text element / control / image / rule sorted by y, then a consistency summary:
distinct type styles, control heights, radii, hairline rules. Also writes DIR/<id>.json when --out is given.
"""
import argparse, subprocess, tempfile, shutil, json, re, html as htmlmod
from pathlib import Path
from collections import Counter

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
PROBE = r"""
<script id="lg-audit-probe">
(function(){
 try{
  const root=document.getElementById('prototype');
  const out={screen:root.dataset.screen, els:[]};
  for(const el of root.querySelectorAll('*')){
    const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.visibility==='hidden')continue;
    const r=el.getBoundingClientRect();
    if(r.width===0||r.height===0)continue;
    const ownText=Array.from(el.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();
    const isCtl=['BUTTON','INPUT'].includes(el.tagName)||el.getAttribute('role')==='button';
    const bb=parseFloat(cs.borderBottomWidth)||0, bt=parseFloat(cs.borderTopWidth)||0;
    const after=getComputedStyle(el,'::after');
    const ah=parseFloat(after.height)||0;
    const vis=c=>c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent';
    const rule=(bb>0&&cs.borderBottomStyle!=='none'&&bb<=2&&vis(cs.borderBottomColor))||(bt>0&&cs.borderTopStyle!=='none'&&bt<=2&&vis(cs.borderTopColor))||(after.content!=='none'&&ah>0&&ah<=2&&vis(after.backgroundColor));
    const blur=(cs.backdropFilter&&cs.backdropFilter!=='none')?cs.backdropFilter:((cs.webkitBackdropFilter&&cs.webkitBackdropFilter!=='none')?cs.webkitBackdropFilter:'');
    if(!(ownText||isCtl||rule||el.tagName==='IMG'||blur))continue;
    out.els.push({tag:el.tagName.toLowerCase(),cls:(typeof el.className==='string'?el.className.trim().split(/\s+/).slice(0,3).join('.'):''),
      text:ownText.slice(0,40),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),
      fs:parseFloat(cs.fontSize),fw:cs.fontWeight,lh:cs.lineHeight,ff:cs.fontFamily.split(',')[0].replace(/"/g,''),
      color:cs.color,bg:cs.backgroundColor,radius:cs.borderTopLeftRadius,rule:rule,ctl:isCtl,blur:blur,opacity:cs.opacity});
  }
  const s=document.createElement('script');s.type='application/json';s.id='lg-audit';s.textContent=JSON.stringify(out);document.body.appendChild(s);
 }catch(e){const s=document.createElement('script');s.type='application/json';s.id='lg-audit';s.textContent=JSON.stringify({error:String(e)});document.body.appendChild(s);}
})();
</script>
"""

ap = argparse.ArgumentParser()
ap.add_argument('--html', required=True)
ap.add_argument('--ids', nargs='+', required=True)
ap.add_argument('--out')
ap.add_argument('--json', action='store_true')
a = ap.parse_args()

src = Path(a.html).read_text(encoding='utf-8')
probe_html = src.replace('</body>', PROBE + '\n</body>', 1)
tmpdir = Path(tempfile.mkdtemp(prefix='lg-audit-'))
tmp = tmpdir / 'probe.html'
tmp.write_text(probe_html, encoding='utf-8')
prof = tempfile.mkdtemp(prefix='chrome-prof-')
outdir = Path(a.out).resolve() if a.out else None
if outdir: outdir.mkdir(parents=True, exist_ok=True)
try:
    for sid in a.ids:
        cmd = [CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
               f'--user-data-dir={prof}', '--window-size=393,852', '--virtual-time-budget=4000', '--dump-dom', f'{tmp.as_uri()}#{sid}']
        r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
        m = re.search(r'<script type="application/json" id="lg-audit">(.*?)</script>', r.stdout, re.S)
        if not m:
            print(f'== {sid}: NO AUDIT DATA (page error?)'); continue
        data = json.loads(htmlmod.unescape(m.group(1)))
        if outdir: (outdir / f'{sid}.json').write_text(json.dumps(data, indent=1), encoding='utf-8')
        if a.json: print(json.dumps(data)); continue
        els = sorted(data.get('els', []), key=lambda e: (e['y'], e['x']))
        print(f'\n== screen {sid}: {len(els)} elements  (y x w h | size/weight lh font | color | bg | r | flags | text)')
        for e in els:
            flags = ''.join(['C' if e['ctl'] else '-', 'R' if e['rule'] else '-', 'G' if e['blur'] else '-', 'I' if e['tag']=='img' else '-'])
            print(f"{e['y']:4d} {e['x']:4d} {e['w']:4d} {e['h']:4d} | {e['fs']:>4}/{e['fw']:<3} {e['lh']:<6} {e['ff'][:14]:<14} | {e['color']:<22} | {e['bg']:<24} | {e['radius']:<6} | {flags} | {e['tag']}.{e['cls'][:28]} {e['text']!r}")
        styles = Counter((e['fs'], e['fw'], e['lh']) for e in els if e['text'])
        print('  type styles (size/weight/lh -> count):', ', '.join(f'{k[0]}/{k[1]}/{k[2]}×{v}' for k, v in sorted(styles.items(), key=lambda kv: -kv[0][0])))
        fams = Counter(e['ff'] for e in els if e['text']); print('  font families:', dict(fams))
        ctls = [e for e in els if e['ctl']]
        small = [f"{e['tag']}.{e['cls']} {e['w']}x{e['h']}" for e in ctls if e['w'] < 44 or e['h'] < 44]
        print('  controls:', len(ctls), '| under 44pt:', small if small else 'none')
        print('  control heights:', dict(Counter(e['h'] for e in ctls)), '| radii:', dict(Counter(e['radius'] for e in ctls)))
        print('  hairline rules:', sum(1 for e in els if e['rule']), '| glass elements:', sum(1 for e in els if e['blur']))
finally:
    shutil.rmtree(prof, ignore_errors=True); shutil.rmtree(tmpdir, ignore_errors=True)
