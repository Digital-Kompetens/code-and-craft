// =====================================================================
// X-ray (Röntgensyn), the light version: dims the scene and marks the
// things the participant can change themselves, with the file and line
// where each one is. Shared by all guides; each guide says what can be
// marked (targets) and where its scene is (stageRef).
//
// on      X-ray is on
// focus   the name of one target to mark ("Visa var"), or null for all
// targets [{ name, label, selector, file, line, field, place }]
//         place is where the file and line go first: 'below',
//         'below-center' or 'left'. The same place every time, so the
//         participant knows where to look. Only if it is taken or off the
//         scene does X-ray try the other places.
//
// The button that turns X-ray on sits in the guide's top bar, with the
// other tools (XrayButton below). While X-ray is on, a note at the top of
// the scene says so, with Stäng av.
//
// The marks are measured from the real elements in the scene, so they
// follow the layout on every screen size. Looks the same in every world:
// it shows the tool, not the world.
// =====================================================================

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './xray.css';

export function XrayIcon({ width = 24 }) {
  return (
    <svg className="xray-icon" width={width} height={Math.round(width * 0.54)} viewBox="0 0 26 14" aria-hidden="true" focusable="false">
      <path
        d="M1 3h24M2 3c0 6 2 9 6 9s5-3 5-6c0 3 1 6 5 6s6-3 6-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Space around a marked thing, inside the dashed frame.
const PAD = 10;
// Space between the frame and its label.
const GAP = 16;
// How far the camera corners reach outside the dashed frame.
const CORNER = 7;

function overlaps(a, b) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

// Puts each label next to its frame. First in the target's own place
// (see place above), then below or above, left- or right-aligned,
// wherever it does not cover another frame, another label or the X-ray
// control.
function placeLabels(marks, sizes, area, blocked) {
  // Each frame with its camera corners, which reach a little outside it.
  const taken = [
    ...marks.map((m) => ({
      x: m.box.x - CORNER,
      y: m.box.y - CORNER,
      w: m.box.w + 2 * CORNER,
      h: m.box.h + 2 * CORNER,
      of: m.name,
    })),
    ...blocked,
  ];
  const placed = {};
  for (const m of marks) {
    const size = sizes[m.name];
    if (!size) continue;
    const { box } = m;
    const clampX = (x) => Math.max(8, Math.min(x, area.w - size.w - 8));
    const left = clampX(box.x);
    const right = clampX(box.x + box.w - size.w);
    const below = box.y + box.h + GAP;
    const above = box.y - size.h - GAP;
    const inside = clampX(box.x + box.w - size.w - 14);
    const beside = box.x - CORNER - GAP - size.w;
    const own = {
      below: [{ x: left, y: below }],
      'below-center': [{ x: clampX(box.x + (box.w - size.w) / 2), y: below }],
      // Beside the frame on the left, with the label's lower right corner
      // level with the frame's lower left corner. If the X-ray note is in
      // the way, still on the left but level with the frame's top. Not
      // moved to fit: if neither fits, another place is used.
      left: [
        { x: beside, y: box.y + box.h + CORNER - size.h },
        { x: beside, y: box.y - CORNER },
      ],
    }[m.place] ?? [];
    const options = [
      ...own,
      { x: left, y: below },
      { x: right, y: below },
      { x: left, y: above },
      { x: right, y: above },
      // When things lie close together: on the thing's own lower edge.
      { x: inside, y: box.y + box.h - size.h - 12 },
      { x: inside, y: box.y + 12 },
    ].filter((o) => o.x >= 4 && o.x + size.w <= area.w - 4 && o.y >= 4 && o.y + size.h <= area.h - 4);
    const fits = options.find((o) => !taken.some((t) => t.of !== m.name && overlaps({ ...o, ...size }, t)));
    const spot = fits ?? options[0] ?? { x: left, y: Math.max(4, Math.min(below, area.h - size.h - 4)) };
    placed[m.name] = spot;
    taken.push({ ...spot, ...size });
  }
  return placed;
}

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function where(target) {
  return target.line
    ? { file: `${target.file}, rad ${target.line}`, field: target.field }
    : { file: `Står inte i ${target.file}.`, field: null };
}

// The button for the top bar. aria-pressed says if X-ray is on.
export function XrayButton({ on, onToggle, className = '' }) {
  return (
    <button type="button" className={`${className} xray-button`.trim()} aria-pressed={on} onClick={onToggle}>
      <XrayIcon width={22} />
      Röntgensyn
    </button>
  );
}

export default function XRay({ on, focus, targets, stageRef, folder, motion, onOff, onBack }) {
  const [marks, setMarks] = useState([]);
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [spots, setSpots] = useState({});
  const labelRefs = useRef({});
  const controlRef = useRef(null);

  const shown = on ? targets.filter((t) => (focus ? t.name === focus : true)) : [];
  const shownKey = shown.map((t) => `${t.name}:${t.line}`).join('|');

  // Measures where the marked things are, relative to the stage.
  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || shown.length === 0) {
      setMarks((old) => (old.length ? [] : old));
      return;
    }
    const base = stage.getBoundingClientRect();
    const next = [];
    for (const t of shown) {
      const el = stage.querySelector(t.selector);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      next.push({
        name: t.name,
        place: t.place,
        box: {
          x: Math.round(r.left - base.left - PAD),
          y: Math.round(r.top - base.top - PAD),
          w: Math.round(r.width + 2 * PAD),
          h: Math.round(r.height + 2 * PAD),
        },
      });
    }
    // The room X-ray adds below the scene on smaller screens is not part
    // of the scene, so labels are not put there.
    const room = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
    const nextArea = { w: Math.round(base.width), h: Math.round(base.height - room) };
    setMarks((old) => (sameJson(old, next) ? old : next));
    setArea((old) => (sameJson(old, nextArea) ? old : nextArea));
    // shownKey stands for `shown`, which is a new array on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageRef, shownKey]);

  useLayoutEffect(() => {
    measure();
  });

  // Measure again when the scene or a marked thing changes size.
  useEffect(() => {
    if (!on) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;
    const observer = new ResizeObserver(() => measure());
    observer.observe(stage);
    for (const t of targets) {
      const el = stage.querySelector(t.selector);
      if (el) observer.observe(el);
    }
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [on, stageRef, targets, measure]);

  // Places the labels once their sizes are known.
  useLayoutEffect(() => {
    const sizes = {};
    for (const m of marks) {
      const el = labelRefs.current[m.name];
      if (el) sizes[m.name] = { w: el.offsetWidth, h: el.offsetHeight };
    }
    const blocked = [];
    const stage = stageRef.current;
    const control = controlRef.current;
    // The note is in the way only where it stays in the scene. On smaller
    // screens it is fixed to the bottom of the window and moves over the
    // scene when the page scrolls, so a label cannot keep clear of it.
    const fixed = control && getComputedStyle(control.parentElement).position === 'fixed';
    if (stage && control && !fixed) {
      const base = stage.getBoundingClientRect();
      const r = control.getBoundingClientRect();
      blocked.push({ x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height });
    }
    const next = placeLabels(marks, sizes, area, blocked);
    setSpots((old) => (sameJson(old, next) ? old : next));
  }, [marks, area, stageRef]);

  // "Visa var": bring the marked thing and its label into view if they
  // are not. Waits until the label has its place, so both fit above the
  // control, which on smaller screens lies at the bottom of the window.
  const pendingScroll = useRef(false);
  useEffect(() => {
    pendingScroll.current = Boolean(on && focus);
  }, [on, focus]);

  useLayoutEffect(() => {
    if (!pendingScroll.current || !focus || !spots[focus]) return;
    pendingScroll.current = false;
    const target = targets.find((t) => t.name === focus);
    const el = target && stageRef.current?.querySelector(target.selector);
    if (!el) return;
    const rects = [el.getBoundingClientRect(), labelRefs.current[focus]?.getBoundingClientRect()].filter(Boolean);
    const top = Math.min(...rects.map((r) => r.top)) - 24;
    const bottom = Math.max(...rects.map((r) => r.bottom)) + 24;
    const topLimit = (stageRef.current?.closest('.app')?.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 80) + 8;
    const note = controlRef.current?.querySelector('.xray-note')?.getBoundingClientRect();
    const bottomLimit = Math.min(window.innerHeight, note ? note.top - 8 : window.innerHeight);
    const move = bottom > bottomLimit ? bottom - bottomLimit : top < topLimit ? top - topLimit : 0;
    if (move) window.scrollBy({ top: move, behavior: motion ? 'smooth' : 'auto' });
  });

  const focused = focus && targets.find((t) => t.name === focus);
  let announcement = '';
  if (on && focused) {
    const w = where(focused);
    announcement = `Röntgensyn är på. ${focused.label} är markerad: ${w.file}${w.field ? `, ${w.field}` : ''}.`;
  } else if (on) {
    announcement = `Röntgensyn är på. ${shown.length} saker är markerade. Det markerade ändrar du i ${folder}.`;
  }

  return (
    <>
      {on && marks.length > 0 && (
        <div className={`xray-layer${motion ? '' : ' xray-still'}`} aria-hidden="true">
          <svg width={area.w} height={area.h} viewBox={`0 0 ${area.w} ${area.h}`}>
            <defs>
              <mask id="xray-mask">
                <rect width={area.w} height={area.h} fill="#fff" />
                {marks.map((m) => (
                  <rect key={m.name} x={m.box.x} y={m.box.y} width={m.box.w} height={m.box.h} rx="12" fill="#000" />
                ))}
              </mask>
            </defs>
            <rect className="xray-dim" width={area.w} height={area.h} mask="url(#xray-mask)" />
            {marks.map(({ name, box }) => {
              const c = 26;
              const x1 = box.x - CORNER;
              const y1 = box.y - CORNER;
              const x2 = box.x + box.w + CORNER;
              const y2 = box.y + box.h + CORNER;
              const corners = [
                `M${x1} ${y1 + c}V${y1}H${x1 + c}`,
                `M${x2 - c} ${y1}H${x2}V${y1 + c}`,
                `M${x1} ${y2 - c}V${y2}H${x1 + c}`,
                `M${x2 - c} ${y2}H${x2}V${y2 - c}`,
              ];
              return (
                <g key={name}>
                  <rect className="xray-frame-under" x={box.x} y={box.y} width={box.w} height={box.h} rx="12" />
                  <rect className="xray-frame" x={box.x} y={box.y} width={box.w} height={box.h} rx="12" />
                  {corners.map((d) => <path key={`u${d}`} className="xray-corner-under" d={d} />)}
                  {corners.map((d) => <path key={d} className="xray-corner" d={d} />)}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {on && (
        <ul className="xray-labels" aria-label="Markerat av Röntgensyn">
          {marks.map(({ name }) => {
            const target = targets.find((t) => t.name === name);
            const w = where(target);
            const spot = spots[name];
            return (
              <li
                key={name}
                ref={(el) => {
                  labelRefs.current[name] = el;
                }}
                className="xray-label"
                style={spot ? { left: spot.x, top: spot.y } : { visibility: 'hidden' }}
              >
                <XrayIcon width={22} />
                <span>
                  <span className="sr-only">{target.label}: </span>
                  <b>{w.file}</b>
                  {w.field ? (
                    <>
                      {' · '}
                      <code>{w.field}</code>
                    </>
                  ) : (
                    ' Sidan visar standardvärdet.'
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <div className="xray-note-place">
        <div ref={controlRef} className="xray-control">
          {on && (
            <div className="xray-note">
              <span>
                <b>Röntgensyn är på.</b> Det markerade ändrar du i <code>{folder}</code>.
              </span>
              <span className="xray-note-buttons">
                {onBack && (
                  <button type="button" onClick={onBack}>
                    Tillbaka till uppdraget
                  </button>
                )}
                <button type="button" onClick={onOff}>
                  Stäng av
                </button>
              </span>
            </div>
          )}
          <span className="sr-only" role="status">
            {announcement}
          </span>
        </div>
      </div>
    </>
  );
}
