// =====================================================================
// Like useState, but the value is kept in the browser (localStorage)
// so that it is still there next time. If the browser does not allow
// it, the value simply lives until the page is closed.
// =====================================================================

import { useEffect, useState } from 'react';

const PREFIX = 'code-and-craft:';

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));

  // A new key (for example another world) reads its own value.
  const [currentKey, setCurrentKey] = useState(key);
  if (key !== currentKey) {
    setCurrentKey(key);
    setValue(read(key, fallback));
  }

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Storage is not allowed or full. The value still works for now.
    }
  }, [key, value]);

  return [value, setValue];
}
