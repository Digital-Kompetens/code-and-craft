// =====================================================================
// Which world a branch, a commit or a change belongs to.
// The checks in the missions panel use these rules, so that a branch
// made in the bar does not check off a mission in the inn.
//
// See docs/adr/0001-git-data.md for why the rules look like this.
// =====================================================================

const MY_FOLDER = 'src/my/github-guide/';

// The words in a name: "feature/Bar-special" -> ["feature", "bar", "special"].
export function words(name) {
  return name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// A branch belongs to a world when the world's name is a word of its own
// in the branch name, in any case: feature/bar-special, Bar-test.
// Not foobar, where "bar" is only part of a word.
export function branchBelongsTo(branchName, worldId) {
  return words(branchName ?? '').includes(worldId);
}

// A file belongs to a world when it lies in the participant's folder for
// this guide and the world's name is a word in its file name:
// my-bar.js, my-bar.css, bar-sign.jsx.
export function fileBelongsTo(path, worldId) {
  if (!path.startsWith(MY_FOLDER)) return false;
  const fileName = path.slice(MY_FOLDER.length).split('/').pop();
  return words(fileName).includes(worldId);
}

// The file every fork gets from the original, for example my-bar.js.
function isStarterFile(path, worldId) {
  return path === `${MY_FOLDER}my-${worldId}.js`;
}

// A starter file in any world (my-bar.js, my-inn.js and so on).
export function isAnyStarterFile(path) {
  return /^src\/my\/github-guide\/my-[^/]+\.js$/.test(path);
}

// A change counts for a world when it touches one of the world's files.
// The starter files are created by the original, so creating one ("A")
// never counts: every fork has that commit from the start. The original
// never touches src/my/ again, so every other change is the participant's.
export function changeCounts(file, worldId) {
  if (!fileBelongsTo(file.path, worldId)) return false;
  return !(file.change === 'A' && isStarterFile(file.path, worldId));
}

export function commitBelongsTo(commit, worldId) {
  return commit.files.some((file) => changeCounts(file, worldId));
}

// Commits that belong to the world, newest first.
export function worldCommits(data, worldId) {
  return (data?.commits ?? []).filter((commit) => commitBelongsTo(commit, worldId));
}

// Local branches that belong to the world.
export function worldBranches(data, worldId) {
  return (data?.branches ?? []).filter((branch) => branchBelongsTo(branch.name, worldId));
}

// Saved changes to the world's files that have not been committed yet.
export function worldChanges(data, worldId) {
  return (data?.status?.files ?? []).filter((file) => fileBelongsTo(file.path, worldId));
}
