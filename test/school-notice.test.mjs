import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/school.js", import.meta.url), "utf8");
function fixture() {
  const calls = [];
  let redraws = 0;
  let offline = false;
  let late = 0;
  class Clock extends Date {
    static now() { return Date.now() + late; }
  }
  const fetch = async (url) => {
    calls.push(url);
    if (offline) throw new Error("offline");
    const results = [{ description: "Pont de l'Ascension", population: "-", start_date: "2027-05-06T22:00:00Z", end_date: "2027-05-06T22:00:00Z" }];
    return { ok: true, json: () => url.includes("education") ? { results } : { "2027-05-06": "Ascension" } };
  };
  const resolve = runInNewContext(source.replace("export function", "function") + "\nschoolNotice", { fetch: (url) => fetch(url), AbortSignal, Date: Clock });
  const states = { "calendar.france": { state: "off" }, "calendar.school": { state: "off" } };
  const view = { _config: { school_calendar: "calendar.school", school_academy: "Rennes" },
    _hass: { states }, _render() {}, _schoolRedraw() { redraws++; } };
  const run = async (date, family = false) => {
    resolve(view, family, new Date(date + "T12:00Z"));
    await view._schoolResult.ready;
    return view._closure?.full;
  };
  return { view, states, calls, run, redraws: () => redraws, dayLaterOffline() { offline = true; late += 86400001; } };
}

test("active and inactive HA calendars override the API, including when both overlap", async () => {
  const { view, states, calls, run } = fixture();
  states["calendar.school"] = { state: "on", attributes: { message: "Vacances de Noël" } };
  states["calendar.france"] = { state: "on", attributes: { message: "Noël" } };
  assert.equal(await run("2026-12-25"), "Jour férié · Noël · Vacances de Noël");
  assert.equal(view._closure.text, "Vacances de Noël", "the subtitle names the break only");
  assert.equal(view._closure.scene, "christmas");
  states["calendar.school"].state = states["calendar.france"].state = "off";
  assert.equal(await run("2027-05-07"), undefined);
  assert.equal(calls.length, 0);
});

test("independent cached fallbacks, inclusive local dates and reopening", async () => {
  const { states, calls, run, view, redraws } = fixture();
  delete states["calendar.school"];
  states["calendar.france"].state = "unavailable";
  assert.equal(await run("2027-05-06", true), "Jour férié · Ascension");
  assert.equal(view._schoolClosedTomorrow, true);
  assert.equal(await run("2027-05-07"), "Pont de l'Ascension");
  assert.equal(view._closure.scene, "flags");
  assert.equal(redraws(), 2, "an answer that comes later redraws the header");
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

test("the picture follows the name of the closure, else the month of the break", async () => {
  const { view, states, run } = fixture();
  const scene = async (message, date) => {
    states["calendar.school"] = { state: "on", attributes: { message } };
    await run(date);
    return view._closure.scene;
  };
  assert.equal(await scene("Vacances de la Toussaint", "2026-10-20"), "autumn");
  assert.equal(await scene("Vacances d'Hiver", "2027-02-22"), "winter");
  assert.equal(await scene("Vacances de Printemps", "2027-04-20"), "spring");
  assert.equal(await scene("Vacances d'Été", "2027-07-20"), "summer");
  assert.equal(await scene("Fermeture", "2027-02-23"), "winter");
  states["calendar.school"] = { state: "off" };
  states["calendar.france"] = { state: "on", attributes: { message: "Armistice" } };
  assert.equal(await run("2026-11-11"), "Jour férié · Armistice");
  assert.equal(view._closure.scene, "flags");
});

test("open data unreachable once its answer expired: the last answer still holds", async () => {
  const { states, calls, run, dayLaterOffline } = fixture();
  delete states["calendar.school"];
  assert.equal(await run("2027-05-07"), "Pont de l'Ascension");
  dayLaterOffline();
  assert.equal(await run("2027-05-07"), "Pont de l'Ascension");
  assert.equal(calls.length, 2, "asked again");
});
