// =====================================================================
// The world switcher: a button in the top bar that says which world you
// are in ("Värld: Baren") and opens a short list of the three worlds.
// Most people choose a world once and stay, so the choice does not need
// to take room on the screen all the time. The list shows all three
// worlds, so nothing is hidden once it is open.
//
// It follows the usual pattern for a menu button, so it works the same
// as menus elsewhere:
//   Enter, Space or Arrow down on the button opens the list.
//   Arrow up and down move between the worlds, Home and End to the ends.
//   Enter, Space or a click chooses a world and closes the list.
//   Esc, Tab or a click outside closes it without changing anything.
// Moving with the arrows does not change the world. Only choosing does,
// so the scene does not jump while you look through the list.
// The chosen world is filled, bold and has a check, so it does not rely
// on colour.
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

  const items = () => [...(list.current?.querySelectorAll('[role="menuitemradio"]') ?? [])];

  const close = (focusButton = true) => {
    setOpen(false);
    if (focusButton) button.current?.focus();
  };

  // When the list opens, the chosen world gets focus.
  useEffect(() => {
    if (open) items().find((el) => el.getAttribute('aria-checked') === 'true')?.focus();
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
      if (!list.current?.contains(event.target) && !button.current?.contains(event.target)) close(false);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onClick);
    };
  });

  const choose = (id) => {
    if (id !== currentId) onChange(id);
    close();
  };

  const onListKey = (event) => {
    const all = items();
    const at = all.indexOf(document.activeElement);
    const go = (index) => {
      event.preventDefault();
      all[(index + all.length) % all.length]?.focus();
    };
    if (event.key === 'ArrowDown') go(at + 1);
    else if (event.key === 'ArrowUp') go(at - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(all.length - 1);
    else if (event.key === 'Tab') close(false);
  };

  return (
    <div className="switcher">
      <button
        type="button"
        ref={button}
        className="topbar-button switcher-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="world-list"
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="switcher-label">Värld:</span> {current.label ?? current.name}
        <ArrowIcon />
      </button>
      {open && (
        <div className="switcher-list" id="world-list" ref={list} role="menu" aria-label="Välj värld" onKeyDown={onListKey}>
          {worlds.map((world) => {
            const chosen = world.id === currentId;
            return (
              <button
                key={world.id}
                type="button"
                role="menuitemradio"
                aria-checked={chosen}
                tabIndex={-1}
                className="switcher-option"
                onClick={() => choose(world.id)}
              >
                <span className="switcher-check" aria-hidden="true">
                  {chosen ? '✓' : ''}
                </span>
                {world.label ?? world.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
