// ── What the top bar's scenes are drawn with ──
// A drawing kit for one picture: by day or by `night`, the ids of its gradients starting with `prefix` and always the
// same for the same picture (else the page would be drawn again at every update). A scene is drawn in a 560 × 80 frame,
// its ground at y 80; every text comes from Home Assistant or the translations and is escaped here (`esc`).
import { HD_ICONS } from "./header-icons.js";

export const hdKit = (prefix, night, esc) => {
  const p = night
    ? { card: "#2b3850", edge: "#50617f", ink: "#e4ebf5", mut: "#a9b7ca", line: "#5d6f8c", paper: "#dfe4ea", wood: "#7a5a3c", wood2: "#533b26", wood3: "#94704e", metal: "#8593a9", metal2: "#5d6b82", glass: "#33507a" }
    : { card: "#fff", edge: "#c5d0dd", ink: "#2b3c54", mut: "#5b6b80", line: "#cfd8e3", paper: "#fff", wood: "#cf9a5f", wood2: "#a06e3e", wood3: "#e2b47c", metal: "#dfe5ec", metal2: "#aab6c4", glass: "#bfe3f8" };
  const TONE = { ok: "#2f9e44", warn: "#f08c00", crit: "#e03131", info: "#1c7ed6", idle: "#7b8794" };
  const BOOKS = ["#e2574c", "#3f8fe0", "#f2b03d", "#4aa564", "#8f6bd0", "#1fa3a3", "#ef7f4d", "#d6568f"];
  let count = 0;
  const uid = () => `${prefix}${count++}_`;
  const num = (v) => Number(v.toFixed(2));
  const R = (x, y, w, h, fill, rx = 0, more = "") => `<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" fill="${fill}"${rx ? ` rx="${rx}"` : ""} ${more}/>`;
  const C = (x, y, r, fill, more = "") => `<circle cx="${num(x)}" cy="${num(y)}" r="${num(r)}" fill="${fill}" ${more}/>`;
  const F = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
  const L = (d, stroke, w = 1.4, more = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const G = (x, y, s, content) => `<g transform="translate(${num(x)} ${num(y)}) scale(${s})">${content}</g>`;
  const A = (cls, content) => `<g class="hd-${cls}">${content}</g>`;
  // The width of a text in em, near enough to fit a label
  const width = (s) => [...String(s)].reduce((a, c) => a + (/[ilj.,' :1·|]/.test(c) ? 0.3 : /[mwMW%@]/.test(c) ? 0.88 : /[A-Z0-9À-ÞА-ЯΑ-Ω]/.test(c) ? 0.64 : c > "\u2e7f" ? 1 : 0.57), 0);
  // A text cut with an ellipsis where it cannot be squeezed into `max`
  const fit = (s, size, max) => {
    const chars = [...String(s ?? "")];
    if (!max || width(s) * size * 0.8 <= max) return String(s ?? "");
    while (chars.length > 1 && (width(chars.join("")) + 0.8) * size * 0.85 > max) chars.pop();
    return `${chars.join("").trimEnd()}…`;
  };
  // A text (escaped here): `max` its room, `anchor` where it starts from
  const TL = (x, y, size, fill, text, max = 0, anchor = "", more = "") => {
    const s = fit(text, size, max);
    const squeeze = max && width(s) * size > max ? ` textLength="${num(max)}" lengthAdjust="spacingAndGlyphs"` : "";
    return `<text x="${num(x)}" y="${num(y)}" font-size="${size}" font-weight="700" fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ""}${squeeze} ${more}>${esc(s)}</text>`;
  };
  const T = (x, y, size, fill, text, max = 0, more = "") => TL(x, y, size, fill, text, max, "middle", more);
  const I = (name, x, y, size, fill, more = "") => `<path transform="translate(${num(x - size / 2)} ${num(y - size / 2)}) scale(${num(size / 24)})" d="${HD_ICONS[name]}" fill="${fill}" ${more}/>`;
  const gradient = (a, b) => {
    const u = uid();
    return [`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`, `url(#${u})`];
  };
  const glow = (x, y, rx, ry, color, o = 0.5) => {
    const u = uid();
    return `<defs><radialGradient id="${u}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${u})"/>`;
  };
  const shade = (x, y, rx) => `<ellipse cx="${num(x)}" cy="${y}" rx="${num(rx)}" ry="1.8" fill="#0b1d33" opacity=".2"/>`;
  // A block with its light on top and its shade on the right
  const box = (x, y, w, h, fill, rx = 2, more = "") => R(x, y, w, h, fill, rx, more) + R(x + w * 0.82, y, w * 0.18, h, "#000", Math.min(rx, w * 0.09), 'opacity=".1"') + R(x + 1, y + 0.6, w - 2, 1.4, "#fff", 0.7, 'opacity=".35"');
  const card = (x, y, w, h, rx = 5) => R(x + 1, y + 2, w, h, "#0b1d33", rx, 'opacity=".15"') + R(x, y, w, h, p.card, rx, `stroke="${p.edge}"`);
  // A round check, exclamation mark or cross, or a short text
  const mark = (x, y, tone, text = "", r = 7) => {
    const sign = tone === "ok" ? "M-3 .2l2.2 2.3l4.2 -4.8" : tone === "crit" ? "M-2.7 -2.7l5.4 5.4M2.7 -2.7l-5.4 5.4" : "M0 -3.6V.8M0 3.5v.1";
    return `<g transform="translate(${num(x)} ${num(y)})"><g class="${tone === "ok" ? "" : "hd-pulse"}">${C(0, 0, r + 1.6, "#fff")}${C(0, 0, r, TONE[tone])}${text ? T(0, r * 0.42, num(r * 1.2), "#fff", text, r * 1.7) : L(sign, "#fff", 1.9)}</g></g>`;
  };
  const book = (x, y, w, h, color) => `${R(x, y - h, w, h, color, 1)}${R(x, y - h * 0.84, w, 1.6, "#fff", 0, 'opacity=".65"')}${R(x, y - h * 0.22, w, 1.6, "#fff", 0, 'opacity=".65"')}${R(x + w * 0.72, y - h, w * 0.28, h, "#000", 1, 'opacity=".14"')}`;
  const flat = (x, y, w, h, color) => R(x, y - h, w, h, color, 1.2) + R(x + 2, y - h + 1.2, w - 6, 0.9, "#fff", 0, 'opacity=".5"') + R(x + w - 5, y - h + 0.8, 5, h - 1.6, "#fff", 0.5, 'opacity=".85"');
  // A person, 38 high at the scale 1, standing on `y` (`sit`: sitting, the feet 6 above it)
  const kid = (x, y, s, o = {}) => {
    const { skin = "#f2c39b", hair = "#5b3a22", top = "#e5574f", leg = "#33486b", bag: pack, long, wave, sit } = o;
    const legs = sit
      ? L("M-3 -13V-8M3 -13V-8", leg, 5.6) + L("M-4 -6.5h2M2 -6.5h2", "#22303f", 3)
      : `<ellipse rx="8" ry="1.6" fill="#0b1d33" opacity=".22"/>${L("M-2.6 -13V-1.5M2.6 -13V-1.5", leg, 4)}${L("M-3 -1h-1.6M3 -1h1.6", "#22303f", 2.4)}`;
    const arm = wave ? L("M5 -23Q10 -26 10.5 -33", top, 3.2) + C(10.6, -34.5, 1.9, skin) : L("M5.3 -22.5Q8 -18 7.4 -14", top, 3.2) + C(7.3, -12.6, 1.8, skin);
    return G(x, y, s, `${legs}${pack ? R(-8.5, -25, 5.5, 12, pack, 2) : ""}${F("M-6 -13Q-6.5 -26 0 -26Q6.5 -26 6 -13Z", top)}${arm}${L("M-5.3 -22.5Q-8 -18 -7.4 -14", top, 3.2)}${C(-7.3, -12.6, 1.8, skin)}${long ? F("M-7 -32Q-8 -22 -5 -21H5Q8 -22 7 -32Z", hair) : ""}${C(0, -31.5, 6, skin)}${F("M-6.3 -31Q-7 -39 0 -39Q7 -39 6.3 -31Q4 -35 -1 -35Q-5 -35 -6.3 -31Z", hair)}${C(-2.1, -31, 0.8, "#22303f")}${C(2.1, -31, 0.8, "#22303f")}${L("M-1.8 -28.6q1.8 1.5 3.6 0", "#a5553b", 0.9)}`);
  };
  const KIDS = [{ top: "#e5574f", bag: "#2f80ed" }, { top: "#f2b03d", hair: "#2b2320", skin: "#a8714b", bag: "#4aa564", long: 1 }, { top: "#3f8fe0", hair: "#d9a441", bag: "#e5574f" }];
  const table = (x, y, w, h = 4, legs = true) => (legs ? R(x + 6, y, 4, 80 - y, p.wood2) + R(x + w - 10, y, 4, 80 - y, p.wood2) : "") + box(x, y, w, h, p.wood, 1.5);
  // A clock telling `at` (hours and minutes)
  const clock = (x, y, r, at, color = "#33445c") => {
    const hand = (deg, l) => `M${x} ${y}L${num(x + Math.cos((deg * Math.PI) / 180) * l)} ${num(y + Math.sin((deg * Math.PI) / 180) * l)}`;
    const [h, m] = at;
    return `${C(x, y + 1, r + 1, "#0b1d33", 'opacity=".2"')}${C(x, y, r, p.paper, `stroke="${color}" stroke-width="${num(r * 0.17)}"`)}${[0, 90, 180, 270].map((d) => C(x + Math.cos((d * Math.PI) / 180) * r * 0.7, y + Math.sin((d * Math.PI) / 180) * r * 0.7, r * 0.07, "#33445c")).join("")}${L(hand((h % 12) * 30 + m / 2 - 90, r * 0.42), "#22303f", num(r * 0.15))}${L(hand(m * 6 - 90, r * 0.62), "#22303f", num(r * 0.11))}${C(x, y, r * 0.1, "#e5484d")}`;
  };
  const pencil = (x, y, len, color, rot = 0, w = 7) => `<g transform="translate(${num(x)} ${num(y)}) rotate(${rot})">${R(-w / 2, -len, w, len, color)}${R(w * 0.14, -len, w * 0.36, len, "#000", 0, 'opacity=".13"')}${R(-w * 0.36, -len, w * 0.2, len, "#fff", 0, 'opacity=".3"')}${F(`M${-w / 2} ${num(-len)}L0 ${num(-len - w * 1.5)}L${w / 2} ${num(-len)}Z`, "#f3d3a4")}${F(`M${num(-w * 0.16)} ${num(-len - w)}L0 ${num(-len - w * 1.5)}L${num(w * 0.16)} ${num(-len - w)}Z`, color)}</g>`;
  const sheet = (x, y, w, h, lines = 3, color = "#9db4d6") => R(x + 1, y + 1.6, w, h, "#0b1d33", 1.5, 'opacity=".18"') + R(x, y, w, h, p.paper, 1.5, 'stroke="#aebccd" stroke-width=".7"') + Array.from({ length: lines }, (_, i) => L(`M${x + 4} ${num(y + ((i + 1) * h) / (lines + 1))}h${num((w - 8) * (i % 3 === 2 ? 0.6 : 1))}`, color, 1.4)).join("");
  const bag = (x, y, s, color, dark) => G(x, y, s, `${shade(0, 0, 17)}${L("M-6 -35q0 -7 6 -7t6 7", dark, 3)}${R(-15, -36, 30, 36, color, 9)}${R(-15, -10, 30, 10, "#000", 5, 'opacity=".1"')}${R(-11, -18, 22, 14, dark, 3)}${L("M-11 -13H11", "#fff", 1, 'opacity=".5"')}${R(-2.5, -15, 5, 5, "#ffd257", 1)}${L("M-9 -31q0 -2 3 -2.5", "#fff", 1.6, 'opacity=".5"')}`);
  const toggle = (x, y, on, w = 24) => R(x, y - w * 0.27, w, w * 0.54, on ? "#2f9e44" : p.metal2, num(w * 0.27)) + C(on ? x + w * 0.73 : x + w * 0.27, y, w * 0.2, "#fff");
  const sun = (x, y, r = 7.5) => glow(x, y, r * 3, r * 3, "#ffdf70", 0.6) + C(x, y, r, "#ffb91f") + C(x - r * 0.25, y - r * 0.25, r * 0.5, "#ffd96a", 'opacity=".8"');
  const moon = (x, y, r = 6.5) => glow(x, y, r * 3, r * 3, "#dfe8ff", 0.4) + C(x, y, r, "#f1ecd2") + `<g fill="#d6cfae" opacity=".8">${C(x - r * 0.3, y - r * 0.23, r * 0.24, "")}${C(x + r * 0.34, y + r * 0.22, r * 0.3, "")}</g>`.replaceAll(' fill=""', "");
  const cloud = (x, y, s) => {
    const [d, f] = gradient(night ? "#5a6f92" : "#ffffff", night ? "#36486a" : "#cfe1f2");
    return `<g transform="translate(${x} ${y}) scale(${s})">${d}<g fill="${f}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>${L("M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4", "#fff", 1.6, `opacity="${night ? 0.22 : 1}"`)}${L("M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6", night ? "#2c3c5b" : "#b7cfe6", 1.5, 'opacity=".75"')}</g>`;
  };
  // What is behind the scene over the whole width of the bar, and the ground (90 high, its line at 80)
  const backdrop = ({ pattern, floor = "wood", skirt = true, hills }) => {
    const n = night;
    const tile = (w, h, content, y = 0) => {
      const u = uid();
      return [`<defs><pattern id="${u}" y="${y}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${content}</pattern></defs>`, `url(#${u})`];
    };
    const wide = (x, y, h, fill, more = "") => `<rect x="${x}" y="${y}" width="100%" height="${h}" fill="${fill}" ${more}/>`;
    const PATTERNS = {
      stripe: [18, 80, R(0, 0, 9, 80, "#fff", 0, `opacity="${n ? 0.025 : 0.35}"`)],
      tile: [16, 16, L("M0 .5H16M.5 0V16", n ? "#000" : "#fff", 1, `opacity="${n ? 0.25 : 0.9}"`)],
      metro: [20, 12, L("M0 .5H20M0 6.5H20M5 .5V6.5M15 6.5V12.5", n ? "#000" : "#a9775c", 1, `opacity="${n ? 0.3 : 0.18}"`)],
      stone: [44, 22, L("M0 .5H44M0 11.5H44M12 .5V11.5M34 .5V11.5M22 11.5V22", n ? "#000" : "#7f8b98", 1, `opacity="${n ? 0.3 : 0.22}"`)],
      plank: [60, 13, L("M0 .5H60M24 .5V13", n ? "#000" : "#8a5a34", 1, `opacity="${n ? 0.3 : 0.16}"`)],
      dots: [14, 14, C(3, 3, 1, "#fff", `opacity="${n ? 0.09 : 0.8}"`) + C(10, 10, 1, "#fff", `opacity="${n ? 0.09 : 0.8}"`)],
    };
    const FLOORS = {
      wood: [58, n ? "#5b4130" : "#c79a6b", L("M0 5H58M30 0v5M6 5v5", n ? "#412d20" : "#a57a4e", 0.9)],
      dark: [58, n ? "#241d2b" : "#6b4a3a", L("M0 5H58M30 0v5M6 5v5", n ? "#15101b" : "#4f3529", 0.9)],
      tiles: [22, n ? "#434c58" : "#b9c6cf", L("M0 5H22M0 0v10", n ? "#323a45" : "#94a4b0", 0.8)],
      concrete: [76, n ? "#333b46" : "#98a2ad", L("M0 1v9", n ? "#272e38" : "#818c98", 0.8)],
      grass: [40, n ? "#2b5a38" : "#69b84a", R(0, 0, 20, 10, n ? "#254f31" : "#5aa83d")],
      road: [21, n ? "#2e343d" : "#6f7882", L("M0 6h12", "#fff", 1.4, `opacity="${n ? 0.5 : 0.9}"`)],
    };
    const [fw, color, drawn] = FLOORS[floor];
    const [fd, fill] = tile(fw, 10, drawn, 80);
    let out = "";
    if (pattern) {
      const [d, f] = tile(...PATTERNS[pattern]);
      out += d + wide(0, -160, 240, f);
    }
    if (hills) out += `<svg width="100%" height="80" viewBox="0 0 900 80" preserveAspectRatio="none">${F("M0 70Q90 56 190 64T380 54T560 60T900 50V81H0Z", hills[0])}${F("M0 77Q120 66 260 72T500 66T900 70V81H0Z", hills[1])}</svg>`;
    if (skirt && !hills) out += wide(0, 75, 5, n ? "#3f4a5c" : "#fff", 'opacity=".85"') + wide(0, 74.6, 0.8, "#000", 'opacity=".12"');
    return `${out}${fd}${wide(0, 80, 10, color)}${wide(0, 80, 10, fill)}${wide(0, 80, 1.3, "#fff", 'opacity=".2"')}`;
  };
  const stars = () => (night ? `<g fill="#fff" opacity=".8">${[[-210, 12], [-130, 9], [-74, 24], [6, 12], [48, 8], [94, 10], [138, 22], [180, 8], [226, 18], [268, 6], [314, 22], [350, 11], [402, 7], [452, 20], [500, 9]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${num(0.6 + (i % 3) * 0.2)}"/>`).join("")}</g>` : "");
  return { night, p, TONE, BOOKS, num, R, C, F, L, G, A, width, TL, T, I, shade, box, card, mark, book, flat, kid, KIDS, table, clock, pencil, sheet, bag, toggle, sun, moon, cloud, backdrop, stars };
};
