/* Liquid Glass candidate C — component overrides. Markup changes only how things are
   drawn: a drawn status bar, a CSS live dot, and the header content wrapped in a
   floating glass bar. Copy, routes, data and interactions are untouched. */
try {
  const SB_ICONS =
    '<span class="status-bar__icons">' +
    '<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
    '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M.8 4.3A10.2 10.2 0 0 1 15.2 4.3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M3.3 6.8A6.6 6.6 0 0 1 12.7 6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M5.7 9.2A3.2 3.2 0 0 1 10.3 9.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="8" cy="11" r="1.3"/></svg>' +
    '<svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="22" height="12" rx="3.8" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="2.5" y="2.5" width="18" height="8" rx="1.8"/><path d="M24.3 4.4v4.2c.9-.3 1.5-1.1 1.5-2.1s-.6-1.8-1.5-2.1z" fill-opacity=".4"/></svg>' +
    '</span>';

  status = function (light = false) {
    return '<div class="status-bar' + (light ? ' status-bar--light' : '') + '" aria-hidden="true">' + SB_ICONS + '</div>';
  };

  liveIdentity = function (text, canCollapse) {
    return '<button type="button" class="live-header__identity" ' + (canCollapse ? 'data-action="collapse"' : 'tabindex="-1" aria-disabled="true"') +
      '><span class="live-header__indicator" aria-hidden="true"></span><span>' + esc(text) + '</span></button>';
  };

  liveHeader = function ({ atStore = false, compact = false, count = 8, total = 12, withIsland = false, canCollapse = false } = {}) {
    const who = atStore ? "Shopping live" : "Shariq is shopping";
    const where = atStore ? "In shop" : "Riverside #214";
    const counttext = count + " of " + total + " picked up";
    let inner;
    if (compact && atStore) inner = '<div class="compact-header__row compact-header__store">' + liveIdentity("Live", true) + '<span class="live-header__count">' + counttext + '</span><span class="shop-location">In shop</span></div>';
    else if (compact) inner = '<div class="compact-header__row"><div class="compact-header__info">' + liveIdentity("Shariq", true) + '<span class="live-header__count">' + counttext + '</span></div>' + headerButton("add") + headerButton("offers", true) + '</div>';
    else inner = '<div class="live-header__status">' + liveIdentity(who, canCollapse) + '<span class="shop-location">' + where + '</span></div><div class="live-header__actions"><span class="live-header__count">' + counttext + '</span>' + headerButton("add") + headerButton("offers", !atStore) + '</div>';
    return '<header class="live-header ' + (compact ? "compact-header " : "") + (!atStore ? "is-observer" : "") + '">' + status() +
      (withIsland ? '<button class="dynamic-island" type="button" data-action="activity"><span></span>' + count + '/' + total + '</button>' : '') +
      '<div class="hdr-bar">' + inner + progress(count, total) + '</div></header>';
  };

  idleHeader = function () {
    return '<header class="idle-header">' + status(true) +
      '<div class="hdr-bar"><div class="idle-header__title">Shariq’s household</div><div class="idle-header__actions"><span>Shopping list</span>' + headerButton("add") + headerButton("offers", "dark") + '</div></div></header>';
  };

  lockScreen = function () {
    return '<div class="lock-screen"><div class="lock-date">Tuesday, 22 December</div><div class="lock-clock">9:41</div><button class="live-activity" type="button" data-action="return-live"><div class="activity-brand"><span class="live-header__indicator" aria-hidden="true"></span>Algo1 · LIVE</div><div class="activity-title">Shariq is shopping</div><div class="activity-count">' + followCount + ' of ' + followTotal + ' picked up</div>' + progress(followCount, followTotal) + '</button></div>';
  };

  render();
} catch (e) {
  document.title = 'LG-C ERR: ' + e.message;
}
