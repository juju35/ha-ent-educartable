// ── illustrated header ────────────────────────────────────────────────────────
// A nursery school playground, then what is waiting: the envelope of the liaison book with the
// number of messages to sign, a sheet with a writing pen and the number of homework, a ticked
// sheet when everything is done, a crossed out cloud over the grey picture when the ENT cannot be reached.
// The header icon (mdi:school) takes the status colour.
import { EDUCARTABLE_ACCENT } from "./header-icon.js";
import { closureSceneSvg } from "./closure-scene.js";
import { schoolRoomSvg } from "./school-room.js";

export var EDUCARTABLE_SCHOOL_PATH = 'M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z';

// The width of an element's whole text in fractional pixels, even while it is cut with an ellipsis (0 when hidden).
export function educartableTextWidth(el) {
  if (!el?.getClientRects?.().length || typeof document.createRange !== 'function') return 0;
  var range = document.createRange();
  range.selectNodeContents(el);
  return range.getBoundingClientRect().width;
}

// Night picture: forced by illustration_theme, else Home Assistant's dark theme alone (a light theme keeps the day
// picture after sunset).
export function educartableIsNight(hass, config) {
  var theme = config?.illustration_theme;
  if (theme === 'night') return true;
  if (theme === 'day') return false;
  return !!hass?.themes?.darkMode;
}

// What the header says: `kind` picks the picture (msg | hw | done | off), `status` the icon colour.
export function educartableHeaderState(data, config) {
  if (!data || data.unavailable) return { kind: 'off', status: 'bad', unread: 0 };
  var todo = config.show_homework ? data.homework.filter((h) => !h.done).length : 0;
  var toSign = config.show_words ? data.words.filter((w) => !w.signed).length : 0;
  var kind = toSign > 0 ? 'msg' : todo > 0 ? 'hw' : 'done';
  var status = data.stale.length ? 'warn' : kind === 'done' ? 'idle' : 'active';
  return { kind: kind, status: status, unread: toSign, todo: todo };
}

// The scene, 230 × 80 (x 200 to 430), drawn from the banner's right edge; what is waiting floats clear of the header
// buttons at the top right. While school is closed (`st.closure`), a suitcase and the season's piece join the picture
// (closureSceneSvg). No ids, so that two cards on a page never share one.
export function educartableSceneSvg(st, night) {
  const paper = night ? '#e9edf3' : '#fff';
  const line = night ? '#8a94a3' : '#5b8fd0';
  const edge = night ? '#7c8696' : '#9fb4c8';
  const badge = (x, y, count) => {
    const n = count > 9 ? '9+' : String(count);
    return `<circle class="eo-dot" cx="${x}" cy="${y}" r="${n.length > 1 ? 6.4 : 5.4}" fill="#e5383b"/><text x="${x}" y="${y + 2.7}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff" font-family="sans-serif">${n}</text>`;
  };
  const sheet = `<rect x="-12" y="-10.5" width="26" height="24" rx="2" opacity=".18"/><rect x="-13" y="-12" width="26" height="24" rx="2" fill="${paper}" stroke="${edge}"/><path d="M-9 -6h17M-9 0h12M-9 6h9" stroke="${line}" stroke-width="1.2" stroke-linecap="round"/>`;
  const waiting = {
    msg: () => `<g class="eo-bob"><rect x="-17" y="-9.5" width="36" height="22" rx="3" opacity=".18"/><rect x="-18" y="-11" width="36" height="22" rx="3" fill="${paper}" stroke="${edge}"/><path d="M-15.5 -8.500L0 3.500L15.5 -8.5" stroke="#2f80ed" stroke-width="1.7" fill="none" stroke-linejoin="round"/>${badge(18, -10, st.unread)}</g>`,
    hw: () => `${sheet}<g class="eo-pen"><path d="M3 8L13 -8" stroke="#f5b400" stroke-width="3.4" stroke-linecap="round"/><path d="M1.6 10.400L3 8" stroke="#3c3c3c" stroke-width="2" stroke-linecap="round"/></g>${st.todo ? badge(13, -11, st.todo) : ''}`,
    done: () => (st.closure ? '' : `${sheet}<circle cx="11" cy="10" r="6.4" fill="#2fae54" stroke="#fff" stroke-width="1.2"/><path d="M8.2 10.200l2 2.200l3.9 -4.5" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    off: () => '<rect x="-15" y="-13" width="30" height="26" rx="6" fill="#fff" stroke="#e5383b" stroke-width="1.4"/><path d="M-8 5q-4 -1 -3 -5q1 -3 4 -3q1 -5 6 -5q5 0 6 5q4 0 4.5 3.500q0 4 -4 4.500Z" fill="#8b98a8"/><path d="M-9 -8L9 9" stroke="#e5383b" stroke-width="2.2" stroke-linecap="round"/>',
  }[st.kind]();
  const [x, y] = st.kind === 'off' ? [318, 34] : st.closure ? [352, 42] : st.kind === 'msg' ? [320, 31] : [319, 31];
  const picture = schoolRoomSvg(night) + (st.closure ? closureSceneSvg(st.closure, night) : '');
  return `<svg class="eo-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    ${st.kind === 'off' ? `<g class="eo-off">${picture}</g>` : picture}
    ${waiting ? `<g transform="translate(${x} ${y})">${waiting}</g>` : ''}</svg>`;
}

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".eo-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

// The subtitle: the children, then the school closure, which stays whole while the names are cut first.
export function educartableSubHtml(who, closure, esc) {
  if (!closure) return who ? '<div class="sub">' + esc(who) + '</div>' : '';
  return '<div class="sub closed" title="' + esc([who, closure.full].filter(Boolean).join(' · ')) + '">' + (who ? '<span class="who">' + esc(who) + ' ·</span>' : '') +
    '<span>' + (who ? ' ' : '') + esc(closure.text) + '</span></div>';
}

export var EDUCARTABLE_BANNER_STYLES = [
  '.banner { position: relative; height: 90px; overflow: hidden; margin-bottom: 10px; --eo-g: 10px; --eo-scene-w: min(200px, 56%); background: linear-gradient(90deg, #f1f8ff 0%, #e2f1fd 34%, #b9def8 70%, #9fd0f3 100%); --eo-text: #0d2a45; --eo-muted: #3b5b78; }',
  '.banner.night { background: linear-gradient(90deg, #1b2f52 0%, #15284a 36%, #0f1f3d 72%, #0a1830 100%); --eo-text: #fff; --eo-muted: rgba(255,255,255,.78); }',
  '.eo-scene { position: absolute; right: 0; bottom: var(--eo-g); width: 230px; height: 80px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); }',
  // The ENT cannot be reached: everything turns grey.
  '.eo-off { filter: grayscale(1); opacity: .55; } .banner:has(.eo-off) { background: linear-gradient(#ececec, #d8d8d8); } .banner.night:has(.eo-off) { background: linear-gradient(#3a3a3a, #4a4a4a); } .banner:has(.eo-off) .eo-ground { filter: grayscale(1); }',
  '.eo-ground { position: absolute; left: 0; right: 0; bottom: 0; height: var(--eo-g); background: repeating-linear-gradient(90deg, #5aa83d 0 22px, #6cbb4c 22px 44px); }',
  '.night .eo-ground { background: repeating-linear-gradient(90deg, #1f4a2a 0 22px, #245433 22px 44px); }',
  '.htext { position: absolute; z-index: 1; left: 12px; top: 6px; bottom: calc(var(--eo-g) + 4px); right: calc(var(--eo-scene-w) * .55); display: flex; align-items: center; gap: 10px; min-width: 0; color: var(--eo-text); }',
  '.banner .logo { position: relative; --c: #2f80ed; color: var(--c); background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 22%, transparent); }',
  '.banner.night .logo { --c: #8fbaff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }',
  '.banner .logo.idle { --c: #8a96a3; } .banner.night .logo.idle { --c: #9aa5b1; }',
  '.banner .logo.warn { --c: var(--warning-color, #ffa600); } .banner .logo.bad { --c: var(--error-color, #db4437); }',
  '.banner .titles { min-width: 0; }',
  '.banner .name { color: var(--eo-text); }',
  '.banner .sub { color: var(--eo-muted); }',
  '.banner .status.active { --c: #2f80ed; } .banner .status.idle { --c: #8a96a3; } .banner.night .status.idle { --c: #9aa5b1; }',
  '.banner .status { background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }',
  '.banner.night .status { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }',
  // The brand: the Educartable book on a white tile at the icon's bottom right.
  '.brand { position: absolute; right: -4px; bottom: -4px; width: 18px; height: 18px; border-radius: 5px; padding: 2px; box-sizing: border-box; display: grid; place-items: center;' +
    ' background: #fff; color: ' + EDUCARTABLE_ACCENT + '; box-shadow: 0 0 0 1px rgba(13,42,69,.16), 0 1px 3px rgba(13,42,69,.18); }',
  '.logo .brand svg { width: 14px; height: 14px; }',
  // The header buttons: 24 px round glass buttons on the top line, the detail button in the corner, the others at its left.
  '.hbtns { position: absolute; z-index: 2; top: 5px; right: 5px; display: flex; gap: 4px; }',
  '.hbtns .hbtn, .hbtns .detail { width: 24px; height: 24px; border-radius: 50%;' +
    ' color: #33506b; background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }',
  '.night .hbtns .hbtn, .night .hbtns .detail { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }',
  '.hbtns .hbtn:hover, .hbtns .detail:hover { background: rgba(255,255,255,.75); color: #33506b; }',
  '.night .hbtns .hbtn:hover, .night .hbtns .detail:hover { background: rgba(255,255,255,.22); color: #fff; }',
  // Two buttons or more: the text stops before them; from three, on a narrow card, the title takes the icon's room.
  '.banner:has(.hbtns > :nth-child(2)) .htext { right: max(calc(var(--eo-scene-w) * .55), 65px); }',
  '.banner:has(.hbtns > :nth-child(3)) .htext { right: max(calc(var(--eo-scene-w) * .55), 93px); }',
  '.banner:has(.hbtns > :nth-child(4)) .htext { right: 121px; }',
  '.eo-pen { animation: eo-write 1s ease-in-out infinite; }',
  '.eo-bob { animation: eo-write 2s ease-in-out infinite; }',
  '.eo-dot { animation: eo-blink 1.6s ease-in-out infinite; }',
  '@keyframes eo-write { 50% { transform: translateY(3px); } }',
  '@keyframes eo-blink { 50% { opacity: .55; } }',
  '@container (max-width: 320px) { .banner .logo { display: grid; } .eo-scene { width: 172px; height: 60px; } }',
  '@container (max-width: 240px) { .banner:has(.hbtns > :nth-child(3)) .logo { display: none; } }',
  '@container (max-width: 220px) { .eo-scene { display: none; } .htext { right: 36px; } }',
  '@media (prefers-reduced-motion: reduce) { .eo-pen, .eo-bob, .eo-dot { animation: none; } }',
].join('\n');

// The panel draws the same illustrated header as the card.
window.Educartable.banner = { scene: educartableSceneSvg, state: educartableHeaderState, closure: closureSceneSvg, isNight: educartableIsNight, styles: EDUCARTABLE_BANNER_STYLES, schoolPath: EDUCARTABLE_SCHOOL_PATH, sub: educartableSubHtml };
