// =====================================================================
// The icons in the Git history. Always shown next to a word, never
// instead of one, and hidden from screen readers (the word is read).
// No emoji: they look different on every system, and screen readers
// read their long names aloud.
// =====================================================================

const PATHS = {
  commit: (
    <>
      <path d="M1 10h5M14 10h5" />
      <circle cx="10" cy="10" r="4" />
    </>
  ),
  merge: (
    <>
      <circle cx="5" cy="4" r="2.2" />
      <circle cx="5" cy="16" r="2.2" />
      <circle cx="15" cy="10" r="2.2" />
      <path d="M5 6.2v7.6M5 6.5c0 3 3 3.5 7.8 3.5" />
    </>
  ),
  revert: (
    <>
      <path d="M7 4 3 8l4 4" />
      <path d="M3 8h9a5 5 0 0 1 0 10H8" />
    </>
  ),
  solved: (
    <>
      <circle cx="5" cy="4" r="2.2" />
      <circle cx="5" cy="16" r="2.2" />
      <path d="M5 6.2v7.6" />
      <path d="m10 10 3 3 6-6" />
    </>
  ),
  cloud: <path d="M6 15h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.6 8.6 3.2 3.2 0 0 0 6 15Z" />,
  laptop: (
    <>
      <rect x="4" y="4" width="12" height="9" rx="1.2" />
      <path d="M2 16h16" />
    </>
  ),
  original: (
    <>
      <circle cx="5" cy="4" r="2.2" />
      <circle cx="15" cy="4" r="2.2" />
      <circle cx="10" cy="16" r="2.2" />
      <path d="M5 6.2v1.3c0 1.5 1 2.5 2.5 2.5h5c1.5 0 2.5-1 2.5-2.5V6.2M10 10v3.8" />
    </>
  ),
  branch: (
    <>
      <circle cx="5" cy="4" r="2.2" />
      <circle cx="5" cy="16" r="2.2" />
      <circle cx="15" cy="6" r="2.2" />
      <path d="M5 6.2v7.6M15 8.2c0 4-10 2-10 5.6" />
    </>
  ),
  here: (
    <>
      <circle cx="10" cy="10" r="3" />
      <circle cx="10" cy="10" r="7.5" strokeDasharray="3 3" />
    </>
  ),
};

export default function HistoryIcon({ name, size = 20 }) {
  return (
    <svg
      className="history-icon"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
