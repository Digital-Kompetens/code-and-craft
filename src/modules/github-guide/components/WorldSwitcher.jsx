// =====================================================================
// The world switcher: a segmented control with one segment per world,
// on the left of the top bar ("where you are"). The buttons on the right
// are actions ("what you do"), so the two must not look alike.
//
// It is built from real radio buttons, so it works without extra code:
// screen readers say "Värld, Baren, radio button, 1 of 3", the arrow keys
// move the choice, and Tab enters and leaves the group in one step.
// The chosen world is filled and bold, so it does not rely on colour.
// =====================================================================

export default function WorldSwitcher({ worlds, currentId, onChange }) {
  return (
    <div className="switcher" role="radiogroup" aria-labelledby="switcher-label">
      <span className="switcher-label" id="switcher-label">
        Värld
      </span>
      <div className="switcher-track">
        {worlds.map((world) => (
          <label key={world.id} className="switcher-option">
            <input
              type="radio"
              name="world"
              value={world.id}
              checked={world.id === currentId}
              onChange={() => onChange(world.id)}
            />
            <span>{world.label ?? world.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
