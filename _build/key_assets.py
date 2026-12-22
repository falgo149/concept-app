"""Colour-to-alpha: remove a flat baked background from an image, keeping glyphs with soft edges.
For each pixel C over known background B, the smallest alpha a with a foreground F in range is used,
so the result laid back over B reproduces the original, and over anything else it blends cleanly.
usage: key_assets.py SRC OUT [floor]   (floor: alpha below this is treated as background noise)
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
floor = float(sys.argv[3]) if len(sys.argv) > 3 else 0.03

im = np.asarray(Image.open(src).convert('RGB')).astype(np.float64)
h, w, _ = im.shape
# background = median of the four corner patches
p = 4
corners = np.concatenate([im[:p, :p].reshape(-1, 3), im[:p, -p:].reshape(-1, 3), im[-p:, :p].reshape(-1, 3), im[-p:, -p:].reshape(-1, 3)])
bg = np.median(corners, axis=0)

up = np.where(im > bg, (im - bg) / np.maximum(255.0 - bg, 1e-6), 0.0)
dn = np.where(im < bg, (bg - im) / np.maximum(bg, 1e-6), 0.0)
# glyphs are lighter than a dark background and darker than a light one; keying one way only
# keeps noise on the other side (a red channel of 0 against 1) from turning into opaque specks
a = (up if bg.mean() < 128 else dn).max(axis=2)
a = np.clip((a - floor) / (1.0 - floor), 0.0, 1.0)          # drop compression noise in the flat background
safe = np.maximum(a, 1e-6)[..., None]
fg = np.clip(bg + (im - bg) / safe, 0, 255)
fg[a <= 0] = 255 if bg.mean() < 128 else 0
rgba = np.dstack([fg, a * 255.0]).round().astype(np.uint8)
Image.fromarray(rgba, 'RGBA').save(out, optimize=True)
print('%s -> %s | %dx%d | bg %s | opaque px %.1f%% | clear px %.1f%%' % (
    src, out, w, h, tuple(int(round(v)) for v in bg), 100.0 * (a > 0.98).mean(), 100.0 * (a <= 0).mean()))
