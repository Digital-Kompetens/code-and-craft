// Tests for the mission reader (src/shared/missions/parseMission.js),
// which the missions panel and the content check both use.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMission, anchorsIn, headingAnchor } from '../src/shared/missions/parseMission.js';

const mission = `# Egen branch

> Platshållare: \`{world}\` är din värld.

Inledningen.

## Det här behövs

VS Code.

## Checklista

- Skapa branchen \`feature/{world}-menu\` <!-- git: branch -->
- Ändra menyn <!-- show: menu -->
- Frivilligt: gör något mer

## Om något blir fel

- **Fel.** Gör så här.

[Läs mer i handboken](../../../../handbooks/github-guide.md#branch)
`;

test('reads title, intro, sections, checklist and the handbook link', () => {
  const m = parseMission(mission);
  assert.deepEqual(m.problems, []);
  assert.equal(m.title, 'Egen branch');
  assert.match(m.placeholderNote, /^Platshållare:/);
  assert.deepEqual(m.intro, [{ type: 'paragraph', text: 'Inledningen.' }]);
  assert.deepEqual(Object.keys(m.sections), ['needs', 'checklist', 'trouble']);
  assert.deepEqual(
    m.checklist.map(({ git, show, optional }) => ({ git, show, optional })),
    [
      { git: 'branch', show: null, optional: false },
      { git: null, show: 'menu', optional: false },
      { git: null, show: null, optional: true },
    ],
  );
  assert.equal(m.checklist[0].text, 'Skapa branchen `feature/{world}-menu`');
  assert.equal(m.handbookLink.href, '../../../../handbooks/github-guide.md#branch');
  assert.equal(m.sections.trouble.length, 1, 'the handbook link is not left in the last section');
});

test('says when a heading is unknown, out of order, or the link is missing', () => {
  const broken = '# T\n\n## Checklista\n\n- A\n\n## Det här behövs\n\nX\n\n## Checklistan\n\n- B\n';
  const problems = parseMission(broken).problems.join('\n');
  assert.match(problems, /fel ordning/);
  assert.match(problems, /"## Checklistan" finns inte/);
  assert.match(problems, /Länken till handboken saknas/);
});

test('anchors follow GitHub: lower case, hyphens, no punctuation, å ä ö stay', () => {
  assert.equal(headingAnchor('Fetch, Pull och Sync'), 'fetch-pull-och-sync');
  assert.equal(headingAnchor('Första gången?'), 'första-gången');
  assert.equal(headingAnchor('Din fil i src/my'), 'din-fil-i-srcmy');
  const anchors = anchorsIn('# A\n## Revert\n```\n## Not a heading\n```\n## Revert\n');
  assert.deepEqual([...anchors], ['a', 'revert', 'revert-1']);
});

test('a git marker can carry one word from the branch name', () => {
  const mission = parseMission(
    '# T\n\n## Checklista\n- Merga in soppan <!-- git: merge soup -->\n- Lös konflikten <!-- git:  merge   pie --> <!-- show: special -->\n\n[Läs mer](../../../../handbooks/github-guide.md#x)\n',
  );
  assert.deepEqual(
    mission.checklist.map(({ git, show, text }) => ({ git, show, text })),
    [
      { git: 'merge soup', show: null, text: 'Merga in soppan' },
      { git: 'merge pie', show: 'special', text: 'Lös konflikten' },
    ],
  );
});
