# code-and-craft

Interactive guides (starting with Git and GitHub) for adults learning to code, many with NPF (autism, ADHD). React 19 and Vite 8, published to GitHub Pages with Actions.

## Project rules

- Never change anything in `src/my/` once it exists. Participants keep their own work there, and it must survive every delivery.
- Text shown in the app is Swedish. Code comments, file names and folder names are English.
- One guide (module) per folder in `src/modules/`. Only `src/shared/` is shared between guides. The exception is the handbook: `handbooks/<module id>.md` at the root, so all handbooks are easy to find. See `docs/adr/0002-mission-format.md`.
- Missions are Markdown in `src/modules/<module id>/missions/`, in the format in ADR 0002. `npm run check` checks the format and every link.
- Use the words in `CONTEXT.md`. Decisions are recorded in `docs/adr/`.
- Accessibility is a requirement: contrast at least 7:1, motion can be turned off, screen readers work, no neon colours.
- Changes to `main` go through a pull request. Run `npm run build` before opening one.
- Commit messages, pull request titles and pull request descriptions are in English, like the code. Only text shown in the app is Swedish.

## Agent skills

### Issue tracker

Issues live in this repo's GitHub Issues (gh CLI). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
