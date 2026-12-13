// =====================================================================
// The missions panel: one mission at a time, with a checklist.
// Shared by every guide. The guide gives it the missions, says which
// lines the app can check in Git, and dresses it in its own theme.
//
// Checkmarks: the app checks off what it sees in Git (round, blue),
// the participant checks off the rest (square, green). Shape, colour
// and icon all differ, so colour is never the only difference.
// Progress is kept per world by the guide (progress and onProgress), in
// the browser. finale is shown when every mission is done: on the last
// mission and under the list of all missions.
// No mission is ever locked.
// =====================================================================

import { useEffect, useId, useRef, useState } from 'react';
import { useStoredState } from '../useStoredState.js';
import { lineStates, countDone } from './progress.js';
import { Blocks, Inline } from './MissionText.jsx';
import './missions-panel.css';
// The body font of the panel, bundled with the app (no Google Fonts).
import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import { XrayIcon } from '../xray/XRay.jsx';

function GitIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="4" cy="3" r="2" fill="currentColor" />
      <circle cx="4" cy="11" r="2" fill="currentColor" />
      <circle cx="10" cy="5" r="2" fill="currentColor" />
      <path d="M4 5v4M10 7c0 2-3 2-6 3" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

function BranchIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
      <circle cx="4" cy="3" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="4" cy="13" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10.5" cy="5.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 5.2v5.6M10.5 7.7c0 2.5-3.5 2.6-6.3 3.6" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 3.2C5.6 2.2 3.6 1.9 1.5 2.2v8.6c2.1-.3 4.1 0 5.5 1 1.4-1 3.4-1.3 5.5-1V2.2c-2.1-.3-4.1 0-5.5 1Zm0 0v8.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

// Reading on: the handbook section for this mission, or the whole handbook
// in the list of all missions. Near the top, so it is easy to find when
// you get stuck on a step.
// Two people, for the box about doing a mission in pairs.
function PairIcon() {
  return (
    <svg className="mp-pair-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.5" cy="9" r="2.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M2.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5M13.5 15.2c.9-.8 1.9-1.2 3-1.2 2.4 0 4.3 1.6 4.8 4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function HandbookBox({ link, resolveLink, handbookUrl }) {
  return (
    <div className="mp-info mp-read">
      <span className="mp-i" aria-hidden="true"><BookIcon /></span>
      <div>
        {link ? (
          <a href={resolveLink(link.href)} target="_blank" rel="noreferrer">
            {link.text}
            <span className="sr-only"> (öppnas i en ny flik)</span>
          </a>
        ) : (
          <a href={handbookUrl} target="_blank" rel="noreferrer">
            Hela handboken på GitHub<span className="sr-only"> (öppnas i en ny flik)</span>
          </a>
        )}
      </div>
    </div>
  );
}

// A checklist line. An optional line starts with "Frivilligt" in bold, so
// that it stands out by more than its words. It does not count toward
// done, and the legend says so.
function LineText({ item, resolveLink }) {
  const optional = item.optional && item.text.match(/^(Frivilligt:?)\s*/);
  if (!optional) return <Inline text={item.text} resolveLink={resolveLink} />;
  return (
    <>
      <b>{optional[1]}</b> <Inline text={item.text.slice(optional[0].length)} resolveLink={resolveLink} />
    </>
  );
}

function Legend({ onOk }) {
  return (
    <div className="mp-legend" role="note">
      <span className="mp-box mp-git is-done" aria-hidden="true"><GitIcon /></span>
      <span><b>Rund blå bock:</b> automatisk. Appen såg det i Git.</span>
      <span className="mp-box mp-self is-done" aria-hidden="true">✓</span>
      <span><b>Fyrkantig grön bock:</b> bockas av för hand. Du kan alltid ta bort den.</span>
      <span className="mp-legend-note">
        Rader som börjar med <b>Frivilligt</b> räknas inte till klart. Dina egna bockar sparas i den här webbläsaren, för just den här adressen. Uppdrag 1 bockar du av
        på originalets sida, och resten på din dator. Där bockar appen av uppdrag 1 åt dig. De blå räknar
        appen ut varje gång. Alla bockar gäller
        för den värld du har valt, så du kan göra uppdrag 2–5 en gång i varje värld.
      </span>
      <button type="button" className="mp-ok" onClick={onOk}>Jag förstår</button>
    </div>
  );
}

// The folds, in the order they come in the file.
const HOW_TO = [
  ['github', 'Visa hur på GitHub'],
  ['vscode', 'Visa hur i VS Code'],
  ['terminal', 'Visa kommandot i terminalen'],
];
const TROUBLE = [['trouble', 'Om något blir fel']];

function Folds({ entry, keys, resolveLink }) {
  const present = keys.filter(([key]) => entry.mission.sections[key]?.length);
  if (present.length === 0) return null;
  return (
    <div className="mp-fold">
      {present.map(([key, heading]) => (
        <details key={`${entry.id}-${key}`}>
          <summary>{heading}</summary>
          <div className="mp-fold-body">
            <Blocks blocks={entry.mission.sections[key]} resolveLink={resolveLink} />
          </div>
        </details>
      ))}
    </div>
  );
}

// The three places a participant works in (ADR 0007), each with its own
// icon. The colours are the app's own, the same in every world.
function PlaceIcon({ place }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false };
  if (place === 'original') {
    return (
      <svg {...common}>
        <path d="M6 21V3.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M6 4h11.5l-2.6 4 2.6 4H6" fill="currentColor" />
      </svg>
    );
  }
  if (place === 'published') {
    return (
      <svg {...common}>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.5 3.8 5.6 3.8 9s-1.2 6.5-3.8 9c-2.6-2.5-3.8-5.6-3.8-9S9.4 5.5 12 3Z" />
        </g>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <rect x="4" y="5" width="16" height="10.5" rx="1.2" />
        <path d="M2 19h20l-1.5-3.5h-17Z" />
      </g>
    </svg>
  );
}

// A note from the guide about where the participant is: on the original,
// on their published site or at home on their computer. Right under the
// title, so a screen reader reaches it straight after the title.
// notice: { place, title, text, places: [{ place, text }], after, links: [{ href, text, primary }] }
function Notice({ notice }) {
  if (!notice) return null;
  return (
    <div className={`mp-info mp-notice mp-place-${notice.place}`} role="note">
      <span className="mp-place-icon"><PlaceIcon place={notice.place} /></span>
      <div>
        <b>{notice.title}</b>
        <p>{notice.text}</p>
        {notice.places && (
          <ul className="mp-places" aria-label="Var gör du vad?">
            {notice.places.map((p) => (
              <li key={p.place} className={p.place === notice.place ? 'is-here' : ''}>
                <PlaceIcon place={p.place} />
                <span>
                  {p.text}
                  {p.place === notice.place && <span className="mp-here">du är här</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
        {notice.after && <p>{notice.after}</p>}
        {notice.links && (
          <div className="mp-place-links">
            {notice.links.map((link) => (
              <a key={link.href} href={link.href} className={link.primary ? 'is-primary' : ''}>
                {link.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MissionsPanel({
  missions,
  storageKey,
  progress,
  onProgress,
  finale,
  isChecked,
  canAutoCheck,
  resolveLink,
  handbookUrl,
  legendOn,
  status,
  onClose,
  focusOnOpen,
  notice,
  showWhere,
  returnToWhere,
}) {
  // The progress is kept by the guide (it also decides the hosts and the
  // party), so the panel gets it and tells the guide when it changes.
  const setProgress = onProgress;
  const [legendSeen, setLegendSeen] = useStoredState('missions:legend-seen', false);
  const [showLegend, setShowLegend] = useState(false);
  const [view, setView] = useState('mission');
  const titleRef = useRef(null);
  const lineId = useId();

  const currentIndex = Math.min(progress.current ?? 0, missions.length - 1);
  const entry = missions[currentIndex];
  const self = progress.self ?? {};
  const check = (name) => canAutoCheck && isChecked(name);
  const statesFor = (e) => lineStates(e, self[e.id] ?? [], check);
  const states = statesFor(entry);
  const { done, total } = countDone(entry, states);
  const legendVisible = showLegend || (!legendSeen && legendOn.includes(entry.id));

  // Focus moves to the mission's name when the participant opens the panel
  // or changes mission. Not when the page loads with the panel already open.
  const focusKey = `${currentIndex}:${view}`;
  const lastFocusKey = useRef(focusOnOpen ? null : focusKey);
  // A new world has its own progress, so the mission can change with it.
  // That is not the participant moving in the panel, so focus stays where
  // it is (on the world switcher).
  const lastStorageKey = useRef(storageKey);
  useEffect(() => {
    if (lastStorageKey.current !== storageKey) {
      lastStorageKey.current = storageKey;
      lastFocusKey.current = focusKey;
      return;
    }
    if (lastFocusKey.current === focusKey) return;
    lastFocusKey.current = focusKey;
    titleRef.current?.focus();
  }, [focusKey, storageKey]);

  // Back from "Visa var" on a smaller screen: to the same line again.
  useEffect(() => {
    if (!returnToWhere) return;
    const button = document.querySelector(`.mp-where[data-show="${returnToWhere}"]`);
    button?.scrollIntoView({ block: 'center' });
    button?.focus();
    // Only when the panel opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (index) => {
    setProgress({ ...progress, current: index });
    setView('mission');
  };

  const toggleSelf = (index) => {
    const mine = self[entry.id] ?? [];
    const next = mine.includes(index) ? mine.filter((i) => i !== index) : [...mine, index];
    setProgress({ ...progress, self: { ...self, [entry.id]: next } });
  };

  const missionDone = (e) => {
    const c = countDone(e, statesFor(e));
    return c.total > 0 && c.done === c.total;
  };

  const doneCount = missions.filter(missionDone).length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const barLabel = `${doneCount} av ${missions.length} uppdrag klara. Uppdrag ${currentIndex + 1}: ${done} av ${total} punkter klara.`;

  // The note is shown on every mission, or only on the missions it names
  // (the computer's note: mission 1 only). Never in the list of all
  // missions when it names missions.
  const noticeHere = (id) => (notice && (!notice.missions || notice.missions.includes(id)) ? notice : null);

  // On the participant's published site the panel shows only the note:
  // the missions are done on the original's site and on the computer.
  if (notice?.only) {
    return (
      <aside className="missions-panel" aria-label="Uppdrag">
        <div className="mp-scroll">
          <div className="mp-head">
            <h2 className="mp-title mp-title-only" tabIndex={-1} ref={titleRef}>Uppdrag</h2>
            <button type="button" className="mp-close" aria-label="Stäng uppdrag" onClick={onClose}>✕</button>
          </div>
          <Notice notice={notice} />
        </div>
        <div className="mp-status" role="status">
          {status.branch && (
            <span className="mp-branch"><BranchIcon />{status.branch}</span>
          )}
          <span className="mp-dirty">{status.text}</span>
        </div>
      </aside>
    );
  }

  return (
    <aside className="missions-panel" aria-label="Uppdrag">
      <div className="mp-scroll">
        <div className="mp-head">
          <div className="mp-progress">
            <div className="mp-step">
              <span>Uppdrag {currentIndex + 1} av {missions.length}</span>
              <span><b>{done} av {total}</b> punkter klara</span>
            </div>
            <div className="mp-bar" role="img" aria-label={barLabel} style={{ '--p': `${percent}%` }}>
              {missions.map((m, i) => (
                <span key={m.id} className={i === currentIndex ? 'now' : missionDone(m) ? 'done' : ''} />
              ))}
            </div>
          </div>
          <button type="button" className="mp-close" aria-label="Stäng uppdrag" onClick={onClose}>✕</button>
        </div>

        {view === 'all' ? (
          <>
            <h2 className="mp-title" tabIndex={-1} ref={titleRef}>Alla uppdrag</h2>
            <Notice notice={notice?.missions ? null : notice} />
            <ol className="mp-all">
              {missions.map((m, i) => (
                <li key={m.id}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === currentIndex ? 'step' : undefined}>
                    <span className="mp-all-n">{i + 1}</span>
                    <span>{m.mission.title}</span>
                    {missionDone(m) && (
                      <span className="mp-all-done">
                        <span aria-hidden="true">✓</span>
                        <span className="sr-only">klart</span>
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ol>
            {/* Under the list and above Tillbaka till uppdraget, so the
                missions come first and the handbook is the next step. */}
            <HandbookBox resolveLink={resolveLink} handbookUrl={handbookUrl} />
          </>
        ) : (
          <>
            <h2 className="mp-title" tabIndex={-1} ref={titleRef}>{entry.mission.title}</h2>
            <Notice notice={noticeHere(entry.id)} />
            <div className="mp-want">
              <Blocks blocks={entry.mission.intro} resolveLink={resolveLink} />
            </div>

            {entry.mission.sections.needs && (
              <div className="mp-info">
                <span className="mp-i" aria-hidden="true">i</span>
                <div>
                  <b>Det här behövs</b>
                  <Blocks blocks={entry.mission.sections.needs} resolveLink={resolveLink} />
                </div>
              </div>
            )}


            <div className="mp-listhead">
              <h3 id="mp-checklist">Checklista</h3>
              <button
                type="button"
                className="mp-q"
                aria-label="Vad betyder bockarna?"
                aria-expanded={legendVisible}
                onClick={() => setShowLegend(!legendVisible)}
              >
                ?
              </button>
            </div>
            {legendVisible && (
              <Legend
                onOk={() => {
                  setLegendSeen(true);
                  setShowLegend(false);
                }}
              />
            )}

            <ul className="mp-checklist" aria-labelledby="mp-checklist">
              {entry.mission.checklist.map((item, index) => {
                const state = states[index];
                const auto = Boolean(item.git && canAutoCheck);
                // The checkbox is named by the line's own text, so a screen
                // reader says what the step is. aria-checked gives done or
                // not done; the description says who checked it.
                const textId = `${lineId}-${index}-text`;
                const noteId = `${lineId}-${index}-note`;
                const note =
                  state === 'git' ? 'Appen såg det i Git' : state === 'self' ? 'Bockad för hand' : auto ? 'Appen bockar av när den ser det i Git' : '';
                return (
                  <li key={index} className={state ? 'is-done' : ''}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={Boolean(state)}
                      aria-disabled={state === 'git'}
                      aria-labelledby={textId}
                      aria-describedby={note ? noteId : undefined}
                      className={`mp-box ${auto || state === 'git' ? 'mp-git' : 'mp-self'}${state ? ' is-done' : ''}`}
                      onClick={() => state !== 'git' && toggleSelf(index)}
                    >
                      {state === 'git' ? <GitIcon /> : state === 'self' ? '✓' : ''}
                    </button>
                    <span className="mp-t" id={textId}>
                      <LineText item={item} resolveLink={resolveLink} />
                    </span>
                    {item.show && showWhere?.can(item.show) && (
                      <button
                        type="button"
                        className="mp-where"
                        data-show={item.show}
                        aria-pressed={showWhere.active === item.show}
                        aria-describedby={textId}
                        onClick={() => showWhere.onShow(item.show)}
                      >
                        <XrayIcon width={20} />
                        Visa var
                      </button>
                    )}
                    {note && <span className="sr-only" id={noteId}>{note}</span>}
                  </li>
                );
              })}
            </ul>

            {/* Visa hur right under the list, so it is found when a step is
                unclear (ADR 0007). Then Om något blir fel, so all the help
                lies together, and last I par, visible. */}
            <Folds entry={entry} keys={HOW_TO} resolveLink={resolveLink} />
            <Folds entry={entry} keys={TROUBLE} resolveLink={resolveLink} />

            {/* Doing the mission with someone else: an optional extra after
                the help, visible and not folded. The checklist ends with a
                Frivilligt line that points here (ADR 0002). */}
            {entry.mission.sections.pair && (
              <div className="mp-info mp-pair">
                <PairIcon />
                <div>
                  <b>I par</b>
                  <Blocks blocks={entry.mission.sections.pair} resolveLink={resolveLink} />
                </div>
              </div>
            )}

            {/* Reading on comes last: the help for getting stuck (Visa hur,
                Om något blir fel) is right under the list, and the handbook
                is the next step after the mission, as in the list of all
                missions. */}
            <HandbookBox link={entry.mission.handbookLink} resolveLink={resolveLink} handbookUrl={handbookUrl} />

          </>
        )}

        {finale && (view === 'all' || currentIndex === missions.length - 1) && finale}

        {/* Moving between missions, last and below a line, so it is always
            in the same place. Nästa fills with the world's colour when every
            required line is done: you are ready for the next one. */}
        <div className="mp-footer">
          <div className="mp-nav">
            {view === 'all' ? (
              <button type="button" className="primary" onClick={() => setView('mission')}>
                <span aria-hidden="true">← </span>Tillbaka till uppdraget
              </button>
            ) : (
              <>
                <button type="button" disabled={currentIndex === 0} onClick={() => goTo(currentIndex - 1)}>
                  Föregående
                </button>
                <button type="button" onClick={() => setView('all')}>Alla uppdrag</button>
                <button
                  type="button"
                  className={`primary${missionDone(entry) ? ' is-ready' : ''}`}
                  disabled={currentIndex === missions.length - 1}
                  onClick={() => goTo(currentIndex + 1)}
                >
                  Nästa
                </button>
              </>
            )}
          </div>
        </div>

      </div>

      <div className="mp-status" role="status">
        {status.branch && (
          <span className="mp-branch"><BranchIcon />{status.branch}</span>
        )}
        <span className="mp-dirty">
          {status.changes > 0 && <span className="mp-dot" aria-hidden="true" />}
          {status.text}
        </span>
      </div>
    </aside>
  );
}
