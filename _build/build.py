#!/usr/bin/env python
"""Build a variant of the Algo1 prototype without editing the 1.3 MB source by hand.

usage: python build.py --src SRC.html --out OUT.html [--css overrides.css] [--js overrides.js]
                       [--data demo-data.js | --no-data] [--asset key=file ...] [--asset-dir DIR] [--title "..."]

- CSS is injected as <style id="lg-overrides"> before </head> (cascades after the original stylesheet).
- Scripts are injected before </body>, after the original script, in this order:
    <script id="lg-assets">     extra images for keys the original does not have
    <script id="lg-demo-data">  demo data layer (default: demo-data.js next to this file, when present)
    <script id="lg-overrides">  design overrides
- Top-level `const NAME=` in the original script becomes `let NAME=` so later scripts can reassign it.
- --asset key=file replaces that key's embedded image, or adds the key if the original has none.
  --asset-dir DIR does the same for every image in DIR, using the file name as the key.
"""
import argparse, base64, json, re, sys
from pathlib import Path

MIME = {'.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml'}
HERE = Path(__file__).resolve().parent

ap = argparse.ArgumentParser()
ap.add_argument('--src', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--css')
ap.add_argument('--js', nargs='+')
ap.add_argument('--data')
ap.add_argument('--no-data', action='store_true')
ap.add_argument('--asset', action='append', default=[])
ap.add_argument('--asset-dir')
ap.add_argument('--title')
ap.add_argument('--tweak-css', nargs='+')
ap.add_argument('--reweight', action='store_true')
a = ap.parse_args()

html = Path(a.src).read_text(encoding='utf-8')

def _unlock(m):
    return m.group(1) + re.sub(r'^const (\w+)=', r'let \1=', m.group(2), flags=re.M) + m.group(3)
html = re.sub(r'(<script>)(.*?)(</script>)', _unlock, html, count=1, flags=re.S)
for tag, ident in (('style', 'lg-overrides'), ('style', 'lg-tweaks'), ('script', 'lg-assets'), ('script', 'lg-demo-data'), ('script', 'lg-overrides')):
    html = re.sub(r'\n?<%s id="%s">.*?</%s>\n?' % (tag, ident, tag), '\n', html, flags=re.S)

assets = {}
if a.asset_dir:
    for f in sorted(Path(a.asset_dir).iterdir()):
        if f.suffix.lower() in MIME:
            assets[f.stem] = f
for spec in a.asset:
    key, path = spec.split('=', 1)
    assets[key] = Path(path)
added = []
for key, path in assets.items():
    mime = MIME.get(path.suffix.lower())
    if not mime:
        sys.exit('unsupported image type: %s' % path)
    uri = 'data:%s;base64,%s' % (mime, base64.b64encode(path.read_bytes()).decode())
    pat = re.compile(r'("%s":")data:[^"]+(")' % re.escape(key))
    if pat.search(html):
        html = pat.sub(lambda m: m.group(1) + uri + m.group(2), html, count=1)
    else:
        added.append('ASSETS[%s]=%s;' % (json.dumps(key), json.dumps(uri)))

data = None
if not a.no_data:
    data = Path(a.data) if a.data else (HERE / 'demo-data.js' if (HERE / 'demo-data.js').exists() else None)

if a.css:
    html = html.replace('</head>', '<style id="lg-overrides">\n' + Path(a.css).read_text(encoding='utf-8') + '\n</style>\n</head>', 1)
def _reweight(css):
    parts = re.split(r'(@font-face\s*\{[^}]*\})', css)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'font-weight\s*:\s*(?:700|bold)\b', 'font-weight: var(--w-title, 700)', parts[i])
        parts[i] = re.sub(r'font-weight\s*:\s*600\b', 'font-weight: var(--w-strong, 600)', parts[i])
    return ''.join(parts)
if a.reweight:
    html = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + _reweight(m.group(2)) + m.group(3), html, flags=re.S)
if a.tweak_css:
    html = html.replace('</head>', '<style id="lg-tweaks">\n' + '\n'.join(Path(f).read_text(encoding='utf-8') for f in a.tweak_css) + '\n</style>\n</head>', 1)
tail = ''
if added:
    tail += '<script id="lg-assets">\n' + '\n'.join(added) + '\n</script>\n'
if data:
    tail += '<script id="lg-demo-data">\n' + data.read_text(encoding='utf-8') + '\n</script>\n'
if a.js:
    tail += '<script id="lg-overrides">\n' + '\n'.join(Path(f).read_text(encoding='utf-8') for f in a.js) + '\n</script>\n'
if tail:
    html = html.replace('</body>', tail + '</body>', 1)
if a.title:
    html = re.sub(r'<title>.*?</title>', lambda m: '<title>' + a.title + '</title>', html, count=1, flags=re.S)

Path(a.out).write_text(html, encoding='utf-8')
print('built %s (%d KB) | data: %s | assets replaced/added: %d/%d' % (a.out, len(html) // 1024, data.name if data else 'none', len(assets) - len(added), len(added)))
