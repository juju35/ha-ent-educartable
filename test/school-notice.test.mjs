import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/school.js", import.meta.url), "utf8");
function fixture() {
  let notice;
  const calls = [];
  const target = { matches: () => false, prepend(node) { notice = node; } };
  const root = { querySelector: (selector) => selector === "[data-school-notice]" ? notice : target };
  const document = { createElement: () => ({
    style: {}, setAttribute() {}, remove() { notice = undefined; },
  }) };
  const fetch = async (url) => {
    calls.push(url);
    const results = [{ description: "Pont de l'Ascension", population: "-", start_date: "2027-05-06T22:00:00Z", end_date: "2027-05-06T22:00:00Z" }];
    return { ok: true, json: () => url.includes("education") ? { results } : { "2027-05-06": "Ascension" } };
  };
  const resolve = runInNewContext(source.replace("export function", "function") + "\nschoolNotice", { document, fetch, AbortSignal });
  const states = { "calendar.france": { state: "off" }, "calendar.school": { state: "off" } };
  const view = { shadowRoot: root, _config: { school_calendar: "calendar.school", school_academy: "Rennes" },
    _hass: { states }, _render() {} };
  const run = async (date, family = false) => {
    resolve(view, family, new Date(date + "T12:00Z"));
    await view._schoolResult.ready;
    return notice?.textContent;
  };
  return { view, states, calls, run };
}

test("active and inactive HA calendars override the API, including when both overlap", async () => {
  const { states, calls, run } = fixture();
  states["calendar.school"] = { state: "on", attributes: { message: "Vacances de Noël" } };
  states["calendar.france"] = { state: "on", attributes: { message: "Noël" } };
  assert.equal(await run("2026-12-25"), "Jour férié · Noël · Vacances de Noël");
  states["calendar.school"].state = states["calendar.france"].state = "off";
  assert.equal(await run("2027-05-07"), undefined);
  assert.equal(calls.length, 0);
});

test("independent cached fallbacks, inclusive local dates and reopening", async () => {
  const { states, calls, run, view } = fixture();
  delete states["calendar.school"];
  states["calendar.france"].state = "unavailable";
  assert.equal(await run("2027-05-06", true), "Jour férié · Ascension");
  assert.equal(view._schoolClosedTomorrow, true);
  assert.equal(await run("2027-05-07"), "Pont de l'Ascension");
  assert.equal(await run("2027-05-08"), undefined);
  assert.equal(calls.length, 2);
});

test("HA all-day event ends exclusively and overrides tomorrow's timetable", async () => {
  const { view, run, calls } = fixture();
  view._hass.callApi = async (_, url) => url.includes("calendar.school") ?
    [{ start: { date: "2027-05-07" }, end: { date: "2027-05-08" } }] : [];
  await run("2027-05-06", true);
  assert.equal(view._schoolClosedTomorrow, true);
  await run("2027-05-07", true);
  assert.equal(view._schoolClosedTomorrow, false);
  assert.equal(calls.length, 0);
});
