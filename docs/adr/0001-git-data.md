# 0001: Git data for the tree and the checks

Date: 2026-11-29. Status: accepted. The tree became the Git history, see ADR 0005.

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
- **No automatic checks on the original's own Pages site** (`source` is `build` and the owner is the original's, from `package.json`, see ADR 0003). Nobody has forked there yet. On a participant's own site the data is their own `main` and may check things off.

## Consequences

- The tests (`npm test`, built into Node) create throwaway repositories and check the format, the world rules and that reading Git does not touch `.git/index`.
- If the participant has no Git, or opens a downloaded zip, the data says `available: false` with a reason, and everything is checked off by hand.
- Windows is to be tested by hand: `fs.watch` with `recursive` is supported there, but commits from VS Code and branch switches should be tried.

## Addition 2026-11-30: branches on GitHub, and the checks

### Context

The missions need to see `push` (the commit is on GitHub), `merge` (it has come into `main`) and `pull` (a merge from GitHub is in `main` on this computer). The data held only local branches, so nothing on GitHub could be seen.

### Decision

- **`remoteBranches`** lists the branches in `refs/remotes/origin/*`, without `origin/` and without `origin/HEAD`. It sits next to `branches`, which stays local only. Other remotes are left out. `git log` reads these branches too, so a merge made on GitHub is in the history before it has been pulled. In build mode `remoteBranches` is a copy of `main`, since Pages is built from what is on GitHub.
- **The app only knows what Git on this computer knows about GitHub.** A push updates `origin/…` at once. A merge made on GitHub shows up only after Fetch or Pull. The missions must say so, or it looks like the app is broken.
- **The checks live in `src/modules/github-guide/git/checks.js`**, with the fixed list `branch`, `commit`, `push`, `merge`, `pull` and `revert`. The content check uses the same list. Walking the history (`src/shared/git/history.js`) knows nothing about worlds.
- **Only a real merge commit counts as `merge`.** Otherwise a push straight to `main` in mission 2 would check off mission 4 in advance. "Squash and merge" and "Rebase and merge" on GitHub make no merge commit and do not count; the missions use "Create a merge commit", which is the default and the only one that gives a graft in the tree.
- **The checks look at the state, not at how the participant got there.** A merge made locally and pushed counts as both `merge` and `pull`.
- **`pull` is never checked on a published page**, which has no computer to pull to.

## Addition 2026-12-02: where a branch started

Each local branch has `start`: the oldest hash in its reflog, which Git writes when the branch is created. Mission 5 needs it, because merging a branch into a `main` that has not moved is a fast-forward and leaves no merge commit. `start` is `null` when the reflog is missing (it is local, and expires after 90 days). Reading the reflog writes nothing, so it cannot wake the watcher.
