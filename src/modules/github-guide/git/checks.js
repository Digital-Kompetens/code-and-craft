// =====================================================================
// What the app can see in Git: the round blue checkmarks.
//
// A mission marks a checklist line with <!-- git: name --> and the
// missions panel asks isChecked(name, data, worldId). The names below
// are the whole list; scripts/check-content.js warns about any other.
// branch, push and merge may carry one word from the branch name,
// <!-- git: branch soup -->, when a mission has more than one branch or
// a check that is already done for the world.
//
// Every check is per world, with the rules in world-of.js, so a branch
// made in the bar never checks off a mission in the inn.
//
// The app only knows what Git on this computer knows about GitHub.
// A push shows up at once. A merge made on GitHub shows up after Fetch
// or Pull. See docs/adr/0001-git-data.md.
// =====================================================================

import { commitsByHash, reachableFrom, tipOf, mergedIn } from '../../../shared/git/history.js';
import { worldBranches, worldCommits, commitBelongsTo, branchBelongsTo, words } from './world-of.js';
import { isOriginalOwner } from '../../../shared/original-repo.js';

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

// The repo is not the original. Read from origin locally, and from the
// repo the page was built from on GitHub Pages.
function isFork(data) {
  return Boolean(data.repo?.owner) && !isOriginalOwner(data.repo.owner);
}

// Branches for the world, with the word in their name when there is one.
function namedBranches(data, worldId, word) {
  const branches = worldBranches(data, worldId);
  return word ? branches.filter((branch) => words(branch.name).includes(word)) : branches;
}

// main on this computer and on GitHub, as one set of reachable commits.
function onMain(data, byHash) {
  const tips = [tipOf(data.branches, 'main'), tipOf(data.remoteBranches, 'main')].filter(Boolean);
  return reachableFrom(data, tips, byHash);
}

// "merge soup": the branch with the word has commits of its own (it has
// moved from where it started) and its newest commit is in main. That
// also covers a fast-forward, which makes no merge commit. If the branch
// is gone, or its start is unknown, a merge commit in main whose message
// names the branch counts: "Merge branch 'feature/bar-soup'".
function mergedByWord(data, worldId, word, byHash) {
  const main = onMain(data, byHash);
  const viaBranch = namedBranches(data, worldId, word).some(
    (branch) => branch.start && branch.start !== branch.hash && main.has(branch.hash),
  );
  if (viaBranch) return true;
  return [tipOf(data.branches, 'main'), tipOf(data.remoteBranches, 'main')].some((tip) =>
    worldMerges(data, worldId, tip, byHash).some((hash) => words(byHash.get(hash)?.subject ?? '').includes(word)),
  );
}

// "push menu": the branch with the word is on GitHub. Either GitHub has
// a branch for the world with the word, or the branch here has commits
// of its own and its newest commit is on GitHub. The second keeps the
// check after the pull request is merged and the branch is deleted on
// GitHub. Plain push is already done after mission 2, so mission 4 needs
// the word to see Publish Branch.
function pushedByWord(data, worldId, word, byHash) {
  const onGitHubBranch = (data.remoteBranches ?? []).some(
    (branch) => branchBelongsTo(branch.name, worldId) && words(branch.name).includes(word),
  );
  if (onGitHubBranch) return true;
  const onGitHub = reachableFrom(data, (data.remoteBranches ?? []).map((branch) => branch.hash), byHash);
  return namedBranches(data, worldId, word).some(
    (branch) => branch.start && branch.start !== branch.hash && onGitHub.has(branch.hash),
  );
}

const CHECKS = {
  // The repo is a fork, not the original.
  fork: (data) => isFork(data),

  // The participant's own published page: built on GitHub from a fork.
  // Not used in a mission since ADR 0007; the hosts still react to it.
  pages: (data) => data.source === 'build' && isFork(data),

  // A branch for the world on this computer (with the word, if given).
  branch: (data, worldId, byHash, word) => namedBranches(data, worldId, word).length > 0,

  // A commit for the world.
  commit: (data, worldId) => worldCommits(data, worldId).length > 0,

  // A commit for the world is on GitHub, on any branch.
  // With a word, see pushedByWord above.
  push: (data, worldId, byHash, word) => {
    if (word) return pushedByWord(data, worldId, word, byHash);
    const tips = (data.remoteBranches ?? []).map((branch) => branch.hash);
    const onGitHub = reachableFrom(data, tips, byHash);
    return worldCommits(data, worldId).some((commit) => onGitHub.has(commit.hash));
  },

  // main, here or on GitHub, has a merge commit that brought in a commit
  // for the world.
  // With a word, see mergedByWord above.
  merge: (data, worldId, byHash, word) =>
    word
      ? mergedByWord(data, worldId, word, byHash)
      : worldMerges(data, worldId, tipOf(data.branches, 'main'), byHash).length > 0 ||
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

// The checks that may carry a word from the branch name.
export const GIT_CHECKS_WITH_WORD = ['branch', 'push', 'merge'];

// "branch soup" -> { name: 'branch', word: 'soup' }
export function parseCheck(spec) {
  const [name, word, ...rest] = String(spec ?? '').trim().split(/\s+/);
  return { name, word: word?.toLowerCase() ?? null, extra: rest.length > 0 };
}

// Has the app seen this in Git? Unknown names and missing data give false,
// and the participant checks the line off by hand.
export function isChecked(spec, data, worldId) {
  const { name, word } = parseCheck(spec);
  const check = CHECKS[name];
  if (!check || !data?.available) return false;
  if (word && !GIT_CHECKS_WITH_WORD.includes(name)) return false;
  return check(data, worldId, commitsByHash(data), word);
}
