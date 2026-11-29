// =====================================================================
// May the app check things off by itself (the round blue checkmarks)?
//
// Yes locally, and on the participant's own GitHub Pages site, where the
// data is their own main. No on the original's site: nobody has forked
// yet there, so the participant checks everything off by hand.
// =====================================================================

const ORIGINAL_OWNER = 'digital-kompetens';

export function canAutoCheck(gitState) {
  const data = gitState?.data;
  if (gitState?.phase !== 'ready' || !data?.available) return false;
  const isOriginalSite = data.source === 'build' && data.repo?.owner?.toLowerCase() === ORIGINAL_OWNER;
  return !isOriginalSite;
}
