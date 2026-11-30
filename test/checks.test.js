// Tests for the round checkmarks in src/modules/github-guide/git/checks.js,
// with a stand-in for GitHub (a bare repository). Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readGitData } from '../vite-plugins/read-git.js';
import { GIT_CHECKS, isChecked } from '../src/modules/github-guide/git/checks.js';
import { makeGitHub } from './helpers.js';

const BAR_FILE = 'src/my/github-guide/my-bar.js';

// Which checks are done for a world, for example ['branch', 'commit'].
async function done(computer, worldId = 'bar', mode = 'dev') {
  const data = await readGitData(computer.dir, mode);
  return GIT_CHECKS.filter((name) => isChecked(name, data, worldId));
}

test('the list of names is fixed', () => {
  assert.deepEqual(GIT_CHECKS, ['branch', 'commit', 'push', 'merge', 'pull', 'revert']);
});

test('unknown names and missing data are never checked', () => {
  assert.equal(isChecked('deploy', { available: true, commits: [] }, 'bar'), false);
  assert.equal(isChecked('commit', { available: false }, 'bar'), false);
  assert.equal(isChecked('commit', null, 'bar'), false);
});

test('the branches on GitHub are read, without origin/HEAD', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    computer.git('switch', '--quiet', '-c', 'feature/bar-special');
    computer.git('push', '--quiet', '-u', 'origin', 'feature/bar-special');
    const data = await readGitData(computer.dir, 'dev');
    assert.deepEqual(data.remoteBranches.map((b) => b.name).sort(), ['feature/bar-special', 'main']);
    assert.deepEqual(data.branches.map((b) => b.name).sort(), ['feature/bar-special', 'main']);
  } finally {
    github.remove();
  }
});

test('a whole round: branch, commit, push, merge on GitHub, fetch and pull', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    assert.deepEqual(await done(computer), []);

    computer.git('switch', '--quiet', '-c', 'feature/bar-special');
    assert.deepEqual(await done(computer), ['branch']);

    computer.write(BAR_FILE, "export default { specialOfTheDay: 'Soup' };\n");
    computer.commit('Add soup as special');
    assert.deepEqual(await done(computer), ['branch', 'commit']);

    computer.git('push', '--quiet', '-u', 'origin', 'feature/bar-special');
    assert.deepEqual(await done(computer), ['branch', 'commit', 'push']);

    // The pull request is merged on GitHub, here by someone else's clone.
    const onGitHub = github.clone();
    onGitHub.git('merge', '--quiet', '--no-ff', '-m', 'Merge pull request #1', 'origin/feature/bar-special');
    onGitHub.git('push', '--quiet', 'origin', 'main');

    // This computer has not heard about the merge yet.
    assert.deepEqual(await done(computer), ['branch', 'commit', 'push']);

    // Fetch: the merge is seen on GitHub, but main here is still behind.
    computer.git('fetch', '--quiet');
    assert.deepEqual(await done(computer), ['branch', 'commit', 'push', 'merge']);

    // Pull on main brings the merge down.
    computer.git('switch', '--quiet', 'main');
    computer.git('pull', '--quiet');
    assert.deepEqual(await done(computer), ['branch', 'commit', 'push', 'merge', 'pull']);

    // Nothing of this belongs to the inn.
    assert.deepEqual(await done(computer, 'inn'), []);
  } finally {
    github.remove();
  }
});

test('a push straight to main is not a merge', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    computer.write(BAR_FILE, "export default { name: 'Bältet' };\n");
    computer.commit('Rename the bar');
    computer.git('push', '--quiet', 'origin', 'main');
    assert.deepEqual(await done(computer), ['commit', 'push']);
  } finally {
    github.remove();
  }
});

test('a merge made here and pushed counts as merge and pull', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    computer.git('switch', '--quiet', '-c', 'feature/bar-special');
    computer.write(BAR_FILE, "export default { specialOfTheDay: 'Soup' };\n");
    computer.commit('Add soup as special');
    computer.git('switch', '--quiet', 'main');
    computer.git('merge', '--quiet', '--no-ff', '-m', 'Merge special', 'feature/bar-special');
    // Merged here, not pushed: the merge counts, but nothing is on GitHub.
    assert.deepEqual(await done(computer), ['branch', 'commit', 'merge']);

    computer.git('push', '--quiet', 'origin', 'main');
    assert.deepEqual(await done(computer), ['branch', 'commit', 'push', 'merge', 'pull']);
  } finally {
    github.remove();
  }
});

test('a revert counts when it undoes something in the world', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    computer.write('README.md', 'Hello\n');
    computer.commit('Add readme');
    computer.git('revert', '--no-edit', 'HEAD');
    assert.equal((await done(computer)).includes('revert'), false);

    computer.write(BAR_FILE, "export default { specialOfTheDay: 'Oops' };\n");
    computer.commit('Add a mistake on purpose');
    computer.git('revert', '--no-edit', 'HEAD');
    assert.equal((await done(computer)).includes('revert'), true);
    assert.equal((await done(computer, 'inn')).includes('revert'), false);
  } finally {
    github.remove();
  }
});

test('a published page: main counts as pushed, but pull can never be seen', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    computer.git('switch', '--quiet', '-c', 'feature/bar-special');
    computer.write(BAR_FILE, "export default { specialOfTheDay: 'Soup' };\n");
    computer.commit('Add soup as special');
    computer.git('switch', '--quiet', 'main');
    computer.git('merge', '--quiet', '--no-ff', '-m', 'Merge special', 'feature/bar-special');

    const data = await readGitData(computer.dir, 'build');
    assert.deepEqual(data.remoteBranches, data.branches.map(({ name, hash }) => ({ name, hash })));
    // No branch for the world: the published data has only main.
    assert.deepEqual(await done(computer, 'bar', 'build'), ['commit', 'push', 'merge']);
  } finally {
    github.remove();
  }
});
