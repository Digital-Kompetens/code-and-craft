// =====================================================================
// The Settings menu in the top bar: the host's lines and movement.
// (The world switcher is a menu of its own, on the left of the top bar.)
// The button opens and closes it, and so does Esc.
// =====================================================================

import { useEffect, useRef, useState } from 'react';

// A gear: the sign most apps use for settings. It stands next to the
// word, not instead of it, so nobody has to know what the icon means.
function GearIcon() {
  return (
    <svg className="topbar-icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      {/* The teeth are a thick dashed ring: eight dashes around the wheel */}
      <circle cx="9" cy="9" r="6.2" fill="none" stroke="currentColor" strokeWidth="3.4" strokeDasharray="2.5 2.37" />
      <circle cx="9" cy="9" r="4.6" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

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
        <GearIcon />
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
