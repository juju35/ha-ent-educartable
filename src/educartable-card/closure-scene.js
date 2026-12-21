// ── the illustrated header while school is closed ─────────────────────────────
// The schoolbag becomes a suitcase, with what goes with the season (`scene`, see school.js) at its right: a fir tree
// and a present (christmas), a snowman (winter), a tree in blossom (spring), a parasol (summer), autumn leaves (autumn),
// bunting (flags: a public holiday or a bridge day). With something `waiting` (messages, homework…) the caller keeps
// its books and what floats over them, and only the small piece at the far right follows the season.
// Drawn on the 200 × 80 picture, the shelf at y = 62. `shrink` scales the season's piece under the header buttons.
// The snow and the caps take their colour from the banner (--cl-snow, --cl-edge), day or night.
export function closureSceneSvg(scene, waiting, shrink) {
  const flakes = [[110, 10], [120, 22], [133, 12], [146, 26], [178, 40], [192, 34], [141, 46], [174, 30]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1 : 1.5}"/>`).join("");
  const snow = `<g fill="var(--cl-snow, #a9c3da)">${flakes}</g>`;
  const dots = (list) => list.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
  const pennants = (list) => list.map(([x, y, c]) => `<path d="M${x - 4.5} ${y}h9l-4.5 8z" fill="${c}"/>`).join("");
  // [behind the suitcase, the season's piece standing at x = 0, the small piece standing at x = 0]
  const [back, tall, small] = {
    christmas: [
      snow,
      `<rect x="-2" y="-5" width="4" height="5" fill="#7a4a24"/><path d="M0 -42l10 15h-5l9 12h-6l7 10h-30l7 -10h-6l9 -12h-5z" fill="#2e8b57"/><path d="M0 -42l5 7.5q-5 3 -10 0z" fill="#fff" stroke="var(--cl-edge, #c9d6e2)" stroke-width=".5"/>${dots([[-4, -19, 1.7, "#e5484d"], [5, -22, 1.7, "#f5b400"], [6, -9, 1.7, "#e5484d"], [-6, -9, 1.7, "#8fbaff"], [0, -13, 1.7, "#f5b400"]])}`,
      `<rect x="-7" y="-11" width="14" height="11" rx="1" fill="#e5484d"/><path d="M0 -11v11M-7 -6h14" stroke="#ffe08a" stroke-width="2"/><path d="M0 -11q-6 -6 -6 -1zM0 -11q6 -6 6 -1z" fill="#ffe08a"/>`,
    ],
    winter: [
      snow,
      `<g fill="#fff" stroke="var(--cl-edge, #c9d6e2)" stroke-width=".8"><circle cx="0" cy="-10" r="10"/><circle cx="0" cy="-25" r="7.5"/></g><path d="M-8 -18.5h16" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/><path d="M5 -18v8" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/><path d="M-7 -31h14M-4.5 -32v-7h9v7z" fill="#3c4558" stroke="#3c4558" stroke-width="1.6"/>${dots([[-2.6, -26.5, 0.9, "#333"], [2.6, -26.5, 0.9, "#333"], [0, -12, 0.9, "#333"], [0, -7, 0.9, "#333"]])}<path d="M0 -24.5l6 1.4l-6 1z" fill="#f08a24"/>`,
      `<path d="M-8 0a8 6 0 0 1 16 0z" fill="#fff" stroke="var(--cl-edge, #c9d6e2)" stroke-width=".8"/>`,
    ],
    spring: [
      "",
      `<path d="M0 0v-20M0 -12l7 -7M0 -9l-6 -6" stroke="#7a4a24" stroke-width="3" fill="none"/>${dots([[-8, -23, 9, "#f4a9c0"], [8, -23, 9, "#f7bfd0"], [0, -31, 9, "#f28fae"], [-9, -25, 1.3, "#fff"], [6, -21, 1.3, "#fff"], [1, -33, 1.3, "#fff"], [9, -27, 1.3, "#fff"], [-3, -27, 1.3, "#fff"]])}`,
      `<path d="M-4 0v-8M4 0v-6" stroke="#43a047" stroke-width="1.6"/><path d="M-7 -13l1.5 1.5l1.5 -2l1.5 2l1.5 -1.5v3a3 3 0 0 1 -6 0z" fill="#e5484d"/><path d="M1 -11l1.5 1.5l1.5 -2l1.5 2l1.5 -1.5v3a3 3 0 0 1 -6 0z" fill="#f5b400"/>`,
    ],
    summer: [
      `<circle cx="101" cy="14" r="7" fill="#f5b400"/>`,
      `<path d="M4 0L1 -32" stroke="#a9855a" stroke-width="2"/><path d="M-20 -25a22 16 -6 0 1 43 -5z" fill="#e5484d"/><path d="M-6 -26.7q2 -11 7 -14q7 3 9 12z" fill="#fff"/>`,
      `<path d="M-8 0q8 -10 16 0z" fill="#f2cf8d"/><path d="M0 -5v-8" stroke="#a9855a" stroke-width="1"/><path d="M0 -13l6 2l-6 2z" fill="#2f80ed"/>`,
    ],
    autumn: [
      "",
      `<path d="M0 0v-20M0 -12l7 -7" stroke="#7a4a24" stroke-width="3" fill="none"/>${dots([[-7, -24, 10, "#e07b2f"], [8, -24, 9, "#f5b400"], [0, -32, 9, "#cf5a2b"]])}`,
      `<path d="M-8 0q3 -6 7 0z" fill="#e07b2f"/><path d="M-2 0q4 -8 9 0z" fill="#cf5a2b"/>`,
    ],
    flags: [
      "",
      "",
      `<path d="M-4 0v-22" stroke="#a9855a" stroke-width="1.6"/><path d="M-4 -22l12 4l-12 4z" fill="#e5484d"/>`,
    ],
  }[scene] || ["", "", ""];
  const suitcase = `<g transform="translate(120 62)"><path d="M-6 -27v-6h12v6" fill="none" stroke="#7a4a24" stroke-width="2.4"/><rect x="-18" y="-27" width="36" height="25" rx="4" fill="#d98a3d"/><path d="M-10 -27v25M10 -27v25" stroke="#a8622a" stroke-width="3"/><rect x="-4" y="-18" width="9" height="7" rx="1" fill="#2f80ed"/><circle cx="-13" cy="-1.5" r="1.8" fill="#5b3a1e"/><circle cx="13" cy="-1.5" r="1.8" fill="#5b3a1e"/></g>`;
  const place = (x, body) => (body ? `<g transform="translate(${x} 62)">${body}</g>` : "");
  const bunting = `<path d="M142 34Q170 46 199 32" fill="none" stroke="#9aa3ae"/>${pennants([[149, 36.5, "#2f80ed"], [160, 39, "#f5b400"], [171, 39.5, "#e5484d"], [182, 38, "#43a047"], [193, 34.5, "#2f80ed"]])}`;
  const season = scene === "flags" ? bunting : `<g transform="translate(160 62) scale(${shrink || 1})">${tall}</g>`;
  return back + suitcase + (waiting ? place(189, small) : season + (scene === "flags" ? "" : place(187, small)));
}
