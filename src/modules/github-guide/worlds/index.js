// =====================================================================
// The worlds in this guide, in the order they are shown in the switcher.
//
// Each world has standard values in its own file here. The participant's
// file in src/my/github-guide/ overrides some of them. A missing file,
// a missing field or a broken field falls back to the standard value,
// so an old or half-edited file never breaks the page.
// =====================================================================

import bar from './bar.js';
import inn from './inn.js';
import cafe from './cafe.js';

// import.meta.glob finds the files that exist. A file that has been
// deleted is simply not in the list, so the build does not fail.
const myFiles = import.meta.glob('../../../my/github-guide/my-*.js', { eager: true, import: 'default' });

const isText = (value) => typeof value === 'string';

// The fields the participant may change, and what a usable value looks like.
const editableFields = {
  name: (value) => isText(value) && value.trim() !== '',
  specialOfTheDay: isText,
  openingHours: (value) => Array.isArray(value) && value.every((row) => row && isText(row.days) && isText(row.time)),
  menu: (value) =>
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => item && isText(item.name) && isText(item.description) && isText(item.price)),
};

// Returns the world with the participant's changes on top of the standard values.
export function withMyChanges(world, mine) {
  if (!mine || typeof mine !== 'object') return world;
  const result = { ...world };
  for (const [field, isUsable] of Object.entries(editableFields)) {
    if (isUsable(mine[field])) result[field] = mine[field];
  }
  return result;
}

export const worlds = [bar, inn, cafe].map((world) =>
  withMyChanges(world, myFiles[`../../../my/github-guide/my-${world.id}.js`]),
);
