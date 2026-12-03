// =====================================================================
// Reads a participant's file in src/my/ as text and finds where each
// field and each item in a list starts and ends, plus the text values.
// The history uses it to say which field a changed line belongs to, and
// what the field said before and after.
//
// The file is never run. It is read character by character, keeping
// track of strings, comments and brackets. The files look like this:
//
//   export default {
//     name: 'Baren vid bältets ände',
//     menu: [
//       { name: 'Kometsvans', description: '…', price: '42 kredit' },
//     ],
//   };
//
// Anything that does not look like that gives fewer fields, never an error.
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

const KEY = /^\s*(['"]?)([A-Za-z_$][\w$]*)\1\s*:/;
const PAIR = /(['"]?)([A-Za-z_$][\w$]*)\1\s*:\s*(['"`])((?:\\.|(?!\3)[^\\])*)\3/g;

const unescape = (text) => text.replace(/\\(.)/g, '$1');

// The text values in a piece of source, for example
// "{ days: 'Måndag', time: '18.00' }" -> { days: 'Måndag', time: '18.00' }.
function valuesIn(text) {
  const values = {};
  for (const match of text.matchAll(PAIR)) values[match[2]] = unescape(match[4]);
  return values;
}

// For every line (counted from 1): how many brackets are open where it starts.
// Also returns the lines where an item in a list (a { inside a [ inside
// the top object) starts and ends.
function scan(source) {
  const depthAt = [0, 0];
  const items = [];
  const stack = [];
  let line = 1;
  let quote = null;
  let lineComment = false;
  let blockComment = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    const next = source[i + 1];
    if (c === '\n') {
      line++;
      depthAt[line] = stack.length;
      lineComment = false;
      continue;
    }
    if (lineComment) continue;
    if (blockComment) {
      if (c === '*' && next === '/') {
        blockComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && next === '/') lineComment = true;
    else if (c === '/' && next === '*') {
      blockComment = true;
      i++;
    } else if (c === "'" || c === '"' || c === '`') quote = c;
    else if (c === '{' || c === '[') {
      const isItem = c === '{' && stack.length === 2 && stack[0].char === '{' && stack[1].char === '[';
      stack.push({ char: c, line, isItem });
    } else if (c === '}' || c === ']') {
      const open = stack.pop();
      if (open?.isItem) items.push({ start: open.line, end: line });
    }
  }
  return { depthAt, items, lines: line };
}

// Returns { fields: [{ name, start, end, value, items: [{ start, end, values }] }] }.
// value is the text when the field is a plain string, otherwise undefined.
export function outline(source) {
  if (typeof source !== 'string') return { fields: [] };
  const text = source.replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const { depthAt, items } = scan(text);

  const fields = [];
  for (let n = 1; n <= lines.length; n++) {
    if (depthAt[n] !== 1) continue;
    const match = KEY.exec(lines[n - 1]);
    if (!match) continue;
    if (fields.length) fields[fields.length - 1].end = n - 1;
    fields.push({ name: match[2], start: n, end: n, items: [] });
  }
  // The last field ends where the top object closes.
  if (fields.length) {
    // The closing line ("};") still starts inside the object, the line
    // after it does not.
    const last = fields[fields.length - 1];
    let close = last.start;
    while (close < lines.length && depthAt[close + 1] >= 1) close++;
    last.end = Math.max(last.start, close - 1);
  }

  for (const field of fields) {
    // Trailing comment lines and blank lines belong to the next field.
    while (field.end > field.start && /^\s*(\/\/.*)?$/.test(lines[field.end - 1])) field.end--;
    const own = lines.slice(field.start - 1, field.end).join('\n');
    const first = new RegExp(`^\\s*(['"]?)${field.name}\\1\\s*:\\s*(['"\`])((?:\\\\.|(?!\\2)[^\\\\])*)\\2`).exec(own);
    field.value = first ? unescape(first[3]) : undefined;
    field.items = items
      .filter((item) => item.start >= field.start && item.end <= field.end)
      .map((item) => ({ ...item, values: valuesIn(lines.slice(item.start - 1, item.end).join('\n')) }));
  }
  return { fields };
}

// Where a line is: { field, item } with the field's name and the item's
// place in its list (from 0), or null when the line is in neither.
export function whereIs(tree, line) {
  const field = tree.fields.find((f) => line >= f.start && line <= f.end);
  if (!field) return { field: null, item: null };
  const item = field.items.findIndex((i) => line >= i.start && line <= i.end);
  return { field: field.name, item: item === -1 ? null : item };
}

// The value at a place: the text of a field, the values of an item, or
// null when it is not there.
export function valueAt(tree, field, item) {
  const f = tree.fields.find((x) => x.name === field);
  if (!f) return null;
  if (item === null) return f.value ?? null;
  return f.items[item]?.values ?? null;
}
