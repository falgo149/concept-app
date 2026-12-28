/* Algo1 demo data: fuller live-trip list (requested 23 Dec 2026).
   Injected by build.py after the prototype's own script and before the design overrides.
   - Live trip list: 12 items (5 Dairy, 2 Eggs, 4 Fresh Fruit & Veg, 1 Bread), 8 picked, so the
     header's "8 of 12 picked up" matches the rows. Oat milk from Laura still arrives as item 13.
   - Collapsed states 05 / 07 keep every row and scroll the list instead of removing rows.
   - State 20 ("9 of 13") shows one more picked row so the rows match the count.
   - The idle household list (08 / 09 / 14) has 20 items, so it scrolls under the header widget.
   New products have no photos yet and use the prototype's existing generic image. To supply one:
     python build.py ... --asset yogurt=photo.png
   keys: yogurt cheddar butter sourcream eggwhites banana tomato spinach */
try {
  const DEMO_ITEMS = {
    yogurt:    { id: "yogurt",    name: "Greek yogurt",   category: "Dairy",             qty: 2, unit: "2 tubs",   by: "Shariq", picked: true,  img: "yogurt" },
    cheddar:   { id: "cheddar",   name: "Cheddar cheese", category: "Dairy",             qty: 1, unit: "1 pack",   by: "Shariq", picked: false, img: "cheddar" },
    butter:    { id: "butter",    name: "Butter",         category: "Dairy",             qty: 1, unit: "1 block",  by: "Shariq", picked: true,  img: "butter" },
    sourcream: { id: "sourcream", name: "Sour cream",     category: "Dairy",             qty: 1, unit: "1 tub",    by: "Shariq", picked: true,  img: "sourcream" },
    eggwhites: { id: "eggwhites", name: "Egg whites",     category: "Eggs",              qty: 1, unit: "1 carton", by: "Shariq", picked: true,  img: "eggwhites" },
    banana:    { id: "banana",    name: "Bananas",        category: "Fresh Fruit & Veg", qty: 1, unit: "1 bunch",  by: "Shariq", picked: true,  img: "banana" },
    tomato:    { id: "tomato",    name: "Tomatoes",       category: "Fresh Fruit & Veg", qty: 1, unit: "1 pack",   by: "Shariq", picked: false, img: "tomato" },
    spinach:   { id: "spinach",   name: "Spinach",        category: "Fresh Fruit & Veg", qty: 1, unit: "1 bag",    by: "Shariq", picked: true,  img: "spinach" }
  };
  Object.assign(items, DEMO_ITEMS);
  items.avocado.unit = "";   // was "2", which repeated the quantity ("×2 · 2 · by Shariq")
  for (const p of Object.values(DEMO_ITEMS)) {
    if (!ASSETS[p.img]) ASSETS[p.img] = ASSETS[p.category === "Fresh Fruit & Veg" ? "avocados" : "oat"];
  }
  const LIVE_ORDER = ["milk", "yogurt", "cheddar", "butter", "sourcream", "egg", "eggwhites", "avocado", "banana", "tomato", "spinach", "bread"];
  /* Idle household list (08 / 09 / 14): 20 items, so there is plenty to scroll under the header widget.
     The seven below appear only there, so the live trip's counts (8 of 12, 9 of 13) still match its rows. */
  const IDLE_ITEMS = {
    apples:   { id: "apples",   name: "Apples",      category: "Fresh Fruit & Veg",    qty: 6, unit: "6 loose",  by: "Laura",  picked: false, img: "apples" },
    carrots:  { id: "carrots",  name: "Carrots",     category: "Fresh Fruit & Veg",    qty: 1, unit: "1 bag",    by: "Shariq", picked: false, img: "carrots" },
    bagels:   { id: "bagels",   name: "Bagels",      category: "Breads & Baked Goods", qty: 1, unit: "1 pack",   by: "Laura",  picked: false, img: "bagels" },
    penne:    { id: "penne",    name: "Penne pasta", category: "Food Cupboard",        qty: 2, unit: "2 packs",  by: "Shariq", picked: false, img: "penne" },
    rice:     { id: "rice",     name: "Basmati rice", category: "Food Cupboard",       qty: 1, unit: "1 bag",    by: "Shariq", picked: false, img: "rice" },
    oliveoil: { id: "oliveoil", name: "Olive oil",   category: "Food Cupboard",        qty: 1, unit: "1 bottle", by: "Laura",  picked: false, img: "oliveoil" },
    cereal:   { id: "cereal",   name: "Cereal",      category: "Food Cupboard",        qty: 1, unit: "1 box",    by: "Shariq", picked: false, img: "cereal" }
  };
  Object.assign(items, IDLE_ITEMS);
  for (const p of Object.values(IDLE_ITEMS)) {
    if (!ASSETS[p.img]) ASSETS[p.img] = ASSETS[p.category === "Fresh Fruit & Veg" ? "avocados" : "oat"];
  }
  const IDLE_ORDER = ["oat", "milk", "yogurt", "cheddar", "butter", "sourcream", "egg", "eggwhites", "avocado", "banana", "tomato", "spinach", "apples", "carrots", "bread", "bagels", "penne", "rice", "oliveoil", "cereal"];
  const IDLE_BY_LAURA = ["oat", "yogurt", "banana", "spinach"];
  const CATEGORY_IDS = { "Dairy": "dairy", "Eggs": "eggs", "Fresh Fruit & Veg": "fruit", "Breads & Baked Goods": "bread", "Food Cupboard": "cupboard" };

  /* Same markup as the prototype's listHTML; only the row source changes. */
  listHTML = function ({ watch = false, active = true, context = "", notice = false, includeOat = false, idle = false, collapsed = false, confirmed = false } = {}) {
    let rows = idle ? IDLE_ORDER.map(id => IDLE_BY_LAURA.includes(id) ? { ...items[id], by: "Laura" } : items[id]) : LIVE_ORDER.map(id => items[id]);
    if (includeOat && !idle) rows.splice(1, 0, { ...items.oat, by: firstName || "Laura" });
    if (extra.length) {
      for (const p of extra) { const at = rows.findIndex(i => i.id === p.id); if (at >= 0) rows[at] = { ...rows[at], ...p }; else rows.push(p); }
    }
    let out = '<div class="shopping-list' + (watch ? ' is-watch' : '') + '">';
    if (notice) out += '<div class="addition-notice"><div><div class="addition-notice__title">' + esc((firstName || "Laura") + " added " + noticeItem.toLowerCase()) + '</div><div class="addition-notice__category">' + esc((extra.find(p => p.name === noticeItem) || items.oat).category) + '</div></div><button class="text-action" type="button" data-action="show-addition">Show</button></div>';
    if (context) out += '<div class="shopping-context">' + esc(context) + '</div>';
    for (const category of categoryOrder) {
      const group = rows.filter(p => p.category === category); if (!group.length) continue;
      const id = CATEGORY_IDS[category];
      out += '<section class="category" aria-labelledby="' + id + '-heading"><h2 class="category__heading" id="' + id + '-heading">' + esc(category) + '</h2><ul class="category__items">' + group.map(p => itemRow(p, watch, active)).join("") + '</ul></section>';
    }
    if (confirmed) out += '<div class="idle-confirm">Added to the household list</div>';
    return out + '</div>';
  };

  /* State 20 reads "9 of 13": show the ninth pickup in the rows too. */
  const baseLiveList = liveList;
  liveList = function (id) {
    if (id !== "20" || Object.hasOwn(picked, "cheddar")) return baseLiveList(id);
    picked.cheddar = true;
    try { return baseLiveList(id); } finally { delete picked.cheddar; }
  };

  /* Collapsed states are real scroll positions: 05 rests at Eggs, 07 at Fresh Fruit & Veg (or the
     nearest row boundary the list can reach), so rows sit under the header bar. */
  const DEMO_SCROLL_TARGET = { "05": "eggs-heading", "07": "fruit-heading" };
  const demoScroll = () => {
    const targetId = DEMO_SCROLL_TARGET[route]; if (!targetId) return;
    const list = canvas.querySelector(".shopping-list"), heading = canvas.querySelector("#" + targetId);
    if (!list || !heading) return;
    const bar = canvas.querySelector(".live-header .progress-track") || canvas.querySelector(".live-header");
    const edge = bar ? bar.getBoundingClientRect().bottom : list.getBoundingClientRect().top;
    const gap = Number(window.LG_DEMO_SCROLL_GAP ?? 12);
    const max = list.scrollHeight - list.clientHeight;
    const want = el => list.scrollTop + el.getBoundingClientRect().top - edge - gap;
    let top = want(heading.closest("section") || heading);
    if (top > max) {
      const reachable = [...list.querySelectorAll("section.category, li.product-row")].map(want).filter(v => v <= max);
      top = reachable.length ? Math.max(...reachable) : max;
    }
    list.scrollTop = Math.max(0, top);
  };
  /* During a trip the rows look the same on both phones: the at-home view shows the shopper's ticks
     (read-only) and "×qty" in the text line, instead of a quantity number in a circle.
     The idle household list (no trip) keeps its quantity badge. */
  const baseItemRow = itemRow;
  itemRow = function (p, watch, active) {
    if (!(watch && active)) return baseItemRow(p, watch, active);
    const isPicked = Object.hasOwn(picked, p.id) ? picked[p.id] : p.picked;
    const meta = "×" + p.qty + " · " + (p.unit ? p.unit + " · " : "") + "by " + p.by;
    const control = '<span class="pickup pickup--static ' + (isPicked ? "pickup--picked" : "") + '" role="img" aria-label="' + esc(p.name + (isPicked ? " picked up" : " not picked up")) + '"><span class="pickup__circle">' + (isPicked ? '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="m4 10 4 4 8-10"/></svg>' : '') + '</span></span>';
    return '<li class="product-row ' + (isPicked ? "product-row--picked" : "") + '" data-product="' + p.id + '"><img class="product-row__image" src="' + ASSETS[p.img] + '" alt=""><div class="product-row__details"><div class="product-row__name">' + esc(p.name) + '</div><div class="product-row__meta">' + esc(meta) + '</div>' + (isPicked ? '<div class="product-row__picked-by">Picked by Shariq</div>' : '') + '</div>' + control + '</li>';
  };

  /* Coupon (15, 16, 17): a round seal being clipped out. A scalloped lime seal carries "$3 off",
     a dashed cut line runs around it with scissors travelling along the line, and the heading and
     caption sit as plain type next to it, the way an iOS intro screen is laid out. Same words as before.
     Styled in coupon.css. */
  const SEAL_PATH = (function () {
    const N = 18, R = 104, A = 3.6, pts = [];
    for (let k = 0; k < 216; k++) {
      const t = k / 216 * Math.PI * 2, r = R + A * Math.cos(N * t);
      pts.push((r * Math.cos(t)).toFixed(1) + " " + (r * Math.sin(t)).toFixed(1));
    }
    return "M" + pts.join("L") + "Z";
  })();
  const SEAL_SCISSORS = '<g class="coupon-seal__scissors" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="-6.5" cy="-5.5" r="2.8"/><circle cx="-6.5" cy="5.5" r="2.8"/><path d="M-4.1-3.7 9 5.5M-4.1 3.7 9-5.5"/></g>';
  coupon = function (id) {
    const heading = id === "15" ? "Download offer" : "Your coupon";
    const description = id === "15" ? "Download Algo1 to clip your coupon." : id === "16" ? "Ready to clip" : "For " + (firstName || "Laura");
    return '<figure class="coupon-visual ' + (id === "16" ? "compact" : id === "17" ? "saved" : "") + '">' +
      '<div class="coupon-seal" role="img" aria-label="$3 off">' +
        '<svg class="coupon-seal__cut" aria-hidden="true" viewBox="-150 -150 300 300"><circle class="coupon-seal__line" r="136" fill="none"/>' +
          '<g class="coupon-seal__orbit"><g transform="translate(136 0) rotate(90)"><circle class="coupon-seal__gap" r="13"/>' + SEAL_SCISSORS + '</g></g></svg>' +
        '<svg class="coupon-seal__shape" aria-hidden="true" viewBox="-150 -150 300 300"><defs>' +
          '<linearGradient id="seal-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9F59C"/><stop offset=".5" stop-color="#A5E471"/><stop offset="1" stop-color="#7FCF4E"/></linearGradient>' +
          '<linearGradient id="seal-face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6F8D6"/></linearGradient>' +
          '<radialGradient id="seal-gloss" cx=".3" cy=".22" r=".6"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs>' +
          '<g class="coupon-seal__rim"><path d="' + SEAL_PATH + '" fill="url(#seal-rim)"/></g>' +
          '<path d="' + SEAL_PATH + '" fill="url(#seal-gloss)"/>' +
          '<circle r="83" fill="url(#seal-face)"/><circle r="83" fill="none" stroke="#FFFFFF" stroke-opacity=".9" stroke-width="1.2"/>' +
          '<circle r="75" fill="none" stroke="#006341" stroke-opacity=".16" stroke-width="1" stroke-dasharray="1.5 5" stroke-linecap="round"/></svg>' +
        '<div class="coupon-seal__shine" aria-hidden="true"></div>' +
        '<div class="coupon-seal__face" aria-hidden="true"><span class="cur">$</span><span class="num">3</span><span class="off">off</span></div>' +
        '<div class="coupon-seal__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="M6 12.5 10.5 17 18.5 7.5"/></svg></div>' +
      '</div>' +
      '<figcaption class="coupon-words"><div class="coupon-words__title">' + heading + '</div><div class="coupon-words__text">' + esc(description) + '</div></figcaption>' +
      '</figure>';
  };

  /* "Clip coupon" (17): the scissors run a lap, the cut line lets go, a tick lands on the seal,
     and only then does the screen go back to the list, as before. */
  document.addEventListener("click", function (e) {
    const b = e.target.closest && e.target.closest('[data-action="clip-coupon"]');
    if (!b || b.dataset.clipped) return;
    const fig = document.querySelector(".coupon-visual");
    if (!fig || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.stopPropagation(); e.preventDefault();
    b.dataset.clipped = "1";
    fig.classList.add("is-clipped");
    setTimeout(function () { b.click(); }, 1500);
  }, true);

  /* Shop complete (21): the same words, set as a glass medallion, the title, and a summary card
     with the two counts and the trip's progress line. Styled in complete.css. */
  complete = function () {
    return status(true) + '<div class="completion">' +
      '<div class="completion-badge"><span class="completion-ring" aria-hidden="true"></span><span class="completion-ring" aria-hidden="true"></span>' +
        '<div class="completion-icon"><svg aria-hidden="true" viewBox="0 0 48 48"><path pathLength="1" d="M12 25.5 20.5 34 36.5 15.5"/></svg></div></div>' +
      '<h1>Shop complete</h1>' +
      '<div class="completion-card">' +
        '<div class="completion-stats">' +
          '<div class="completion-stat"><span class="completion-stat__num">9</span><span class="completion-stat__label">of 13 picked up</span></div>' +
          '<div class="completion-stat"><span class="completion-stat__num">4</span><span class="completion-stat__label">items still needed</span></div>' +
        '</div>' +
        '<div class="progress-track" role="img" aria-label="9 of 13 picked up"><span class="progress-track__fill" style="width:69.23%"></span></div>' +
      '</div></div>' +
      '<div class="completion-action">' + action("Back to the household list", "back-household") + '</div>';
  };

  const baseRender = render;
  const SEARCH_PAIR = ["10", "10B"];
  let lastRoute = null, arrivedAt = -1e9;
  render = function (keepScroll = false) {
    /* Entrance motion plays once, when a screen is arrived at, never on a re-render of the same
       screen (typing a name, ticking a product). Going between the two Add item screens is not an
       arrival either: the search sheet is already up. */
    if (route !== lastRoute && !(SEARCH_PAIR.includes(route) && SEARCH_PAIR.includes(lastRoute))) arrivedAt = performance.now();
    lastRoute = route;
    const arrived = performance.now() - arrivedAt < 80;   /* a second render in the same breath (the build's own re-render on load) still counts */
    baseRender(keepScroll);
    canvas.classList.toggle("is-entering", arrived);
    /* client, 23 Dec 2026: no hint sentence in the store view, and no blurred band where there is no
       bottom button. The fade stays only behind the "Follow on Lock Screen" button. */
    canvas.querySelectorAll(".shopping-hint").forEach(el => el.remove());
    if (!keepScroll) demoScroll();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(demoScroll);

  render();
} catch (e) {
  document.title = "Demo data error: " + e.message;
}
