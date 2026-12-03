// =====================================================================
// Lays out the graph to the left of the Git history: which lane (column)
// each row sits in, and which lines go in and out of it. Newest row
// first, like the Source Control Graph in VS Code.
//
// A row can stand for one commit or for several (the original's commits
// folded into one row), so this works on rows, not commits.
//
// rows    [{ id, parents: [row id, ...] }], first parent first.
//         Parents that are not rows (outside the data) are left out.
// Returns one entry per row:
//   lane   the column of the row's dot
//   top    the lanes coming in from above: a row id, or null for empty
//   ins    the lanes in top that end in this row's dot
//   outs   the lanes that leave the dot downwards, first parent first
//   bottom the lanes going on below the row
// A line that goes on past a row is drawn from its column in top to its
// column in bottom. That is the same column, except when a first parent
// is pulled to the left, so that main stays a straight line.
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

const trim = (lanes) => {
  const copy = [...lanes];
  while (copy.length && copy[copy.length - 1] === null) copy.pop();
  return copy;
};

const freeLane = (lanes, skip = -1) => {
  for (let i = 0; i < lanes.length; i++) if (lanes[i] === null && i !== skip) return i;
  return lanes.length === skip ? lanes.length + 1 : lanes.length;
};

export function layoutLanes(rows) {
  const lanes = [];
  return rows.map((row) => {
    const top = trim(lanes);
    const ins = [];
    lanes.forEach((target, i) => target === row.id && ins.push(i));
    const lane = ins.length ? ins[0] : freeLane(lanes);
    for (const i of ins) lanes[i] = null;
    while (lanes.length <= lane) lanes.push(null);

    const outs = [];
    row.parents.forEach((parent, k) => {
      const existing = lanes.indexOf(parent);
      if (k === 0 && existing > lane && lanes[lane] === null) {
        // The first parent already has a lane further right. Pull it into
        // this row's lane, so the branch a commit was made on stays
        // straight (main stays to the left).
        lanes[existing] = null;
        lanes[lane] = parent;
        outs.push(lane);
      } else if (existing !== -1) {
        outs.push(existing);
      } else if (k === 0 && lanes[lane] === null) {
        lanes[lane] = parent;
        outs.push(lane);
      } else {
        const j = freeLane(lanes, lane);
        while (lanes.length <= j) lanes.push(null);
        lanes[j] = parent;
        outs.push(j);
      }
    });
    return { lane, top, ins, outs, bottom: trim(lanes) };
  });
}
