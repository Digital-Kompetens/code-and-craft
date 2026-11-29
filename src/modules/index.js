// =====================================================================
// The guides in the app, in the order they are shown.
// To add a guide: create a folder next to github-guide/ with an
// index.js that exports id, name and View, then add it to this list.
// To remove a guide: remove its line. The other guides keep working.
// =====================================================================

import githubGuide from './github-guide/index.js';

export const modules = [githubGuide];
