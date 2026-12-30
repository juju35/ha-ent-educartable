// A split file (scripts/i18n-split.mjs) finds its language files from its own address. The browser's list of loaded files,
// the only other way in a module, stops at 250: on a page that has loaded more, the card stayed in English.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { after, test } from "node:test";
import vm from "node:vm";
import { splitI18n } from "../scripts/i18n-split.mjs";

const dir = mkdtempSync(`${tmpdir()}/language-address-`);
after(() => rmSync(dir, { recursive: true, force: true }));

test("the language file is fetched next to the card, on a page whose list of files does not hold it", async () => {
  const source = `const T = { en: { hi: "Hello" }, fr: { hi: "Bonjour" }, de: { hi: "Hallo" }, es: { hi: "Hola" }, it: { hi: "Ciao" } };`;
  const { code } = splitI18n(source, { stem: "some-card", version: "1.0.0", outDir: dir });
  const asked = [];
  const context = vm.createContext({
    URL,
    document: { documentElement: { lang: "fr", children: [] }, currentScript: null, querySelectorAll: () => [] },
    performance: { getEntriesByType: () => [] },
    localStorage: { getItem: () => null },
    setTimeout,
    fetchModule: (url) => {
      asked.push(url);
      return Promise.resolve({ default: {} });
    },
  });
  vm.runInContext(code.replaceAll("import(", "fetchModule("), context, {
    filename: "https://home.example/local/community/some-card/some-card.js?hacstag=1",
  });
  assert.deepEqual(asked, ["https://home.example/local/community/some-card/some-card.i18n.fr.js?v=1.0.0"]);
});
