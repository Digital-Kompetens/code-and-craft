// Tests for findLine (src/shared/xray/findLine.js), which X-ray uses to
// say on which line of the participant's file something is.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findLine } from '../src/shared/xray/findLine.js';

const file = `// SAFE TO EDIT
export default {
  // The name on the sign.
  name: 'Baren',

  // specialOfTheDay: 'in a comment, not this one',
  specialOfTheDay: '',

  menu: [
    { name: 'Kometsvans', price: '42 kredit' },
  ],
};
`;

test('finds the line where a field starts, counted from 1', () => {
  assert.equal(findLine(file, 'name'), 4);
  assert.equal(findLine(file, 'specialOfTheDay'), 7);
  assert.equal(findLine(file, 'menu'), 9);
});

test('skips comments and the same word inside other lines', () => {
  // `name:` inside the menu block is indented more, but still a field:
  // the first one wins, which is the sign.
  assert.equal(findLine(file, 'name'), 4);
  assert.equal(findLine('/* old\n  menu: [],\n*/\nmenu: [],', 'menu'), 4);
});

test('gives null when the field is missing', () => {
  assert.equal(findLine(file, 'openingHours'), null);
  assert.equal(findLine(undefined, 'name'), null);
});

test('handles Windows line endings and quoted keys', () => {
  assert.equal(findLine("export default {\r\n  'menu': [],\r\n}", 'menu'), 2);
});
