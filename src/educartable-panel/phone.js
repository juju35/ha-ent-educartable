// ── Phones: the header ──
// Home Assistant keeps a panel clear of the screen's edges (the status bar, a camera or a status capsule at the side) by
// padding around it. The header, the tabs and the folded bar are drawn up to the edges all the same, their content
// staying clear: the padding is measured on the element around the panel and handed to the styles as `--ph-t`, `--ph-r`
// and `--ph-l` (0 where there is none). With `phone_header: tall`, a panel under 600 px gets a 118 px header, the scene
// under the title and the buttons (`ph-tall` on the panel).
export const educartablePanelPhone = (host, choice) => {
  const around = host.parentElement;
  const style = around && typeof getComputedStyle === 'function' ? getComputedStyle(around) : null;
  const px = (side) => Math.max(0, Math.round(Number.parseFloat(style?.[`padding${side}`]) || 0));
  // Not laid out yet (its first render): the page's width, until the next measure
  const width = host.clientWidth || globalThis.innerWidth || 0;
  for (const [name, side] of [['t', 'Top'], ['r', 'Right'], ['l', 'Left']]) host.style?.setProperty?.(`--ph-${name}`, `${px(side)}px`);
  host.toggleAttribute?.('ph-tall', choice === 'tall' && width > 0 && width < 600);
};

/** Keeps the header measured: when the panel comes in, when the window changes, and on `_phone()` after a new setting. */
export const educartablePanelPhoneWatch = (Panel, choice) => {
  const { connectedCallback, disconnectedCallback } = Panel.prototype;
  Panel.prototype._phone = function () {
    educartablePanelPhone(this, choice(this));
  };
  Panel.prototype.connectedCallback = function (...args) {
    this._onPhone ??= () => this._phone();
    globalThis.addEventListener?.('resize', this._onPhone);
    this._phone();
    return connectedCallback?.apply(this, args);
  };
  Panel.prototype.disconnectedCallback = function (...args) {
    globalThis.removeEventListener?.('resize', this._onPhone);
    return disconnectedCallback?.apply(this, args);
  };
};

export const EDUCARTABLE_PHONE_CSS = `
  .banner { margin:calc(-1 * var(--ph-t,0px)) calc(-1 * var(--ph-r,0px)) 0 calc(-1 * var(--ph-l,0px)); }
  /* A see-through border at the sides: the row's background runs under it, no tab does. */
  .tabbar, .pf-fold { margin-inline:calc(-1 * var(--ph-l,0px)) calc(-1 * var(--ph-r,0px)); border-inline:0 solid transparent;
    border-left-width:var(--ph-l,0px); border-right-width:var(--ph-r,0px); }
  .pf-fold { padding-top:var(--ph-t,0px); }
.banner { height: calc(90px + var(--ph-t,0px)); }
.banner .htext { top: var(--ph-t,0px); left: calc(8px + var(--ph-l,0px)); }
.banner .hbtns { top: calc(var(--ph-t,0px) + 23px); right: calc(12px + var(--ph-r,0px)); }
@media (max-width: 600px) { .banner .htext { container: eo-head / inline-size; } }
/* A status capsule takes the side: the name keeps the place of the round picture */
@container eo-head (max-width: 150px) { .hinfo .logo { display: none; } }
:host([ph-tall]) .banner { height: calc(118px + var(--ph-t,0px)); }
:host([ph-tall]) .banner .htext { bottom: 60px; right: calc(var(--eo-btns) + 8px + var(--ph-r,0px)); }
:host([ph-tall]) .banner .hbtns { top: calc(var(--ph-t,0px) + 12px); }
/* The whole scene under the title and the buttons. */
:host([ph-tall]) .hd-win { display: block; right: calc(8px + var(--ph-r,0px)); left: calc(8px + var(--ph-l,0px)); width: auto; height: 54px; overflow: visible; -webkit-mask-image: none; mask-image: none; }
:host([ph-tall]) .hd-scene { left: 0; width: 100%; height: 100%; }
:host([ph-tall]) .banner[data-tab] .title-row { flex-direction: row; align-items: center; gap: 8px; }
:host([ph-tall]) .banner[data-tab]:not([data-tab="home"]) .status { display: inline-flex; }
:host([ph-tall]) .banner[data-tab] .sub { display: block; }
:host([ph-tall]) .banner[data-tab] .sub.closed { display: flex; }
:host([ph-tall]) .banner[data-tab] .name { display: block; white-space: nowrap; }
`;
