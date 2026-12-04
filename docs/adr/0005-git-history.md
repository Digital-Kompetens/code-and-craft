# 0005: Git-historik instead of the tree

Date: 2026-12-03. Status: accepted.

## Context

The plan was a tree (a bonsai) drawn from the participant's Git history. In testing, someone who knows Git was more confused by the tree: a picture you first have to translate is two things to hold in your head. The participants will meet the real history in VS Code and on GitHub, so the app should look like that.

## Decision

- **The view is called Git-historik and is a beta.** A switch in the top bar, Scenen | Git-historik, sits on the left after the world switcher, since it is about where you are. The label Beta and a note say that the look may change. The app remembers the choice (`view` in localStorage).
- **A list, one row per commit, newest first**, like the Source Control Graph in VS Code. The graph is on the left, then the type (own icons, always with a word), the message as it was written, and what changed in plain Swedish. Merges are lower and quieter, but keep their icon and word. No emoji: they look different on every system, and screen readers read out their long names.
- **What is the participant's own:** commits that change `src/my/`, except creating a starter file, and merges that bring such commits in or had a conflict. Everything else is the original's (ADR 0001: the original never touches `src/my/`). The original's commits that come right after each other are folded into one row that can be opened. A participant who changes a file outside `src/my/` sees it as the original's. That is acceptable.
- **Before and after are worked out in the Vite plugin** (`vite-plugins/read-changes.js`): `git diff --unified=0` against the first parent, only for `src/my/`. The file is read as text on both sides (`vite-plugins/outline.js`) to find which field and which item in a list each changed line belongs to, and what it said before and after. No code from the participant's file is run. The app turns this into plain Swedish with the names from X-ray (`history/describe.js`), and shows the line as it is when it is not recognised. The result is kept per commit hash, so saving a file stays quick.
- **A solved conflict is not guessed from the message.** A merge where both sides changed the same lines, or lines right next to each other, since the merge base is a conflict, because Git cannot choose there by itself. The same change on both sides is not. The row shows both sides and what the participant chose.
- **Details open under the row**, not in a panel to the right as in the concept image, so the missions panel can stay open, and it works on a phone.
- **Where a commit is:** "bara på din dator" (not pushed) or "bara på GitHub" (fetched, not pulled), and the branch names at each commit. Only locally, and only when there is a GitHub to compare with.
- **X-ray and "Visa var" switch to the scene**, since there is nothing to mark in the history.
- On Pages only `main` is shown, as before (ADR 0001), with a note that says so.
- **The graph** (`src/shared/git/lanes.js`) keeps the first parent in the commit's lane, so `main` stays a straight line on the left.

## Consequences

- No time machine ("what the scene looked like then"): too much work for version 1.
- Changes that are not committed are counted above the list, not shown as a row.
- The plain Swedish only knows the fields in this guide. A new field shows its changed lines as they are until it gets a label.
