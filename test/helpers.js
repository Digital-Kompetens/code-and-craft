// Small tools for the tests: a throwaway Git repository in a temp folder.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';

// On Windows a folder can stay locked for a moment after a watcher is
// closed, so removing it is retried instead of failing the test.
const REMOVE = { recursive: true, force: true, maxRetries: 10, retryDelay: 100 };

export function makeRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'code-and-craft-test-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8' });
  git('init', '--quiet', '--initial-branch=main');
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.com');
  git('config', 'commit.gpgsign', 'false');
  // Same line endings on every computer, and no warnings about them.
  git('config', 'core.autocrlf', 'false');

  const write = (path, text) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  const commit = (message) => {
    git('add', '--all');
    git('commit', '--quiet', '-m', message);
    return git('rev-parse', 'HEAD').trim();
  };
  const remove = () => rmSync(dir, REMOVE);

  return { dir, git, write, commit, remove };
}

// A stand-in for GitHub: a bare repository with main, holding the
// starter file every fork gets. clone() gives a computer that works
// against it, with origin pointing there.
export function makeGitHub() {
  const dir = mkdtempSync(join(tmpdir(), 'code-and-craft-github-'));
  execFileSync('git', ['init', '--quiet', '--bare', '--initial-branch=main', dir]);
  const clones = [];

  const clone = () => {
    const parent = mkdtempSync(join(tmpdir(), 'code-and-craft-clone-'));
    const cloneDir = join(parent, 'code-and-craft');
    // core.autocrlf must be set before the files are checked out.
    execFileSync('git', ['clone', '--quiet', '-c', 'core.autocrlf=false', dir, cloneDir], { stdio: 'ignore' });
    clones.push(parent);
    const git = (...args) => execFileSync('git', args, { cwd: cloneDir, encoding: 'utf8' });
    git('config', 'user.name', 'Test');
    git('config', 'user.email', 'test@example.com');
    git('config', 'commit.gpgsign', 'false');
    const write = (path, text) => {
      mkdirSync(dirname(join(cloneDir, path)), { recursive: true });
      writeFileSync(join(cloneDir, path), text);
    };
    const commit = (message) => {
      git('add', '--all');
      git('commit', '--quiet', '-m', message);
      return git('rev-parse', 'HEAD').trim();
    };
    return { dir: cloneDir, git, write, commit };
  };

  // The original's first commit, which creates the starter file.
  const original = clone();
  original.write('src/my/github-guide/my-bar.js', 'export default {};\n');
  original.commit('Add starter files');
  original.git('push', '--quiet', 'origin', 'main');

  const remove = () => {
    rmSync(dir, REMOVE);
    for (const parent of clones) rmSync(parent, REMOVE);
  };
  return { dir, clone, remove };
}
