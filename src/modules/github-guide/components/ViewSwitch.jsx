// =====================================================================
// The switch in the top bar between the scene and the Git history.
// Two buttons; the one you see is pressed (filled and announced as
// pressed), so it does not rely on colour. A Beta tag sits on the corner
// of the history button, so it is clear that only the history is beta.
// Screen readers hear "Git-historik, beta" from the button itself.
// =====================================================================

export const VIEWS = [
  { id: 'scene', label: 'Scenen' },
  { id: 'history', label: 'Git-historik', beta: true },
];

export default function ViewSwitch({ current, onChange }) {
  return (
    <div className="view-switch">
      <div className="view-switch-group" role="group" aria-label="Visa">
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            className={`topbar-button${view.beta ? ' has-beta' : ''}`}
            aria-pressed={current === view.id}
            onClick={() => onChange(view.id)}
          >
            {view.label}
            {view.beta && (
              <>
                <span className="sr-only">, beta</span>
                <span className="beta-badge" aria-hidden="true">
                  Beta
                </span>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
