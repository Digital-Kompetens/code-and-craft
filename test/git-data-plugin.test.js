// Tests for the dev server side of vite-plugins/git-data.js: that it
// serves the data, sends an event after a commit, and stays quiet when
// nothing happens (no loop). Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import gitData, { FILE_NAME, UPDATE_EVENT } from '../vite-plugins/git-data.js';
import { makeRepo } from './helpers.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Waits until something is true, at most a few seconds. Git is slower to
// start on Windows, so a fixed wait can be too short there.
async function waitFor(condition, ms = 5000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    if (condition()) return true;
    await wait(50);
  }
  return condition();
}

// Just enough of a Vite dev server for the plugin.
function fakeServer() {
  const sent = [];
  const middlewares = [];
  const httpServer = new EventEmitter();
  return {
    sent,
    httpServer,
    watcher: new EventEmitter(),
    ws: { send: (message) => sent.push(message) },
    middlewares: { use: (fn) => middlewares.push(fn) },
    request(url) {
      return new Promise((resolve) => {
        const res = { setHeader() {}, end: (body) => resolve(JSON.parse(body)) };
        middlewares[0]({ url }, res, () => resolve(null));
      });
    },
  };
}

async function startPlugin(dir) {
  const plugin = gitData();
  plugin.configResolved({ root: dir, base: '/' });
  const server = fakeServer();
  await plugin.configureServer(server);
  return server;
}

test('serves the data, updates after Git changes and never loops', async () => {
  const repo = makeRepo();
  const server = await startPlugin(repo.dir);
  try {
    repo.write('src/my/github-guide/my-bar.js', 'export default {};\n');
    repo.commit('Add bar file');

    const updates = () => server.sent.filter((m) => m.event === UPDATE_EVENT);
    const latest = () => updates().at(-1)?.data;
    assert.ok(await waitFor(() => latest()?.commits.length === 1), 'no event after the first commit');

    // Quiet for a while: no events when nothing happens.
    const count = updates().length;
    await wait(800);
    assert.equal(updates().length, count, 'events kept coming without any change');

    // Switching branch is seen through .git/HEAD.
    repo.git('switch', '--quiet', '-c', 'feature/bar-special');
    assert.ok(await waitFor(() => latest().head.branch === 'feature/bar-special'), 'branch switch not seen');

    // A saved file is seen through Vite's own watcher.
    repo.write('src/my/github-guide/my-bar.js', "export default { specialOfTheDay: 'Soup' };\n");
    server.watcher.emit('all', 'change', 'src/my/github-guide/my-bar.js');
    assert.ok(await waitFor(() => latest().status.files.length > 0), 'saved file not seen');
    assert.deepEqual(
      latest().status.files.map((f) => f.path),
      ['src/my/github-guide/my-bar.js'],
    );

    // The same data at the same address as on GitHub Pages.
    const served = await server.request(`/${FILE_NAME}?t=1`);
    assert.equal(served.head.branch, 'feature/bar-special');
    assert.equal(await server.request('/other.json'), null);
  } finally {
    server.httpServer.emit('close');
    // On Windows a closed watcher lets go of the folder only when Node
    // gets to run again, so wait before removing it.
    await wait(200);
    repo.remove();
  }
});
