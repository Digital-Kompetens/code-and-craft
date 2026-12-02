// =====================================================================
// The original: the repo everyone forks.
//
// Its owner and name are written in one place only, the "repository"
// field in package.json, as in most projects. The app, the checks and
// scripts/check-content.js read them from here. If the organisation is
// renamed, change package.json and run `npm run check`: it lists every
// text that still names the old owner. See docs/adr/0003-original-repo.md.
// =====================================================================

import pkg from '../../package.json' with { type: 'json' };

// "https://github.com/owner/name.git" -> { owner, name }
export function parseRepositoryUrl(url) {
  const match = /github\.com[/:]([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec((url ?? '').trim());
  return match ? { owner: match[1], name: match[2] } : null;
}

const repository = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url;
const parsed = parseRepositoryUrl(repository);
if (!parsed) throw new Error('package.json needs "repository" with the original\'s GitHub address.');

export const ORIGINAL = {
  ...parsed,
  url: `https://github.com/${parsed.owner}/${parsed.name}`,
  pagesUrl: `https://${parsed.owner.toLowerCase()}.github.io/${parsed.name}/`,
};

// GitHub names are not case sensitive: Digital-Kompetens is digital-kompetens.
export function isOriginalOwner(owner) {
  return typeof owner === 'string' && owner.toLowerCase() === ORIGINAL.owner.toLowerCase();
}
