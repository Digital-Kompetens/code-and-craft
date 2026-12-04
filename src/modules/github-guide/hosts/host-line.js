// =====================================================================
// What the host says, and which face the host makes.
//
// The last thing that happened decides, and the line stays until
// something new happens, never on a timer:
//   - a new mission gives the mission's opening line
//   - something new the app sees in Git (a commit, a push, a solved
//     conflict …) gives that event's line
//   - a change in the participant's file (the special, the menu, the
//     sign) gives that change's line
//   - every mission in the world done gives the party line
// When the page loads, or the world changes, the host starts with the
// mission's line (or the party), so nobody is met by an old event.
//
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

import { isChecked } from '../git/checks.js';
import { fileBelongsTo, worldCommits, worldBranches } from '../git/world-of.js';
import { commitsByHash, mergedIn } from '../../../shared/git/history.js';

// The Git events, the biggest step first: when several turn up at once
// (a pull brings a merge and commits), the host talks about the biggest.
export const GIT_EVENTS = ['solved', 'revert', 'pull', 'merge', 'push', 'commit', 'branch', 'pages', 'fork'];

// The face for each event. Big steps make the host proud, something going
// wrong on purpose makes the host curious, a missing thing has its own
// face, and everything else is the happy face.
const FACE_FOR = {
  merge: 'proud',
  pull: 'proud',
  solved: 'proud',
  party: 'proud',
  revert: 'curious',
  missingHours: 'missingHours',
  missingSpecial: 'missingSpecial',
};

// The missions where something goes wrong on purpose (4, Hoppsan) or
// clashes (5, the conflict): the opening line comes with a curious face.
const CURIOUS_MISSIONS = new Set([3, 4]);

// Which mood the world's content puts the host in, as before the events:
// 'missingHours', 'missingSpecial' or 'allGood'.
export function contentMood(world) {
  const hasHours = Array.isArray(world.openingHours) && world.openingHours.length > 0;
  const hasSpecial = typeof world.specialOfTheDay === 'string' && world.specialOfTheDay.trim() !== '';
  if (!hasHours) return 'missingHours';
  if (!hasSpecial) return 'missingSpecial';
  return 'allGood';
}

function hasSolvedConflict(data, worldId) {
  return (data?.commits ?? []).some((c) => c.conflicts?.some((x) => fileBelongsTo(x.path, worldId)));
}

// Everything the host can react to, at one moment.
export function snapshotOf(world, data, canAuto) {
  const git = {};
  for (const name of GIT_EVENTS) {
    if (name === 'solved') git.solved = canAuto && hasSolvedConflict(data, world.id);
    else git[name] = canAuto && isChecked(name, data, world.id);
  }
  return {
    git,
    name: world.name,
    special: (world.specialOfTheDay ?? '').trim(),
    menu: JSON.stringify(world.menu ?? []),
    hasHours: Array.isArray(world.openingHours) && world.openingHours.length > 0,
  };
}

// The newest thing that happened between two snapshots, or null.
export function eventBetween(before, after) {
  for (const name of GIT_EVENTS) if (after.git[name] && !before.git[name]) return name;
  if (after.special !== before.special) return after.special ? 'special' : 'missingSpecial';
  if (after.menu !== before.menu) return 'menu';
  if (after.name !== before.name) return 'sign';
  if (after.hasHours !== before.hasHours) return after.hasHours ? 'allGood' : 'missingHours';
  return null;
}

// The words and the face for what the host is reacting to.
// said is { kind: 'mission' | 'event' | 'party', key, mission }.
export function lineFor(world, said) {
  const lines = world.lines ?? {};
  const fallback = contentMood(world);
  if (said.kind === 'mission') {
    // The mission's line is a welcome, so the host looks happy (or curious).
    const mood = CURIOUS_MISSIONS.has(said.mission) ? 'curious' : 'allGood';
    return { text: lines.missions?.[said.mission] ?? lines[fallback], mood };
  }
  const key = said.kind === 'party' ? 'party' : said.key;
  return { text: lines[key] ?? lines[fallback], mood: FACE_FOR[key] ?? 'allGood' };
}

// What the participant has done in a world, counted from Git, for the party.
export function workDone(data, worldId) {
  const commits = worldCommits(data, worldId);
  const own = new Set(commits.map((c) => c.hash));
  const single = commits.filter((c) => c.parents.length < 2);
  const byHash = commitsByHash(data);
  const merges = (data?.commits ?? []).filter(
    (c) => c.parents.length > 1 && (own.has(c.hash) || mergedIn(data, c, byHash).some((h) => own.has(h))),
  );
  const branchNames = new Set(worldBranches(data, worldId).map((b) => b.name));
  return {
    commits: single.length,
    branches: branchNames.size,
    merges: merges.length,
    reverts: single.filter((c) => c.reverts || /^Revert "/.test(c.subject ?? '')).length,
    solved: merges.filter((c) => c.conflicts?.some((x) => fileBelongsTo(x.path, worldId))).length,
  };
}
