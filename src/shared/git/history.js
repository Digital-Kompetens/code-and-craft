// =====================================================================
// Walks the Git history in git-data.json. Knows nothing about guides
// or worlds, so every guide can use it.
//
// The data holds at most 500 commits (see vite-plugins/read-git.js).
// A walk stops quietly at a parent that is not in the data.
// =====================================================================

// Every commit by its hash.
export function commitsByHash(data) {
  return new Map((data?.commits ?? []).map((commit) => [commit.hash, commit]));
}

// The hashes of every commit that can be reached from the given commits,
// including the commits themselves. "Reached" means the same as in Git:
// a commit is on a branch when you can walk back to it from the tip.
export function reachableFrom(data, startHashes, byHash = commitsByHash(data)) {
  const seen = new Set();
  const queue = [...startHashes].filter(Boolean);
  while (queue.length) {
    const hash = queue.pop();
    if (seen.has(hash)) continue;
    seen.add(hash);
    const commit = byHash.get(hash);
    if (commit) queue.push(...commit.parents);
  }
  return seen;
}

// The commit at the tip of a branch, or null. list is data.branches
// (on this computer) or data.remoteBranches (on GitHub).
export function tipOf(list, name) {
  return (list ?? []).find((branch) => branch.name === name)?.hash ?? null;
}

// The commits a merge commit brought in: reachable from its other parents
// but not from the first one, which is the branch it was merged into.
export function mergedIn(data, mergeCommit, byHash = commitsByHash(data)) {
  const [into, ...others] = mergeCommit.parents;
  const before = reachableFrom(data, [into], byHash);
  return [...reachableFrom(data, others, byHash)].filter((hash) => !before.has(hash));
}
