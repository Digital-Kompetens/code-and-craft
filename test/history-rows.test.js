// Tests for the Git history: lanes, rows and plain text. Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layoutLanes } from '../src/shared/git/lanes.js';
import { buildHistory } from '../src/modules/github-guide/history/rows.js';
import { describeChange } from '../src/modules/github-guide/history/describe.js';

const MY = 'src/my/github-guide/my-bar.js';
const commit = (hash, parents, subject, files = [], extra = {}) => ({
  hash,
  parents,
  date: '2026-12-02T10:00:00+01:00',
  subject,
  files,
  reverts: null,
  ...extra,
});

test('main stays in the left lane, a side branch gets the next one', () => {
  // m merges b into a; a and b both come from s.
  const layout = layoutLanes([
    { id: 'm', parents: ['a', 'b'] },
    { id: 'b', parents: ['s'] },
    { id: 'a', parents: ['s'] },
    { id: 's', parents: [] },
  ]);
  assert.deepEqual(layout.map((l) => l.lane), [0, 1, 0, 0]);
  assert.deepEqual(layout[0].outs, [0, 1]);
  // At a, the side lane joins main, so s is reached in one lane.
  assert.deepEqual(layout[2].bottom, ['s']);
  assert.deepEqual(layout[3].ins, [0]);
});

test('the original is folded, own commits and merges get rows', () => {
  const data = {
    available: true,
    source: 'dev',
    head: { branch: 'main' },
    branches: [{ name: 'main', hash: 'm1', current: true }],
    remoteBranches: [{ name: 'main', hash: 'o2' }],
    commits: [
      commit('m1', ['o2', 'c1'], 'Merge pull request #1 from x/feature/bar-menu'),
      commit('c1', ['o2'], 'Revert "Add a dish"', [{ path: MY, change: 'M' }]),
      commit('o2', ['o1'], 'Make the scene nicer', [{ path: 'src/App.jsx', change: 'M' }]),
      commit('o1', [], 'Add starter files', [{ path: MY, change: 'A' }, { path: 'README.md', change: 'A' }]),
    ],
    status: { files: [] },
  };
  const { rows } = buildHistory(data);
  assert.deepEqual(rows.map((r) => r.kind), ['merge', 'revert', 'original']);
  assert.equal(rows[0].pr, 1);
  assert.equal(rows[0].place, 'local', 'the merge is not pushed yet');
  assert.deepEqual(rows[0].tags.map((t) => [t.name, t.current]), [['main', true]]);
  assert.equal(rows[2].commits.length, 2);
});

test('no Git gives no history', () => {
  assert.equal(buildHistory({ available: false }), null);
  assert.equal(buildHistory(null), null);
});

test('changes are told with the names from X-ray', () => {
  assert.deepEqual(describeChange({ field: 'specialOfTheDay', item: null, before: '', after: 'Paj' }), {
    label: 'Dagens special',
    kind: 'text',
    before: '',
    after: 'Paj',
  });
  assert.deepEqual(
    describeChange({ field: 'menu', item: 4, before: null, after: { name: 'Syrgasbubbel', description: 'Dyrt.', price: '20 kredit' } }),
    { label: 'Menyn', kind: 'added', title: 'Syrgasbubbel', extra: '20 kredit' },
  );
  const changed = describeChange({
    field: 'openingHours',
    item: 0,
    before: { days: 'Måndag', time: '18.00' },
    after: { days: 'Måndag', time: '19.00' },
  });
  assert.equal(changed.label, 'Öppettiderna');
  assert.deepEqual(changed.keys, [{ label: 'tid', before: '18.00', after: '19.00' }]);
  const unknown = describeChange({ field: null, item: null, before: null, after: null, lines: [{ sign: '+', text: '  // hej' }] });
  assert.deepEqual(unknown.lines, [{ sign: '+', text: '// hej' }]);
});
