// New data draws the panel in place (keep-drawn.js): what shows the same is the same element, with its focus, and the
// page is the one a whole drawing gives (skipped without Chromium, but not in CI).
import assert from "node:assert/strict";
import { test } from "node:test";
import { bundle } from "../scripts/bundle.mjs";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch (err) {
  if (process.env.CI) throw err;
}
const browser = await chromium?.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}).catch((err) => {
  if (process.env.CI) throw err;
  return null;
});
test.after(() => browser?.close());

const open = async () => {
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
  await page.route("http://ha.test/**", (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
  await page.goto("http://ha.test/");
  for (const stem of ["educartable-card", "educartable-panel"]) await page.addScriptTag({ content: bundle(`src/${stem}/index.js`) });
  await page.evaluate(() => {
    const el = (window.el = document.createElement("educartable-panel"));
    window.rows = ["a", "b", "c"];
    window.asked = 0;
    // The drawing itself: a list of rows, without the data of an account
    Object.assign(window.Educartable, { accounts: () => ({ a: {} }), data: () => ({ entryId: "a", panelTabs: ["news"], unread: 0, states: [], news: [] }), hydrate: () => window.asked++ });
    Object.assign(el, { _renderHeader: () => '<button data-action="refresh">r</button>', _count: () => 0, _popup: () => "", _news: () => window.rows.map((r) => `<div class="item"><button data-id="${r}">${r}</button></div>`).join("") });
    el._tab = "news";
    document.body.append(el);
    el.hass = { states: {}, language: "en", locale: { language: "en" }, themes: {}, user: { is_admin: true }, callWS: async () => ({ admin: true, accounts: [{ entry_id: "a", title: "A", options: { notify_services: [] } }], notify_services: [] }) };
    el._render();
  });
  return page;
};

test("a row that comes first leaves the others, and the button in use, where they are", { skip: !browser && "no Chromium" }, async () => {
  const page = await open();
  const out = await page.evaluate(() => {
    const root = el.shadowRoot;
    const button = root.querySelector('[data-id="b"]');
    const [tab, refresh] = [root.querySelector(".tab.on"), root.querySelector('.hbtns [data-action="refresh"]')];
    button.focus();
    window.rows = ["new", "a", "b changed", "b", "c"];
    el._render();
    const content = root.querySelector(".content");
    const shown = content.innerHTML;
    const kept = button.isConnected && root.activeElement === button && tab.isConnected && refresh.isConnected;
    content.drawnHtml = undefined;
    el._render();
    return { kept, same: shown === content.innerHTML, rows: [...content.querySelectorAll(".item")].map((n) => n.textContent) };
  });
  assert.deepEqual(out, { kept: true, same: true, rows: ["new", "a", "b changed", "b", "c"] });
  await page.close();
});

test("a picture that could not be read is asked for again", { skip: !browser && "no Chromium" }, async () => {
  const page = await open();
  const out = await page.evaluate(() => {
    const row = el.shadowRoot.querySelector(".item");
    row.classList.add("broken");
    row.insertAdjacentHTML("beforeend", '<span class="att-error">error</span>');
    const before = window.asked;
    el._render();
    return [row.classList.contains("broken"), Boolean(row.querySelector(".att-error")), window.asked - before];
  });
  assert.deepEqual(out, [false, false, 1]);
  await page.close();
});

test("new data leaves the settings forms as they are", { skip: !browser && "no Chromium" }, async () => {
  const page = await open();
  const out = await page.evaluate(async () => {
    el._setTab("settings");
    await new Promise((r) => setTimeout(r, 50));
    const form = el.shadowRoot.querySelector("ha-form");
    el._render();
    return Boolean(form) && form.isConnected && el.shadowRoot.querySelectorAll("ha-form").length;
  });
  assert.equal(out, 1);
  await page.close();
});
