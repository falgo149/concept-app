# Algo1 — App Clip Design & Implementation Handoff

**Project:** Algo1 Concept App  
**Date:** 23 December 2026  
**Purpose:** A complete working brief for a designer, Claude, or an iOS/frontend developer.  
**Current prototype:** `Algo1_App_Clip_Native_Proposal.html`  
**Status:** Existing design lock approved v1.3; subsequent native-style visual changes are documented as the current proposal for review, not blanket approval of every detail.

## 1. Role and non-negotiable working instructions

You are the iOS UI production designer and implementation partner for Algo1. Build a genuinely native-feeling household grocery-shopping companion, not a generic web dashboard. Provide considered creative direction when requested; do not merely repaint a wireframe. Keep design and functional changes within the requested scope.

- The original running app screenshots are the approved REFERENCE for visual language. The selected master is **Shopping with Abdul — Your Household**, showing the deep-green live header, product list and pickup controls. The current App Clip storyboard provides content, data and flow. Where they conflict, the reference controls styling and storyboard controls functionality, except for explicitly approved changes.
- The most recent user requests take precedence: native iOS drawers, stronger type hierarchy, fully rounded buttons with thoughtful green/neutral treatments, a contextual joint-shopping header image, and a new image-led coupon treatment. Use the latest HTML as the working baseline for these changes.
- Do not copy another company's interface. The additional green financial-app screenshot is an inspiration for button hierarchy/material only, not a layout, brand or artwork to reproduce.
- Do not change anything outside the requested screens/components. Do not invent features, routes, text, icons, sections, tabs or decorative elements. Do not silently improve an already approved component.
- When asked to assess a CURRENT screen, first review it against the design lock and Apple's iOS guidelines. Report visible issues in order of importance: component, issue, standard, precise suggested fix, and request approval. Mark estimates; distinguish Apple guidance, local lock violations and design opinion. If nothing is wrong, say “No issues found.” Wait before implementing unless explicitly authorized to proceed creatively or with the approved whole flow.
- If something is unclear and material to the result, ask one short question. Apply only approved changes; if approval is skipped, resolve that before producing the screen. Shared-component changes affect all uses: list the affected screens and record the update.
- Deliver one screen per visual export; for this approved connected HTML project, keep all scoped states in one reusable project and supply a reviewer route selector outside the app.
- Never shrink text/components to squeeze in content. Scroll it. Native keyboard, status bar, safe areas and Live Activity follow the actual OS in production.
- Before delivery, compare the implementation against the master, latest proposal and approved instructions. Report deviations and unresolved issues honestly.

### Source hierarchy and files

| Source | How to use |
| --- | --- |
| Running app reference screenshots | Approved brand, list layouts, native material, modal structure, typography, images and state treatments. |
| Shopping with Abdul master | Shared status/header/list visual reference. Library: libfile_f29a46f4a63881918eb25794857ea867. |
| App Clip storyboard (03–21, plus 10B) | Content and experience flow. Preserve its screen identities and semantics. |
| Algo1_Design_Lock_Sheet_Draft.md | Approved base lock v1.3; Library libfile_05783f3f0f4481919a95aafd5cf453bd. Earlier chip/button and coupon treatment is superseded where described in this handoff. |
| Algo1_App_Clip_Native_Proposal.html | Latest working prototype, Library libfile_aac17d5a59c08191be17d7f9c48defb5. Contains the latest CSS, HTML, interactions and all image assets embedded. |
| Algo1_App_Clip_Flow.html | Earlier connected prototype; archival only. Do not revert to it. |

The newest treatments are incorporated into this handoff without editing the historical lock sheet. Exact screenshot measurements/colors were originally estimated; the HTML token values and CSS dimensions below are the exact values used by the prototype, not recovered source design values.

## 2. Scope and UX

An App Clip companion lets household members join an existing shopping session, follow from home, participate in store, add requested items, and access offers. Core intent: remove sign-up friction while making a real-time collaborative shop obvious at a glance.

- **Exclude 01 (QR entry/demo) and 02 (App Clip invocation).** Explicitly removed; start at 03. Do not recreate these pages.
- Keep 20 states: 03–21 inclusive and 10B.
- No full-app “Your List / Your Household” tabs or ellipsis menu in companion screens. The Add / Search / Play floating toolbar exists in the full app but is **hidden for now in the App Clip**, per user direction. The add action lives in the live/idle header. Do not add bottom navigation simply for consistency.
- Home follower sees a read-only quantity badge and “Picked by…” information. In-store participant can mark pickup via circle. Idle visitor joins a household and adds items for a later trip.
- Name is captured only when needed on first contribution or coupon flow. No extra onboarding/account creation.
- Coupon artwork must look like a desirable coupon, not a giant green box with generic grocery photographs.

## 3. Design system

### Canvas and typography

- iPhone portrait **393 × 852 pt**, fixed design reference; 1× when exporting. Straight-on, edge-to-edge, no device mockup, external shadow/background, perspective or angle.
- For native iOS use **SF Pro** exclusively through system fonts. The HTML uses embedded **Inter** exclusively as the previously declared fallback. Do not mix fonts. Native status, keyboard and Lock Screen text are system-owned.
- Use regular 17 pt body and product title; 17 pt semibold headline and key full-width button; 15 pt regular secondary/metadata and 15 pt semibold header capsules; 13 pt regular category/footnote; 22 pt bold sheet/form title; 34 pt bold large title. 10 pt medium allowed only for actual tab labels (none in App Clip).
- Body line height 22–24 pt, secondary 20–21, footnote 18, title 28. No arbitrary smaller sizes. System-owned Lock Screen clock is an explicit exception.
- Default main horizontal inset 15 pt; sheet internal inset 20 pt plus 7 pt outer margin; search inset 18 pt; 10 pt between stacked actions.

### Palette and semantic roles

| Token | Hex | Use |
| --- | --- | --- |
| Green | #006341 | Live header, key brand icons, links and pickup attribution |
| Primary bright | #26D367 | Primary join, role and first-add sheet button |
| Lime accent | #A5E471 | Live progress, Add item capsule, coupon primary action |
| Pale action | #E3F5D8 | Contextual action e.g. Follow on Lock Screen |
| Muted green | #23785B | Offers capsule on live header |
| Dark body | #223730 | Main text and dark labels on bright/lime actions |
| Product title | #13131B | In-store product name |
| Heading | #505050 | Sheet and completion heading; secondary button label |
| Secondary text | #687470 | Metadata, section headings, caption |
| Canvas | #FFFFFF | Screen, sheet, input |
| Row | #FCFCFC | Observer/idle list background |
| Secondary button | #F1F1F1 | Neutral button and quantity badge |
| Image well | #F8F8F8 | Product image tile |
| Separator | #E4E4E4 | Fine rules, borders, updated sheet handle |
| Pickup outline | #687470 | Empty pickup circle |
| Picked fill | #DFF2EE | Selected pickup circle |
| Picked symbol | #019072 | Selected check |
| Completion fill | #C7E9D2 | Completion symbol background |
| Completion action | #F0FBF3 | Pale completion return variant in reference |
| Disabled action | #8CB7A9 | Existing disabled reference variant; no new disabled receipt in Clip |
| Progress track | #0C4A35 | Dark progress track and demo Lock Screen |

Only use the established colors in their defined roles. Native materials, translucency and OS-owned colors are allowed where specified. No decorative new palette or gradients. Artwork naturally contains photographic colors.

### Buttons and interaction

- All application action buttons are **100% rounded capsules** (radius = half height; CSS 999px). Full-width min height 46 pt including border; 17 pt semibold, centered. Do not confuse 100% border radius with an oval distorted by aspect ratio.
- Primary: elevated but restrained surface, green or lime as specified above, dark body label. Secondary: #F1F1F1, grey label, fine neutral outline and subtle edge highlight. Contextual: pale green with deep-green label. Deep green/white available only where existing treatment requires it.
- Header chips: 36 pt visible height; hit target 44 pt minimum. Add 111 pt wide; Offers 68 pt wide, gap 7 pt. Lime Add with plus symbol and dark text; live Offers muted green/white text; idle Offers translucent white with fine neutral border and dark text. Subtle inner highlight/light shadow only; no heavy gradient or fake 3D.
- Button press feedback: brief scale to 0.98 and opacity treatment; native equivalent preferable. Honor Reduce Motion.
- Interactive controls 44 × 44 pt minimum. For small symbols use larger invisible hit areas. Ensure keyboard focus and appropriate accessibility names/states. Some HTML controls are only demo approximations; correct their hit areas in native implementation.
- Apply same action style across all sheets and coupon screens. Do not use bright green for every button; hierarchy must be clear.

### Header, list and pickup

- Shared green live header expanded ~120 pt including 46 pt status region and 5 pt progress strip. Status/viewer line with green live pulse, shopper identity left and location/context right; pickup count and Add/Offers beneath. Count displayed as “8 of 12 picked up”. Keep all text in safe area and avoid overlap/truncation of names where feasible.
- Collapsed header ~94 pt: home shows shopper short name and count with Add/Offers; store shows Live, pickup count, In shop. Preserve these distinct storyboard arrangements. A tap on live identity toggles expanded/collapsed only in the paired 04/05 or 06/07 demo states.
- Idle header white: “Shariq’s household”, “Shopping list”, Add and Offers. No progress.
- Live indicator 24 pt (20 pt compact), lime center with existing green rings; no new decorative badge. Progress width = picked/total, clamped to 0–100%. No progress text embedded in graphic.
- Active list: 15 pt horizontal inset; category minimum 34 pt, 13 pt secondary; image well 69 × 69 pt, 12 pt radius; 14 pt gap to text; row min 90 pt (picked 94 pt), 10 pt vertical padding, fine 1 pt separators. Wrap long product names normally.
- Home/idle observer list: full-width shallow neutral rows with smaller category bar (25 pt, 21 pt left inset); row minimum 82 pt (picked 86), square 73 pt image, 12 pt image-to-text spacing; trailing 24 pt neutral quantity badge. Badge is not a pickup button. Preserve the observer vs active layout distinction shown in reference.
- Picked state: strike through product title, reduce emphasis of title and metadata, show “Picked by Shariq” in green. Active pickup symbol: empty circle 28 pt, 1 pt outline; selected mint fill with green check (17 pt, rounded strokes). Each circle sits within 44 pt hit target. Accessibility must announce picked/unpicked state and preserve text readability.
- Use actual product photos on light image wells, `object-fit: contain`; no distorted photos, random replacements or icons for groceries.
- Incoming-item notification: compact banner above context/list, 17 pt semibold “Laura added oat milk”, 13 pt secondary “Dairy”, green “Show” action with at least 44 pt hit height. Show scrolls to the affected row, not a new screen. Keep existing list visible.
- Home follow CTA anchored bottom, 15 pt side inset and safe-area spacing. In-store instruction “Tap a circle to mark an item picked up” is a 13 pt footnote where storyboard shows it.

### Native bottom drawers (03, 08, 11)

The original approved Shop Live and end-shop sheets are the visual benchmark. Avoid narrow utilitarian grey dialogs.

- Dim/blur background (current HTML black 48%, backdrop blur 11 pt). White floating sheet, 7 pt sides/bottom, 30 pt corners, 20 pt content inset, 28 pt bottom padding. Gentle shadow, centered 52 × 4 pt grabber; no border decoration.
- 03 role sheet: custom contextual panoramic joint-shopping banner on white/transparent background, up to 339 pt wide, aspect 720:232. Depict grocery shopper at store + participant at home connected by shared list; use existing new artwork, not the prior family-on-couch graphic. 24 pt gap beneath art. Centered 22 pt bold “Join Shariq’s shop”; 17 pt “Where are you shopping from?”; bright green “I’m at the store”; neutral “I’m at home”. 10 pt button gap.
- 08 idle join: separate existing household banner (244 pt wide, aspect 480:250), “Shariq’s household”, “Join to see the shared list and add what you need for the next shop.”, primary “Join Shariq’s Household”. Same white sheet and typography.
- 11 name sheet is a keyboard-attached form, left-aligned title and description. “What’s your first name?”, “Shariq will see who added oat milk.”, “First name” label, input, “Add oat milk”. In HTML keyboard is 289 pt tall; sheet sits directly above it, full width, top 30 pt radius, min-height 296 pt with 20 pt inset and 22 pt bottom padding. When keyboard dismissed, use floating sheet. No large white dead area above keyboard.
- First-name input 45 pt high, 12 pt corners, 14 pt horizontal padding, fine green outline, 17 pt text. Label 13 pt. Clear native focus treatment, reject blank value. Adapt to actual keyboard/safe area.
- Use native presentation and detents where appropriate. HTML entrance 230 ms, dim 200 ms; do not reenact animations when Reduce Motion is enabled.

### Search sheet (10, 10B)

- Full-height white rounded sheet begins ~53 pt from top over green backplate; 30 pt top corners, grabber and 45 pt round search field with camera and clear controls. Search field 18 pt side insets, fine separator border, subtle shadow, 17 pt input.
- Three-column gallery, 18 pt sides and 11 pt column gap, square photo wells 12 pt radius, 15 pt label. Retain visible full-width product tap targets. Keyboard at bottom, let results scroll above it.
- Example query “pasta”; results Pasta, Pasta Kit, Pasta Sauce, Pasta Tubes, Egg Pasta, Pasta Ready Meals, then additional imagery. Lower three demo tiles have unlabeled placeholders; real catalog needs names/IDs before production use. Do not invent products solely for visual fidelity.
- Selected items show green outline, diagonal ADDED flag and a quantity control (trash/remove, count, plus). Keep selected state after typing/searching. Confirm returns to previous origin or asks first name. In native use actual system keyboard with search/return handling and camera permission only when needed.

### Coupon design (15, 16, 17) — latest creative direction

**Do not reuse the previous dark-green rectangular coupon card, potato/produce collage or boxed instruction.** The user specifically rejected it.

- The coupon is a finished editorial image asset: ivory paper ticket, pronounced “$3 off” in deep green, lime ticket layer and paperclip detail. Use supplied `Ivory $3 Off Coupon Ticket.png` / embedded `couponEditorialV3`. This is the current proposal. It is not another HTML card with text and product graphics layered over it.
- White page, slim 13 pt semibold overline (“Download offer” / “Your coupon”) above the artwork. Full-width artwork 363 pt, 5:3 aspect, 24 pt radius. Clear space around it; no colored card container. Supporting copy centered beneath image in 15 pt regular secondary, 12 pt top gap. Keep coupon amount accessible (image alt/semantic text, not duplicate visible typography).
- 15: “Download offer”, artwork, “Download Algo1 to clip your coupon.” Below, **anchor “Download the app” and “Back to list” at bottom**, primary lime and secondary grey respectively. Keep them separate from coupon art. This is recommended because the actions remain reachable and the page has a clean visual hierarchy.
- 16: “Your coupon”, compact artwork 238 pt wide / 18 pt radius, caption “Ready to clip”. Then existing name field and “Save the coupon under your name.” Place primary “Download app” above system keyboard. Scroll content instead of compressing type or clipping controls.
- 17: same full artwork, “Your coupon”, thin caption “For Laura” (dynamic saved name), primary “Clip coupon” in bottom tray.
- Bottom tray uses white background, 15 pt horizontal inset, 12 pt top and 28 pt bottom padding (keyboard-visible 10/14 pt), 10 pt gap. All buttons remain 46 pt minimum and 17 semibold.
- Navigation: native leading back chevron, 44 pt region. 15 says “Back to list”; 16/17 says “Offers”. Do not introduce tabs, additional promos, vendor claims, invented validity periods or coupon codes.

## 4. Screen inventory and required states

| ID | State | Required content / behavior |
| --- | --- | --- |
| 03 | Live trip / choose role | Live list behind contextual role drawer; store -> 06; home -> 04. |
| 04 | At home / expanded | Shariq is shopping, Riverside #214, 8 of 12 picked up, Add item, Offers, Following from home, read-only list, Follow on Lock Screen. |
| 05 | At home / collapsed | Compact live identity/count, Add/Offers, list scrolled/collapsed to Eggs, Avocados, Bread in demo, follow CTA. Expand -> 04. |
| 06 | In store / expanded | Shopping live, In shop, 8 of 12, Shopping with Shariq; active rows with checked/unchecked circles and bottom pickup hint. |
| 07 | In store / collapsed | Live, count, In shop; unpicked Avocados and Bread visible, pickup hint. Expand -> 06. |
| 08 | Idle / first-time join | Idle shared-list backdrop, household image + join drawer. Join -> 09. |
| 09 | Idle / shared list | Shariq’s household, Shopping list, Add item/Offers, categorized household items, quantity badges. |
| 10 | Add item / entry | Search sheet query pasta, 3-column grid, keyboard. Select result -> 10B. |
| 10B | Add item / products added | Same search state, selected tiles with ADDED and quantity editing. Confirmation adds items or asks name. |
| 11 | First add / name | Keyboard-attached first-name drawer over origin. Name Laura, action “Add oat milk” for example item; preserve actual selected item in live behavior. |
| 12 | At home / item added | Home expanded list includes Oat milk by Laura, 8 of 13, follow CTA. |
| 13 | Shopper receives addition | Store header shows 8 of 13, new “Laura added oat milk” / Dairy / Show banner, Shopping with Shariq, item available to pick. |
| 14 | Idle / item added | Household list shows contribution and existing “Added to the household list” confirmation. |
| 15 | Offers / one coupon | New image-led $3 offer, slim download caption, fixed bottom actions. |
| 16 | Full app / first coupon clip | Compact coupon art, first-name input, download button above keyboard. |
| 17 | Full app / saved name | Coupon art, caption For Laura, Clip coupon action. |
| 18 | Start Lock Screen follow | Home view with added item, follow CTA. Demo transition to 19. |
| 19 | Lock Screen / Live Activity | OS lock-screen demo: Tuesday, 22 December; 9:41; white Algo1 · LIVE card, Shariq is shopping, 9 of 13 picked up, progress. Tap -> 20. |
| 20 | Return to live trip | Follower view at 9 of 13, with demo Dynamic Island progress indicator. Follow action available. |
| 21 | Shop complete | Centered completion check and title; 9 of 13 picked up, 4 items still needed; bottom Back to the household list -> 09. |

**Note:** 19/20 are demonstrations of system surfaces, not separate web content layouts to ship inside the app. 21 is directly reviewable from the prototype selector; the real end-of-trip event must drive this automatically. The status-bar art carries the approved reference appearance, not a demand to hardcode device time/battery in production.

## 5. Demo data and state rules

Example household: Shariq (shopper), Laura (new companion). Location Riverside #214; in-store context “In shop”. Use the supplied storyboard spelling, not other reference screenshot names.

| Item | Category | Qty / unit | Added by | Initial live state |
| --- | --- | --- | --- | --- |
| Milk | Dairy | 1 / 1 carton | Shariq | Picked |
| Eggs | Eggs | 1 / 1 dozen | Shariq | Picked |
| Avocados | Fresh Fruit & Veg | 2 / 2 | Shariq | Unpicked |
| Bread | Breads & Baked Goods | 1 / 1 loaf | Shariq | Unpicked |
| Oat milk | Dairy | 1 / 1 carton | Laura | Added later, unpicked |

The 8/12 initial and 8/13 after-add counts come from the storyboard’s illustrative larger trip, not the count of the four visible example rows. In production derive count from the actual complete dataset. Do not hardcode counts or “Picked by Shariq” attribution for every shopper. Preserve remaining items after trip ends; no destructive clear-all on completion.

- Shared state: trip ID/status, household ID, session participant identity, role (at home / in store / idle), ordered categories, item IDs, quantity/unit, contributor ID/name, picked state and picker ID/name, active coupon state, saved first name, notification event, follow eligibility.
- Add item opens search from current origin. Quantity edits staged until confirmation; if first name missing, open 11. Commit once. Add/transmit actual item IDs and quantities, update shared count, notify shopper. Handle duplicate IDs with explicit quantity merge rules; prevent duplicate writes on retries.
- Home receives only status/list updates and can submit additions. In store can toggle individual pickup, with state reflected on all devices. Idle adds into next shop list. Permissions must be enforced server-side.
- Show action locates actual new item by ID, scrolls and focuses it. Handle item already removed gracefully.
- Offer flow retains return destination. Download → real full-app handoff; name saved when required; clip once and surface actual success/failure. Demo routes are not evidence of a genuine offer or App Store integration.
- Live Activity follows server trip events, closes on end, deep-links back to correct household trip. Provide appropriate fallback if unsupported/disabled. Do not promise that all App Clip contexts allow ActivityKit or all entitlements; validate target eligibility first.
- End shop calculates completed and remaining items from shared data, preserves unpicked list, returns to household.

## 6. Implementation direction

### HTML prototype

The current standalone HTML is a single project with a 393×852 app canvas, shared CSS custom properties, reusable component generators and an external review panel. Open locally in a browser and choose screen using review menu, Previous/Next, Restart or URL hashes (e.g. #03, #13, #15). The panel is for reviewers only, hidden when exporting/printing. Do not insert it into app UI.

Keep reusable components: LiveHeader (expanded/compact), IdleHeader, StatusBar preview, Progress, HeaderPill, PillButton, CategorySection, ProductRow, PickupControl, QuantityBadge, AdditionNotice, ContextLine, BottomActionTray, RoleSheet, JoinSheet, NameSheet, SearchSheet, SearchTile, OfferNavigation, CouponArtwork, Completion, LiveActivityPreview. Reuse the same styles and data model rather than copying CSS for each route. Latest CSS overrides near the end of the current stylesheet are intentional; if refactoring, consolidate them without reverting to earlier values.

The demo has client-side JS state, a locally embedded search catalog, simulated keyboard, camera file picker, simulated coupon/download routes, simulated system lock screen and hash-based review states. Its review menu resets sample state intentionally. Its playback is not a connected production shopping service.

### Native implementation (recommended for shipping)

Use SwiftUI with native SF Pro and SF Symbols lookalikes for the existing symbols (verify exact symbol availability on deployment target); do not import arbitrary icon packs. Use native sheet presentation, appropriate detents, safe-area-aware scroll views and bottom insets, system keyboard and focus. Use UIAccessibility labels/values, semantic controls, Dynamic Type, reduced motion, VoiceOver, and adequate contrast. Test full device range even though the visual design reference is fixed at 393×852.

Suggested engineering structure: DesignTokens, Components, ShoppingFlow, Household, Catalog, Offers, Activity, Services and shared Models, with explicit flow navigation/state. Integrate existing project backend and full-app deep links rather than inventing an API, bundle ID, entitlement or App Store URL. Keep dependencies small and ensure App Clip size/eligibility constraints are validated for the chosen deployment target. Implement reliable real-time synchronization, authenticated/authorized shared mutations, retry/error states, and persistence suitable for the full app/Clip relationship. Determine actual platform requirements from Apple documentation at development time. No real user data, credentials, offers or permissions should be fabricated.

## 7. Asset handoff

| Asset | Source / purpose |
| --- | --- |
| Two places, one shared grocery list.png | Library libfile_0e89bd31316481919e4554f22b76f8ff; latest role banner. Embedded key shopLiveBanner. |
| Ivory $3 Off Coupon Ticket.png | Library libfile_66034a63bec88191b5289d6eb08768d3; coupon artwork, embedded key couponEditorialV3. |
| Household join illustration | Embedded householdBanner, used 08 only. |
| Product photos | milk, egg, avocados, bread, oat; pasta0–pasta8, embedded by key. |
| Status bar/live indicator | status, statusLight, live, embedded preview assets; replace status bar with OS-owned one in native. |
| Previous Canvas tote with fresh market produce.png | Old rejected coupon asset. Do not use in new coupon UI. |

All assets required by the current HTML are embedded, including Inter. If a developer needs separate native assets, extract the data URLs from the HTML's ASSETS object. Example Python (place the HTML next to the script):

```python
from pathlib import Path
import json, re, base64
html = Path("Algo1_App_Clip_Native_Proposal.html").read_text()
m = re.search(r"const ASSETS=(\{.*?\});\n", html, re.S)
assets = json.loads(m.group(1))
out = Path("assets")
out.mkdir(exist_ok=True)
for key, url in assets.items():
    if key == "coupon":  # old unused coupon asset
        continue
    header, payload = url.split(",", 1)
    mime = header.split(";")[0].split(":", 1)[1]
    ext = {"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/svg+xml":"svg"}.get(mime)
    if ext and ";base64" in header:
        (out / f"{key}.{ext}").write_bytes(base64.b64decode(payload))
```

## 8. Quality and acceptance checklist

- [ ] All 20 states accounted for; 01 and 02 excluded.
- [ ] Review 393×852 screenshot exports, straight-on, no device frame, no outside panel.
- [ ] Native status safe area and keyboard/home indicator clear; no overlap with Dynamic Island or bottom actions.
- [ ] Shared colors, exact typography family, permitted styles, pill rounding, action priority, product-row layouts consistent.
- [ ] Interactive areas at least 44×44 pt, focus/VoiceOver meaningful; contrast checked on normal and picked states.
- [ ] No App Clip floating navigation/toolbar, additional screens or invented copy.
- [ ] Role sheet uses revised contextual artwork, native-looking backdrop, centered text; name form docked above keyboard.
- [ ] Coupon uses ivory editorial art, caption outside the image and bottom CTAs (above keyboard in 16); no old green card.
- [ ] Add/remove/quantity edits, first-name handling, popup close/back, picked toggle, notifications, follow, coupon return and completion all validated.
- [ ] Check genuine data sync and failure handling before claiming production readiness.
- [ ] Verify artwork at actual output size; no clipped content or distorted images. Test scroll and long names. Apply only requested visual changes.

## 9. Open issues and decisions to retain

- The latest HTML is a design proposal and demonstration; final visual signoff, device/browser testing and native integration remain to be completed. No live backend, App Store download, real coupon clipping or genuine Lock Screen Activity is implemented by the demo.
- Original approved screenshot measurements were estimates. Use the HTML implementation values for the current preview; do not assert exact source Figma values.
- The old prototype still contains legacy CSS and unused previous coupon asset; it is not the visible current style. Consolidate only if preserving latest result.
- The current compact header, drag-handle controls, OS simulation, picked text contrast and selected search tiles need accessibility verification on actual devices. Validate actual interaction-area geometry, not apparent icon size.
- The sample view shows a partial list, placeholder catalog names and fixed completion counts; production requires actual data and event-derived summary.
- Preserve the user's latest creative direction. Do not interpret the existence of a previous lock sheet as a reason to restore rejected visuals. Record final approved values after visual review.

## 10. Copy-ready instruction for Claude / developer

Read this entire handoff and the latest HTML before making changes. Continue from Algo1_App_Clip_Native_Proposal.html; do not restart from the wireframes or earlier flow. Respect the current working visual reference, locked colors, 393×852 canvas, typography, rounded components, distinct read-only and in-store lists, and the explicit App Clip navigation exception. Keep all 20 routes in the same project. Exclude 01/02. Reuse assets and component styles. Preserve the updated joint-shopping role illustration and image-led ivory $3 coupon with slim caption outside and bottom action tray. If asked to implement SwiftUI, translate these components using real iOS system controls and safe areas rather than drawing fake keyboard/status bars. Present the result for review before declaring the design final.
