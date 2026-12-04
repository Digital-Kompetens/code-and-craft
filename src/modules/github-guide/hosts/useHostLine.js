// =====================================================================
// Keeps track of what the host last reacted to (see host-line.js).
// Returns { text, mood }.
// =====================================================================

import { useEffect, useRef, useState } from 'react';
import { eventBetween, lineFor } from './host-line.js';

export function useHostLine({ world, missionIndex, snapshot, ready, allDone }) {
  const start = () => (allDone ? { kind: 'party' } : { kind: 'mission', mission: missionIndex });
  const [said, setSaid] = useState(start);

  // The last snapshot the host has seen, per world. null until Git is
  // read, so the first reading is where the host starts, not an event.
  const seen = useRef({ worldId: world.id, snapshot: null });
  const lastMission = useRef(missionIndex);
  const lastAllDone = useRef(allDone);

  useEffect(() => {
    // A new world: start over with the mission's line, or the party.
    if (seen.current.worldId !== world.id) {
      seen.current = { worldId: world.id, snapshot: ready ? snapshot : null };
      lastMission.current = missionIndex;
      lastAllDone.current = allDone;
      setSaid(start());
      return;
    }
    if (lastAllDone.current !== allDone) {
      lastAllDone.current = allDone;
      if (allDone) setSaid({ kind: 'party' });
    }
    if (lastMission.current !== missionIndex) {
      lastMission.current = missionIndex;
      setSaid({ kind: 'mission', mission: missionIndex });
    }
    if (!ready) return;
    const before = seen.current.snapshot;
    seen.current.snapshot = snapshot;
    if (!before) return;
    const event = eventBetween(before, snapshot);
    if (event) setSaid({ kind: 'event', key: event });
    // start() only reads the values listed here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world.id, missionIndex, allDone, ready, snapshot]);

  return lineFor(world, said);
}
