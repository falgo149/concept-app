#!/usr/bin/env python
"""Render prototype states to PNG with headless Chrome.

usage: python shoot.py --html FILE.html --out DIR [--ids 03 04 06 | --all] [--scale 2] [--budget 4000]
Each PNG is exactly the 393x852 app canvas (x scale). Review panel is below the canvas and not captured.
"""
import argparse, subprocess, tempfile, shutil, sys
from pathlib import Path

ALL = ["03","04","05","06","07","08","09","10","10B","11","12","13","14","15","16","17","18","19","20","21"]
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

ap = argparse.ArgumentParser()
ap.add_argument('--html', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--ids', nargs='*')
ap.add_argument('--all', action='store_true')
ap.add_argument('--scale', type=int, default=2)
ap.add_argument('--budget', type=int, default=4000)
a = ap.parse_args()

ids = ALL if a.all or not a.ids else a.ids
out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
url = Path(a.html).resolve().as_uri()
prof = tempfile.mkdtemp(prefix='chrome-prof-')
try:
    for sid in ids:
        png = out / f'{sid}.png'
        cmd = [CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
               '--no-default-browser-check', f'--user-data-dir={prof}', '--window-size=393,852',
               f'--force-device-scale-factor={a.scale}', f'--virtual-time-budget={a.budget}',
               f'--screenshot={png}', f'{url}#{sid}']
        r = subprocess.run(cmd, capture_output=True, text=True)
        ok = png.exists() and png.stat().st_size > 1000
        print(('ok  ' if ok else 'FAIL'), png)
        if not ok:
            print(r.stderr[-800:])
finally:
    shutil.rmtree(prof, ignore_errors=True)
