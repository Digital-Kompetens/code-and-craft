// =====================================================================
// The world switcher: a button in the top bar that says which world you
// are in ("Värld: Baren") and opens a short list of the three worlds.
// Most people choose a world once and stay, so the choice does not need
// to take room on the screen all the time. The list shows all three
// worlds, so nothing is hidden once it is open.
//
// The list is built from real radio buttons, so screen readers say
// "Baren, radio button, 1 of 3", and the arrow keys move the choice.
// Choosing a world closes the list. Esc or a click outside closes it
// without changing anything. The chosen world is filled and bold, so it
// does not rely on colour.
// =====================================================================

import { useEffect, useRef, useState } from 'react';

function ArrowIcon() {
  return (
    <svg className="topbar-icon" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WorldSwitcher({ worlds, currentId, onChange }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const list = useRef(null);
  const current = worlds.find((w) => w.id === currentId) ?? worlds[0];

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  // When the list opens, the chosen world gets focus.
  useEffect(() => {
    if (open) list.current?.querySelector('input:checked')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    };
    const onClick = (event) => {
      if (!list.current?.contains(event.target) && !button.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onClick);
    };
  });

  const choose = (id) => {
    onChange(id);
  };

  return (
    <div className="switcher">
      <button
        type="button"
        ref={button}
        className="topbar-button switcher-button"
        aria-expanded={open}
        aria-controls="world-list"
        onClick={() => setOpen(!open)}
      >
        <span className="switcher-label">Värld:</span> {current.label ?? current.name}
        <ArrowIcon />
      </button>
      {open && (
        <div className="switcher-list" id="world-list" ref={list} role="radiogroup" aria-label="Välj värld">
          {worlds.map((world) => (
            <label key={world.id} className="switcher-option">
              <input
                type="radio"
                name="world"
                value={world.id}
                checked={world.id === currentId}
                onChange={() => choose(world.id)}
                // A click or Enter on a world chooses it and closes the list.
                // The arrow keys only move the choice, so the list stays open.
                onClick={(event) => {
                  if (event.detail > 0) close();
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    choose(world.id);
                    close();
                  }
                }}
              />
              <span>{world.label ?? world.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
