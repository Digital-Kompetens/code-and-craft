// =====================================================================
// Reads the Git history and status of a folder and returns plain data.
// Used by the Vite plugin in git-data.js, both by "npm run dev" and by
// "npm run build". It knows nothing about guides or worlds.
//
// Every command runs with --no-optional-locks. A plain "git status"
// rewrites .git/index, which would wake up the watcher in git-data.js
// and make it read Git again and again in a loop.
// =====================================================================

import { execFile } from 'node:child_process';
import { addMyChanges } from './read-changes.js';

// Separators that never appear in commit messages or file names.
const RECORD = '\x1e';
const FIELD = '\x1f';
const END_OF_HEADER = '\x1d';

// The newest commits to include. Enough for a long course, small enough
// to keep the JSON file light.
export const MAX_COMMITS = 500;

function git(cwd, args) {
  return new Promise((resolve, reject) => {
    execFile(
      'git',
      // core.quotepath=false keeps file names with å, ä and ö readable.
      ['--no-optional-locks', '-c', 'core.quotepath=false', ...args],
      { cwd, maxBuffer: 32 * 1024 * 1024, windowsHide: true },
      (error, stdout) => (error ? reject(error) : resolve(stdout)),
    );
  });
}

// Runs git and returns null instead of throwing, for commands that
// fail in normal situations (no commits yet, no remote, detached HEAD).
async function gitOrNull(cwd, args) {
  try {
    return await git(cwd, args);
  } catch {
    return null;
  }
}

// Where the repository is, or why there is none.
export async function findRepository(cwd) {
  try {
    const out = await git(cwd, ['rev-parse', '--show-toplevel', '--absolute-git-dir']);
    const [topLevel, gitDir] = out.trim().split('\n');
    return { available: true, topLevel, gitDir };
  } catch (error) {
    // ENOENT: the git program itself was not found.
    const reason = error.code === 'ENOENT' ? 'git-not-installed' : 'not-a-repository';
    return { available: false, reason };
  }
}

// "https://github.com/owner/name.git" or "git@github.com:owner/name.git".
export function parseRemoteUrl(url) {
  const match = /github\.com[/:]([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec((url ?? '').trim());
  return match ? { owner: match[1], name: match[2] } : null;
}

async function readRepo(cwd) {
  // In GitHub Actions this is always set and always right.
  if (process.env.GITHUB_REPOSITORY) {
    const [owner, name] = process.env.GITHUB_REPOSITORY.split('/');
    return { owner, name };
  }
  return parseRemoteUrl(await gitOrNull(cwd, ['remote', 'get-url', 'origin']));
}

async function readCurrentBranch(cwd) {
  // Fails when HEAD is detached, which is not a branch.
  const out = await gitOrNull(cwd, ['symbolic-ref', '--quiet', '--short', 'HEAD']);
  return out ? out.trim() : null;
}

// Where a branch started: the oldest entry in its reflog, which Git
// writes when the branch is created ("branch: Created from main").
// Mission 5 needs it: merging a branch into a main that has not moved
// makes no merge commit (fast-forward), so only the start tells whether
// the branch had commits of its own. The reflog is local and expires
// after 90 days, so this is null when it is missing.
async function readBranchStart(cwd, name) {
  const out = await gitOrNull(cwd, ['reflog', 'show', '--format=%H', `refs/heads/${name}`, '--']);
  const hashes = (out ?? '').split('\n').filter(Boolean);
  return hashes.length ? hashes[hashes.length - 1] : null;
}

async function readBranches(cwd, current) {
  const out = await gitOrNull(cwd, ['for-each-ref', 'refs/heads', '--format=%(refname:short)%09%(objectname)']);
  if (!out) return [];
  const branches = out
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [name, hash] = line.split('\t');
      return { name, hash, current: name === current };
    });
  return Promise.all(branches.map(async (branch) => ({ ...branch, start: await readBranchStart(cwd, branch.name) })));
}

// The branches on GitHub, as this computer last saw them: refs/remotes/origin/*.
// They change on push, fetch and pull, never by themselves, so a merge made
// on GitHub shows up here only after Fetch or Pull.
// Names come without "origin/". origin/HEAD only points at another branch
// and is skipped. Other remotes (for example "upstream") are left out.
async function readRemoteBranches(cwd) {
  const out = await gitOrNull(cwd, [
    'for-each-ref',
    'refs/remotes/origin',
    '--format=%(refname:lstrip=3)%09%(objectname)%09%(symref)',
  ]);
  if (!out) return [];
  return out
    .split('\n')
    .filter(Boolean)
    .map((line) => line.split('\t'))
    .filter(([name, , symref]) => name !== 'HEAD' && !symref)
    .map(([name, hash]) => ({ name, hash }));
}

// "M" for changed, "A" for added, "D" for deleted. Anything else counts as changed.
function simpleChange(letter) {
  return letter === 'A' || letter === 'D' ? letter : 'M';
}

// Parses the output of git log with the format below.
export function parseLog(out) {
  return out
    .split(RECORD)
    .filter((record) => record.includes(END_OF_HEADER))
    .map((record) => {
      const [header, fileList] = record.split(END_OF_HEADER);
      const [hash, parents, date, subject, body] = header.split(FIELD);
      // With -z the file list is "M\0path\0A\0path\0...".
      const parts = fileList.split('\0').map((part) => part.replace(/^\n+/, '')).filter(Boolean);
      const files = [];
      for (let i = 0; i + 1 < parts.length; i += 2) {
        files.push({ path: parts[i + 1], change: simpleChange(parts[i][0]) });
      }
      const reverted = /This reverts commit ([0-9a-f]{7,40})/.exec(body ?? '');
      return {
        hash,
        parents: parents ? parents.split(' ') : [],
        date,
        subject,
        files,
        reverts: reverted ? reverted[1] : null,
      };
    });
}

async function readCommits(cwd, revisions) {
  const out = await gitOrNull(cwd, [
    'log',
    ...revisions,
    `--max-count=${MAX_COMMITS}`,
    '--date-order',
    '--no-renames',
    '--name-status',
    '-z',
    `--format=${RECORD}%H${FIELD}%P${FIELD}%aI${FIELD}%s${FIELD}%b${END_OF_HEADER}`,
  ]);
  // null when there are no commits yet, or the branch does not exist.
  const commits = out ? parseLog(out) : [];
  // Before and after in src/my/, for the Git history.
  return addMyChanges(cwd, (args) => gitOrNull(cwd, args), commits);
}

// Parses "git status --porcelain=v1 -z".
export function parseStatus(out) {
  const parts = out.split('\0');
  const files = [];
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i];
    if (entry.length < 4) continue;
    const x = entry[0];
    const y = entry[1];
    const path = entry.slice(3);
    // A renamed file is followed by its old name, which we skip.
    if (x === 'R' || x === 'C') i++;
    let change = 'M';
    if (x === '?' || x === 'A') change = 'A';
    else if (x === 'D' || y === 'D') change = 'D';
    files.push({ path, change, staged: x !== ' ' && x !== '?' });
  }
  return files;
}

async function readStatus(cwd) {
  const out = await gitOrNull(cwd, ['status', '--porcelain=v1', '-z', '--untracked-files=all']);
  return { files: out ? parseStatus(out) : [] };
}

// mode "dev": every local branch, the branches on GitHub and the changes
// not yet committed.
// mode "build": only main, since the published tree shows only main.
export async function readGitData(cwd, mode = 'dev') {
  const repository = await findRepository(cwd);
  if (!repository.available) {
    return { source: mode, available: false, reason: repository.reason };
  }
  const root = repository.topLevel;
  const current = await readCurrentBranch(root);
  const [repo, allBranches] = await Promise.all([readRepo(root), readBranches(root, current)]);

  if (mode === 'build') {
    const main = allBranches.filter((branch) => branch.name === 'main');
    return {
      source: 'build',
      available: true,
      repo,
      head: { branch: 'main' },
      branches: main.map((branch) => ({ ...branch, current: true })),
      // Pages is built from what is on GitHub, so main is on GitHub too.
      remoteBranches: main.map(({ name, hash }) => ({ name, hash })),
      commits: main.length ? await readCommits(root, ['refs/heads/main']) : [],
      status: { files: [] },
    };
  }

  const [remoteBranches, commits, status] = await Promise.all([
    readRemoteBranches(root),
    // The branches on GitHub too, so that a merge made there is in the
    // history after Fetch, before the participant has pulled it.
    readCommits(root, ['--branches', '--remotes=origin', 'HEAD']),
    readStatus(root),
  ]);
  return {
    source: 'dev',
    available: true,
    repo,
    head: { branch: current },
    branches: allBranches,
    remoteBranches,
    commits,
    status,
  };
}
