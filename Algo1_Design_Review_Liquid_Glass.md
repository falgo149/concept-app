# Algo1 App Clip — Design Review against iOS 26 Liquid Glass

**Reviewed:** all 20 states (03–21 plus 10B) of `Algo1_App_Clip_Native_Proposal.html`, rendered at 393 × 852 pt, 2×.  
**Date:** 23 December 2026  
**Client direction:** very clean iOS, transparent glass, Liquid Glass effects.  
**Status:** findings and proposed fixes only. Nothing has been changed. Each item names its standard: **Apple** (Human Interface Guidelines / Liquid Glass), **Lock** (Algo1 design lock v1.3 or the 23 Dec handoff), or **Opinion** (design judgement). Measurements marked ~ are estimates from the render.

---

## 1. Why the client reads this as "not iOS"

Liquid Glass splits every screen into two layers. The **content layer** (lists, images, text) is opaque, clean and scrolls edge to edge. The **navigation layer** (bars, toolbars, buttons, sheets, search) floats above it as translucent glass that blurs and refracts the content beneath, with a specular edge highlight and concentric rounded corners. Content never stops at a bar; it slides under it.

The current prototype inverts this. Its navigation layer is a solid 120 pt block of opaque brand green with flat capsule buttons, its lists stop at the bar with a hard line, its sheets are opaque white over a heavy grey scrim, and every surface is divided by 1 pt rules. The individual components are tidy, but the overall effect is a web page in a phone-shaped box, which is exactly what the client is reacting to.

The good news: the structure, copy, flow, assets and tokens are sound. This is a material and layering change, not a redesign of the product.

---

## 2. Global issues, in priority order

| # | Component | Issue | Standard | Proposed fix | Screens |
| --- | --- | --- | --- | --- | --- |
| G1 | Live header | Opaque #006341 block, 120 pt tall, content stops dead beneath it with a hard edge. This is the single biggest departure from Liquid Glass. | Apple | Make the header a floating glass bar: ~60 % white (or dark-green tinted) glass with 30–40 pt backdrop blur and saturation, 1 px inner highlight, scroll-edge fade instead of a rule. Keep the lime 5 pt progress strip as the bar's bottom edge. Let the list scroll underneath. Brand green stays as the page backdrop behind the glass, so the app still reads as Algo1. | 04–07, 12, 13, 18, 20 |
| G2 | Action buttons | Four different "primary" treatments across the flow: bright #26D367 (03, 08, 11), lime #A5E471 (15, 16, 17), pale #E3F5D8 (04, 12, 18, 20), mint #F0FBF3 (21). Flat fills with no material. | Apple, Lock (hierarchy must be clear) | One system of three glass capsules. **Prominent:** green-tinted glass, white label, used once per screen. **Regular:** clear glass with specular rim, dark label. **Quiet:** ultra-thin glass, green label (Follow on Lock Screen, Back to list). All 46 pt, 17 pt semibold, radius 999. | all |
| G3 | Sheets and scrim | Scrim is 48 % black with 11 pt blur, which turns the background into grey mud (see 03, 08, 11). Sheets are opaque white with 30 pt corners that are not concentric with the device. | Apple | Scrim ~20 % black, blur ~20 pt so the list stays legible behind. Sheet becomes regular glass (white ~75 %, blur 40 pt, saturate 180 %) with a 1 px white inner stroke. With a 7 pt inset the corner should be ~48 pt to sit concentric inside the 55 pt device corner. Grabber 36 × 5 pt. | 03, 08, 11 |
| G4 | Status bar | A baked-in image showing 9:26 and a red 5 % battery. On every screen. Reads as a broken or low-battery device in a client demo. | Opinion, Apple marketing convention | Replace with a drawn status bar: 9:41, full signal, full Wi-Fi, full battery, with the Dynamic Island cut-out space. Native is system-owned anyway. | all except 19 |
| G5 | Typeface | Inter. Close to SF Pro but the client will see the difference on an iPhone, especially in quotes, the "g", and number spacing. | Opinion (Lock says Inter for HTML) | Use the system stack `-apple-system, "SF Pro Text", Inter`. On an iPhone or Mac the client sees real SF Pro; Windows falls back to Inter. Needs a lock amendment. | all |
| G6 | List separators | 1 pt rules under every row, every category header, the context line and the header. | Apple | Inset grouped list: each category becomes a white rounded card (~20 pt) on the system grouped background #F2F2F7, 15 pt inset, hairline separators only between rows inside a card. Category title sits above its card as a 13 pt caption. This is the cleanest native list pattern and removes most of the rules. | 04–07, 09, 12–14, 18, 20 |
| G7 | Observer list rows | Product image is flush to the 0 pt left edge; on a real device it sits in the rounded corner and against the bezel. Image wells are white squares that do not match the #FCFCFC row, so the milk and egg tiles show a visible lighter box. | Apple (content inset), Lock (image well) | Give observer rows the same 69 × 69 pt #F8F8F8 well with 12 pt radius as the active list, 15 pt leading inset. | 04, 05, 09, 12, 14, 18, 20 |
| G8 | Product photos | "Avocados" and "Oat milk" use the same paper-bag-of-vegetables photo. Every pasta tile carries a baked-in magnifying-glass badge in its top-left corner. | Lock (no random replacements) | **Deferred by user decision, 23 Dec 2026: keep the current avocado and oat milk images.** Pasta re-crops are not part of the pilot. | 04–07, 09–14, 18, 20 |
| G9 | Picked rows | Title and metadata at 56–57 % opacity on a grey row. Contrast ~3:1, under the 4.5:1 minimum. | Apple (accessibility) | Use the secondary colour #687470 at full opacity and keep the strikethrough. "Picked by Shariq" stays green. | 04–07, 12, 13, 18, 20 |
| G10 | Bottom safe area | Bottom CTAs end 25 pt from the screen edge. The home indicator occupies the bottom 34 pt on a real device. | Apple | 34 pt safe area plus 8 pt, so the tray bottom padding becomes ~42 pt. | 04, 12, 15–18, 20, 21 |
| G11 | Dynamic Island | Drawn 112 × 24 pt at 10 pt from top. The real island on iPhone 16 Pro is ~126 × 37 pt at 11 pt. | Apple | Correct the dimensions; render it as a true black pill with the live dot and count. | 20 |

---

## 3. Screen-by-screen notes

Only items not already covered by G1–G11.

**03 Live trip / choose role.** Sheet art is good and on brief. The two buttons are the only place bright #26D367 appears beside a grey secondary; after G2 this becomes prominent green glass plus clear glass. No issues found otherwise.

**04 / 12 / 18 / 20 At home.** Half the screen is empty white below four rows. With G6 the grouped cards and grey background make the short list feel intentional rather than unfinished. 18 drops the "Following from home" context line that 12 shows; make them consistent. "Follow on Lock Screen" becomes a quiet glass capsule floating over the list edge (Apple: bottom accessory bar).

**05 / 07 Collapsed headers.** Work well. Under G1 the collapsed bar is the same glass, just shorter. The 20 pt live indicator is correct.

**06 / 13 In store.** Pickup circles are 1 pt hairlines and feel faint. Suggest 1.5 pt stroke at #687470, and on selection a solid #019072 fill with a white check, the Reminders pattern. The 13 pt "Tap a circle" hint is fine. (Opinion.)

**08 Idle join.** The couch illustration is the approved household banner; keep it. Same sheet changes as G3.

**09 / 14 Idle list.** White idle header has no material and no separation from the list; under G1 it becomes glass over the grey grouped background. The "Added to the household list" line in 14 reads as a stray caption. Suggest a small green glass toast capsule with a check, centred, that fades after a moment. (Opinion.)

**10 / 10B Add item.** Search field is a plain white pill with a drop shadow. Make it a glass field. The blue return key with a tick is not an iOS key; iOS shows a blue "Search" or "Done" key. The keyboard is lowercase here and uppercase on 11 and 16; pick one. The diagonal "ADDED" ribbon reads as a retail sale sticker. Suggest: green glass stepper (trash, count, plus) docked at the tile bottom and a small filled green check in the top-right corner, no ribbon. (Apple, Opinion.)

**11 First-name sheet.** Correctly docked to the keyboard. ~70 pt of empty white sits between the button and the keyboard; trim the sheet's bottom padding so the button sits ~16 pt above the keyboard.

**13 Addition notice.** Currently a plain text row with a "Show" link, indistinguishable from the list. Suggest a glass banner, 15 pt inset, 20 pt radius, with the oat-milk thumbnail, the two lines of text and a small "Show" capsule. This is the iOS notification-banner pattern and makes the moment visible. (Apple, Opinion.)

**15 / 17 Coupon.** The ivory ticket art is strong. Two problems: ~350 pt of empty white between the caption and the bottom tray, and the art carries its own pale-green rectangular background, which recreates the "coloured card" the handoff says to avoid. Fix: supply the ticket as a transparent cutout so it floats on white, and vertically centre art plus caption in the space above the tray. (Lock, Opinion.)

**16 Coupon with keyboard.** Layout is correct. Apply G2 and G5 only.

**19 Lock Screen.** Flat dark-green background with an opaque white card. A real iOS 26 Lock Screen has a wallpaper, the clock in the system weight, and the Live Activity as a translucent dark glass card with 24 pt corners. Suggest: soft green mesh wallpaper, clock as-is but heavier, Live Activity in dark glass with lime progress, plus the flashlight and camera glass circles at the bottom for realism. Demo-only. (Opinion.)

**21 Shop complete.** Clean. Check icon is small at 36 pt; a 64 pt green `checkmark.circle.fill` with the title beneath is the native pattern. Button follows G2. (Opinion.)

---

## 4. How Liquid Glass is built in the HTML

So the client can review on an iPhone, everything uses CSS that Safari supports:

- `backdrop-filter: blur(32px) saturate(180%)` with a 55–75 % white (or tinted) fill for the glass body.
- A 1 px `inset 0 0 0 1px rgba(255,255,255,.55)` stroke plus a top-edge linear-gradient highlight for the specular rim.
- A soft outer shadow `0 8px 30px rgba(0,0,0,.08)` so glass floats rather than sits.
- Concentric corners: device 55 pt → sheet 48 pt → inner card 20 pt → button 999.
- Scroll-edge effect: a `mask-image` fade on the list under the bar instead of a separator.
- Tokens stay exactly as locked. Glass is a material applied to them, not a new palette.

No SVG displacement refraction. Safari does not apply it to backdrops and it would break on the client's phone.

---

## 5. Proposed order of work

1. **Pilot, 3 screens:** 03, 04, 06. Covers sheet, observer header and list, in-store header and list. Client approves the material direction here.
2. **Shared components:** header, buttons, sheets, lists, status bar. These propagate to all 20 states automatically because the prototype is component-generated.
3. **Screen-specific items:** 10/10B tiles and keyboard, 13 banner, 14 toast, 15/17 layout, 19 Lock Screen, 20 island, 21 icon.
4. **Assets:** coupon cutout (done). Avocado and oat milk images stay as they are by user decision, 23 Dec 2026. Pasta re-crops are open and need new image files.
5. **Final pass:** contrast check, safe areas, side-by-side with the original.

Items G5 (typeface), G6 (grouped list) and the coupon cutout change the design lock and need explicit sign-off. Everything else is within the handoff's "native iOS drawers, stronger hierarchy, thoughtful button treatments" direction.
