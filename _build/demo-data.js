/* Algo1 demo data: fuller live-trip list (requested 23 Dec 2026).
   Injected by build.py after the prototype's own script and before the design overrides.
   - Live trip list: 12 items (5 Dairy, 2 Eggs, 4 Fresh Fruit & Veg, 1 Bread), 8 picked, so the
     header's "8 of 12 picked up" matches the rows. Oat milk from Laura still arrives as item 13.
   - Collapsed states 05 / 07 keep every row and scroll the list instead of removing rows.
   - State 20 ("9 of 13") shows one more picked row so the rows match the count.
   - The idle household list (08 / 09 / 14) is unchanged.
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
  const CATEGORY_IDS = { "Dairy": "dairy", "Eggs": "eggs", "Fresh Fruit & Veg": "fruit", "Breads & Baked Goods": "bread", "Food Cupboard": "cupboard" };

  /* Same markup as the prototype's listHTML; only the row source changes. */
  listHTML = function ({ watch = false, active = true, context = "", notice = false, includeOat = false, idle = false, collapsed = false, confirmed = false } = {}) {
    let rows = idle ? [{ ...items.oat, by: "Laura" }, items.egg, items.avocado, items.bread] : LIVE_ORDER.map(id => items[id]);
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

  const baseRender = render;
  render = function (keepScroll = false) {
    baseRender(keepScroll);
    /* client, 23 Dec 2026: no hint sentence in the store view; the blurred band at the bottom stays */
    canvas.querySelectorAll(".shopping-hint").forEach(el => { el.textContent = ""; el.setAttribute("aria-hidden", "true"); });
    /* list screens with no bottom button get the same empty blurred band */
    canvas.querySelectorAll(".shopping-list").forEach(list => {
      const screen = list.closest(".algo-screen") || list.parentElement;
      if (!screen || screen.querySelector(".bottom-action, .shopping-hint, .sheet, .scrim")) return;
      const band = document.createElement("div"); band.className = "shopping-hint"; band.setAttribute("aria-hidden", "true");
      screen.appendChild(band);
    });
    if (!keepScroll) demoScroll();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(demoScroll);

  render();
} catch (e) {
  document.title = "Demo data error: " + e.message;
}
