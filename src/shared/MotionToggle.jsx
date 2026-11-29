// =====================================================================
// The button that stops all movement on the page. Shared by every guide.
// aria-pressed tells screen readers whether movement is stopped.
// =====================================================================

export default function MotionToggle({ motion, onChange }) {
  return (
    <button type="button" className="motion-toggle" aria-pressed={!motion} onClick={() => onChange(!motion)}>
      Stoppa rörelse
    </button>
  );
}
