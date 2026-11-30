// =====================================================================
// What the app can see in Git: the round blue checkmarks.
//
// A mission marks a checklist line with <!-- git: name --> and the
// missions panel asks isChecked(name, data, worldId). The names below
// are the whole list; scripts/check-content.js warns about any other.
//
// Every check is per world, with the rules in world-of.js, so a branch
// made in the bar never checks off a mission in the inn.
//
// The app only knows what Git on this computer knows about GitHub.
// A push shows up at once. A merge made on GitHub shows up after Fetch
// or Pull. See docs/adr/0001-git-data.md.
// =====================================================================

import { commitsByHash, reachableFrom, tipOf, mergedIn } from '../../../shared/git/history.js';
import { worldBranches, worldCommits, commitBelongsTo } from './world-of.js';

// The merge commits that brought one of the world's commits into the
// history that ends at tipHash. Only real merge commits count: a commit
// pushed straight to main is not a merge. ("Squash and merge" and
// "Rebase and merge" on GitHub make no merge commit, so they do not count.)
function worldMerges(data, worldId, tipHash, byHash) {
  if (!tipHash) return [];
  const own = new Set(worldCommits(data, worldId).map((commit) => commit.hash));
  return [...reachableFrom(data, [tipHash], byHash)]
    .map((hash) => byHash.get(hash))
    .filter((commit) => commit && commit.parents.length > 1)
    .filter((merge) => mergedIn(data, merge, byHash).some((hash) => own.has(hash)))
    .map((merge) => merge.hash);
}

const CHECKS = {
  // A branch for the world on this computer.
  branch: (data, worldId) => worldBranches(data, worldId).length > 0,

  // A commit for the world.
  commit: (data, worldId) => worldCommits(data, worldId).length > 0,

  // A commit for the world is on GitHub, on any branch.
  push: (data, worldId, byHash) => {
    const tips = (data.remoteBranches ?? []).map((branch) => branch.hash);
    const onGitHub = reachableFrom(data, tips, byHash);
    return worldCommits(data, worldId).some((commit) => onGitHub.has(commit.hash));
  },

  // main, here or on GitHub, has a merge commit that brought in a commit
  // for the world.
  merge: (data, worldId, byHash) =>
    worldMerges(data, worldId, tipOf(data.branches, 'main'), byHash).length > 0 ||
    worldMerges(data, worldId, tipOf(data.remoteBranches, 'main'), byHash).length > 0,

  // Such a merge is on main on GitHub and has come down to main on this
  // computer. A published page has no computer, so it can never tell.
  pull: (data, worldId, byHash) => {
    if (data.source === 'build') return false;
    const local = reachableFrom(data, [tipOf(data.branches, 'main')], byHash);
    return worldMerges(data, worldId, tipOf(data.remoteBranches, 'main'), byHash).some((hash) => local.has(hash));
  },

  // A revert of something in the world. Git writes "This reverts commit",
  // and both Git and GitHub start the message with Revert "...".
  revert: (data, worldId) =>
    (data.commits ?? []).some(
      (commit) => (commit.reverts || /^Revert "/.test(commit.subject)) && commitBelongsTo(commit, worldId),
    ),
};

// The names a mission may use in <!-- git: name -->.
export const GIT_CHECKS = Object.keys(CHECKS);

// Has the app seen this in Git? Unknown names and missing data give false,
// and the participant checks the line off by hand.
export function isChecked(name, data, worldId) {
  const check = CHECKS[name];
  if (!check || !data?.available) return false;
  return check(data, worldId, commitsByHash(data));
}
