# code-and-craft

Interactive guides (starting with Git and GitHub) for adults learning to code, many with NPF (autism, ADHD). React 19 and Vite 8, published to GitHub Pages with Actions.

## Project rules

- Never change anything in `src/my/` once it exists. Participants keep their own work there, and it must survive every delivery.
- Text shown in the app is Swedish. Code comments, file names and folder names are English.
- One guide (module) per folder in `src/modules/`. Only `src/shared/` is shared between guides.
- Use the words in `CONTEXT.md`. Decisions are recorded in `docs/adr/`.
- Accessibility is a requirement: contrast at least 7:1, motion can be turned off, screen readers work, no neon colours.
- Changes to `main` go through a pull request. Run `npm run build` before opening one.

## Agent skills

### Issue tracker

Issues live in this repo's GitHub Issues (gh CLI). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
