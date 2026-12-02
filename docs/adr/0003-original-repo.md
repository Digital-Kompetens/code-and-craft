# 0003: How the app knows the original, and renaming the organisation

Date: 2026-12-02

## Context

The app, the checks and the texts need to know which repo is the original: the round checkmarks are off on the original's own Pages site, `fork` and `pages` compare the owner with it, and the panel links to the handbook on GitHub. The name was written by hand in the code (`auto-check.js`, the handbook address) and in the texts.

The organisation may be renamed when the course is. GitHub redirects links to the organisation's repos, and pushing to the old address keeps working. But the old name becomes free for anyone to take, and an account that takes it can create repos that override those redirects. The address on GitHub Pages also changes with the owner. A rename that misses one place in the code would let the app check things off on the original's own site.

The repo itself keeps its name, `code-and-craft` (decided 2026-12-02). The same solution covers it anyway.

## Decision

- **The original is written in one place: `repository` in `package.json`**, where most projects keep it. `src/shared/original-repo.js` reads it and gives `ORIGINAL` (`owner`, `name`, `url`, `pagesUrl`) and `isOriginalOwner()`. GitHub names are not case sensitive, so neither is the comparison.
- **The code never writes the owner by hand.** The handbook address, the default for `{repo}`, `canAutoCheck` and the checks `fork` and `pages` all come from `ORIGINAL`.
- **The texts are checked.** `npm run check` (and every build) looks at the missions, the handbooks, `README.md` and `CONTEXT.md`. Every `owner/code-and-craft` and `owner.github.io/code-and-craft` must name the owner in `package.json`, or a stand-in for the reader's own name (`ANVÄNDARNAMN`, `{owner}`). The owner is always written together with the repo, never alone, so that the check can find it after a rename; the check says so if it is not.
- ADRs, `LICENSE` and the project status are history and are not checked.

## Renaming the organisation, step by step

1. On GitHub: the organisation's Settings → Rename organization.
2. **At once, create a new, empty organisation with the old name**, so that nobody else can take it and the redirects keep working.
3. In the repo, on a branch: change `repository` in `package.json`.
4. Run `npm run check`. It lists every text that still has the old name. Change them, run it again, then `npm test` and `npm run build`, and open a pull request.
5. After the merge: Actions → Deploy to GitHub Pages → Run workflow, since the page gets a new address.
6. Under About on the repo's page: change the link to the new Pages address (the gear → Use your GitHub Pages website).
7. Participants' forks and clones keep working. Their own pages are not affected. Links from outside (a course page, mails) to the old Pages address must be changed by hand.

## Consequences

- A rename is one line in code, and the check finds the rest.
- `package.json` ends up in the app's bundle. It holds nothing secret.
- Whether GitHub Pages redirects from the old address is not documented. Assume it does not.
