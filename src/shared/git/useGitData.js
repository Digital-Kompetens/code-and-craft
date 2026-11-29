// =====================================================================
// React hook: the Git data from git-data.json, kept up to date.
//
// Locally ("npm run dev") the data covers every branch and the changes
// not yet committed, and it updates by itself after a commit.
// On GitHub Pages it covers main, as it was when the page was built.
//
// Returns { phase, data }:
//   phase "loading"  still fetching
//   phase "ready"    data is there; data.available tells if Git was found
//   phase "missing"  no data at all; the participant checks things off by hand
// =====================================================================

import { useEffect, useState } from 'react';

// Must match FILE_NAME and UPDATE_EVENT in vite-plugins/git-data.js.
const FILE_NAME = 'git-data.json';
const UPDATE_EVENT = 'git:update';

export function useGitData() {
  const [state, setState] = useState({ phase: 'loading', data: null });

  useEffect(() => {
    let active = true;

    fetch(`${import.meta.env.BASE_URL}${FILE_NAME}`, { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null)
      .then((data) => {
        if (active) setState(data ? { phase: 'ready', data } : { phase: 'missing', data: null });
      });

    // import.meta.hot only exists with "npm run dev".
    const onUpdate = (data) => setState({ phase: 'ready', data });
    import.meta.hot?.on(UPDATE_EVENT, onUpdate);

    return () => {
      active = false;
      import.meta.hot?.off(UPDATE_EVENT, onUpdate);
    };
  }, []);

  return state;
}
