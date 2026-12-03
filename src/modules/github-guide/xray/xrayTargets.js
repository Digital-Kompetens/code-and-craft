// =====================================================================
// The X-ray targets for the world you are in, each with the file and the
// line where it starts. The participant's files are read as text here,
// so when a file is saved, Vite sends the new text and the line numbers
// follow along.
// =====================================================================

import { findLine } from '../../../shared/xray/findLine.js';
import { XRAY_TARGETS } from './targets.js';

const myTexts = import.meta.glob('../../../my/github-guide/my-*.js', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function xrayTargetsFor(worldId) {
  const file = `my-${worldId}.js`;
  const source = myTexts[`../../../my/github-guide/${file}`];
  return XRAY_TARGETS.map((target) => ({
    ...target,
    file,
    line: findLine(source, target.field),
  }));
}
