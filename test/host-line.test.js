// Tests for what the hosts say (src/modules/github-guide/hosts/host-line.js)
// and the mission progress (src/shared/missions/progress.js). Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eventBetween, lineFor, contentMood, workDone } from '../src/modules/github-guide/hosts/host-line.js';
import { allMissionsDone } from '../src/shared/missions/progress.js';
import bar from '../src/modules/github-guide/worlds/bar.js';
import inn from '../src/modules/github-guide/worlds/inn.js';
import cafe from '../src/modules/github-guide/worlds/cafe.js';

const snap = (git = {}, rest = {}) => ({
  git: { solved: false, revert: false, pull: false, merge: false, push: false, commit: false, branch: false, pages: false, fork: false, ...git },
  name: 'Baren',
  special: '',
  menu: '[]',
  hasHours: true,
  ...rest,
});

test('every host has a picture for every face', async () => {
  const { readFileSync } = await import('node:fs');
  for (const world of ['bar', 'inn', 'cafe']) {
    for (const face of ['all-good', 'proud', 'curious', 'missing-hours', 'missing-special']) {
      const svg = readFileSync(new URL(`../src/modules/github-guide/art/${world}-host-${face}.svg`, import.meta.url), 'utf8');
      assert.match(svg, /^<svg[\s\S]*<\/svg>\s*$/, `${world} ${face}`);
    }
  }
});

test('every host has a line for every mission and every event', () => {
  const keys = ['fork', 'pages', 'commit', 'push', 'branch', 'merge', 'pull', 'revert', 'solved', 'special', 'menu', 'sign', 'missingHours', 'missingSpecial', 'allGood', 'party'];
  for (const world of [bar, inn, cafe]) {
    assert.equal(world.lines.missions.length, 5, world.id);
    for (const key of keys) assert.equal(typeof world.lines[key], 'string', `${world.id} ${key}`);
  }
});

test('the biggest new thing in Git is what the host talks about', () => {
  assert.equal(eventBetween(snap(), snap({ commit: true })), 'commit');
  // A pull brings a merge and commits: the host talks about the pull.
  assert.equal(eventBetween(snap({ commit: true }), snap({ commit: true, merge: true, pull: true })), 'pull');
  assert.equal(eventBetween(snap({ commit: true }), snap({ commit: true })), null);
  // Something that goes away (Undo Last Commit) is not an event.
  assert.equal(eventBetween(snap({ commit: true }), snap()), null);
});

test('changes in the participant\'s file are events too', () => {
  assert.equal(eventBetween(snap(), snap({}, { special: 'Paj' })), 'special');
  assert.equal(eventBetween(snap({}, { special: 'Paj' }), snap()), 'missingSpecial');
  assert.equal(eventBetween(snap(), snap({}, { menu: '[1]' })), 'menu');
  assert.equal(eventBetween(snap(), snap({}, { name: 'Nya baren' })), 'sign');
  assert.equal(eventBetween(snap(), snap({}, { hasHours: false })), 'missingHours');
});

test('the face follows the line', () => {
  const world = { ...bar, specialOfTheDay: '' };
  assert.equal(contentMood(world), 'missingSpecial');
  // The mission's line is a welcome, even when the special is missing.
  assert.deepEqual(lineFor(world, { kind: 'mission', mission: 1 }), { text: bar.lines.missions[1], mood: 'allGood' });
  assert.equal(lineFor(world, { kind: 'mission', mission: 3 }).mood, 'curious');
  assert.deepEqual(lineFor(world, { kind: 'event', key: 'push' }), { text: bar.lines.push, mood: 'allGood' });
  assert.equal(lineFor(world, { kind: 'event', key: 'merge' }).mood, 'proud');
  assert.equal(lineFor(world, { kind: 'event', key: 'revert' }).mood, 'curious');
  assert.equal(lineFor(world, { kind: 'event', key: 'missingHours' }).mood, 'missingHours');
  assert.deepEqual(lineFor(world, { kind: 'party' }), { text: bar.lines.party, mood: 'proud' });
});

test('the party needs every required line in every mission', () => {
  const mission = (id, lines) => ({ id, mission: { checklist: lines } });
  const missions = [mission('a', [{ git: 'commit' }, { optional: true }]), mission('b', [{}])];
  const none = () => false;
  assert.equal(allMissionsDone(missions, { self: { b: [0] } }, none), false);
  assert.equal(allMissionsDone(missions, { self: { a: [0], b: [0] } }, none), true);
  assert.equal(allMissionsDone(missions, { self: { b: [0] } }, (name) => name === 'commit'), true);
});

test('the summary counts the work in the world', () => {
  const MY = 'src/my/github-guide/my-bar.js';
  const c = (hash, parents, subject, files = []) => ({ hash, parents, subject, files, reverts: null });
  const data = {
    branches: [{ name: 'main' }, { name: 'feature/bar-soup' }],
    commits: [
      { ...c('m', ['b', 'a'], "Merge branch 'feature/bar-soup'"), conflicts: [{ path: MY }] },
      c('a', ['s'], 'Revert "Add soup"', [{ path: MY, change: 'M' }]),
      c('b', ['s'], 'Add soup', [{ path: MY, change: 'M' }]),
      c('s', [], 'Add starter files', [{ path: MY, change: 'A' }]),
    ],
  };
  assert.deepEqual(workDone(data, 'bar'), { commits: 2, branches: 1, merges: 1, reverts: 1, solved: 1 });
});
