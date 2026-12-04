// =====================================================================
// The switch in the top bar between the scene and the Git history.
// Two buttons; the one you see is pressed (filled and announced as
// pressed), so it does not rely on colour. Beta says the history may
// still change.
// =====================================================================

export const VIEWS = [
  { id: 'scene', label: 'Scenen' },
  { id: 'history', label: 'Git-historik' },
];

export default function ViewSwitch({ current, onChange }) {
  return (
    <div className="view-switch">
      <div className="view-switch-group" role="group" aria-label="Visa">
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            className="topbar-button"
            aria-pressed={current === view.id}
            onClick={() => onChange(view.id)}
          >
            {view.label}
          </button>
        ))}
      </div>
      <span className="beta-badge">Beta</span>
    </div>
  );
}
