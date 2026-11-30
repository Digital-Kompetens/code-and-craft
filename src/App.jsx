// =====================================================================
// The app shell. It holds the settings that apply in every guide and
// shows the current guide. With only one guide there is no menu for
// choosing a guide; it is added when the second guide arrives.
// The settings are kept in the browser, so they stay next time.
// =====================================================================

import { useState } from 'react';
import { modules } from './modules/index.js';
import { useStoredState } from './shared/useStoredState.js';

export default function App() {
  const [motion, setMotion] = useStoredState('settings:motion', true);
  const [lines, setLines] = useStoredState('settings:lines', true);
  const [moduleId] = useState(modules[0].id);
  const module = modules.find((m) => m.id === moduleId) ?? modules[0];
  const View = module.View;

  return <View settings={{ motion, setMotion, lines, setLines }} />;
}
