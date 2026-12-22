// ── the illustrated header's picture ──────────────────────────────────────────
// A nursery school's playground: the coloured school, the slide, a tree and a ball on the hills, day and night.
export function schoolRoomSvg(night) {
  const k = (day, dark) => (night ? dark : day);
  const stars = night ? `<g fill="#fff" opacity=".8">${[[222, 30, 0.6], [251, 8, 0.9], [305, 7, 0.7], [320, 24, 0.6], [338, 10, 0.9], [362, 8, 0.6], [386, 8, 0.8], [418, 10, 0.7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` : "";
  return `${stars}${night
    ? '<circle cx="236" cy="18" r="13" fill="#dfe8ff" opacity=".16"/><circle cx="236" cy="18" r="6" fill="#f1ecd2"/><circle cx="234" cy="16.5" r="1.4" fill="#d6cfae"/><circle cx="238" cy="19.6" r="1.7" fill="#d6cfae"/>'
    : '<circle cx="236" cy="18" r="14" fill="#ffd257" opacity=".28"/><circle cx="236" cy="18" r="7.5" fill="#ffb91f"/><circle cx="234" cy="16" r="3.4" fill="#ffd96a" opacity=".8"/>'}
    <g transform="translate(270 17) scale(0.7)"><g fill="${k("#fff", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g>
    <path d="M0 74Q70 62 140 68T268 56T372 58T430 52V90H0Z" fill="${k("#b2daa4", "#214250")}"/>
    <path d="M0 82Q110 74 200 76T330 70T430 73V90H0Z" fill="${k("#85c366", "#1e4536")}"/>
    <rect x="334" y="34" width="92" height="46" fill="${k("#fbd06d", "#5d4e2a")}"/>
    <path d="M328 36L352 18L376 36Z" fill="${k("#ef5b4a", "#7d3228")}"/>
    <path d="M374 36L402 14L430 36Z" fill="${k("#3f9fd8", "#28587a")}"/>
    <rect x="328" y="34" width="102" height="3" fill="${k("#fff", "#8b95a3")}"/>
    <rect x="340" y="44" width="13" height="13" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#6bb04f" stroke-width="1.6"/>
    <path d="M346.5 44V57M340 50.5H353" stroke="#6bb04f" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="388" y="44" width="13" height="13" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#8f6bd0" stroke-width="1.6"/>
    <path d="M394.5 44V57M388 50.5H401" stroke="#8f6bd0" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="408" y="44" width="13" height="13" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#ff8a5c" stroke-width="1.6"/>
    <path d="M414.5 44V57M408 50.5H421" stroke="#ff8a5c" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M362 80V54a8 8 0 0 1 16 0V80Z" fill="${k("#2fae9a", "#1f6f63")}"/>
    <circle cx="374" cy="67" r="1.2" fill="#ffd257"/>
    <circle cx="352" cy="29" r="3.5" fill="${k("#bfe2f7", "#ffd86b")}"/>
    <text x="402" y="31" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="sans-serif">abc</text>
    <path d="M268 80V44M284 80V44M268 52h16M268 60h16M268 68h16" stroke="#8b98a8" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="264" y="42" width="24" height="3" fill="#8f6bd0" rx="1"/>
    <path d="M262 42l14 -13l14 13Z" fill="#ffc531"/>
    <path d="M286 44q12 4 18 20t18 14v3q-16 0 -22 -14t-14 -18Z" fill="#ef5b4a"/>
    <g transform="translate(222 80)"><ellipse cx="0" cy="0" rx="13" ry="2" fill="#0b2239" opacity=".2"/><path d="M-1.8 0L-1.2 -17H1.2L1.8 0Z" fill="${k("#6e4027", "#4a3020")}"/><g fill="${k("#8cbf34", "#305b3d")}"><circle cx="-8" cy="-22" r="8"/><circle cx="8" cy="-21" r="8.5"/><circle cx="-4" cy="-31" r="9"/><circle cx="6" cy="-32" r="8"/><circle cx="0" cy="-24" r="9"/></g><path d="M0 -14V-28M0 -20L-5 -25M0 -22L5 -27" stroke="${k("#6e4027", "#4a3020")}" stroke-width="1.3" stroke-linecap="round"/><g fill="none" stroke="${k("#d3ea7a", "#5c8f60")}" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M-10 -34a7 7 0 0 1 5 -4.5M3 -38a6 6 0 0 1 6 0M-14 -25a6 6 0 0 1 2 -3"/></g></g>
    <circle cx="248" cy="76" r="4" fill="#ff7a90"/>
    <path d="M245 74q3 3 6 0" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
