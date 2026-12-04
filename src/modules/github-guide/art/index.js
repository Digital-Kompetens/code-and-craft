// =====================================================================
// Pictures for each world: one scene (the room behind the counter) and
// one picture of the host per mood: allGood (happy), proud, curious,
// missingHours and missingSpecial. The pictures are SVG files in this
// folder. "?raw" makes Vite load each file as text, so the SVG can be
// placed directly in the page and animated with CSS.
//
// A world without an entry here still works: it just shows no pictures.
// =====================================================================

import barScene from './bar-scene.svg?raw';
import barHours from './bar-host-missing-hours.svg?raw';
import barSpecial from './bar-host-missing-special.svg?raw';
import barGood from './bar-host-all-good.svg?raw';
import barProud from './bar-host-proud.svg?raw';
import barCurious from './bar-host-curious.svg?raw';

import innScene from './inn-scene.svg?raw';
import innHours from './inn-host-missing-hours.svg?raw';
import innSpecial from './inn-host-missing-special.svg?raw';
import innGood from './inn-host-all-good.svg?raw';
import innProud from './inn-host-proud.svg?raw';
import innCurious from './inn-host-curious.svg?raw';

import cafeScene from './cafe-scene.svg?raw';
import cafeHours from './cafe-host-missing-hours.svg?raw';
import cafeSpecial from './cafe-host-missing-special.svg?raw';
import cafeGood from './cafe-host-all-good.svg?raw';
import cafeProud from './cafe-host-proud.svg?raw';
import cafeCurious from './cafe-host-curious.svg?raw';

export const art = {
  bar: {
    scene: barScene,
    host: { missingHours: barHours, missingSpecial: barSpecial, allGood: barGood, proud: barProud, curious: barCurious },
  },
  inn: {
    scene: innScene,
    host: { missingHours: innHours, missingSpecial: innSpecial, allGood: innGood, proud: innProud, curious: innCurious },
  },
  cafe: {
    scene: cafeScene,
    host: { missingHours: cafeHours, missingSpecial: cafeSpecial, allGood: cafeGood, proud: cafeProud, curious: cafeCurious },
  },
};
