// Tests for the round checkmarks in src/modules/github-guide/git/checks.js,
// with a stand-in for GitHub (a bare repository). Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readGitData } from '../vite-plugins/read-git.js';
import { GIT_CHECKS, isChecked, parseCheck } from '../src/modules/github-guide/git/checks.js';
import { ORIGINAL } from '../src/shared/original-repo.js';
import { makeGitHub } from './helpers.js';

const BAR_FILE = 'src/my/github-guide/my-bar.js';

// Which checks are done for a world, for example ['branch', 'commit'].
async function done(computer, worldId = 'bar', mode = 'dev') {
  const data = await readGitData(computer.dir, mode);
  return GIT_CHECKS.filter((name) => isChecked(name, data, worldId));
}

test('the list of names is fixed', () => {
  assert.deepEqual(GIT_CHECKS, ['fork', 'pages', 'branch', 'commit', 'push', 'merge', 'pull', 'revert']);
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

// ---------------------------------------------------------------------
// fork and pages (mission 1), and a word from the branch name (mission 5)
// ---------------------------------------------------------------------

test('fork: the repo is not the original', () => {
  const data = (owner, source = 'dev') => ({ available: true, source, repo: owner ? { owner } : null, commits: [] });
  assert.equal(isChecked('fork', data('anna'), 'bar'), true);
  assert.equal(isChecked('fork', data(ORIGINAL.owner), 'bar'), false);
  assert.equal(isChecked('fork', data(ORIGINAL.owner.toUpperCase()), 'bar'), false);
  assert.equal(isChecked('fork', data(null), 'bar'), false);
});

test('pages: only on a page built from a fork', () => {
  const data = (owner, source) => ({ available: true, source, repo: { owner }, commits: [] });
  assert.equal(isChecked('pages', data('anna', 'build'), 'bar'), true);
  assert.equal(isChecked('pages', data('anna', 'dev'), 'bar'), false);
  assert.equal(isChecked('pages', data(ORIGINAL.owner, 'build'), 'bar'), false);
});

test('a word is only allowed on branch, push and merge', () => {
  assert.deepEqual(parseCheck('merge  Soup'), { name: 'merge', word: 'soup', extra: false });
  assert.equal(isChecked('commit soup', { available: true, commits: [] }, 'bar'), false);
});

test('mission 4: push by word, kept after the branch is merged and deleted on GitHub', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    const check = async (spec) => isChecked(spec, await readGitData(computer.dir, 'dev'), 'bar');

    // An earlier push makes plain push true, but not push menu.
    computer.write(BAR_FILE, "export default { specialOfTheDay: 'Soup' };\n");
    computer.commit('Add soup as special');
    computer.git('push', '--quiet');
    assert.equal(await check('push'), true);

    computer.git('switch', '--quiet', '-c', 'feature/bar-menu');
    computer.write(BAR_FILE, "export default { menu: [{ name: 'Tea' }] };\n");
    computer.commit('Add a dish to the menu');
    assert.equal(await check('push menu'), false);

    computer.git('push', '--quiet', '-u', 'origin', 'feature/bar-menu');
    assert.equal(await check('push menu'), true);
    assert.equal(await check('push soup'), false);
    // A branch in another world never counts.
    assert.equal(isChecked('push menu', await readGitData(computer.dir, 'dev'), 'inn'), false);

    // Merged into main on GitHub, then the branch is deleted there.
    const onGitHub = github.clone();
    onGitHub.git('merge', '--quiet', '--no-ff', '-m', 'Merge pull request #1', 'origin/feature/bar-menu');
    onGitHub.git('push', '--quiet', 'origin', 'main', ':feature/bar-menu');
    computer.git('fetch', '--quiet', '--prune');
    assert.equal(await check('push menu'), true);
  } finally {
    github.remove();
  }
});

test('mission 5: branches and merges by word, also a fast-forward', async () => {
  const github = makeGitHub();
  try {
    const computer = github.clone();
    const check = async (spec) => isChecked(spec, await readGitData(computer.dir, 'dev'), 'bar');

    computer.git('switch', '--quiet', '-c', 'feature/bar-soup');
    assert.equal(await check('branch soup'), true);
    assert.equal(await check('branch pie'), false);
    // A new branch with no commits of its own is not merged yet.
    assert.equal(await check('merge soup'), false);

    computer.write(BAR_FILE, 'export default { specialOfTheDay: "Soup" };\n');
    computer.commit('Make soup today\'s special');
    computer.git('switch', '--quiet', 'main');
    computer.git('switch', '--quiet', '-c', 'feature/bar-pie');
    computer.write(BAR_FILE, 'export default { specialOfTheDay: "Pie" };\n');
    computer.commit('Make pie today\'s special');
    computer.git('switch', '--quiet', 'main');
    assert.equal(await check('merge soup'), false);

    // main has not moved, so this is a fast-forward without a merge commit.
    computer.git('merge', '--quiet', 'feature/bar-soup');
    assert.equal(await check('merge soup'), true);
    assert.equal(await check('merge pie'), false);

    // The conflict, solved by taking the pie.
    try {
      computer.git('merge', '--quiet', 'feature/bar-pie');
    } catch {
      // git exits with an error when there is a conflict
    }
    computer.write(BAR_FILE, 'export default { specialOfTheDay: "Pie" };\n');
    computer.git('add', BAR_FILE);
    computer.git('commit', '--quiet', '--no-edit');
    assert.equal(await check('merge pie'), true);

    // Deleting the branches keeps the merge of pie (a merge commit names
    // it); the fast-forward of soup left no trace once its branch is gone.
    computer.git('branch', '--quiet', '-D', 'feature/bar-pie');
    assert.equal(await check('merge pie'), true);
    // The inn has nothing.
    assert.equal(isChecked('merge pie', await readGitData(computer.dir, 'dev'), 'inn'), false);
  } finally {
    github.remove();
  }
});
