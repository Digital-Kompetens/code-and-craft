// =====================================================================
// What X-ray can mark in this guide's scene: the things the participant
// changes in their own file in src/my/github-guide/.
//
// name     what <!-- show: name --> in a mission refers to
// field    the field in my-bar.js, my-inn.js or my-cafe.js
// label    what the thing is called in the app (Swedish)
// selector where it is in the scene
//
// Plain JavaScript, so that scripts/check-content.js can check the
// show markers in the missions against this list.
// =====================================================================

export const XRAY_TARGETS = [
  { name: 'name', field: 'name', label: 'Skylten', selector: '.name-sign' },
  { name: 'hours', field: 'openingHours', label: 'Öppettiderna', selector: '.hours' },
  { name: 'menu', field: 'menu', label: 'Menyn', selector: '.menu-board' },
  { name: 'special', field: 'specialOfTheDay', label: 'Dagens special', selector: '.special' },
];

export const XRAY_NAMES = XRAY_TARGETS.map((t) => t.name);

// The folder the participant's files are in, shown in the X-ray note.
export const MY_FOLDER = 'src/my/github-guide/';
