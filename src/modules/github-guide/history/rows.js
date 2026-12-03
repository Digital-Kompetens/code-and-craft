// =====================================================================
// Turns the Git data into the rows of the Git history, newest first.
//
// The participant's own commits get one row each: commits that change
// src/my/ (except creating a starter file, which comes from the original),
// and merges that bring such commits in or solved a conflict.
// Everything else is the original's, and the original's commits that
// come right after each other are folded into one row.
// See docs/adr/0005-git-history.md.
//
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

import { commitsByHash, reachableFrom, mergedIn } from '../../../shared/git/history.js';
import { layoutLanes } from '../../../shared/git/lanes.js';
import { isAnyStarterFile } from '../git/world-of.js';

const MY_ROOT = 'src/my/';

export const short = (hash) => (hash ?? '').slice(0, 7);

function isOwnCommit(commit) {
  if (commit.parents.length > 1) return false;
  return commit.files.some((f) => f.path.startsWith(MY_ROOT) && !(f.change === 'A' && isAnyStarterFile(f.path)));
}

// "Merge pull request #3 from …" -> 3
const prNumber = (subject) => Number(/^Merge pull request #(\d+)/.exec(subject ?? '')?.[1]) || null;

// A merge that took in what was on GitHub: "git pull" in VS Code or the terminal.
const fromGitHub = (subject) => /^Merge (remote-tracking )?branch '[^']+' of |^Merge remote-tracking branch 'origin\//.test(subject ?? '');

// Git writes "This reverts commit …". The Revert button on GitHub does not,
// but both start the message with Revert "…" (the same rule as checks.js).
const isRevert = (commit) => Boolean(commit.reverts) || /^Revert "/.test(commit.subject ?? '');

function kindOf(commit) {
  if (commit.parents.length > 1) return commit.conflicts?.length ? 'solved' : 'merge';
  return isRevert(commit) ? 'revert' : 'commit';
}

// What a revert undoes: a commit by its hash, and whether that was a revert too.
function revertInfo(commit, commits) {
  if (!isRevert(commit)) return null;
  const reverted = commit.reverts ? commits.find((c) => c.hash.startsWith(commit.reverts)) : null;
  const ofRevert = reverted ? isRevert(reverted) : /^Revert "Revert "/.test(commit.subject);
  return { hash: commit.reverts, ofRevert };
}

// Where a commit is, when that is not everywhere: only on this computer
// (not pushed yet) or only on GitHub (fetched, not pulled yet).
// Only locally, and only when there is a GitHub to compare with.
function placeFinder(data, byHash) {
  if (data.source !== 'dev' || !data.remoteBranches?.length) return () => null;
  const local = reachableFrom(data, (data.branches ?? []).map((b) => b.hash), byHash);
  const remote = reachableFrom(data, data.remoteBranches.map((b) => b.hash), byHash);
  return (hash) => {
    if (local.has(hash) && !remote.has(hash)) return 'local';
    if (remote.has(hash) && !local.has(hash)) return 'remote';
    return null;
  };
}

// The branch names that point at a commit, on this computer and on GitHub.
function branchTags(data, hash) {
  const tags = new Map();
  for (const b of data.branches ?? []) {
    if (b.hash === hash) tags.set(b.name, { name: b.name, local: true, remote: false, current: b.current });
  }
  for (const b of data.remoteBranches ?? []) {
    if (b.hash !== hash) continue;
    const tag = tags.get(b.name) ?? { name: b.name, local: false, remote: false, current: false };
    tag.remote = true;
    tags.set(b.name, tag);
  }
  return [...tags.values()];
}

// Returns { rows, layout }, or null when there is no history to show.
export function buildHistory(data) {
  if (!data?.available) return null;
  const commits = data.commits ?? [];
  const byHash = commitsByHash(data);
  const place = placeFinder(data, byHash);

  const own = new Set(commits.filter(isOwnCommit).map((c) => c.hash));
  for (const commit of commits) {
    if (commit.parents.length < 2) continue;
    if (commit.conflicts?.length || mergedIn(data, commit, byHash).some((h) => own.has(h))) own.add(commit.hash);
  }

  const rows = [];
  for (const commit of commits) {
    if (own.has(commit.hash)) {
      rows.push({
        id: commit.hash,
        kind: kindOf(commit),
        commits: [commit],
        commit,
        place: place(commit.hash),
        tags: branchTags(data, commit.hash),
        pr: prNumber(commit.subject),
        fromGitHub: fromGitHub(commit.subject),
        reverts: revertInfo(commit, commits),
      });
      continue;
    }
    const last = rows[rows.length - 1];
    if (last?.kind === 'original') {
      last.commits.push(commit);
      last.tags.push(...branchTags(data, commit.hash));
    } else {
      rows.push({ id: `original-${commit.hash}`, kind: 'original', commits: [commit], tags: branchTags(data, commit.hash) });
    }
  }

  const rowOf = new Map();
  for (const row of rows) for (const c of row.commits) rowOf.set(c.hash, row.id);
  const graphRows = rows.map((row) => {
    const parents = [];
    for (const c of row.commits) {
      for (const p of c.parents) {
        const target = rowOf.get(p);
        if (target && target !== row.id && !parents.includes(target)) parents.push(target);
      }
    }
    return { id: row.id, parents };
  });

  const layout = layoutLanes(graphRows);
  return { rows: rows.map((row, i) => ({ ...row, graph: layout[i] })), head: data.head?.branch ?? null };
}
