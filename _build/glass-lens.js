/* Lens glass: refraction with colour dispersion.
   Used on the Lock Screen live card and on the header widget: "Shopping live" tall and short,
   and the idle "household" one.
   A displacement map bends whatever passes under the widget's edge, and bends blue a little
   further than red. That difference is the coloured fringe of real glass. The centre of the
   widget is left untouched, so there is no frost and no blur.
   Chromium browsers (Chrome, Edge) apply the map as a backdrop filter. Other browsers, Safari and
   every iPhone browser included, keep the plain look from the CSS.

   The numbers below are the client's Figma "Glass" effect settings. Change them here.
   The effect can be switched off and on: window.setGlass(false), or from the preview page.
   A second switch, window.setHeroLight(false), turns off the drifting light behind the header widgets. */
(function () {
  var GLASS = {
    light: -45,        // degrees; -45 = light from the top left
    intensity: 80,     // strength of the light glint on the edge, 0 to 100
    refraction: 100,   // how hard the edge bends what is behind it, 0 to 100
    depth: 100,        // thickness of the glass, 0 to 100
    dispersion: 56,    // colour split at the edge, 0 to 100
    frost: 0,          // blur, 0 to 100. 0 = clear
    splay: 100         // how far in from the edge the bend reaches, 0 to 100
  };
  var TARGETS = ".lock-screen .live-activity, .hdr-bar, .coupon-card";

  var root = document.documentElement;
  root.style.setProperty("--lg-light-angle", (90 - GLASS.light) + "deg");
  root.style.setProperty("--lg-light", (GLASS.intensity / 100).toFixed(2));

  var chromium = !!window.chrome || !!(navigator.userAgentData && navigator.userAgentData.brands &&
    navigator.userAgentData.brands.some(function (b) { return /Chromium/i.test(b.brand); }));

  var BEZEL = Math.round(10 + 22 * GLASS.splay / 100);                                    // pt in from the edge
  var SCALE = (20 + 64 * GLASS.refraction / 100) * (0.6 + 0.4 * GLASS.depth / 100);        // strongest bend = half of this, in pt
  var SPLIT = [1 - 0.36 * GLASS.dispersion / 100, 1 - 0.18 * GLASS.dispersion / 100, 1];  // red, green, blue: blue bends most
  var BLUR = GLASS.frost * 0.12;
  var built = {}, defs = null;

  /* One pixel per point. Red channel = sideways bend, green = up and down bend, 128 = no bend.
     Each pixel near the edge points inward, at right angles to the outline. The bend follows an
     outline at least as round as the bezel is deep, so it stays smooth through the corners. */
  function mapURL(w, h, r, bezel) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var ctx = c.getContext("2d"), img = ctx.createImageData(w, h), d = img.data;
    var hw = w / 2, hh = h / 2, R = Math.min(Math.max(r, bezel), hw, hh);
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var dx = x + .5 - hw, dy = y + .5 - hh;
        var qx = Math.abs(dx) - (hw - R), qy = Math.abs(dy) - (hh - R);
        var ox = 0, oy = 0, dist;                       // outward direction, signed distance to the edge
        if (qx > 0 && qy > 0) {
          var len = Math.sqrt(qx * qx + qy * qy) || 1;
          dist = len - R; ox = qx / len * (dx < 0 ? -1 : 1); oy = qy / len * (dy < 0 ? -1 : 1);
        } else if (qx > qy) { dist = qx - R; ox = dx < 0 ? -1 : 1; }
        else { dist = qy - R; oy = dy < 0 ? -1 : 1; }
        var depth = -dist, m = 0;
        if (depth < bezel) m = Math.pow(1 - Math.max(depth, 0) / bezel, 2.3);   // steep at the rim, flat inside
        var i = (y * w + x) * 4;
        d[i] = Math.round(128 - 127 * ox * m);
        d[i + 1] = Math.round(128 - 127 * oy * m);
        d[i + 2] = 128;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL("image/png");
  }

  /* One filter per widget size, made the first time that size is seen. Returns its id. */
  function lens(w, h, r) {
    var id = "lg-lens-" + w + "x" + h + "r" + Math.round(r);
    if (built[id]) return id;
    if (!defs) {
      document.body.insertAdjacentHTML("beforeend", "<svg id='lg-lens-defs' xmlns='http://www.w3.org/2000/svg' width='0' height='0' style='position:absolute' aria-hidden='true' focusable='false'><defs></defs></svg>");
      defs = document.querySelector("#lg-lens-defs defs");
    }
    var uri = mapURL(w, h, r, Math.min(BEZEL, h / 2));
    var src = BLUR > 0 ? "frost" : "SourceGraphic";
    var keep = ["1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"];
    var passes = ["r", "g", "b"].map(function (n, i) {
      return "<feDisplacementMap in='" + src + "' in2='map' scale='" + (SCALE * SPLIT[i]).toFixed(1) + "' xChannelSelector='R' yChannelSelector='G' result='d" + n + "'/>" +
             "<feColorMatrix in='d" + n + "' type='matrix' values='" + keep[i] + "' result='" + n + "'/>";
    }).join("");
    defs.insertAdjacentHTML("beforeend",
      "<filter id='" + id + "' color-interpolation-filters='sRGB'>" +
        (BLUR > 0 ? "<feGaussianBlur in='SourceGraphic' stdDeviation='" + BLUR.toFixed(2) + "' result='frost'/>" : "") +
        "<feImage href='" + uri + "' x='0' y='0' width='" + w + "' height='" + h + "' preserveAspectRatio='none' result='map'/>" +
        passes +
        "<feBlend in='r' in2='g' mode='screen' result='rg'/><feBlend in='rg' in2='b' mode='screen'/>" +
      "</filter>");
    built[id] = true;
    return id;
  }

  /* Every glass widget on screen gets the filter drawn to its own size. The CSS reads --lg-lens. */
  function ensure() {
    var els = document.querySelectorAll(TARGETS);
    for (var i = 0; i < els.length; i++) {
      var el = els[i], w = el.offsetWidth, h = el.offsetHeight;
      if (!w || !h) continue;
      var id = lens(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
      if (el.getAttribute("data-lens") !== id) {
        el.setAttribute("data-lens", id);
        el.style.setProperty("--lg-lens", "url(#" + id + ")");
      }
    }
  }

  /* On by default. Off leaves the plain look. */
  window.setGlass = function (on) {
    root.classList.toggle("lg-lens-on", !!on && chromium);
    if (on && chromium) ensure();
  };
  /* Drifting light behind the header widgets. On by default. Off leaves the plain hero colour and
     lets the list pass under the glass in full view. The Lock Screen wallpaper is not affected. */
  window.setHeroLight = function (on) {
    root.classList.toggle("lg-hero-flat", !on);
  };
  window.addEventListener("message", function (e) {
    if (!e.data) return;
    if (e.data.type === "algo1-glass") window.setGlass(!!e.data.on);
    if (e.data.type === "algo1-hero-light") window.setHeroLight(!!e.data.on);
  });

  if (chromium) new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
  window.setGlass(true);
})();
