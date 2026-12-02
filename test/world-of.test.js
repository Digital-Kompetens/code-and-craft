// Tests for the world rules in src/modules/github-guide/git/. Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ORIGINAL } from '../src/shared/original-repo.js';
import {
  branchBelongsTo,
  fileBelongsTo,
  commitBelongsTo,
  worldChanges,
} from '../src/modules/github-guide/git/world-of.js';
import { canAutoCheck } from '../src/modules/github-guide/git/auto-check.js';

test('a branch belongs to a world when the name is a word of its own', () => {
  assert.equal(branchBelongsTo('feature/bar-special', 'bar'), true);
  assert.equal(branchBelongsTo('Feature/Bar-Special', 'bar'), true);
  assert.equal(branchBelongsTo('bar-test', 'bar'), true);
  assert.equal(branchBelongsTo('fix/inn_sign', 'inn'), true);
  assert.equal(branchBelongsTo('foobar', 'bar'), false);
  assert.equal(branchBelongsTo('feature/bar-special', 'inn'), false);
  assert.equal(branchBelongsTo('main', 'cafe'), false);
});

test('a file belongs to a world in the participant folder only', () => {
  assert.equal(fileBelongsTo('src/my/github-guide/my-bar.js', 'bar'), true);
  assert.equal(fileBelongsTo('src/my/github-guide/my-bar.css', 'bar'), true);
  assert.equal(fileBelongsTo('src/my/github-guide/extra/bar-sign.jsx', 'bar'), true);
  assert.equal(fileBelongsTo('src/my/github-guide/my-inn.js', 'bar'), false);
  assert.equal(fileBelongsTo('src/modules/github-guide/worlds/bar.js', 'bar'), false);
});

const commit = (...files) => ({ files: files.map(([change, path]) => ({ change, path })) });

test('the commit that created the starter file never counts', () => {
  // Every fork has this commit from the original.
  assert.equal(commitBelongsTo(commit(['A', 'src/my/github-guide/my-bar.js']), 'bar'), false);
  // The participant's change does.
  assert.equal(commitBelongsTo(commit(['M', 'src/my/github-guide/my-bar.js']), 'bar'), true);
  // A new file of the participant's own counts too.
  assert.equal(commitBelongsTo(commit(['A', 'src/my/github-guide/my-bar.css']), 'bar'), true);
  // A change in another world's file does not.
  assert.equal(commitBelongsTo(commit(['M', 'src/my/github-guide/my-inn.js']), 'bar'), false);
});

test('changes not yet committed, per world', () => {
  const data = {
    status: {
      files: [
        { path: 'src/my/github-guide/my-cafe.js', change: 'M' },
        { path: 'README.md', change: 'M' },
      ],
    },
  };
  assert.equal(worldChanges(data, 'cafe').length, 1);
  assert.equal(worldChanges(data, 'bar').length, 0);
  assert.deepEqual(worldChanges(null, 'bar'), []);
});

test('no automatic checks on the original site, or without data', () => {
  const ready = (data) => ({ phase: 'ready', data: { available: true, ...data } });
  assert.equal(canAutoCheck(ready({ source: 'dev', repo: { owner: ORIGINAL.owner } })), true);
  assert.equal(canAutoCheck(ready({ source: 'build', repo: { owner: 'anna' } })), true);
  assert.equal(canAutoCheck(ready({ source: 'build', repo: { owner: ORIGINAL.owner } })), false);
  assert.equal(canAutoCheck({ phase: 'missing', data: null }), false);
  assert.equal(canAutoCheck({ phase: 'ready', data: { available: false } }), false);
});
