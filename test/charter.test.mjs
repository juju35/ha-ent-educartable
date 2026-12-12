// The visual editor follows the translations once they are in, and the card and panel buttons follow the ha-*
// charter (no filled button).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import vm from 'node:vm';
import { bundle } from '../scripts/bundle.mjs';

const card = bundle('src/educartable-card/index.js');
const panel = bundle('src/educartable-panel/index.js');

const load = () => {
  const context = {
    HTMLElement: class {
      appendChild() {}
    },
    customElements: { get: () => true, define() {} },
    window: {},
    navigator: { language: 'en' },
    document: { addEventListener() {}, removeEventListener() {}, createElement: () => ({ addEventListener() {} }) },
    console,
    Date,
    Intl,
  };
  vm.createContext(context);
  vm.runInContext(`${card}\nthis.e = { EducartableI18n, EducartableCardEditor };`, context);
  return context.e;
};

test("visual editor: schema and labels set again once the language's translations are in", () => {
  const { EducartableI18n, EducartableCardEditor } = load();
  // Until its file has loaded, a language reads the English texts (scripts/i18n-split.mjs).
  const fr = { ...EducartableI18n.fr };
  for (const k of Object.keys(fr)) delete EducartableI18n.fr[k];
  const ed = new EducartableCardEditor();
  const config = { type: 'custom:educartable-card', language: 'fr' };
  ed.setConfig(config);
  ed.hass = { states: {}, language: 'en', locale: { language: 'en' } };
  const form = ed._form;
  const [schema, label] = [form.schema, form.computeLabel];
  assert.equal(label({ name: 'language' }), EducartableI18n.en.editor_language);
  Object.assign(EducartableI18n.fr, fr);
  // The redraw the translations loader asks for once the file is in.
  ed.setConfig(config);
  assert.notEqual(form.computeLabel, label);
  assert.notEqual(form.schema, schema);
  assert.ok(JSON.stringify(form.schema).includes(JSON.stringify(fr.editor_lang_auto)));
  assert.equal(form.computeLabel({ name: 'language' }), fr.editor_language);
});

// The CSS rules of the card and the panel, as they are written in their sources.
const rules = (src) => [...src.matchAll(/(?:^|['`\n])\s*([^'`{}\n]*\.(?:act|filter|opt|kid|pf-pill|pf-acts)\b[^'`{}\n]*)\{([^}]*)\}/g)];

test('charter: no filled button — an outline on a see-through face, at rest and active, in the card and the panel', () => {
  const all = [...rules(card), ...rules(panel)];
  assert.ok(all.length > 10);
  for (const [, sel, body] of all) {
    // Hover and focus aside, the count badges on the pills and the overflow menu that holds the buttons.
    if (/:hover|:focus/.test(sel) || /\sb\s*$|badge|avatar|::(?:after|before)|\.pf-acts\s*$/.test(sel)) continue;
    const bg = body.match(/background(?:-color)?:\s*([^;]+)/);
    if (bg) assert.equal(bg[1].trim(), 'transparent', `${sel.trim()} is filled: ${bg[1]}`);
  }
  // The action of a block in the accent, the neutral one (Cancel…) with the reference outline; text buttons 18 px round.
  assert.match(card, /'\.act \{[^']*border-radius: 18px; background: transparent;' \+\s*' color: color-mix\(in srgb, ' \+ accent \+ ' 40%[^']*border: 1px solid color-mix\(in srgb, ' \+ accent \+ ' 60%, transparent\)/);
  assert.match(card, /'\.act\.ghost \{ color: var\(--primary-text-color\); border-color: color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\); \}'/);
  assert.ok(panel.includes("'.filter.on { color: color-mix(in srgb, ' + A + ' 40%, var(--primary-text-color, #212121)); border-color: color-mix(in srgb, ' + A + ' 60%, transparent); }'"));
  // 13 px text on a 14 px line: the 22 px height of the former 12 px buttons.
  assert.match(card, /'\.act \{[^']*font-size: 13px; font-weight: 500; line-height: 14px; cursor: pointer; padding: 3px 10px;/);
  // Tiles with a 10 px radius.
  for (const src of [card, panel]) for (const [, body] of src.matchAll(/'\.tile \{([^']*)'/g)) assert.match(body, /border-radius: 10px/);
});
