import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

for (const path of ['src/educartable-panel/panel.js', 'src/educartable-card/card.js']) {
  test(path + " shows active school closures and clears them on return", () => {
    const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
    const method = source.match(/  _schoolNotice\(\) \{[\s\S]*?\n  \}/)[0];
    let notice;
    const insert = (node) => { notice = node; };
    const root = {
      querySelector: (selector) => selector === "[data-school-notice]" ? notice : root,
      before: insert, prepend: insert,
    };
    const document = { createElement: () => ({
      style: {}, setAttribute() {}, remove() { notice = undefined; },
    }) };
    let date = "2026-12-21";
    const Date = class { toLocaleDateString() { return date; } };
    const view = runInNewContext("({" + method + "})", { document, Date });
    view.shadowRoot = root;
    const school = { state: "on", attributes: { message: "Vacances de Noël" } };
    const holiday = { state: "off", attributes: { message: "Noël" } };
    view._hass = { states: { "calendar.vacances_scolaires": school, "calendar.france": holiday } };
    view._schoolNotice();
    assert.equal(notice.textContent, "Vacances de Noël");
    holiday.state = "on";
    view._schoolNotice();
    assert.match(notice.textContent, /Jour férié · Noël/);
    school.state = holiday.state = "off";
    view._schoolNotice();
    assert.equal(notice, undefined);
    date = "2027-05-07";
    view._schoolNotice();
    assert.equal(notice.textContent, "Pont de l’Ascension");
    date = "2027-05-10";
    view._schoolNotice();
    assert.equal(notice, undefined);
    school.state = "on";
    school.attributes.message = "Pont scolaire";
    view._schoolNotice();
    assert.equal(notice.textContent, "Pont scolaire");
  });
}
