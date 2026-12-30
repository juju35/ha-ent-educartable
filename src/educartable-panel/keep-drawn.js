// ── What is drawn stays ──
// A part of the panel drawn again: only what shows something else is written, so the rest keeps its focus, its place in
// an inner list and its animations. The markup drawn before is compared with the new one, never with the page.

// What a control acts on: another machine, another action is another control, never the same one relabelled.
const educartablePanelIdentity = (el) =>
  [...el.attributes]
    .filter(({ name }) => ['id', 'name', 'type'].includes(name) || name.startsWith('data-'))
    .map(({ name, value }) => `${name}=${value}`)
    .join('|');
const educartablePanelAlike = (a, b) => a.nodeName === b.nodeName && (a.nodeType !== 1 || educartablePanelIdentity(a) === educartablePanelIdentity(b));
// A node of the page shown: the detached one has pictures not loaded.
const educartablePanelShown = (node) => document.importNode(node, true);
// The folded top bar's own nodes (fold.js), beside those drawn
const educartablePanelOwn = (node) => Boolean(node.classList?.contains('pf-sense') || node.classList?.contains('pf-fold'));

// The elements of two lists that go together, in order: [index before, index after], ending with the two lengths. First
// those that show the same, so that a row that comes first does not move the others; then, between them, those of the
// same kind (their class and what they act on) where both sides have as many.
const educartablePanelPairs = (before, after) => {
  const equal = [];
  let from = 0;
  after.forEach((node, i) => {
    if (node.nodeType !== 1) return;
    const j = before.findIndex((old, at) => at >= from && old.isEqualNode(node));
    if (j < 0) return;
    equal.push([j, i]);
    from = j + 1;
  });
  equal.push([before.length, after.length]);
  const kind = (node) => (node.nodeType === 1 ? `${node.nodeName} ${node.getAttribute('class')} ${educartablePanelIdentity(node)}` : '');
  const pairs = [];
  let [b, a] = [0, 0];
  for (const [j, i] of equal) {
    const [olds, news] = [before.slice(b, j).map(kind), after.slice(a, i).map(kind)];
    const count = (list, k) => list.filter((x) => x === k).length;
    let at = 0;
    news.forEach((k, n) => {
      const m = k ? olds.indexOf(k, at) : -1;
      if (m < 0 || count(olds, k) !== count(news, k)) return;
      pairs.push([b + m, a + n]);
      at = m + 1;
    });
    pairs.push([j, i]);
    [b, a] = [j + 1, i + 1];
  }
  return pairs;
};

const educartablePanelChildren = (live, was, next) => {
  const now = [...live.childNodes].filter((n) => !educartablePanelOwn(n));
  const [before, after] = [[...was.childNodes], [...next.childNodes]];
  // Not as it was drawn any more: written whole
  if (now.length !== before.length || now.some((n, i) => n.nodeName !== before[i].nodeName)) {
    live.replaceChildren(...after.map(educartablePanelShown));
    return;
  }
  const pairs = educartablePanelPairs(before, after);
  let [b, a] = [0, 0];
  for (const [j, i] of pairs) {
    const same = j - b === i - a && before.slice(b, j).every((old, n) => educartablePanelAlike(old, after[a + n]));
    if (same) for (let n = 0; n < j - b; n++) educartablePanelPatch(now[b + n], before[b + n], after[a + n]);
    else {
      const at = now[j] || null;
      for (const old of now.slice(b, j)) old.remove();
      for (const node of after.slice(a, i)) live.insertBefore(educartablePanelShown(node), at);
    }
    if (now[j] && after[i]) educartablePanelPatch(now[j], before[j], after[i]);
    [b, a] = [j + 1, i + 1];
  }
};

const educartablePanelPatch = (live, was, next) => {
  if (was.isEqualNode(next)) return;
  if (live.nodeType !== 1) {
    live.nodeValue = next.nodeValue;
    return;
  }
  for (const { name, value } of next.attributes) if (was.getAttribute(name) !== value && live.getAttribute(name) !== value) live.setAttribute(name, value);
  for (const { name } of was.attributes) if (!next.hasAttribute(name)) live.removeAttribute(name);
  // Only its attributes differ: what an element put in itself stays (an icon draws itself again)
  if (was.childNodes.length === next.childNodes.length && [...was.childNodes].every((n, i) => n.isEqualNode(next.childNodes[i]))) return;
  educartablePanelChildren(live, was, next);
};

// The fields show what was drawn, as after a whole drawing: a switch refused goes back, a text sent is cleared. The one
// that holds what the panel does not know (data-typed) and a file chosen are left alone.
const educartablePanelFields = (el) => {
  for (const field of el.querySelectorAll?.('input, select, textarea') || []) {
    if (field.type === 'file' || field.hasAttribute('data-typed')) continue;
    if (['checkbox', 'radio'].includes(field.type)) {
      if (field.checked !== field.defaultChecked) field.checked = field.defaultChecked;
      continue;
    }
    const drawn = field.localName === 'select' ? ([...field.options].find((o) => o.defaultSelected) || field.options[0])?.value : field.defaultValue;
    // 07 being typed is the 7 drawn: left as typed
    if (field.type === 'number' && field.value !== '' && drawn !== '' && Number(field.value) === Number(drawn)) continue;
    if (drawn !== undefined && field.value !== drawn) field.value = drawn;
  }
};

/** Draws `html` in `el`: in place of what was drawn there, or whole (`whole`: another tab, nothing in common). */
export const educartablePanelDraw = (el, html, whole = false) => {
  const box = () => document.createElement('template');
  if (whole || el.drawnHtml === undefined || !el.childNodes || typeof box().content !== 'object') el.innerHTML = html;
  else {
    if (el.drawnHtml !== html) {
      const [was, next] = [el.drawnHtml, html].map((text) => {
        const t = box();
        t.innerHTML = text;
        return t.content;
      });
      educartablePanelChildren(el, was, next);
    }
    educartablePanelFields(el);
  }
  el.drawnHtml = html;
};
