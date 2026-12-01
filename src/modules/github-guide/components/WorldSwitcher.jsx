// =====================================================================
// Buttons for switching between worlds, in the top bar next to Missions.
// The buttons use the short label of each world, so all three fit on one
// line. The current world is marked with aria-pressed, which screen
// readers read out as "pressed", and the CSS shows it with a filled
// button and bold text, not only with colour.
// =====================================================================

export default function WorldSwitcher({ worlds, currentId, onChange }) {
  return (
    <div className="switcher" role="group" aria-labelledby="switcher-label">
      <span className="switcher-label" id="switcher-label">
        Värld
      </span>
      {worlds.map((world) => (
        <button
          key={world.id}
          type="button"
          aria-pressed={world.id === currentId}
          onClick={() => onChange(world.id)}
        >
          {world.label ?? world.name}
        </button>
      ))}
    </div>
  );
}
