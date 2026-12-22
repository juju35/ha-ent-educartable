// ── The top bar's scenes ──
// One per tab, at the nursery school: the playground, the play mat and its puzzle, the children's lockers, the puppet
// theatre, the painting corner, the giraffe that measures and the busy board. `k` is the drawing kit (hdKit), `d` what
// the tab says (hdFacts); each gives its wall (day and night), what is behind it, its picture and the part kept on a phone.
const HD_TOYS = ["#ff6f7f", "#ffc531", "#3fb0e8", "#6bbf4f", "#a07be0", "#ff9a4a"];

const hdHome = (k, d) => {
  const { night, p, TONE, R, C, F, L, A, T, I, shade, box, card, kid, KIDS, clock, sun, moon, cloud, backdrop, stars } = k;
  const s = [night ? moon(22, 17, 7) : sun(22, 18, 9), cloud(296, 13, 0.55)];
  // The colourful school
  s.push(shade(122, 80, 90));
  [["#ffd166", "#ff6f61", "#6bbf4f"], ["#8fd3c8", "#3f9fd8", "#a07be0"], ["#ffb3c1", "#a07be0", "#ff9a4a"]].forEach(([wall, roof, frame], i) => {
    const x = 40 + i * 54;
    s.push(`<g${night ? ' style="filter:brightness(.55)"' : ""}>${box(x, 38, 54, 42, wall, 0)}${F(`M${x - 5} 39L${x + 27} ${i === 1 ? 6 : 14}L${x + 59} 39Z`, roof)}</g>`);
    if (i === 1) s.push(clock(121, 27, 7, d.clock, "#fff"), F("M107 80V60a14 14 0 0 1 28 0V80Z", night ? "#1f6f63" : "#ff9a4a"), R(119.5, 48, 2, 32, "#000", 0, 'opacity=".2"'), C(116, 65, 1.4, "#fff"), C(125, 65, 1.4, "#fff"));
    else s.push(R(x + 13, 47, 28, 21, night ? "#ffd86b" : "#bfe6f8", 3, `stroke="${frame}" stroke-width="3"`), L(`M${x + 27} 47v21M${x + 13} 57.5h28`, frame, 2), T(x + 27, 34, 10, "#fff", i ? "123" : "abc"));
  });
  // The slide, the swing
  s.push(shade(262, 80, 40), L("M228 80V38M248 80V38M228 50h20M228 60h20M228 70h20", p.metal, 3), R(224, 35, 28, 4, "#a07be0", 2), F("M220 35L238 14L256 35Z", "#ffc531"), F("M250 37q18 4 26 22t26 17v4q-22 0 -31 -17t-21 -20Z", "#ff6f61"), L("M252 39q16 5 24 21t24 17", "#fff", 1.6, 'opacity=".5"'), kid(238, 35, 0.62, { top: "#3fb0e8", hair: "#d9a441" }));
  s.push(shade(352, 80, 40), L("M318 80L330 16L342 80M364 80L376 16L388 80M328 17H378", night ? "#3f8a7d" : "#2fae9a", 3.4), A("sway", L("M344 18v38M362 18v38", p.metal, 1.6) + R(341, 55, 24, 4, "#ff9a4a", 2) + kid(353, 60, 0.9, { ...KIDS[1], bag: "", sit: true })));
  // The sandpit, and what is waiting
  if (!d.closed) {
    s.push(shade(436, 80, 40), F("M400 80L406 68H466L472 80Z", night ? "#a68a55" : "#f3d58e"), R(398, 76, 76, 5, "#ff9a4a", 2), F("M416 69l3 -15h12l3 15Z", "#ff6f61"), F("M440 70q4 -14 13 -14t13 14Z", night ? "#bb9c62" : "#e6bf6c"), L("M453 56v-9", "#a06e3e", 1.6), F("M453 47l9 3l-9 3Z", "#3fb0e8"), kid(482, 80, 1.05, KIDS[0]));
    const waiting = d.counts.filter((x) => x.count);
    s.push(card(498, 5, 56, 70, 7));
    d.counts.slice(0, 3).forEach(({ icon, count, tone }, i) => {
      const y = 18 + i * 22;
      s.push(C(512, y, 8.5, count ? TONE[tone] : TONE.ok), I(count ? icon : "checkBold", 512, y, 11, "#fff"), T(538, y + 4.8, 14, count ? p.ink : p.mut, String(count), 22));
    });
    if (waiting.length) s.push(C(553, 7, 4, "#e5383b", 'class="hd-blink" stroke="#fff" stroke-width="1.2"'));
  }
  return { wall: ["#b4e3fa", "#fff8e4", "#14233f", "#33507a"], back: stars() + backdrop({ floor: "grass", skirt: false, hills: night ? ["#1f4a3a", "#1a3f31"] : ["#c3e6a6", "#96d06c"] }), scene: s.join(""), focus: d.closed ? [510, 74] : [470, 90] };
};

const hdHomework = (k, d) => {
  const { night, p, num, R, C, F, L, G, A, TL, T, I, shade, box, card, mark, kid, pencil, sheet, backdrop } = k;
  const s = [];
  s.push(R(-6, 77, 560, 6, night ? "#2f7a6d" : "#6fd0bf", 3), Array.from({ length: 28 }, (_, i) => R(-2 + i * 20, 78.5, 10, 2, "#fff", 1, 'opacity=".5"')).join(""));
  // The letter blocks
  const cube = (x, y, z, color, t) => box(x, y - z, z, z, color, 3) + R(x + z * 0.14, y - z * 0.86, z * 0.72, z * 0.72, "#fff", 2, 'opacity=".28"') + T(x + z / 2, y - z * 0.27, num(z * 0.62), "#fff", t);
  s.push(shade(60, 78, 56), cube(8, 78, 30, HD_TOYS[0], "A"), cube(40, 78, 30, HD_TOYS[1], "B"), cube(72, 78, 30, HD_TOYS[2], "C"), cube(23, 48, 28, HD_TOYS[3], "L"), cube(54, 48, 28, HD_TOYS[4], "E"), `<g transform="rotate(9 50 20)">${cube(40, 20, 19, HD_TOYS[5], "1")}</g>`);
  // The puzzle: a piece missing for each homework left (five at most)
  const [x, y, z] = [126, 8, 21];
  const sky = night ? "#5c9fc4" : "#9fdcf7";
  const hole = night ? "#4a3a30" : "#f3e3cf";
  const art = R(0, 0, 105, 63, sky) + C(86, 13, 8, "#ffc531") + F("M0 42q26 -12 52 -4t53 -3v28H0Z", "#7ccb66") + G(34, 58, 1, `<ellipse cx="0" cy="-15" rx="16" ry="12" fill="#fff"/>${[-11, -3, 6, 12].map((q) => C(q, -22, 6, "#fff")).join("")}${C(17, -20, 6.5, "#3a3240")}${C(19, -21, 1.2, "#fff")}${L("M-8 -5v7M8 -5v7", "#3a3240", 3)}`) + G(82, 58, 1, L("M0 0v-15", "#3f9a4a", 2) + [0, 72, 144, 216, 288].map((a) => C(Math.cos((a * Math.PI) / 180) * 5, -19 + Math.sin((a * Math.PI) / 180) * 5, 4, "#ff6f7f")).join("") + C(0, -19, 3.4, "#ffc531"));
  s.push(R(x - 5, y - 4, 115, 72, p.wood, 4), R(x - 1, y, 107, 64, hole, 1), `<svg x="${x}" y="${y}" width="105" height="63" viewBox="0 0 105 63">${art}</svg>`);
  [[2, 1], [4, 0], [0, 2], [3, 2], [1, 0]].slice(0, d.todo.length).forEach(([i, j]) => {
    s.push(R(x + i * z, y + j * z, z, z, hole));
  });
  s.push(L([1, 2, 3, 4].map((i) => `M${x + i * z} ${y}v6q-5 4.5 0 9v12q5 4.5 0 9v12q-5 4.5 0 9v6`).join("") + [1, 2].map((j) => `M${x} ${y + j * z}h7q3.5 -5 7 0h14q3.5 5 7 0h14q3.5 -5 7 0h14q3.5 5 7 0h14q3.5 -5 7 0h7`).join(""), "#33445c", 0.9, 'opacity=".55"'));
  if (d.todo.length) s.push(A("float", `<g transform="rotate(-14 262 58)"><svg x="248" y="46" width="24" height="24" viewBox="42 21 21 21">${art}</svg>${R(248, 46, 24, 24, "none", 2, 'stroke="#33445c"')}${C(260, 45, 4.4, sky, 'stroke="#33445c" stroke-width=".8"')}</g>`));
  else s.push(mark(238, 14, "ok", "", 9));
  // A child drawing on the mat, the felt pens
  s.push(kid(298, 86, 1.55, { top: "#ffb03d", leg: "#3f6fc4", hair: "#2b2320", skin: "#a8714b", sit: true }), sheet(326, 64, 70, 14, 0), L("M334 73q8 -9 14 -2t14 -4M372 68l10 6", "#ff6f7f", 2.4), pencil(352, 72, 12, "#3fb0e8", 40, 5));
  s.push(shade(432, 78, 30), HD_TOYS.map((c, i) => `<g transform="rotate(${-15 + i * 6} ${416 + i * 6.5} 40)">${R(413 + i * 6.5, 14 + (i % 3) * 4, 6, 28, c, 2)}${R(413 + i * 6.5, 11 + (i % 3) * 4, 6, 8, "#fff", 2, 'opacity=".45"')}</g>`).join(""), F("M408 40h48l-5 38h-38Z", night ? "#8f6bd0" : "#b79af0"), R(406, 38, 52, 5, "#7b57c4", 2), I("star", 432, 60, 17, "#fff", 'opacity=".85"'));
  // What to do and for when
  s.push(card(470, 5, 86, 66, 8));
  const rows = [...d.todo, ...d.done].slice(0, 2);
  rows.forEach((h, i) => {
    const q = 22 + i * 31;
    s.push(R(476, q - 10, 21, 21, h.done ? "#2f9e44" : HD_TOYS[i * 2 + 1], 5), I(h.done ? "checkBold" : i ? "puzzle" : "pencil", 486.5, q + 0.5, 14, "#fff"), TL(501, q - 1, 9, p.ink, h.title, 51), TL(501, q + 9.5, 8, h.done ? (night ? "#6fdc93" : "#1e7a45") : night ? "#f5b451" : "#955600", h.due, 51));
  });
  if (!rows.length) s.push(I("checkBold", 513, 38, 30, "#2f9e44"));
  return { wall: ["#fff1f4", "#ffd9e2", "#3a2433", "#271723"], back: backdrop({ pattern: "dots" }), scene: s.join(""), focus: [470, 88] };
};

const hdWords = (k, d) => {
  const { night, p, BOOKS, R, C, F, L, G, TL, T, I, shade, box, mark, flat, bag, backdrop } = k;
  const s = [];
  // The lockers, each with its animal and the slippers: the children of the family have their first name on theirs
  s.push(shade(166, 80, 168), box(0, 6, 332, 74, p.wood, 4));
  const hollow = night ? "#2f2419" : "#8a5d38";
  ["rabbit", "turtle", "snail", "bee", "owl", "ladybug"].forEach((animal, i) => {
    const x = 6 + i * 54;
    const c = HD_TOYS[i];
    const name = d.children[(i + 4) % 6];
    s.push(R(x, 24, 50, 27, hollow, 2), R(x, 54, 50, 23, hollow, 2), R(x, 9, 50, 12, c, 3), I(animal, name ? x + 9 : x + 25, 15, 11, "#fff"), name ? TL(x + 17, 18.7, 8.6, "#fff", name, 30) : "");
    s.push(F(`M${x + 7} 75q-1 -8 5 -8q3 4 7 4t5 4Z`, c), F(`M${x + 27} 75q-1 -8 5 -8q3 4 7 4t5 4Z`, c), C(x + 11, 69, 2, "#fff"), C(x + 31, 69, 2, "#fff"));
    s.push([bag(x + 25, 50.5, 0.62, BOOKS[i], "#22303f"), F(`M${x + 9} 51q0 -16 12 -17q3 -3 8 0q12 1 12 17Z`, c) + L(`M${x + 25} 35v16`, "#fff", 1.3), flat(x + 8, 51, 34, 6, BOOKS[i + 1]) + flat(x + 11, 45, 27, 6, BOOKS[i]) + C(x + 33, 34, 5, "#ffd9b0")][i % 3]);
  });
  // The liaison book with its heart: a sticker once signed
  s.push(shade(424, 80, 62), `<g transform="rotate(-4 424 44)">${R(358, 7, 66, 70, "#ff6f7f", 5)}${R(424, 7, 66, 70, "#ff6f7f", 5)}${R(362, 10, 61, 63, p.paper, 2)}${R(425, 10, 61, 63, p.paper, 2)}${TL(367, 23, 8.6, "#c23a4b", d.word?.title || "—", 52)}${G(392, 58, 1, `<ellipse cx="0" cy="-10" rx="15" ry="9" fill="#ffb3c1"/>${C(13, -14, 6.5, "#ffb3c1")}<ellipse cx="17" cy="-13" rx="3" ry="2.4" fill="#e57f94"/>${L("M-8 -3v6M6 -3v6", "#e57f94", 3)}${C(13, -16, 0.9, "#33445c")}`)}${L("M431 21h48M431 28h42", "#c4cfdf", 2)}${R(433, 35, 44, 32, "#fff7e8", 4, 'stroke="#e3c48b" stroke-dasharray="3 2.5"')}${d.toSign ? T(455, 54, 9, "#8a6420", d.t.sign, 38) : d.word ? I("heart", 455, 51, 25, "#ff6f7f") : ""}</g>`);
  if (d.toSign) s.push(mark(486, 12, "crit", String(d.toSign), 8));
  else if (d.word) s.push(mark(486, 12, "ok", "", 8));
  // The sheet of stickers
  s.push(`<g transform="rotate(5 526 42)">${R(501, 13, 52, 60, "#0b1d33", 4, 'opacity=".16"')}${R(500, 11, 52, 60, p.card, 4)}${["heart", "star", "emoticonHappy", "flower", "circle", "heart"].map((m, i) => (i === 0 && !d.toSign ? C(514, 24, 7.5, "none", `stroke="${p.line}" stroke-dasharray="2 2"`) : I(m, 514 + (i % 2) * 23, 24 + (i >> 1) * 18.5, 18, HD_TOYS[i]))).join("")}</g>`);
  return { wall: ["#e9f7dd", "#c8e9ae", "#26351f", "#182314"], back: backdrop({ pattern: "stripe" }), scene: s.join(""), focus: [420, 78] };
};

const hdNews = (k, d) => {
  const { night, p, num, R, C, F, L, G, A, TL, T, I, shade, box, card, kid, KIDS, moon, backdrop } = k;
  const s = [];
  const [news] = d.news;
  s.push(L("M-10 2Q100 22 178 4", p.mut, 1), Array.from({ length: 8 }, (_, i) => F(`M${4 + i * 22} ${num(7 + Math.sin(((i + 0.6) / 8) * Math.PI) * 6)}h13l-6.5 13Z`, HD_TOYS[i % 6])).join(""));
  // The children watching
  [KIDS[0], KIDS[1], KIDS[2], { top: "#6bbf4f", hair: "#8a4a24", long: true }].forEach((o, i) => {
    const x = 24 + i * 36;
    s.push(R(x - 12, 66, 24, 5, HD_TOYS[i], 2), L(`M${x - 9} 71v9M${x + 9} 71v9`, p.wood2, 2.4), kid(x, 80, 1.12, { ...o, bag: "", sit: true }));
  });
  // The puppet theatre
  s.push(shade(264, 80, 88), box(180, 46, 168, 34, night ? "#a33a44" : "#e2525f", 2), [0, 1, 2, 3, 4, 5].map((i) => I("star", 196 + i * 27, 63, 15, "#ffd257")).join(""), R(188, 8, 152, 40, night ? "#1d2f52" : "#3f6fb8"), C(300, 20, 6, "#fff3bf"), [[210, 18], [240, 14], [270, 24], [322, 32]].map(([x, y]) => C(x, y, 1.2, "#fff")).join(""), F("M188 8h26q-3 22 -26 34ZM340 8h-26q3 22 26 34Z", "#c93c48"), L("M196 9q0 14 -5 28M205 9q-1 14 -9 26M332 9q0 14 5 28M323 9q1 14 9 26", "#8f2730", 1.2), F("M176 10L264 -8L352 10V14H176Z", "#ffb03d"), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => F(`M${num(178 + i * 21.7)} 13h21.7q-10.8 14 -21.7 0Z`, i % 2 ? "#fff" : "#e2525f")).join(""));
  const puppet = (x, y, color, head) => G(x, y, 1, F("M-11 14Q-10 -4 0 -4Q10 -4 11 14Z", color) + C(0, -11, 9, head) + C(-3, -12, 1.2, "#22303f") + C(3, -12, 1.2, "#22303f") + L("M-3 -8q3 3 6 0", "#a5453b", 1.3));
  s.push(A("float", C(231, 15, 4, "#b57b4a") + C(245, 15, 4, "#b57b4a") + puppet(238, 34, "#ffc531", "#b57b4a")), puppet(284, 34, "#6bbf4f", "#ffd9b8"), F("M275 18q9 -16 18 0Z", "#a07be0"), C(284, 9, 2.4, "#fff"), box(174, 44, 180, 6, "#ffb03d", 2));
  // The poster of the latest news
  s.push(card(376, 10, 176, 64, 8), R(384, 17, 44, 50, "#26406e", 4), moon(418, 25, 3.6), I(news ? "bullhorn" : "sleep", 405, 45, 26, "#ffd257"));
  if (news) s.push(TL(436, 31, 10.8, p.ink, news.title, 108), TL(436, 44, 8.8, p.mut, news.author, 108), news.fresh ? A("pulse", R(436, 51, 58, 15, "#e5383b", 7.5) + T(465, 61.6, 8.4, "#fff", news.when, 50)) : TL(436, 60, 8.8, p.mut, news.when, 108));
  else s.push(TL(436, 45, 10, p.mut, d.t.no_news, 108));
  return { wall: ["#ffeccc", "#ffd49a", "#38281a", "#241a11"], back: backdrop({}), scene: s.join(""), focus: [214, 96] };
};

const hdActivities = (k, d) => {
  const { night, p, R, C, F, L, A, TL, I, shade, box, mark, kid, KIDS, table, pencil, backdrop } = k;
  const s = [];
  const [post, before] = d.activities;
  // The hands on the wall
  const hand = (x, y, color, r) => `<g transform="translate(${x} ${y}) rotate(${r})" opacity="${night ? 0.8 : 0.9}">${C(0, 0, 6.5, color)}${[[-6, -6, -34], [-2.4, -9.5, -10], [2, -9.6, 8], [6, -7, 26]].map(([a, b, q]) => `<ellipse cx="${a}" cy="${b}" rx="2" ry="4.6" transform="rotate(${q} ${a} ${b})" fill="${color}"/>`).join("")}<ellipse cx="8.5" cy="0" rx="4.2" ry="2.1" transform="rotate(-26 8.5 0)" fill="${color}"/></g>`;
  s.push(hand(18, 22, HD_TOYS[0], -14), hand(48, 30, HD_TOYS[2], 10), hand(78, 18, HD_TOYS[1], -4), hand(20, 56, HD_TOYS[3], 14), hand(80, 52, HD_TOYS[4], -16), hand(50, 62, HD_TOYS[5], 4));
  // The easel
  s.push(shade(154, 80, 44), L("M122 80L142 2M186 80L166 2M154 6V76", p.wood2, 4), R(106, 66, 96, 5, p.wood, 2), R(108, 8, 92, 58, "#0b1d33", 1, 'opacity=".18"'), R(107, 6, 92, 58, night ? "#e8ebef" : "#fff", 1), C(182, 18, 7, "#ffc531"), L("M182 6.5v3M193 18h-3M174 10l2 2M190 10l-2 2", "#ffc531", 2), F("M124 58V38l17 -14l17 14v20Z", "#ff6f7f"), F("M118 40l23 -19l23 19Z", "#3fb0e8"), R(136, 46, 10, 12, "#6b4a2a"), L("M110 59q12 -5 22 0t22 -1t22 1t20 -2", "#6bbf4f", 5), L("M172 57v-16", "#8a5a34", 3), C(172, 36, 8, "#6bbf4f"), A("float", pencil(196, 44, 30, "#a07be0", 48, 5)));
  s.push(kid(226, 80, 1.48, { top: "#3f8fe0", leg: "#4a5f86", hair: "#8a4a24", long: true, wave: true }), F("M217 47h18l3 21h-24Z", "#fff", 'opacity=".92"'), C(222, 56, 2.2, HD_TOYS[0]), C(229, 62, 2.4, HD_TOYS[1]), C(231, 53, 1.8, HD_TOYS[3]));
  // The paint pots
  s.push(table(256, 60, 108));
  for (let i = 0; i < 4; i++) {
    const x = 263 + i * 25;
    const c = HD_TOYS[i];
    s.push(L(`M${x + 6} 42l-4 -22M${x + 13} 42l4 -18`, p.wood3, 2.4), `<ellipse cx="${x + 1.5}" cy="18" rx="3" ry="5.5" transform="rotate(-10 ${x + 1.5} 18)" fill="${c}"/>`, box(x, 40, 20, 20, night ? "#c9d2de" : "#fff", 2), F(`M${x} 48q5 5 10 0t10 0V43H${x}Z`, c), `<ellipse cx="${x + 10}" cy="41" rx="10" ry="2.6" fill="${c}"/>`);
  }
  // The class's scrapbook: the latest posts
  s.push(shade(458, 80, 86), R(376, 9, 90, 69, "#2fae9a", 4), R(464, 9, 90, 69, "#2fae9a", 4), R(381, 12, 83, 62, p.paper, 2), R(466, 12, 83, 62, p.paper, 2), L("M465 12v62", "#9fb4c0", 2));
  const photo = (x, y, r, art) => `<g transform="rotate(${r} ${x + 17} ${y + 17})">${R(x + 1, y + 1.5, 36, 38, "#0b1d33", 1, 'opacity=".22"')}${R(x, y, 36, 38, "#fff", 1, 'stroke="#d5dce5" stroke-width=".6"')}<svg x="${x + 3}" y="${y + 3}" width="30" height="26" viewBox="0 0 30 26">${art}</svg></g>`;
  if (post) s.push(photo(386, 14, -5, R(0, 0, 30, 26, "#ffe0a8") + kid(15, 27, 0.72, KIDS[0]) + C(5, 5, 3, "#ff6f7f")), photo(424, 16, 5, R(0, 0, 30, 26, "#a9ddf6") + F("M0 18q8 -6 16 -1t14 -2v11H0Z", "#6bbf4f") + C(22, 7, 4, "#ffc531")), TL(386, 69, 8.6, "#1c7a6b", post.title, 74));
  if (before) s.push(photo(472, 14, 4, R(0, 0, 30, 26, "#d8c8f7") + C(9, 15, 6, "#ff9a4a") + C(20, 11, 6, "#3fb0e8")), L("M514 20h28M514 27h28M514 34h20", "#c0ccdc", 2.2), TL(472, 69, 8.6, "#1c7a6b", before.title, 72));
  if (!post) s.push(I("imageOutline", 422, 43, 30, "#9fb4c0"));
  if (post?.fresh) s.push(mark(548, 13, "crit", "!", 8));
  return { wall: ["#eef4ff", "#d6e3fb", "#212c46", "#161e32"], back: backdrop({ floor: "tiles" }), scene: s.join(""), focus: [104, 94] };
};

const hdDocuments = (k, d) => {
  const { night, p, R, C, F, L, TL, T, I, shade, mark, kid, KIDS, sheet, bag, backdrop } = k;
  const s = [];
  // The giraffe and the height chart
  const coat = night ? "#c99a35" : "#ffc842";
  s.push(shade(46, 80, 30), F("M30 80V54Q30 46 40 44L44 14h13l-2 34q10 4 10 14v18h-8V66H39v14Z", coat), F("M43 16q-3 -12 8 -12q14 2 21 10q0 6 -8 5L43 20Z", coat), L("M47 4v-6M54 4v-6", "#a86a2a", 2.4), C(47, -1, 2, "#a86a2a"), C(54, -1, 2, "#a86a2a"), C(55, 9, 1.7, "#22303f"), [[49, 26, 3], [51, 37, 3.4], [42, 53, 4], [54, 57, 4.4], [36, 65, 3]].map(([x, y, r]) => C(x, y, r, "#b8752c")).join(""));
  s.push(R(80, 0, 17, 80, "#fff", 1, `opacity="${night ? 0.85 : 1}"`), Array.from({ length: 13 }, (_, i) => L(`M80 ${77 - i * 6}h${i % 2 ? 5 : 9}`, "#ff6f7f", 1.4)).join(""), T(91, 61, 6.5, "#33445c", "80"), T(91, 37, 6.5, "#33445c", "100"), T(91, 13, 6.5, "#33445c", "120"), kid(118, 80, 1.3, { ...KIDS[2], bag: "" }), L("M78 29h54", "#2f9e8f", 3));
  // The report book: its reports, a star for those consulted
  s.push(shade(250, 80, 112), R(146, 6, 210, 72, "#2f9e8f", 5), R(150, 9, 100, 66, p.paper, 2), R(252, 9, 100, 66, p.paper, 2), L("M251 9v66", "#93b5bd", 2));
  for (let i = 0; i < 6; i++) {
    const x = 156 + Math.floor(i / 3) * 102;
    const y = 21 + (i % 3) * 21;
    const doc = d.documents[i];
    if (doc) s.push(C(x + 7, y, 8, HD_TOYS[i]), I("fileCertificateOutline", x + 7, y, 11, "#fff"), TL(x + 18, y + 3.3, 8.6, "#2b3c54", doc.title, 56), I(doc.to_sign ? "starOutline" : "star", x + 83, y, 13, doc.to_sign ? "#9aa8ba" : "#ffb01f"));
    else s.push(C(x + 7, y, 8, HD_TOYS[i], 'opacity=".28"'), L(`M${x + 20} ${y}h${50 + (i % 2) * 14}`, "#d3dbe6", 2.4));
  }
  // The report to consult
  const left = d.documents.find((x) => x.to_sign);
  const shown = left || d.documents[0];
  s.push(shade(410, 80, 34), `<g transform="rotate(-3 410 42)">${sheet(380, 6, 60, 70, 0)}${R(380, 6, 60, 14, HD_TOYS[4], 1.5)}${shown ? T(410, 16, 8, "#fff", shown.title, 54) : ""}${L("M387 29h46M387 36h46M387 43h30", "#c0ccdc", 2.2)}${left ? R(385, 53, 50, 15, "#e5383b", 7) + T(410, 63.6, 8.6, "#fff", d.t.sign, 44) : shown ? I("checkBold", 410, 58, 22, "#2f9e44") : ""}</g>`);
  if (d.toConsult) s.push(mark(438, 11, "crit", String(d.toConsult), 8));
  s.push(I("medal", 482, 34, 50, "#ffb01f"), I("star", 482, 44, 14, "#fff"), bag(530, 80, 1.1, "#ff6f7f", "#c23a4b"));
  return { wall: ["#e0f4fb", "#b9e4f3", "#17323f", "#0e222c"], back: backdrop({ pattern: "dots" }), scene: s.join(""), focus: [372, 76] };
};

const hdSettings = (k, d) => {
  const { night, p, R, C, A, TL, I, box, card, toggle, backdrop } = k;
  const s = [];
  // The busy board
  s.push(R(3, 5, 354, 72, "#0b1d33", 9, 'opacity=".18"'), box(0, 2, 354, 72, p.wood3, 9), R(6, 8, 342, 60, p.wood, 6, 'opacity=".45"'));
  const gear = (x, y, z, color) => A("float", I("cog", x, y, z, color) + C(x, y, z * 0.13, "#fff"));
  s.push(gear(40, 38, 54, HD_TOYS[0]), gear(84, 22, 36, HD_TOYS[2]), gear(83, 55, 34, HD_TOYS[1]));
  s.push(R(112, 14, 62, 48, HD_TOYS[3], 5), R(118, 20, 50, 36, "#fff", 3, 'opacity=".25"'), R(122, 33, 40, 7, p.metal, 3), R(146, 28, 6, 17, p.metal2, 2), C(134, 36.5, 5, "#ff9a4a"));
  s.push(R(186, 12, 40, 52, "#fff", 5, `opacity="${night ? 0.9 : 1}"`), R(194, 20, 24, 36, HD_TOYS[4], 6), R(197, 23, 18, 16, "#fff", 4), C(206, 50, 2, "#fff"), R(236, 12, 104, 52, "#fff", 6, `opacity="${night ? 0.9 : 1}"`));
  ["circle", "squareRounded", "triangle", "star", "heart", "hexagon"].forEach((m, i) => {
    s.push(I(m, 254 + (i % 3) * 34, 26 + Math.floor(i / 3) * 24, 23, HD_TOYS[[0, 2, 1, 5, 4, 3][i]]));
  });
  // The tabs shown
  s.push(card(374, 5, 178, 69, 9));
  d.tabs.slice(0, 6).forEach(({ icon, label, color, on }, i) => {
    const x = 382 + (i % 2) * 86;
    const y = 18 + (i >> 1) * 21.5;
    s.push(C(x + 7, y, 8, color), I(icon, x + 7, y, 10.5, "#fff"), TL(x + 18, y + 3.3, 8.8, p.ink, label, 39), toggle(x + 60, y, on, 20));
  });
  return { wall: ["#f4ecff", "#e0cff9", "#2d2342", "#1e172e"], back: backdrop({}), scene: s.join(""), focus: [0, 106] };
};

export const HD_SCENES = { home: hdHome, homework: hdHomework, words: hdWords, news: hdNews, activities: hdActivities, documents: hdDocuments, settings: hdSettings };
