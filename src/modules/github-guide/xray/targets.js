// =====================================================================
// What X-ray can mark in this guide's scene: the things the participant
// changes in their own file in src/my/github-guide/.
//
// name     what <!-- show: name --> in a mission refers to
// field    the field in my-bar.js, my-inn.js or my-cafe.js
// label    what the thing is called in the app (Swedish)
// selector where it is in the scene
// place    where X-ray puts the file and line: below (left-aligned),
//          below-center, or left (beside the frame, bottom edges level).
//          If that place is taken or off the scene, X-ray finds another.
//
// Plain JavaScript, so that scripts/check-content.js can check the
// show markers in the missions against this list.
// =====================================================================

export const XRAY_TARGETS = [
  { name: 'name', field: 'name', label: 'Skylten', selector: '.name-sign', place: 'below-center' },
  { name: 'hours', field: 'openingHours', label: 'Öppettiderna', selector: '.hours', place: 'below' },
  { name: 'menu', field: 'menu', label: 'Menyn', selector: '.menu-board', place: 'below' },
  { name: 'special', field: 'specialOfTheDay', label: 'Dagens special', selector: '.special', place: 'left' },
];

export const XRAY_NAMES = XRAY_TARGETS.map((t) => t.name);

// The folder the participant's files are in, shown in the X-ray note.
export const MY_FOLDER = 'src/my/github-guide/';
