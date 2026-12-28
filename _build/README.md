# Build kit for the Algo1 App Clip mockups

The original prototype is never edited. `build.py` layers these files on top of it and writes `Algo1_App_Clip_Liquid_Glass.html`, `Algo1_App_Clip_Liquid_Glass_Edge.html` and `Algo1_App_Clip_Plain.html`. Open `Algo1_iPhone_Preview.html` to see any of them inside an iPhone frame.

| File | What it holds | Used by |
|---|---|---|
| `glass.css`, `glass.js` | Liquid Glass styling: floating glass bar, grouped list cards, glass sheets, drawn status bar | Liquid Glass, Edge |
| `tweaks.css` | Client feedback of 23 Dec 2026: SF Pro at Regular weight, shorter header bar, dark green progress line, bottom fade, search tiles | Liquid Glass, Edge |
| `hdr-glass.css` | The header widget as clear lens glass: Shopping live tall and short (white type on the green hero) and the idle household one (dark type on the light hero). Also the look with the header wallpaper switched off: plain hero, a light frost, a tint, and a dark backing for the progress line and live dot | Liquid Glass, Edge |
| `list-edge.css` | Edge-to-edge list | Edge |
| `sheet.css` | Bottom sheets to the iOS 26 rules: dim only behind (no blur), floating glass sheet, corner light only, flat 50 pt capsule buttons, name sheet as a floating card above a glass keyboard. Loaded last | all |
| `plain-tweaks.css` | Header spacing, one colour system (dark green main buttons, lime only on the green header, pale green for quiet fills and ticks), and the frosted header: green glass that the list scrolls behind | Plain |
| `glass-lens.js` | The lens glass: the widget's edge bends and colour-splits what is behind it. The `GLASS` block at the top holds the client's Figma Glass settings (light, refraction, depth, dispersion, frost, splay). Works in Chrome and Edge; other browsers show the plain look | all |
| `lock-wallpaper.css` | Animated lock screen wallpaper and the clear glass Live Activity widget | all |
| `coupon.css` | Coupon screens (15, 16, 17): the light glass pass with a tear line, soft green light behind it, and flat capsule buttons | all |
| `complete.css` | Shop complete (21): white page, green medallion with a tick, summary card | all |
| `demo-data.js` | The 12-item live list, the 20-item idle household list, matching tick circles on both trip views, no hint sentence, and the markup for the coupon card and the Shop complete screen | all |
| `assets/couponCutout.webp` | Coupon artwork with a transparent background | all |
| `assets/householdCutout.webp` | The family illustration on the household join sheet (state 08), white background removed | all |
| `assets/statusClear.png`, `assets/statusLightClear.png`, `assets/liveClear.png` | Status bar (white and dark glyphs) and the live icon with their baked background removed, so the frosted header is one sheet of glass. Made with `key_assets.py` | Plain |
| `key_assets.py` | Removes a flat background from an image and keeps soft edges: `python key_assets.py SRC OUT [floor]` | tool |
| `alternates/` | Two earlier colour directions and an older draft. Not kept up to date, not in git | none |

## Switches in the preview page

Both are on by default and only do something in Chrome or Edge on a computer.

- **Liquid Glass effect**: the lens glass on the header widget and the Lock Screen card. Off shows the frosted header bar and plain clear glass on the Lock Screen. In the page: `window.setGlass(false)`.
- **Live wallpaper in the header**: the drifting light behind the header widget. Off shows the plain hero colour, and the list scrolls under the glass in view. The Lock Screen keeps its wallpaper. In the page: `window.setHeroLight(false)`.

## Rebuild

Run from this folder. All three share the same two image swaps:

```
A="--asset couponEditorialV3=assets/couponCutout.webp --asset householdBanner=assets/householdCutout.webp"
```

Liquid Glass:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass.html --css glass.css --js glass.js glass-lens.js --tweak-css tweaks.css coupon.css lock-wallpaper.css hdr-glass.css complete.css sheet.css --reweight $A --title "Algo1 App Clip · Liquid Glass"
```

Edge-to-edge list, the same build with one more stylesheet:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass_Edge.html --css glass.css --js glass.js glass-lens.js --tweak-css tweaks.css coupon.css lock-wallpaper.css hdr-glass.css complete.css list-edge.css sheet.css --reweight $A --title "Algo1 App Clip · Liquid Glass, edge-to-edge list"
```

Plain, the original header and list design with the shared screens and data:

```
P="--asset status=assets/statusClear.png --asset statusLight=assets/statusLightClear.png --asset live=assets/liveClear.png"
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Plain.html --js glass-lens.js --tweak-css lock-wallpaper.css plain-tweaks.css coupon.css complete.css sheet.css $A $P --title "Algo1 App Clip · Plain"
```

Check a build: `python shoot.py --html ../Algo1_App_Clip_Liquid_Glass.html --out shots --all` renders every state to PNG with headless Chrome. `audit.py` lists computed type sizes, weights and control heights per state.
