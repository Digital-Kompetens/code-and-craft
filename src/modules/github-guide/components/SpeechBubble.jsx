// =====================================================================
// The host's speech bubble. What the host says is chosen in
// ../hosts/host-line.js. Brokk speaks in verse: " / " starts a new line.
// =====================================================================

export default function SpeechBubble({ world, text }) {
  const verse = text.split(' / ');
  return (
    <p className="bubble" aria-live="polite">
      <span className="sr-only">{world.host.name} säger: </span>
      {verse.length > 1
        ? verse.map((line, i) => (
            <span key={i} className="verse-line">
              {line}
            </span>
          ))
        : text}
    </p>
  );
}
