# 0002: The mission format and where the handbook lives

Date: 2026-11-30. Status: accepted.

## Context

The guide has two kinds of text. The handbook holds every explanation. The missions are the exercises, shown one at a time in the missions panel. Both must also read well as plain Markdown on GitHub, and later as a Word file made with pandoc, so a coach can edit them without learning any special syntax.

The panel needs to find the title, the intro, the checklist and the folds in a mission, know which checklist lines the app can check in Git, and fill in names that depend on the world.

## Decision

### The handbook

- **One handbook per guide, in `handbooks/<module id>.md` at the root**, for example `handbooks/github-guide.md`. Everyone can find it without digging through the modules. This is the one exception to "everything for a guide lives in its folder" (see `CLAUDE.md`). Removing a guide means removing its handbook too.
- **It can be read on its own**, without the app. code-and-craft is the example project. What only applies to the missions stands in visible paragraphs that start with `> **I uppdragen:**` and end with a link to the mission where you practise it.
- **Headings are the anchors**, with GitHub's rules: lower case, spaces become hyphens, punctuation is removed, letters like å, ä and ö stay. `headingAnchor()` in `src/shared/missions/parseMission.js` does the same.

### A mission file

- **The missions live in the guide's folder**, `src/modules/<module id>/missions/`, one file each. The order comes from the file name (`01-own-place.md`, `02-first-change.md`, ...). No front matter.
- **Fixed headings.** `#` is the title. Right after it may come a quote that starts with `> Platshållare:` and explains the placeholders for readers on GitHub; the panel leaves it out. The text before the first `##` is the intro. Then come these `##` headings, in this order: `Det här behövs`, `Checklista`, `Visa hur på GitHub`, `Visa hur i VS Code`, `Visa kommandot i terminalen`, `I par`, `Om något blir fel` (order changed 2026-12-05, see the addition at the end). Only the title, `Checklista` and the link to the handbook are required. Headings that are there must be spelled right and come in order.
- **The last line is a link to the handbook**, for example `[Läs mer om fork i handboken](../../../../handbooks/github-guide.md#fork)`. The panel shows it as "read more".
- **Markers at the end of a checklist line**, as HTML comments, so they are invisible on GitHub and in Word:
  - `<!-- git: name -->`: the app checks the line off when it sees it in Git (a round, blue checkmark). The names are `GIT_CHECKS` in `src/modules/github-guide/git/checks.js`: `fork`, `pages`, `branch`, `commit`, `push`, `merge`, `pull` and `revert`. `branch`, `push` and `merge` may carry one word from the branch name, `<!-- git: merge soup -->`, for a mission with more than one branch (see the additions below).
  - `<!-- show: name -->`: the thing on the page that the line is about. The panel shows a "Visa var" button on the line, which turns on X-ray and marks that thing (ADR 0004). The names are `XRAY_NAMES` in `src/modules/github-guide/xray/targets.js`: `name`, `hours`, `menu` and `special`. `npm run check` stops on a name that is not in the list.
  - A line without a marker is checked off by the participant (a square, green checkmark).
  - A line that starts with `Frivilligt` is optional and does not count toward "done".
- **Checks are per world, not per mission.** They look at the state of Git. `commit` and `push` are therefore already checked after mission 2, so later missions only mark what is new there.
- **Placeholders**: `{world}` (`bar`, `inn`, `cafe`), `{myFile}` (`my-bar.js` and so on) `{owner}` (the user name on GitHub, read from Git) and `{repo}` (the repo's name on GitHub, read from Git, since a fork can be renamed). The panel fills them in for the world you are in.

### One reader for both

`src/shared/missions/parseMission.js` reads the format. The panel uses it in the browser, and `scripts/check-content.js` uses it in Node, so they can never disagree. It understands only the Markdown the missions use: headings, paragraphs, lists, code blocks, quotes, and inline code, bold and links.

The content check (`npm run check`, run before every build) says when:

- a heading is unknown, misspelled or out of order, or the checklist or the handbook link is missing
- a `<!-- git: … -->` name is not in `GIT_CHECKS`
- a placeholder is unknown, or used but not explained in `> Platshållare:`
- a link in a mission or a handbook goes to a file or heading that does not exist

## Consequences

- Renaming a heading in the handbook breaks links, and the content check says which.
- The panel (`src/shared/missions/MissionsPanel.jsx`) is shared by every guide. A guide gives it its missions, its checks and its look (the theme of the panel, in its own CSS).
- In version 1.0 the panel links to the handbook on GitHub. When the handbook becomes a page in the app (1.1), only `resolveLink` in the guide's `missions/index.js` changes.
- Pandoc reads the handbook as `gfm` and should not add its own table of contents, since the handbook has one.

## Addition 2026-12-02: fork, pages and a word from the branch name

After the test fork, missions 1 and 5 get round checkmarks too.

- **`fork`:** the repo is not the original (the owner from `origin` locally, from `GITHUB_REPOSITORY` on Pages, compared with `package.json`, see ADR 0003). Not per world: forking is done once for the whole repo.
- **`pages`:** the page is built on GitHub from a fork, that is the participant's own published page. Locally the participant checks the line off by hand.
- **Mission 1 shows the explanation of the checkmarks** (`LEGEND_ON`), since that is where the first round checkmarks are. On the original's page, before forking, the participant checks everything off by hand, as before.
- **A word from the branch name:** `<!-- git: branch soup -->` is a branch for the world with `soup` as a word in its name. `<!-- git: merge soup -->` is that branch merged into `main`: the branch has moved from where it started and its newest commit is in `main`. The first merge in mission 5 is a fast-forward and makes no merge commit, so the start is read from the branch's reflog (ADR 0001). If the branch has been deleted, a merge commit in `main` whose message names it counts ("Merge branch 'feature/bar-pie'"). Only `branch` and `merge` take a word; the content check says so.
- **Not for "Byt till main":** a check on the current branch would disappear as soon as the participant switches again.

## Addition 2026-12-02: the section I par

`## I par` is a fixed, optional heading after Checklista. It says how to do the mission together with someone else. The panel shows it as a visible box under the checklist, like Det här behövs, so that it is not hidden under Om något blir fel. Mission 5 uses it.

## Addition 2026-12-02: pictures in the handbook

Screenshots live only in the handbook (the panel shows no pictures), in `handbooks/images/<module id>/`, with English file names such as `fork-copy-main-only.png`. They are cropped, marked with numbered frames (not colour alone) and saved as small PNGs by `scripts/handbook-images/annotate.py` (Python and Pillow), so that they all look the same. `images.json` next to it records the source screenshot, crop and marks of every picture, so a picture can be retaken by changing one entry and running the script again. Each has alt text that says what it shows and what each number marks. `npm run check` stops on a picture without alt text, on a path that does not exist, and on a picture that no handbook uses, since every picture has to be retaken when GitHub or VS Code changes. The one exception is the picture of the app itself at the top of `README.md`. It lives in `docs/images/` and is taken by `scripts/readme-image/take.py`, so it can be retaken with one command when the scene or the panel changes.

## Addition 2026-12-03: changing a checklist after the course has started

The participant's own checkmarks are stored as the index of the line in the checklist (`missions:<world>` in `localStorage`). A line added, removed or moved shifts every checkmark after it, so a participant's square checkmarks can land on the wrong lines. Change the checklists freely before a course starts. After that, add new lines at the end, or accept that participants check some lines again. Stable ids per line were considered and left out: they add syntax to every line for a problem that only shows up when a running course gets a new version.

## Addition 2026-12-05: Visa hur på GitHub, and where: home

From ADR 0007.

- **`## Visa hur på GitHub`** is a fold for steps taken on github.com, before `Visa hur i VS Code`. Mission 1 uses it.
- **The folds come right after the checklist.** The order is now `Checklista`, `Visa hur på GitHub`, `Visa hur i VS Code`, `Visa kommandot i terminalen`, `I par`, `Om något blir fel`, in the file and in the panel. Before, `I par` came first and the folds lay at the bottom, where the tester never found them.
- **`<!-- where: home -->`** marks a line that is done on the participant's computer. When mission 1 is ticked in advance on the computer, such a line is left empty. `npm run check` accepts no other value.
- **`> **I uppdragen:**` paragraphs name the mission without a link.** The handbook links to the app on the original's site once, last in Om handboken. The mission files are for the app; on GitHub they are a readable copy.

## Addition 2026-12-13: push with a word

`push` may carry a word too, so `branch`, `push` and `merge` take one. Plain `push` is done for the world after mission 2, so a `<!-- git: push -->` on Publish Branch in mission 4 would be checked before the participant starts. `<!-- git: push menu -->` is the branch with `menu` in its name on GitHub: GitHub has such a branch for the world, or the branch on this computer has commits of its own and its newest commit is on GitHub. The second part keeps the checkmark after the pull request is merged and the branch is deleted on GitHub.

Left for 1.1: round checkmarks for the commit lines in missions 3 and 5. Plain `commit` is already done after mission 2, and "the branch has moved from where it started" would uncheck the line again at Undo Last Commit. The messages in the branch's reflog ("commit: …", "reset: moving to HEAD~") would hold, but need a new reader. Adding a marker to a line later moves no one's checkmarks.

## Addition 2026-12-13: I par last, Frivilligt in bold, and a key under every picture

From test round 2.1.

- **`## I par` comes last**, after `Om något blir fel`, in the file and in the panel. The folds stay right under the checklist (2026-12-05), and Om något blir fel now lies with them, so all the help is in one place. A mission with I par ends its checklist with a `Frivilligt` line that points to it, so working in pairs reads as the last, optional step. Putting the I par box right after the checklist was considered and left out: that was the order before 2026-12-05, when the tester never found the folds below it.
- **`Frivilligt` is bold** at the start of the line, so an optional line stands out by more than its words. The box keeps its shape, which only says who checks it off. The explanation of the checkmarks says that Frivilligt lines do not count toward done. (The screen reader no longer hears "Frivilligt" twice.)
- **Every picture with marks has a line under it** that says what each mark is, for example "**1** Knappen Run workflow." The alt text then only says what the picture shows, so a screen reader does not hear the same thing twice. Before, only the alt text explained the marks, and nobody who sees the picture reads it.
- **Numbers mean an order.** Pictures of steps are numbered in the order of the steps. A picture that names parts, with no order, gets letters (`"labels": ["A", "B", "C"]` in `images.json`), like the merge conflict. A picture with one mark gets a frame without a number, and the line under it starts with "Ramen:". The line is in italics, as a caption, so it does not read as part of the running text.
