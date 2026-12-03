// =====================================================================
// What a commit changed in the participant's folder (src/my/), field by
// field, and whether a merge had a conflict there. Used by read-git.js
// for the Git history. Knows nothing about guides or worlds, only that
// participants keep their own files in src/my/ (ADR 0001).
//
// Before and after are taken from "git diff --unified=0" against the
// first parent, which is the branch the commit was made on, the same
// as GitHub and VS Code show. The files are read as text, never run.
//
// A commit never changes, so the result is kept per commit hash. A saved
// file makes the dev server read Git again, and this keeps that quick.
// =====================================================================

import { outline, whereIs, valueAt } from './outline.js';

export const MY_FOLDER = 'src/my/';

// The hash Git uses for "no files at all", to compare the first commit with.
const EMPTY_TREE = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';

const cache = new Map();

// Parses "git diff --unified=0". Returns [{ path, hunks }], where each
// hunk has the line numbers before and after and the lines themselves.
export function parseDiff(out) {
  const files = [];
  let file = null;
  let hunk = null;
  for (const line of out.split('\n')) {
    if (line.startsWith('diff --git ')) {
      file = { path: null, oldPath: null, hunks: [] };
      files.push(file);
      hunk = null;
    } else if (!file) {
      continue;
    } else if (line.startsWith('--- ') && !hunk) {
      file.oldPath = line === '--- /dev/null' ? null : line.slice(6);
    } else if (line.startsWith('+++ ') && !hunk) {
      file.path = line === '+++ /dev/null' ? null : line.slice(6);
    } else if (line.startsWith('@@')) {
      const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(line);
      if (!m) continue;
      hunk = {
        oldStart: Number(m[1]),
        oldCount: m[2] === undefined ? 1 : Number(m[2]),
        newStart: Number(m[3]),
        newCount: m[4] === undefined ? 1 : Number(m[4]),
        removed: [],
        added: [],
      };
      file.hunks.push(hunk);
    } else if (hunk && line.startsWith('-')) {
      hunk.removed.push({ line: hunk.oldStart + hunk.removed.length, text: line.slice(1) });
    } else if (hunk && line.startsWith('+')) {
      hunk.added.push({ line: hunk.newStart + hunk.added.length, text: line.slice(1) });
    }
  }
  for (const f of files) {
    f.deleted = f.path === null;
    f.path = f.path ?? f.oldPath;
  }
  return files.filter((f) => f.path);
}

// Groups the changed lines of one file by field and item, with the value
// before and after. Lines outside every field get field null.
//   before, after  text (a field), values (an item) or null (not there)
//   line           where the change is after the commit, or before it
//                  when something was only removed
//   lines          the changed lines as they are, "+" or "-" first
export function groupChanges(file, oldSource, newSource) {
  const oldTree = outline(oldSource);
  const newTree = outline(newSource);
  const groups = new Map();
  const groupFor = ({ field, item }, line) => {
    const key = `${field}#${item}`;
    if (!groups.has(key)) {
      groups.set(key, { path: file.path, field, item, line, hasRemoved: false, hasAdded: false, lines: [] });
    }
    return groups.get(key);
  };
  for (const hunk of file.hunks) {
    for (const r of hunk.removed) {
      const group = groupFor(whereIs(oldTree, r.line), hunk.newCount ? hunk.newStart : r.line);
      group.hasRemoved = true;
      group.lines.push({ sign: '-', text: r.text });
    }
    for (const a of hunk.added) {
      const group = groupFor(whereIs(newTree, a.line), a.line);
      group.hasAdded = true;
      group.lines.push({ sign: '+', text: a.text });
    }
  }
  return [...groups.values()].map(({ hasRemoved, hasAdded, ...group }) => {
    if (group.field === null) return { ...group, before: null, after: null };
    // A plain field is looked up by name. An item is looked up by its
    // place, but only on the side that has lines: a new item at place 2
    // has nothing to do with the old item that was at place 2.
    const plain = group.item === null;
    const before = plain || hasRemoved ? valueAt(oldTree, group.field, group.item) : null;
    const after = plain || hasAdded ? valueAt(newTree, group.field, group.item) : null;
    return { ...group, before, after };
  });
}

// Line ranges a diff touched, in the lines of the file it started from.
// A pure insertion sits between two lines.
function touched(file) {
  return file.hunks.map((h) =>
    h.oldCount ? { lo: h.oldStart, hi: h.oldStart + h.oldCount - 1, hunk: h } : { lo: h.oldStart + 0.5, hi: h.oldStart + 0.5, hunk: h },
  );
}

const sameText = (a, b) => a.length === b.length && a.every((x, i) => x.text === b[i].text);

// The places where both sides of a merge changed the same lines, or lines
// right next to each other, since the merge base. Git cannot choose by
// itself there, so the participant had to. Both sides making exactly the
// same change is not a conflict.
export function overlaps(ours, theirs) {
  const result = [];
  for (const a of touched(ours)) {
    for (const b of touched(theirs)) {
      if (a.lo > b.hi + 1 || b.lo > a.hi + 1) continue;
      const same =
        a.hunk.oldStart === b.hunk.oldStart &&
        a.hunk.oldCount === b.hunk.oldCount &&
        sameText(a.hunk.added, b.hunk.added);
      if (!same) result.push({ lo: Math.min(a.lo, b.lo), hi: Math.max(a.hi, b.hi) });
    }
  }
  return result;
}

async function show(git, hash, path) {
  if (!hash || !path) return null;
  return git(['show', `${hash}:${path}`]);
}

async function diffMy(git, from, to) {
  const out = await git(['diff', '--unified=0', '--no-color', '--no-renames', '--no-ext-diff', from, to, '--', MY_FOLDER]);
  return out ? parseDiff(out) : [];
}

async function changesOf(git, commit) {
  const parent = commit.parents[0] ?? EMPTY_TREE;
  const files = await diffMy(git, parent, commit.hash);
  const all = [];
  for (const file of files) {
    const [oldSource, newSource] = await Promise.all([
      file.oldPath ? show(git, commit.parents[0], file.oldPath) : null,
      file.deleted ? null : show(git, commit.hash, file.path),
    ]);
    all.push(...groupChanges(file, oldSource, newSource));
  }
  return all;
}

// For a merge with two parents: the fields where both sides changed the
// same lines, and what each side and the result said there.
async function conflictsOf(git, commit) {
  const [ours, theirs] = commit.parents;
  const baseOut = await git(['merge-base', ours, theirs]);
  const base = baseOut?.trim();
  if (!base) return [];
  const [oursFiles, theirsFiles] = await Promise.all([diffMy(git, base, ours), diffMy(git, base, theirs)]);
  const result = [];
  for (const a of oursFiles) {
    const b = theirsFiles.find((f) => f.path === a.path);
    if (!b) continue;
    const places = overlaps(a, b);
    if (!places.length) continue;
    const [baseSource, oursSource, theirsSource, resultSource] = await Promise.all([
      show(git, base, a.oldPath ?? a.path),
      a.deleted ? null : show(git, ours, a.path),
      b.deleted ? null : show(git, theirs, a.path),
      show(git, commit.hash, a.path),
    ]);
    const baseTree = outline(baseSource);
    const trees = { ours: outline(oursSource), theirs: outline(theirsSource), result: outline(resultSource) };
    const seen = new Set();
    for (const place of places) {
      const at = whereIs(baseTree, Math.max(1, Math.floor(place.lo)));
      const key = `${at.field}#${at.item}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const value = (tree) => (at.field === null ? null : valueAt(tree, at.field, at.item));
      result.push({
        path: a.path,
        field: at.field,
        item: at.item,
        ours: value(trees.ours),
        theirs: value(trees.theirs),
        result: value(trees.result),
      });
    }
  }
  return result;
}

const touchesMy = (commit) => commit.files.some((f) => f.path.startsWith(MY_FOLDER));

// Adds changes (and for merges, conflicts) to the commits that have any
// in src/my/. git(args) runs git and returns its output, or null.
export async function addMyChanges(root, git, commits) {
  for (const commit of commits) {
    const isMerge = commit.parents.length > 1;
    if (!isMerge && !touchesMy(commit)) continue;
    const key = `${root}\0${commit.hash}`;
    if (!cache.has(key)) {
      const changes = await changesOf(git, commit);
      const conflicts = isMerge && commit.parents.length === 2 ? await conflictsOf(git, commit) : [];
      cache.set(key, { changes, conflicts });
    }
    const { changes, conflicts } = cache.get(key);
    if (changes.length) commit.changes = changes;
    if (conflicts.length) commit.conflicts = conflicts;
  }
  return commits;
}
