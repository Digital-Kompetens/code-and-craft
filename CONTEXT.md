# Glossary

One word for one thing. The app speaks Swedish, the code speaks English. Use these words in code, issues, commits and guide texts, and avoid the words in the last column.

| Code (English) | App (Swedish) | Meaning | Avoid |
| --- | --- | --- | --- |
| module | guide, modul | A guide on one subject, for example Git and GitHub. One folder in `src/modules/`, for example `github-guide`. | course, chapter |
| world | värld | A setting with its own scene, host and look. The Git and GitHub guide has three: `bar`, `inn` and `cafe`. | place, skin, level |
| theme | tema | The look of a world: colours, fonts and shapes. Same structure, different look. | mask, skin |
| scene | scen | The picture of the world where the participant's changes show up. | page, view |
| host | värd | The character in a world: SERV-7 (`bar`), Mäster Brokk (`inn`), Madame Paradox (`cafe`). Each host chose their own name. | mascot, avatar |
| lines | repliker | What the host says in the speech bubble: an opening line per mission, a line for each thing the app sees in Git or in the participant's file, and the party line. The last thing that happened decides. Can be turned off in the settings. | quotes, dialogue |
| party | festen | When every mission in a world is done: pennants over the scene, a hat on the host and a summary in the missions panel. Nothing moves. | celebration, confetti |
| mission | uppdrag | One practical exercise with a checklist, a Markdown file in the guide's `missions/` folder. Missions are never locked. | task, exercise, level |
| handbook | handboken | All the facts of a guide in one document, the source of truth, in `handbooks/<module id>.md`. Missions link to it instead of explaining. Can be read on its own, on one page, printed and downloaded. | document, docs, overview, explainer |
| missions panel | panelen Uppdrag | The panel that shows one mission at a time. | sidebar, notebook |
| X-ray | Röntgensyn | Shows what the page is built from and which file to change. | inspect, debug mode |
| history | Git-historik | The participant's real Git history as a list, newest first, with before and after for their own commits. Beside the scene, switched with Scenen \| Git-historik. | tree, timeline, log |
| delivery | leverans | An update from the original, on the branch `delivery`, that the participant pulls into their fork. | release, patch |
| original | originalet | `Digital-Kompetens/code-and-craft`, the repo everyone forks. Its owner and name are in `repository` in `package.json` (ADR 0003). | template, upstream (in app text) |
| my folder | `src/my/` | The participant's own files, one folder per module. The original never changes them. | user data, config |
| defaults | standardvärden | The values a world uses when the participant's file leaves something out. | fallback, presets |
| participant | deltagare | The person working through the guide. | student, user |
