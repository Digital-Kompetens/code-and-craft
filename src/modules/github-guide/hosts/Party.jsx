// =====================================================================
// The party when every mission in a world is done: a string of pennants
// across the top of the scene and a party hat on the host. Nothing moves,
// since sudden motion is hard for many, and no confetti. The colours come
// from the world's theme. Both are decoration; the party line and the
// summary in the missions panel are the real text.
// =====================================================================

const PENNANTS = 14;

export function Bunting() {
  // A string that hangs in a soft curve, with triangles along it.
  const width = 1000;
  const sag = 34;
  const y = (x) => 12 + sag * (1 - ((x - width / 2) / (width / 2)) ** 2);
  const step = width / PENNANTS;
  return (
    <svg className="party-bunting" viewBox={`0 0 ${width} 110`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={`M0 12 Q${width / 2} ${12 + sag * 2} ${width} 12`} className="party-string" />
      {Array.from({ length: PENNANTS }, (_, i) => {
        const x1 = i * step + 6;
        const x2 = (i + 1) * step - 6;
        const mid = (x1 + x2) / 2;
        return (
          <path
            key={i}
            d={`M${x1} ${y(x1)} L${x2} ${y(x2)} L${mid} ${y(mid) + 52} Z`}
            className={`party-pennant p${i % 4}`}
          />
        );
      })}
    </svg>
  );
}

export function PartyHat() {
  return (
    <svg className="party-hat" viewBox="0 0 60 80" aria-hidden="true" focusable="false">
      <path d="M30 6 L54 74 Q30 82 6 74 Z" className="hat-cone" />
      <path d="M22 28 L40 24 M16 46 L46 40 M11 62 L51 56" className="hat-stripe" />
      <path d="M6 74 Q30 82 54 74" className="hat-brim" />
      <circle cx="30" cy="7" r="7" className="hat-pompom" />
    </svg>
  );
}
