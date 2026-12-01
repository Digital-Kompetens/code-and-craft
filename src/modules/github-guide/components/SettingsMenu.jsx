// =====================================================================
// The Settings menu in the top bar: the host's lines and movement.
// (The world switcher sits in the top bar itself, next to Missions.)
// The button opens and closes it, and so does Esc.
// =====================================================================

import { useEffect, useRef, useState } from 'react';

export default function SettingsMenu({ settings }) {
  const { motion, setMotion, lines, setLines } = settings;
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (event) => {
      if (!menu.current?.contains(event.target) && !button.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onClick);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        ref={button}
        className="topbar-button"
        aria-expanded={open}
        aria-controls="settings-menu"
        onClick={() => setOpen(!open)}
      >
        Inställningar
      </button>
      {open && (
        <div className="settings-menu" id="settings-menu" ref={menu} role="group" aria-label="Inställningar">
          <div className="settings-row">
            <span id="setting-lines">Visa värdens repliker</span>
            <button type="button" className="topbar-button" aria-pressed={lines} aria-labelledby="setting-lines" onClick={() => setLines(!lines)}>
              {lines ? 'På' : 'Av'}
            </button>
          </div>
          <div className="settings-row">
            <span id="setting-motion">Rörelse</span>
            <button type="button" className="topbar-button" aria-pressed={motion} aria-labelledby="setting-motion" onClick={() => setMotion(!motion)}>
              {motion ? 'På' : 'Av'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
