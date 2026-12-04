// =====================================================================
// Says in plain Swedish what a change in the participant's file did,
// with the names from X-ray: Skylten, Öppettiderna, Menyn, Dagens special.
// A line that is not recognised is shown as it is.
//
// Returns parts that the view puts together, so that the old text can be
// struck through and the new text bold, with words and signs too, never
// only colour:
//   { label, kind: 'text', before, after }       a field with text
//   { label, kind: 'added', title, extra }       a new item in a list
//   { label, kind: 'removed', title }            an item taken away
//   { label, kind: 'changed', title, keys: [{ label, before, after }] }
//   { label, kind: 'lines', lines: [{ sign, text }] }
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

import { XRAY_TARGETS } from '../xray/targets.js';

const FIELD_LABELS = Object.fromEntries(XRAY_TARGETS.map((t) => [t.field, t.label]));

const KEY_LABELS = {
  name: 'namn',
  description: 'beskrivning',
  price: 'pris',
  days: 'dagar',
  time: 'tid',
};

export const fieldLabel = (field) => FIELD_LABELS[field] ?? field ?? 'Övrigt i filen';

// The name of an item: the dish, or the days for opening hours.
const titleOf = (values) => values.name ?? values.days ?? Object.values(values)[0] ?? '';
// What is worth saying next to the name: the price or the time.
const extraOf = (values) => values.price ?? values.time ?? null;

export function describeChange(change) {
  const label = fieldLabel(change.field);
  const { before, after } = change;
  const isItem = change.item !== null && change.item !== undefined;

  if (change.field && !isItem && (typeof before === 'string' || typeof after === 'string')) {
    return { label, kind: 'text', before, after };
  }
  if (change.field && isItem) {
    if (!before && after) return { label, kind: 'added', title: titleOf(after), extra: extraOf(after) };
    if (before && !after) return { label, kind: 'removed', title: titleOf(before) };
    if (before && after) {
      const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])]
        .filter((key) => before[key] !== after[key])
        .map((key) => ({ label: KEY_LABELS[key] ?? key, before: before[key] ?? null, after: after[key] ?? null }));
      return { label, kind: 'changed', title: titleOf(after), keys };
    }
  }
  const lines = (change.lines ?? []).map(({ sign, text }) => ({ sign, text: text.trim() })).filter((l) => l.text);
  return { label, kind: 'lines', lines };
}

// The file name without the folder: "src/my/github-guide/my-bar.js" -> "my-bar.js".
export const fileName = (path) => (path ?? '').split('/').pop();
