// The panel's top bar follows a switch between light and dark, alone: what is being typed under it is not redrawn.
import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { bundle } from "../scripts/bundle.mjs";

const states = [{ state: "1" }];
const context = {
  HTMLElement: class {},
  customElements: { get: () => true, define() {} },
  document: { addEventListener() {}, removeEventListener() {} },
  navigator: { language: "en" },
  URLSearchParams,
  setTimeout: () => 0,
  console,
};
context.window = {
  location: { search: "" },
  Educartable: { data: () => ({ states }), lang: () => "en", t: () => ({}), changed: (key, last) => key.some((st, i) => st !== last[i]) },
};
vm.createContext(context);
const Panel = vm.runInContext(`${bundle("src/educartable-panel/index.js")}\n;EducartablePanel`, context);

test("light / dark: the top bar alone is drawn again, on a tab and over the settings form", () => {
  for (const tab of ["home", "settings"]) {
    const drawn = [];
    const panel = Object.assign(Object.create(Panel.prototype), {
      _tab: tab,
      _lang: "en",
      _shown: ["home"],
      _root: { host: { hasAttribute: () => false } },
      _render: () => drawn.push("page"),
      _renderHeader: () => drawn.push("header"),
      classList: { toggle() {} },
    });
    const hass = (darkMode) => ({ states: {}, themes: { darkMode } });
    panel.hass = hass(false);
    drawn.length = 0;
    panel.hass = hass(false);
    assert.deepEqual(drawn, [], tab);
    panel.hass = hass(true);
    assert.deepEqual(drawn, ["header"], tab);
  }
});
