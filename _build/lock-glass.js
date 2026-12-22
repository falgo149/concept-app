/* Lock screen widget: lens refraction with colour dispersion.
   A displacement map bends the wallpaper where it passes under the widget's edge, and bends blue a
   little further than red. That difference is the coloured fringe of real glass. The centre of the
   widget is left untouched, so there is no frost and no blur.
   Chromium browsers (Chrome, Edge) apply the map as a backdrop filter. Other browsers, Safari and
   every iPhone browser included, keep the plain clear glass from lock-wallpaper.css.

   The numbers below are the client's Figma "Glass" effect settings. Change them here.
   The effect can be switched off and on: window.setGlass(false), or from the preview page. */
(function () {
  var GLASS = {
    light: -45,        // degrees; -45 = light from the top left
    intensity: 80,     // strength of the light glint on the edge, 0 to 100
    refraction: 100,   // how hard the edge bends the wallpaper, 0 to 100
    depth: 100,        // thickness of the glass, 0 to 100
    dispersion: 56,    // colour split at the edge, 0 to 100
    frost: 0,          // blur, 0 to 100. 0 = clear
    splay: 100         // how far in from the edge the bend reaches, 0 to 100
  };

  var root = document.documentElement;
  root.style.setProperty("--lg-light-angle", (90 - GLASS.light) + "deg");
  root.style.setProperty("--lg-light", (GLASS.intensity / 100).toFixed(2));

  var chromium = !!window.chrome || !!(navigator.userAgentData && navigator.userAgentData.brands &&
    navigator.userAgentData.brands.some(function (b) { return /Chromium/i.test(b.brand); }));

  var BEZEL = Math.round(10 + 22 * GLASS.splay / 100);                                    // pt in from the edge
  var SCALE = (20 + 64 * GLASS.refraction / 100) * (0.6 + 0.4 * GLASS.depth / 100);        // strongest bend = half of this, in pt
  var SPLIT = [1 - 0.36 * GLASS.dispersion / 100, 1 - 0.18 * GLASS.dispersion / 100, 1];  // red, green, blue: blue bends most
  var BLUR = GLASS.frost * 0.12;
  var built = "";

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

  function build(w, h, r) {
    var uri = mapURL(w, h, r, Math.min(BEZEL, h / 2));
    var src = BLUR > 0 ? "frost" : "SourceGraphic";
    var keep = ["1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"];
    var passes = ["r", "g", "b"].map(function (n, i) {
      return "<feDisplacementMap in='" + src + "' in2='map' scale='" + (SCALE * SPLIT[i]).toFixed(1) + "' xChannelSelector='R' yChannelSelector='G' result='d" + n + "'/>" +
             "<feColorMatrix in='d" + n + "' type='matrix' values='" + keep[i] + "' result='" + n + "'/>";
    }).join("");
    var svg = "<svg id='lg-lens-defs' xmlns='http://www.w3.org/2000/svg' width='0' height='0' style='position:absolute' aria-hidden='true' focusable='false'><defs>" +
      "<filter id='lg-lens' color-interpolation-filters='sRGB'>" +
        (BLUR > 0 ? "<feGaussianBlur in='SourceGraphic' stdDeviation='" + BLUR.toFixed(2) + "' result='frost'/>" : "") +
        "<feImage href='" + uri + "' x='0' y='0' width='" + w + "' height='" + h + "' preserveAspectRatio='none' result='map'/>" +
        passes +
        "<feBlend in='r' in2='g' mode='screen' result='rg'/><feBlend in='rg' in2='b' mode='screen'/>" +
      "</filter></defs></svg>";
    var old = document.getElementById("lg-lens-defs");
    if (old) old.remove();
    document.body.insertAdjacentHTML("beforeend", svg);
  }

  /* The map is drawn to the widget's real size the first time the lock screen is shown. */
  function ensure() {
    var el = document.querySelector(".lock-screen .live-activity");
    if (!el) return;
    var w = el.offsetWidth, h = el.offsetHeight, r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    var key = w + "x" + h + "r" + r;
    if (!w || !h || key === built) return;
    built = key;
    build(w, h, r);
  }

  /* On by default. Off leaves plain clear glass with the light glint only. */
  window.setGlass = function (on) {
    root.classList.toggle("lg-lens-on", !!on && chromium);
  };
  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "algo1-glass") window.setGlass(!!e.data.on);
  });

  window.setGlass(true);
  if (chromium) {
    new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
    ensure();
  }
})();
