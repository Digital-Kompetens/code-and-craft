# 0001: Git data for the tree and the checks

Date: 2026-11-29. Status: accepted.

## Context

The tree and the round checkmarks in the missions panel need the participant's real Git history: branches, commits, merges, reverts and changes not yet committed. Locally it should update by itself after a commit. On GitHub Pages there is no Git, only what the build left behind.

Vite never watches `.git` (`**/.git/**` is always ignored), so a commit or a branch switch is invisible to it.

## Decision

- **One Vite plugin, `vite-plugins/git-data.js`, gives the app `git-data.json`.** With `npm run dev` the dev server serves it (every local branch plus `git status`). With `npm run build` it is written to `dist/` with the history of `main` only, since the published tree shows only `main`. The app always fetches `BASE_URL + 'git-data.json'`, so its code is the same in both cases. Reading Git lives in `vite-plugins/read-git.js` and knows nothing about worlds.
- **The plugin watches `.git` and `.git/refs` (recursively) itself**, plus Vite's own watcher for saved files. After 150 ms of quiet it reads Git again and sends the event `git:update` only if the data changed.
- **Every git command runs with `--no-optional-locks`.** A plain `git status` rewrites `.git/index`, which would wake the watcher and cause a loop. The "only if changed" rule is a second guard.
- **The deploy workflow checks out with `fetch-depth: 0`**, otherwise the build only sees one commit.
- **The plugin lives in `vite-plugins/` at the root**, not in `src/`, because it is Node code run by Vite, not code for the browser. The React hook `useGitData` is in `src/shared/git/` because every guide can use it. The rules about worlds are in `src/modules/github-guide/git/` because only this guide has worlds.
- **World rules.** A branch belongs to a world when the world's name is a word of its own in the branch name, in any case (`feature/bar-special`, not `foobar`). A commit belongs to a world when it changes a file in `src/my/github-guide/` with the world's name in its file name. Creating a starter file (`my-bar.js` and so on) never counts: every fork has that commit from the original, and the original never touches `src/my/` again.
- **No automatic checks on the original's own Pages site** (`source` is `build` and the owner is `Digital-Kompetens`). Nobody has forked there yet. On a participant's own site the data is their own `main` and may check things off.

## Consequences

- The tests (`npm test`, built into Node) create throwaway repositories and check the format, the world rules and that reading Git does not touch `.git/index`.
- If the participant has no Git, or opens a downloaded zip, the data says `available: false` with a reason, and everything is checked off by hand.
- Windows is to be tested by hand: `fs.watch` with `recursive` is supported there, but commits from VS Code and branch switches should be tried.
