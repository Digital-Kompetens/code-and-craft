// Tests for the participant's journey (docs/adr/0007-participant-journey.md):
// which place the app is on, and which lines of mission 1 are ticked in
// advance on the participant's computer.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { placeOf } from '../src/modules/github-guide/git/auto-check.js';
import { parseMission } from '../src/shared/missions/parseMission.js';
import { prefilledLines } from '../src/shared/missions/progress.js';
import { ORIGINAL } from '../src/shared/original-repo.js';

const state = (owner, source, phase = 'ready') => ({
  phase,
  data: { available: true, source, repo: owner ? { owner } : null },
});

test('placeOf: the original, the published site and home', () => {
  assert.equal(placeOf(state(ORIGINAL.owner, 'build')), 'original');
  assert.equal(placeOf(state('anna', 'build')), 'published');
  assert.equal(placeOf(state('anna', 'dev')), 'home');
});

test('placeOf: nothing while loading, without Git, or for the original on a computer', () => {
  assert.equal(placeOf(state('anna', 'dev', 'loading')), null);
  assert.equal(placeOf({ phase: 'ready', data: { available: false } }), null);
  assert.equal(placeOf(state(ORIGINAL.owner, 'dev')), null);
  assert.equal(placeOf(state(null, 'dev')), null);
});

test('where: home is read from a checklist line', () => {
  const mission = parseMission(`# T

## Checklista

- Gör en fork <!-- git: fork -->
- Slå på Actions
- Välj din värld <!-- where: home -->

[Läs mer i handboken](../../../../handbooks/github-guide.md#fork)
`);
  assert.deepEqual(mission.problems, []);
  assert.equal(mission.checklist[2].where, 'home');
  assert.equal(mission.checklist[2].text, 'Välj din värld');
  assert.deepEqual(prefilledLines(mission), [1]);
});

test('mission 1: everything but the fork (round) and the world (at home) is prefilled', () => {
  const source = readFileSync(new URL('../src/modules/github-guide/missions/01-own-place.md', import.meta.url), 'utf8');
  const mission = parseMission(source);
  const last = mission.checklist.length - 1;
  assert.equal(mission.checklist[0].git, 'fork');
  assert.equal(mission.checklist[last].where, 'home');
  assert.deepEqual(prefilledLines(mission), Array.from({ length: last - 1 }, (_, i) => i + 1));
});

test('Visa hur på GitHub comes after the checklist and before Visa hur i VS Code', () => {
  const ok = parseMission(`# T

## Checklista

- A

## Visa hur på GitHub

1. B

## Visa hur i VS Code

1. C

[Läs mer i handboken](../../../../handbooks/github-guide.md#fork)
`);
  assert.deepEqual(ok.problems, []);
  assert.equal(ok.sections.github.length, 1);
  const wrong = parseMission(`# T

## Checklista

- A

## Visa hur i VS Code

1. C

## Visa hur på GitHub

1. B

[Läs mer i handboken](../../../../handbooks/github-guide.md#fork)
`);
  assert.equal(wrong.problems.length, 1);
});
