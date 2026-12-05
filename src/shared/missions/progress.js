// =====================================================================
// How far the participant has come: which lines in a mission are done,
// and whether a mission, or every mission, is done. Used by the missions
// panel, and by the guide for the hosts and the party.
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

// The state of every line: 'git' (the app saw it), 'self' or null.
// selfChecked is the list of line numbers the participant checked.
export function lineStates(entry, selfChecked, isChecked) {
  return entry.mission.checklist.map((item, index) => {
    if (item.git && isChecked(item.git)) return 'git';
    if (selfChecked.includes(index)) return 'self';
    return null;
  });
}

// How many required lines are done. Lines starting with "Frivilligt" do not count.
export function countDone(entry, states) {
  const required = entry.mission.checklist.map((item, i) => ({ item, state: states[i] })).filter(({ item }) => !item.optional);
  return { done: required.filter(({ state }) => state).length, total: required.length };
}

// progress is what the panel keeps: { current, self: { [mission id]: [line numbers] } }.
export function isMissionDone(entry, progress, isChecked) {
  const { done, total } = countDone(entry, lineStates(entry, progress?.self?.[entry.id] ?? [], isChecked));
  return total > 0 && done === total;
}

export function allMissionsDone(missions, progress, isChecked) {
  return missions.length > 0 && missions.every((entry) => isMissionDone(entry, progress, isChecked));
}

// The lines ticked in advance when the participant arrives at home on
// their computer (ADR 0007): their own lines, not the ones the app sees
// in Git, and not the ones marked <!-- where: home -->.
export function prefilledLines(mission) {
  return mission.checklist
    .map((item, index) => (!item.git && item.where !== 'home' ? index : null))
    .filter((index) => index !== null);
}
