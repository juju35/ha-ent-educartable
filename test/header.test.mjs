// The panel's header: one picture, title result and line per tab, from the account's data (src/educartable-panel/header.js).
import assert from "node:assert/strict";
import { test } from "node:test";
import { hdHeader } from "../src/educartable-panel/header.js";
import { EDUCARTABLE_PANEL_TABS as TABS } from "../src/educartable-panel/tabs.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const E = { esc, day: (raw) => String(raw).slice(0, 10), schools: () => "Riverside", banner: { closure: (scene) => `<g class="season-${scene}"/>` } };
const t = new Proxy({}, { get: (_o, key) => String(key) });
const evil = '<img src=x onerror="1">';
const data = (title) => ({
  children: [{ first_name: title }],
  homework: [{ title, date: "2026-11-19", done: false }, { title: "Reading", date: "2026-11-16", done: true }],
  words: [{ title, child: "Alex", date: "2026-11-13", signed: false }],
  unread: 1,
  messages: [{ sender: title, subject: title, unread: true }],
  news: [{ title, author: title, date: "2026-11-12" }],
  blog: [{ title, blog: title, date: "2026-11-12" }],
  activities: [{ title, date: "2026-11-12" }],
  documents: [{ title, child: "Alex", to_sign: true }],
});
const header = (tab, d, options = {}) => hdHeader(E, t, d, tab, false, { shown: TABS, locale: "en", ...options });

test("each tab has its own picture, the same from one draw to the next", () => {
  const seen = new Set();
  for (const tab of TABS) {
    const { picture, icon } = header(tab, data("Poem"));
    assert.match(picture, new RegExp(`class="hd-scene ${tab}"`));
    assert.equal(picture, header(tab, data("Poem")).picture);
    assert.equal(Boolean(icon), tab !== "home");
    seen.add(picture);
  }
  assert.equal(seen.size, TABS.length);
});

test("the tabs say their own result, Home and Settings how fresh the data is", () => {
  assert.deepEqual(header("homework", data("Poem")).pill, ["warn", "1 tile_homework"]);
  assert.equal(header("homework", data("Poem")).line, "Poem · 2026-11-19");
  assert.deepEqual(header("words", data("Trip")).pill, ["bad", "1 tile_words"]);
  assert.deepEqual(header("words", {}).pill, ["ok", "no_words"]);
  assert.equal(header("home", data("Poem")).pill, undefined);
  assert.equal(header("settings", data("Poem")).pill, undefined);
  assert.equal(header("homework", { ...data("Poem"), unavailable: true }).pill, undefined, "the portal cannot be reached: told instead");
  assert.match(header("homework", { ...data("Poem"), unavailable: true }).picture, /hd-off/);
});

test("no value is missing or left unescaped in the pictures", () => {
  for (const tab of TABS)
    for (const night of [false, true])
      for (const d of [null, {}, data(evil), data("")]) {
        const { picture } = hdHeader(E, t, d, tab, night, { shown: TABS, locale: "en" });
        assert.doesNotMatch(picture, /undefined|NaN|\[object|\bnull\b|<img/, tab);
      }
});

test("the season's picture is on Home only", () => {
  const closure = { scene: "christmas", text: "Christmas holidays" };
  assert.match(header("home", data("Poem"), { closure }).picture, /season-christmas/);
  assert.doesNotMatch(header("homework", data("Poem"), { closure }).picture, /season-/);
});
