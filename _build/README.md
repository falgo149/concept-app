# Build kit for the Liquid Glass mockup

The original prototype is never edited. `build.py` layers these files on top of it and writes `Algo1_App_Clip_Liquid_Glass.html` and `Algo1_App_Clip_Plain.html`. Open `Algo1_iPhone_Preview.html` to see either one inside an iPhone frame.

| File | What it holds |
|---|---|
| `glass.css`, `glass.js` | Liquid Glass styling: floating glass bar, grouped list cards, glass sheets, drawn status bar |
| `tweaks.css` | Client feedback of 23 Dec 2026: SF Pro at Regular weight, shorter header bar, dark green progress line, bottom fade |
| `lock-wallpaper.css` | Lock screen wallpaper and glass Live Activity widget, used by both builds |
| `demo-data.js` | The 12-item demo list, matching tick circles on both trip views, no hint sentence |
| `assets/couponCutout.webp` | Coupon artwork with a transparent background |
| `alternates/` | Two earlier colour directions and an older draft. Not kept up to date, not in git |

Rebuild from this folder:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass.html --css glass.css --js glass.js --tweak-css tweaks.css lock-wallpaper.css --reweight --asset couponEditorialV3=assets/couponCutout.webp --title "Algo1 App Clip · Liquid Glass"
```

The edge-to-edge list version is the same build with one more stylesheet, `list-edge.css`:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Liquid_Glass_Edge.html --css glass.css --js glass.js --tweak-css tweaks.css lock-wallpaper.css list-edge.css --reweight --asset couponEditorialV3=assets/couponCutout.webp --title "Algo1 App Clip · Liquid Glass, edge-to-edge list"
```

The Plain version is the original design plus the lock screen wallpaper only:

```
python build.py --src ../Algo1_App_Clip_Native_Proposal.html --out ../Algo1_App_Clip_Plain.html --tweak-css lock-wallpaper.css --no-data --title "Algo1 App Clip · Plain"
```

Check a build: `python shoot.py --html ../Algo1_App_Clip_Liquid_Glass.html --out shots --all` renders every state to PNG with headless Chrome. `audit.py` lists computed type sizes, weights and control heights per state.
