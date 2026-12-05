// =====================================================================
// The missions in this guide, read from the Markdown files in this folder.
// The order comes from the file names (01-, 02-, ...).
//
// Placeholders in the files are filled in for the world you are in:
//   {world}   bar, inn or cafe
//   {myFile}  my-bar.js, my-inn.js or my-cafe.js
//   {owner}   your user name on GitHub, read from Git
//   {repo}    the name of your repo on GitHub, read from Git (a fork can be renamed)
// =====================================================================

import { parseMission } from '../../../shared/missions/parseMission.js';
import { ORIGINAL } from '../../../shared/original-repo.js';

const files = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true });

export const missionSources = Object.keys(files)
  .sort()
  .map((path) => ({ id: path.replace(/^\.\//, '').replace(/\.md$/, ''), source: files[path] }));

// The missions where the explanation of the checkmarks is shown above
// the checklist: the first one (where you arrive at the original and at
// home), the first one done at home, and a reminder later.
export const LEGEND_ON = ['01-own-place', '02-first-change', '04-oops'];

// The mission ticked in advance on the participant's computer (ADR 0007).
export const PREFILLED_MISSION = '01-own-place';

// The handbook on GitHub. In version 1.0 the panel links there.
// The original's owner and name come from package.json.
export const HANDBOOK_URL = `${ORIGINAL.url}/blob/main/handbooks/github-guide.md`;

export function fillPlaceholders(source, { worldId, owner, repo }) {
  return source
    .replaceAll('{world}', worldId)
    .replaceAll('{myFile}', `my-${worldId}.js`)
    .replaceAll('{owner}', owner || 'ANVÄNDARNAMN')
    .replaceAll('{repo}', repo || ORIGINAL.name);
}

export function missionsFor(worldId, owner, repo) {
  return missionSources.map(({ id, source }) => ({
    id,
    mission: parseMission(fillPlaceholders(source, { worldId, owner, repo })),
  }));
}

// Links in the files are written for GitHub, relative to the file.
// The panel turns links to the handbook into the handbook on GitHub.
export function resolveLink(href) {
  const handbook = href.match(/handbooks\/github-guide\.md(#.*)?$/);
  if (handbook) return HANDBOOK_URL + (handbook[1] ?? '');
  return href;
}
