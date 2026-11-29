// =====================================================================
// Vite plugin: gives the app the Git history as git-data.json.
//
// npm run dev   The file is served by the dev server and covers every
//               local branch plus the changes not yet committed. When
//               Git changes, the page gets the event "git:update" with
//               the new data, without reloading.
// npm run build The file is written to dist/ and covers only main,
//               since the published tree shows only main.
//
// Vite never watches the .git folder, so this plugin watches it itself.
// See docs/adr/0001-git-data.md.
// =====================================================================

import { watch } from 'node:fs';
import { join } from 'node:path';
import { readGitData, findRepository } from './read-git.js';

export const FILE_NAME = 'git-data.json';
export const UPDATE_EVENT = 'git:update';

// Git touches several files for one commit. Wait until it is done.
const WAIT_MS = 150;

export default function gitData() {
  let root = process.cwd();
  let base = '/';

  return {
    name: 'code-and-craft:git-data',

    configResolved(config) {
      root = config.root;
      base = config.base;
    },

    async configureServer(server) {
      let json = JSON.stringify(await readGitData(root, 'dev'));
      let timer = null;
      let reading = false;
      let readAgain = false;

      async function refresh() {
        if (reading) {
          readAgain = true;
          return;
        }
        reading = true;
        try {
          const data = await readGitData(root, 'dev');
          const next = JSON.stringify(data);
          // Only tell the page when something actually changed. This also
          // stops any loop, should reading Git ever touch .git again.
          if (next !== json) {
            json = next;
            server.ws.send({ type: 'custom', event: UPDATE_EVENT, data });
          }
        } finally {
          reading = false;
          if (readAgain) {
            readAgain = false;
            schedule();
          }
        }
      }

      function schedule() {
        clearTimeout(timer);
        timer = setTimeout(refresh, WAIT_MS);
      }

      // Serve the latest data at the same address as on GitHub Pages.
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? '').split('?')[0];
        if (path !== `${base}${FILE_NAME}`) return next();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(json);
      });

      // Saved files change the status. Vite already watches the project.
      server.watcher.on('all', schedule);

      // Commits, branch switches, merges and pulls change files in .git.
      // The folder itself holds HEAD, index and packed-refs; refs/ holds
      // one file per branch, in subfolders for names like feature/bar-special.
      const watchers = [];
      const repository = await findRepository(root);
      if (repository.available) {
        const targets = [
          [repository.gitDir, {}],
          [join(repository.gitDir, 'refs'), { recursive: true }],
        ];
        for (const [folder, options] of targets) {
          try {
            const watcher = watch(folder, options, schedule);
            // A watcher error should never stop the dev server.
            watcher.on('error', () => {});
            watchers.push(watcher);
          } catch {
            // The folder is missing or cannot be watched. The data is
            // still read whenever a project file is saved.
          }
        }
      }

      server.httpServer?.on('close', () => {
        clearTimeout(timer);
        for (const watcher of watchers) watcher.close();
      });
    },

    async generateBundle() {
      // Vite 8 can build several environments. The file belongs to the browser build.
      if (this.environment && this.environment.name !== 'client') return;
      const data = await readGitData(root, 'build');
      this.emitFile({ type: 'asset', fileName: FILE_NAME, source: JSON.stringify(data) });
    },
  };
}
