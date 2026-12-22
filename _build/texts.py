#!/usr/bin/env python
"""Dump the visible text of #prototype for each state (for copy-integrity diffs between two builds).
usage: python texts.py --html FILE.html --out texts.json [--ids ...|default all]
Then compare two outputs, e.g.:  python texts.py --diff a.json b.json
"""
import argparse, subprocess, tempfile, shutil, json, re, html as htmlmod, sys
from pathlib import Path
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ALL = ["03","04","05","06","07","08","09","10","10B","11","12","13","14","15","16","17","18","19","20","21"]
PROBE = """<script id="lg-text-probe">(function(){try{const root=document.getElementById('prototype');const t=[];
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const el=n.parentElement;if(!el)continue;
const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;const s=n.textContent.replace(/\\s+/g,' ').trim();if(s)t.push(s);}
const labels=Array.from(root.querySelectorAll('[aria-label]')).map(e=>e.getAttribute('aria-label'));
const s=document.createElement('script');s.type='application/json';s.id='lg-texts';s.textContent=JSON.stringify({screen:root.dataset.screen,texts:t,labels:labels});document.body.appendChild(s);}catch(e){}})();</script>"""
ap = argparse.ArgumentParser()
ap.add_argument('--html'); ap.add_argument('--out'); ap.add_argument('--ids', nargs='*'); ap.add_argument('--diff', nargs=2)
a = ap.parse_args()
if a.diff:
    A = json.loads(Path(a.diff[0]).read_text(encoding='utf-8')); B = json.loads(Path(a.diff[1]).read_text(encoding='utf-8'))
    same = True
    for sid in A:
        if A[sid] != B.get(sid):
            same = False; print(f'== {sid} DIFFERS')
            ta, tb = A[sid].get('texts', []), (B.get(sid) or {}).get('texts', [])
            for x in ta:
                if x not in tb: print('   - only in A:', x)
            for x in tb:
                if x not in ta: print('   + only in B:', x)
            la, lb = A[sid].get('labels', []), (B.get(sid) or {}).get('labels', [])
            if la != lb: print('   labels differ:', set(la) ^ set(lb))
    print('IDENTICAL' if same else 'DIFFERENCES FOUND'); sys.exit(0)
src = Path(a.html).read_text(encoding='utf-8').replace('</body>', PROBE + '\n</body>', 1)
tmpdir = Path(tempfile.mkdtemp(prefix='lg-texts-')); tmp = tmpdir / 'probe.html'; tmp.write_text(src, encoding='utf-8')
prof = tempfile.mkdtemp(prefix='chrome-prof-'); res = {}
try:
    for sid in (a.ids or ALL):
        r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', f'--user-data-dir={prof}', '--window-size=393,852',
                            '--virtual-time-budget=4000', '--dump-dom', f'{tmp.as_uri()}#{sid}'], capture_output=True, text=True, encoding='utf-8', errors='replace')
        m = re.search(r'<script type="application/json" id="lg-texts">(.*?)</script>', r.stdout, re.S)
        res[sid] = json.loads(htmlmod.unescape(m.group(1))) if m else {'error': 'no data'}
        print(sid, len(res[sid].get('texts', [])), 'texts')
finally:
    shutil.rmtree(prof, ignore_errors=True); shutil.rmtree(tmpdir, ignore_errors=True)
Path(a.out).write_text(json.dumps(res, indent=1, ensure_ascii=False), encoding='utf-8'); print('wrote', a.out)
