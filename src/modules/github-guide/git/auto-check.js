// =====================================================================
// May the app check things off by itself (the round blue checkmarks)?
//
// Yes locally, and on the participant's own GitHub Pages site, where the
// data is their own main. No on the original's site: nobody has forked
// yet there, so the participant checks everything off by hand.
// The original's owner comes from package.json, see src/shared/original-repo.js.
// =====================================================================

import { isOriginalOwner } from '../../../shared/original-repo.js';

// The published site of the original, the one everyone forks from.
export function isOriginalSite(gitState) {
  const data = gitState?.data;
  return gitState?.phase === 'ready' && data?.source === 'build' && isOriginalOwner(data.repo?.owner);
}

export function canAutoCheck(gitState) {
  if (gitState?.phase !== 'ready' || !gitState.data?.available) return false;
  return !isOriginalSite(gitState);
}

// Which of the three places the participant is on (ADR 0007):
//   'original'   the original's published site
//   'published'  the participant's own published site
//   'home'       the app on the participant's computer, in their fork
//   null         still loading, no Git, or the original run on a computer
//                (a developer, not a participant)
export function placeOf(gitState) {
  const data = gitState?.data;
  if (gitState?.phase !== 'ready' || !data?.available) return null;
  const original = isOriginalOwner(data.repo?.owner);
  if (data.source === 'build') return original ? 'original' : 'published';
  return data.repo?.owner && !original ? 'home' : null;
}
