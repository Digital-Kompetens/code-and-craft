// Tests for vite-plugins/read-git.js. Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readGitData, parseRemoteUrl } from '../vite-plugins/read-git.js';
import { makeRepo } from './helpers.js';

test('a folder without Git gives a reason instead of an error', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'code-and-craft-nogit-'));
  try {
    const data = await readGitData(dir, 'dev');
    assert.equal(data.available, false);
    assert.equal(data.reason, 'not-a-repository');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a repository without commits works', async () => {
  const repo = makeRepo();
  try {
    const data = await readGitData(repo.dir, 'dev');
    assert.equal(data.available, true);
    assert.equal(data.head.branch, 'main');
    assert.deepEqual(data.commits, []);
  } finally {
    repo.remove();
  }
});

test('dev mode: branches, commits, files, merges, reverts and status', async () => {
  const repo = makeRepo();
  try {
    repo.write('src/my/github-guide/my-bar.js', 'export default {};\n');
    const first = repo.commit('Add bar file');

    repo.git('switch', '--quiet', '-c', 'feature/bar-special');
    repo.write('src/my/github-guide/my-bar.js', "export default { specialOfTheDay: 'Soup' };\n");
    const special = repo.commit('Add soup as special');

    repo.git('switch', '--quiet', 'main');
    repo.git('merge', '--quiet', '--no-ff', '-m', 'Merge special', 'feature/bar-special');
    repo.git('revert', '--no-edit', 'HEAD', '-m', '1');

    // A saved change that is not committed, with a Swedish file name.
    repo.write('src/my/github-guide/ölkällare.css', 'body {}\n');

    const data = await readGitData(repo.dir, 'dev');
    assert.equal(data.source, 'dev');
    assert.equal(data.head.branch, 'main');
    assert.deepEqual(
      data.branches.map((b) => [b.name, b.current]),
      [['feature/bar-special', false], ['main', true]],
    );

    assert.equal(data.commits.length, 4);
    const [revert, merge, side, base] = data.commits;
    assert.equal(base.hash, first);
    assert.deepEqual(base.files, [{ path: 'src/my/github-guide/my-bar.js', change: 'A' }]);
    assert.equal(side.hash, special);
    assert.deepEqual(side.files, [{ path: 'src/my/github-guide/my-bar.js', change: 'M' }]);
    assert.equal(merge.parents.length, 2);
    assert.equal(revert.reverts, merge.hash);
    assert.match(revert.subject, /^Revert/);

    assert.deepEqual(data.status.files, [
      { path: 'src/my/github-guide/ölkällare.css', change: 'A', staged: false },
    ]);
  } finally {
    repo.remove();
  }
});

test('build mode: only main, and no status', async () => {
  const repo = makeRepo();
  try {
    repo.write('a.txt', 'a');
    repo.commit('First');
    repo.git('switch', '--quiet', '-c', 'feature/inn-sign');
    repo.write('a.txt', 'b');
    repo.commit('Only on the branch');
    repo.write('a.txt', 'not committed');

    const data = await readGitData(repo.dir, 'build');
    assert.equal(data.source, 'build');
    assert.equal(data.head.branch, 'main');
    assert.deepEqual(data.branches.map((b) => b.name), ['main']);
    assert.deepEqual(data.commits.map((c) => c.subject), ['First']);
    assert.deepEqual(data.status.files, []);
  } finally {
    repo.remove();
  }
});

test('reading Git does not touch the .git folder', async () => {
  const repo = makeRepo();
  try {
    repo.write('a.txt', 'a');
    repo.commit('First');
    repo.write('a.txt', 'changed');
    const before = statSync(join(repo.dir, '.git', 'index')).mtimeMs;
    await new Promise((resolve) => setTimeout(resolve, 20));
    await readGitData(repo.dir, 'dev');
    const after = statSync(join(repo.dir, '.git', 'index')).mtimeMs;
    assert.equal(after, before, '.git/index was rewritten, which would cause a loop');
  } finally {
    repo.remove();
  }
});

test('remote addresses from GitHub', () => {
  assert.deepEqual(parseRemoteUrl('https://github.com/anna/code-and-craft.git'), {
    owner: 'anna',
    name: 'code-and-craft',
  });
  assert.deepEqual(parseRemoteUrl('git@github.com:anna/code-and-craft.git'), {
    owner: 'anna',
    name: 'code-and-craft',
  });
  assert.equal(parseRemoteUrl('https://gitlab.com/anna/x.git'), null);
  assert.equal(parseRemoteUrl(null), null);
});
