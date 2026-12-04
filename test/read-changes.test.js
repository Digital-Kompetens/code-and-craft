// Tests for vite-plugins/outline.js and vite-plugins/read-changes.js. Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outline, whereIs, valueAt } from '../vite-plugins/outline.js';
import { parseDiff, groupChanges, overlaps } from '../vite-plugins/read-changes.js';
import { readGitData } from '../vite-plugins/read-git.js';
import { makeRepo } from './helpers.js';

const FILE = 'src/my/github-guide/my-bar.js';

const barFile = ({ special = '', dishes = [['Kometsvans', '42 kredit']] } = {}) =>
  [
    '// A comment with a { bracket and a quote \'',
    'export default {',
    '  // The name on the sign.',
    "  name: 'Baren',",
    '',
    `  specialOfTheDay: '${special}',`,
    '',
    '  openingHours: [',
    "    { days: 'Måndag', time: '18.00' },",
    '  ],',
    '',
    '  menu: [',
    ...dishes.flatMap(([name, price]) => [
      '    {',
      `      name: '${name}',`,
      "      description: 'Gott, men \\'starkt\\'.',",
      `      price: '${price}',`,
      '    },',
    ]),
    '  ],',
    '};',
    '',
  ].join('\n');

test('outline finds fields, items and their text values', () => {
  const tree = outline(barFile({ special: 'Soppa', dishes: [['Kometsvans', '42 kredit'], ['Svart hål', '30 kredit']] }));
  assert.deepEqual(
    tree.fields.map((f) => [f.name, f.start, f.end]),
    [['name', 4, 4], ['specialOfTheDay', 6, 6], ['openingHours', 8, 10], ['menu', 12, 23]],
  );
  assert.equal(valueAt(tree, 'specialOfTheDay', null), 'Soppa');
  assert.deepEqual(valueAt(tree, 'openingHours', 0), { days: 'Måndag', time: '18.00' });
  assert.deepEqual(valueAt(tree, 'menu', 1), { name: 'Svart hål', description: "Gott, men 'starkt'.", price: '30 kredit' });
  assert.deepEqual(whereIs(tree, 21), { field: 'menu', item: 1 });
  assert.deepEqual(whereIs(tree, 3), { field: null, item: null });
  assert.equal(valueAt(tree, 'menu', 5), null);
});

test('outline never throws on a broken or missing file', () => {
  assert.deepEqual(outline(null), { fields: [] });
  assert.doesNotThrow(() => outline("export default {\n  name: 'Ba"));
});

test('a changed line becomes before and after for its field or item', () => {
  const before = barFile();
  const after = barFile({ special: 'Paj', dishes: [['Kometsvans', '45 kredit'], ['Syrgasbubbel', '20 kredit']] });
  const diff = [
    `diff --git a/${FILE} b/${FILE}`,
    `--- a/${FILE}`,
    `+++ b/${FILE}`,
    "@@ -6 +6 @@",
    "-  specialOfTheDay: '',",
    "+  specialOfTheDay: 'Paj',",
    '@@ -16 +16 @@',
    "-      price: '42 kredit',",
    "+      price: '45 kredit',",
    '@@ -17,0 +18,5 @@',
    '+    {',
    "+      name: 'Syrgasbubbel',",
    "+      description: 'Gott, men \\'starkt\\'.',",
    "+      price: '20 kredit',",
    '+    },',
    '',
  ].join('\n');
  const [file] = parseDiff(diff);
  const changes = groupChanges(file, before, after);
  assert.deepEqual(
    changes.map(({ field, item, before: b, after: a }) => [field, item, b?.price ?? b, a?.price ?? a]),
    [
      ['specialOfTheDay', null, '', 'Paj'],
      ['menu', 0, '42 kredit', '45 kredit'],
      ['menu', 1, null, '20 kredit'],
    ],
  );
});

test('changes to the same lines on both sides overlap, the same change does not', () => {
  const side = (oldStart, text) => ({
    hunks: [{ oldStart, oldCount: 1, newStart: oldStart, newCount: 1, removed: [], added: [{ line: oldStart, text }] }],
  });
  assert.equal(overlaps(side(6, 'Paj'), side(6, 'Soppa')).length, 1);
  assert.equal(overlaps(side(6, 'Paj'), side(6, 'Paj')).length, 0);
  assert.equal(overlaps(side(6, 'Paj'), side(20, 'Soppa')).length, 0);
  // Lines right next to each other are a conflict in Git too.
  assert.equal(overlaps(side(6, 'Paj'), side(7, 'Soppa')).length, 1);
});

test('read-git adds changes, and finds a conflict that was solved', async () => {
  const repo = makeRepo();
  try {
    repo.write('README.md', 'original\n');
    repo.write(FILE, barFile());
    repo.commit('Add starter file');

    repo.git('switch', '--quiet', '-c', 'feature/bar-soup');
    repo.write(FILE, barFile({ special: 'Soppa' }));
    repo.commit('Add soup');

    repo.git('switch', '--quiet', 'main');
    repo.write(FILE, barFile({ special: 'Paj' }));
    const pie = repo.commit('Add pie');

    // A conflict: both changed the special. Keep the pie.
    try {
      repo.git('merge', '--quiet', 'feature/bar-soup');
    } catch {
      repo.write(FILE, barFile({ special: 'Paj' }));
      repo.commit('Merge soup, keep pie');
    }

    const data = await readGitData(repo.dir, 'dev');
    const [merge, pieCommit] = data.commits;
    assert.equal(pieCommit.hash, pie);
    assert.deepEqual(
      pieCommit.changes.map((c) => [c.field, c.before, c.after]),
      [['specialOfTheDay', '', 'Paj']],
    );
    assert.equal(merge.changes, undefined, 'the merge kept main as it was');
    assert.deepEqual(merge.conflicts.map((c) => [c.field, c.ours, c.theirs, c.result]), [['specialOfTheDay', 'Paj', 'Soppa', 'Paj']]);
  } finally {
    repo.remove();
  }
});
