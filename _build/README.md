# Build kit for the Liquid Glass mockup

The original prototype is never edited. `build.py` layers these files on top of it and writes `Algo1_App_Clip_Liquid_Glass.html`, `Algo1_App_Clip_Liquid_Glass_Edge.html` and `Algo1_App_Clip_Plain.html`. Open `Algo1_iPhone_Preview.html` to see any of them inside an iPhone frame.

| File | What it holds |
|---|---|
| `glass.css`, `glass.js` | Liquid Glass styling: floating glass bar, grouped list cards, glass sheets, drawn status bar |
| `tweaks.css` | Client feedback of 23 Dec 2026: SF Pro at Regular weight, shorter header bar, dark green progress line, bottom fade |
| `lock-wallpaper.css` | Animated lock screen wallpaper and the clear glass Live Activity widget, used by every build |
| `glass-lens.js` | The lens glass: the widget's edge bends and colour-splits what is behind it. Used on the Lock Screen live card and on the Shopping live header widget. The `GLASS` block at the top holds the client's Figma Glass settings (light, refraction, depth, dispersion, frost, splay). Works in Chrome and Edge; other browsers show the plain look. The preview page has a switch that turns it off and on |
| `hdr-glass.css` | The Shopping live header widget, tall and short, as clear lens glass with white type. Only active while the lens is on; switched off, the frosted bar shows as before |
| `list-edge.css` | Edge-to-edge list for the third version |
| `demo-data.js` | The 12-item demo list, matching tick circles on both trip views, no hint sentence |
| `assets/couponCutout.webp` | Coupon artwork with a transparent background |
| `alternates/` | Two earlier colour directions and an older draft. Not kept up to date, not in git |

Rebuild from this folder:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass.html --css glass.css --js glass.js glass-lens.js --tweak-css tweaks.css lock-wallpaper.css hdr-glass.css --reweight --asset couponEditorialV3=assets/couponCutout.webp --title "Algo1 App Clip · Liquid Glass"
```

The edge-to-edge list version is the same build with one more stylesheet, `list-edge.css`:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass_Edge.html --css glass.css --js glass.js glass-lens.js --tweak-css tweaks.css lock-wallpaper.css hdr-glass.css list-edge.css --reweight --asset couponEditorialV3=assets/couponCutout.webp --title "Algo1 App Clip · Liquid Glass, edge-to-edge list"
```

The Plain version is the original design plus the lock screen wallpaper and glass widget only:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Plain.html --js glass-lens.js --tweak-css lock-wallpaper.css --no-data --title "Algo1 App Clip · Plain"
```

Check a build: `python shoot.py --html ../Algo1_App_Clip_Liquid_Glass.html --out shots --all` renders every state to PNG with headless Chrome. `audit.py` lists computed type sizes, weights and control heights per state.
