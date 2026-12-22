// ── The top bar ──
// Each tab has its own: its name (Educartable on Home), a status pill, a line about the latest item and its scene
// (header-scenes.js), all from the same data as the tab itself.
import { HD_SCENES } from "./header-scenes.js";
import { HD_ICONS } from "./header-icons.js";
import { hdKit } from "./header-kit.js";
import { EDUCARTABLE_PANEL_TABS, EDUCARTABLE_TAB_KEYS } from "./tabs.js";

// The tabs drawn on the settings scene, with their icon and colour
const HD_TABS = { homework: ["pencil", "#ff6f7f"], words: ["notebookHeart", "#e2525f"], news: ["bullhorn", "#3fb0e8"], activities: ["palette", "#6bbf4f"], documents: ["fileCertificateOutline", "#a07be0"] };

const hdMore = ({ data, d, shown, latest }) => {
  const documents = (data?.documents || []).map((x) => ({ title: x.title || "—", to_sign: Boolean(x.to_sign), child: x.child || "" })).sort((a, b) => Number(b.to_sign) - Number(a.to_sign));
  const toConsult = documents.filter((x) => x.to_sign).length;
  return {
    activities: latest("activities"),
    documents,
    toConsult,
    counts: [
      ["homework", d.todo.length, "warn"],
      ["words", d.toSign, "crit"],
      ["documents", toConsult, "info"],
    ]
      .filter(([tab]) => shown.includes(tab))
      .map(([tab, count, tone]) => ({ icon: HD_TABS[tab][0], count, tone })),
  };
};

const HD_MORE_HEADS = {
  activities: (t, d) => ({ pill: d.activities.length ? [d.activities[0].fresh ? "active" : "idle", d.activities[0].when] : ["idle", t.no_activities], line: d.activities[0]?.title || "" }),
  documents: (t, d) => ({
    pill: d.toConsult ? ["bad", `${d.toConsult} ${t.tile_documents}`] : d.documents.length ? ["ok", t.doc_all_signed] : ["idle", t.no_documents],
    line: d.documents.length ? hdJoin(d.documents[0].title, d.documents[0].child) : "",
  }),
};

const hdJoin = (...parts) => parts.filter(Boolean).join(" · ");

/** What a scene draws of the account's data: what is waiting, the latest items of each tab, the tabs shown. */
const hdFacts = (E, t, data, { shown, closure, locale }) => {
  const clock = new Date();
  // From today or yesterday: told as new
  const fresh = (raw) => {
    const day = new Date(String(raw || "").length === 10 ? `${raw}T00:00:00` : raw || Number.NaN);
    return clock - day < 86400000 + ((clock.getHours() * 60 + clock.getMinutes()) * 60000) && clock - day > -86400000;
  };
  const day = (raw) => (raw ? E.day(raw, t, locale) : "");
  const list = (key) => data?.[key] || [];
  const latest = (key) => [...list(key)].sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map((x) => ({ ...x, title: x.title || "—", when: day(x.date), fresh: fresh(x.date) }));
  const homework = [...list("homework")].sort((a, b) => String(a.date).localeCompare(String(b.date))).map((h) => ({ title: h.title || h.text || "—", due: day(h.date), done: Boolean(h.done) }));
  const words = list("words");
  const left = words.filter((w) => !w.signed);
  const word = left[0] || [...words].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
  const [next] = homework.filter((h) => !h.done);
  const d = {
    t,
    off: Boolean(data?.unavailable),
    closed: Boolean(closure),
    closure: closure?.text || "",
    clock: [clock.getHours(), clock.getMinutes()],
    today: clock.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" }),
    children: list("children").map((c) => c.first_name).filter(Boolean),
    todo: homework.filter((h) => !h.done),
    done: homework.filter((h) => h.done),
    day: next ? next.due : t.today,
    word: word && { title: word.title || word.category || "—", child: word.child || "", author: word.author || "" },
    toSign: left.length,
    news: latest("news"),
    tabs: EDUCARTABLE_PANEL_TABS.filter((tab) => HD_TABS[tab]).map((tab) => ({ icon: HD_TABS[tab][0], color: HD_TABS[tab][1], label: t[EDUCARTABLE_TAB_KEYS[tab]], on: shown.includes(tab) })),
  };
  return { ...d, ...hdMore({ data, d, shown, latest }) };
};

// What each tab's bar says: the pill (its tone and text) and the line under the title
const HD_HEADS = {
  homework: (t, d) => ({
    pill: d.todo.length ? ["warn", `${d.todo.length} ${t.tile_homework}`] : ["ok", t.no_homework],
    line: d.todo.length ? hdJoin(d.todo[0].title, d.todo[0].due) : "",
  }),
  words: (t, d) => ({ pill: d.toSign ? ["bad", `${d.toSign} ${t.tile_words}`] : ["ok", t.no_words], line: d.word ? hdJoin(d.word.title, d.word.child || d.word.author) : "" }),
  news: (t, d) => ({ pill: d.news.length ? [d.news[0].fresh ? "active" : "idle", d.news[0].when] : ["idle", t.no_news], line: d.news[0]?.title || "" }),
  ...HD_MORE_HEADS,
};

/** The picture of a tab (with its colours, on the banner), its icon, and what its bar says. */
export const hdHeader = (E, t, data, tab, night, options) => {
  const d = hdFacts(E, t, data, options);
  const { wall, back, scene, focus } = HD_SCENES[tab](hdKit(`hd-${tab}-`, night, E.esc), d);
  const [top, bottom] = night ? wall.slice(2) : wall;
  const season = tab === "home" && options.closure ? E.banner?.closure?.(options.closure.scene, night) : "";
  return {
    colors: { "--hd-top": top, "--hd-bottom": bottom, "--hd-from": `${focus[0]}px`, "--hd-span": `${focus[1]}px` },
    picture: `<svg class="hd-back" width="100%" height="90" focusable="false">${back}</svg><div class="hd-win${d.off ? " hd-off" : ""}"><svg class="hd-scene ${tab}" viewBox="0 0 560 80" preserveAspectRatio="xMaxYMax meet" focusable="false">${scene}${season ? `<g transform="translate(138 0)">${season}</g>` : ""}</svg></div>`,
    icon: HD_TABS[tab] ? HD_ICONS[HD_TABS[tab][0]] : tab === "settings" ? HD_ICONS.cog : "",
    ...(data && !d.off && HD_HEADS[tab]?.(t, d)),
  };
};

export const HD_STYLE = `
  .banner { container: hd-bar / inline-size; }
  .hd-pic { position: absolute; inset: 0; overflow: hidden; background: linear-gradient(var(--hd-top), var(--hd-bottom)); }
  .hd-back { position: absolute; left: 0; bottom: 0; width: 100%; height: 90px; overflow: visible; }
  .hd-win { position: absolute; right: calc(var(--eo-btns) + 6px + var(--ph-r, 0px)); bottom: 10px; width: min(560px, calc(100% - 480px)); height: 80px; }
  .hd-scene { position: absolute; right: 0; bottom: 0; width: 100%; height: 80px; overflow: visible; font-family: Roboto, "Segoe UI", Helvetica, Arial, sans-serif; }
  .hd-off { filter: grayscale(1); opacity: .55; }
  .banner .htext { right: calc(min(560px, 100% - 480px) + var(--eo-btns) + 16px + var(--ph-r, 0px)); }
  .banner .name { font-size: 18px; font-weight: 700; }
  .banner .logo.ok { --c: var(--success-color, #43a047); }
  .banner .status .dot { flex: none; }
  .banner .status .st { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  /* A narrow page (a phone): the part of the scene that says the most, at its full size, beside the text. */
  @container hd-bar (max-width: 800px) {
    .hd-win { width: var(--hd-span); overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 6px); mask-image: linear-gradient(90deg, transparent, #000 6px); }
    .hd-scene { right: auto; left: calc(var(--hd-from) * -1); width: 560px; }
    .banner .htext { right: calc(var(--hd-span) + var(--eo-btns) + 12px + var(--ph-r, 0px)); }
  }
  /* A phone: the result of the tab under its name, in place of the line. */
  @container hd-bar (max-width: 480px) {
    .hinfo { gap: 10px; }
    .banner .logo { width: 40px; height: 40px; margin-left: 0; }
    .banner .name { font-size: 16px; }
    .banner .title-row { flex-direction: column; align-items: flex-start; gap: 3px; }
    .banner .title-row .status { display: inline-flex; max-width: 100%; box-sizing: border-box; }
    .banner .sub { display: none; }
    .banner[data-tab="home"] .name { white-space: normal; font-size: 15px; line-height: 1.15; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; }
    .banner[data-tab="home"] .sub { display: block; }
    .banner[data-tab="home"] .sub.closed { display: flex; }
    .banner[data-tab="home"] .status { display: none; }
  }
  @container hd-bar (max-width: 340px) { .hd-win { display: none; } .banner .htext { right: calc(var(--eo-btns) + 12px); } }
  .hd-pulse { transform-box: fill-box; transform-origin: center; animation: hd-pulse 1.8s ease-in-out infinite; }
  .hd-blink { animation: hd-blink 1.6s ease-in-out infinite; }
  .hd-glow { animation: hd-glow 2.6s ease-in-out infinite; }
  .hd-float { animation: hd-float 3.4s ease-in-out infinite; }
  .hd-sway { transform-box: fill-box; transform-origin: 50% 0; animation: hd-sway 3.6s ease-in-out infinite; }
  @keyframes hd-pulse { 50% { transform: scale(1.12); } }
  @keyframes hd-blink { 50% { opacity: .3; } }
  @keyframes hd-glow { 50% { opacity: .45; } }
  @keyframes hd-float { 50% { transform: translateY(-3px); } }
  @keyframes hd-sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
  @media (prefers-reduced-motion: reduce) { .hd-pulse, .hd-blink, .hd-glow, .hd-float, .hd-sway { animation: none; } }
`;
