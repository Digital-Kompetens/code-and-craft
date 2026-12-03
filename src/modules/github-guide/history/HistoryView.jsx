// =====================================================================
// Git-historik (beta): the participant's real Git history as a list,
// one row per commit, newest first like the Source Control Graph in
// VS Code. The graph is on the left, then the type, the message and
// what changed. Clicking a row shows before and after under it, so the
// missions panel can stay open next to it, and it works on a phone.
//
// The original's commits are folded into one row that can be opened.
// They have no before and after, since they never change src/my/.
// See docs/adr/0005-git-history.md.
// =====================================================================

import { useMemo, useState } from 'react';
import { buildHistory, short } from './rows.js';
import { describeChange, fieldLabel, fileName } from './describe.js';
import { fileBelongsTo } from '../git/world-of.js';
import HistoryIcon from './HistoryIcons.jsx';
import './history.css';

const TYPES = {
  commit: { icon: 'commit', word: 'Commit' },
  revert: { icon: 'revert', word: 'Revert' },
  merge: { icon: 'merge', word: 'Merge' },
  solved: { icon: 'solved', word: 'Konflikt löst' },
  original: { icon: 'original', word: 'Originalet' },
};

const HANDBOOK_PARTS = {
  revert: { anchor: '#revert', title: 'Revert' },
  merge: { anchor: '#pull-request-och-merge', title: 'Pull request och merge' },
  solved: { anchor: '#merge-conflict', title: 'Merge conflict' },
};

// Width of one lane in the graph, in px.
const LANE = 22;
const EDGE = 20;
const laneX = (i) => EDGE + i * LANE;

const day = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long' });
const dayAndTime = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const format = (formatter, iso) => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : formatter.format(date);
};

// ---------- The graph ----------

// The lines in a row's part of the graph. The SVG is stretched to the
// height of the row; the dot is an element of its own, so it stays round.
function GraphLines({ graph, width, id }) {
  const paths = [];
  const color = (column) => (column === 0 ? 'history-line-main' : 'history-line-side');
  const curve = (x1, y1, x2, y2) => (x1 === x2 ? `M${x1} ${y1}V${y2}` : `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`);
  graph.top.forEach((target, i) => {
    if (target === null) return;
    if (target === id) {
      paths.push([curve(laneX(i), 0, laneX(graph.lane), 50), color(i)]);
      return;
    }
    const j = graph.bottom.indexOf(target);
    if (j !== -1) paths.push([curve(laneX(i), 0, laneX(j), 100), color(Math.min(i, j))]);
  });
  for (const j of graph.outs) paths.push([curve(laneX(graph.lane), 50, laneX(j), 100), color(j)]);
  return (
    <svg className="history-lines" width={width} height="100%" viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {paths.map(([d, className], k) => (
        <path key={k} d={d} className={className} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// The lines that go on past the opened details of a row.
function GraphGoesOn({ graph, width }) {
  return (
    <svg className="history-lines" width={width} height="100%" viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {graph.bottom.map((target, i) =>
        target === null ? null : (
          <path key={i} d={`M${laneX(i)} 0V100`} className={i === 0 ? 'history-line-main' : 'history-line-side'} vectorEffect="non-scaling-stroke" />
        ),
      )}
    </svg>
  );
}

function GraphDot({ row }) {
  const here = row.tags.some((t) => t.current);
  return (
    <span
      className={`history-dot dot-${row.kind}${row.graph.lane === 0 ? ' on-main' : ''}${here ? ' is-here' : ''}`}
      style={{ left: `${laneX(row.graph.lane)}px` }}
      aria-hidden="true"
    />
  );
}

// ---------- Text for a change ----------

const Old = ({ children }) => (
  <del className="history-old">
    <span className="sr-only">före: </span>
    {children}
  </del>
);
const New = ({ children }) => (
  <ins className="history-new">
    <span className="sr-only">efter: </span>
    {children}
  </ins>
);
const shown = (text) => (text === '' ? '(tom)' : text);

// One short line for the row itself.
function ChangeInShort({ change }) {
  const d = describeChange(change);
  if (d.kind === 'text') {
    return (
      <>
        {d.label}:{' '}
        {d.before !== null && d.before !== undefined && <Old>{shown(d.before)}</Old>}{' '}
        {d.after !== null && d.after !== undefined ? <New>{shown(d.after)}</New> : '(borttagen)'}
      </>
    );
  }
  if (d.kind === 'added') {
    return (
      <>
        {d.label}: <span className="history-plus" aria-hidden="true">+</span> <New>{[d.title, d.extra].filter(Boolean).join(', ')}</New>
        <span className="sr-only"> (ny)</span>
      </>
    );
  }
  if (d.kind === 'removed') {
    return (
      <>
        {d.label}: <span className="history-minus" aria-hidden="true">−</span> <Old>{d.title}</Old>
        <span className="sr-only"> (borttagen)</span>
      </>
    );
  }
  if (d.kind === 'changed') {
    const key = d.keys[0];
    return (
      <>
        {d.label}: {d.title}
        {key && (
          <>
            , {key.label} {key.before !== null && <Old>{key.before}</Old>} {key.after !== null && <New>{key.after}</New>}
          </>
        )}
        {d.keys.length > 1 && ` och ${d.keys.length - 1} till`}
      </>
    );
  }
  const first = d.lines[0];
  return first ? (
    <>
      {d.label}: <span aria-hidden="true">{first.sign === '+' ? '+' : '−'}</span> <code>{first.text}</code>
    </>
  ) : (
    d.label
  );
}

function Summary({ row }) {
  if (row.kind === 'original') return <span className="history-quiet">Ändrar inte dina filer</span>;
  if (row.kind === 'solved') {
    const c = row.commit.conflicts[0];
    return (
      <>
        Du valde: {fieldLabel(c.field)} {typeof c.result === 'string' ? <New>{shown(c.result)}</New> : null}
      </>
    );
  }
  const changes = row.commit.changes ?? [];
  if (!changes.length) return <span className="history-quiet">Inga ändringar i dina filer</span>;
  return (
    <>
      <ChangeInShort change={changes[0]} />
      {changes.length > 1 && <span className="history-quiet"> och {changes.length - 1} till</span>}
    </>
  );
}

// A value in a before or after box: text, or the values of an item.
function Value({ value, missing }) {
  if (value === null || value === undefined) return <span className="history-quiet">{missing}</span>;
  if (typeof value === 'string') return <>{shown(value)}</>;
  return (
    <span className="history-item">
      {Object.values(value).map((text, i) => (
        <span key={i}>{text}</span>
      ))}
    </span>
  );
}

function Box({ icon, label, children, chosen }) {
  return (
    <div className={`history-box${chosen ? ' is-after' : ''}`}>
      <span className="history-box-label">
        <HistoryIcon name={icon} size={16} />
        {label}
      </span>
      <span className="history-box-value">{children}</span>
    </div>
  );
}

function ChangeInFull({ change, worldOf }) {
  const d = describeChange(change);
  const world = worldOf(change.path);
  return (
    <section className="history-change-full">
      <h3>
        {d.label}
        {world && <span className="history-quiet"> · {world}</span>}
      </h3>
      {d.kind === 'lines' ? (
        <pre className="history-code">{d.lines.map((l) => `${l.sign === '+' ? '+' : '−'} ${l.text}`).join('\n')}</pre>
      ) : (
        <div className="history-boxes">
          <Box icon="commit" label="Före">
            <Value value={change.before} missing="(fanns inte)" />
          </Box>
          <Box icon="commit" label="Efter" chosen>
            <Value value={change.after} missing="(borttagen)" />
          </Box>
        </div>
      )}
      <p className="history-where">
        {fileName(change.path)}, rad {change.line}
        {change.field && <> · {change.field}</>}
      </p>
    </section>
  );
}

function ConflictInFull({ conflict, fromGitHub, worldOf }) {
  const world = worldOf(conflict.path);
  return (
    <section className="history-change-full">
      <h3>
        {fieldLabel(conflict.field)}
        {world && <span className="history-quiet"> · {world}</span>}
      </h3>
      <div className="history-boxes is-three">
        <Box icon="laptop" label="Före, där du stod">
          <Value value={conflict.ours} missing="(fanns inte)" />
        </Box>
        <Box icon={fromGitHub ? 'cloud' : 'branch'} label={fromGitHub ? 'Före, det som kom från GitHub' : 'Före, det som kom in'}>
          <Value value={conflict.theirs} missing="(fanns inte)" />
        </Box>
        <Box icon="solved" label="Efter, det du valde" chosen>
          <Value value={conflict.result} missing="(borttagen)" />
        </Box>
      </div>
      <p className="history-where">{fileName(conflict.path)}</p>
    </section>
  );
}

// ---------- One row ----------

function SubLine({ row, worldOf }) {
  if (row.kind === 'original') {
    const newest = row.commits[0];
    const oldest = row.commits[row.commits.length - 1];
    const from = format(day, oldest.date);
    const to = format(day, newest.date);
    return <small className="history-sub">{from === to ? from : `${from} – ${to}`}</small>;
  }
  const worlds = [...new Set((row.commit.changes ?? row.commit.conflicts ?? []).map((c) => worldOf(c.path)).filter(Boolean))];
  return (
    <small className="history-sub">
      <span>{short(row.commit.hash)}</span>
      {worlds.map((w) => (
        <span key={w}>{w}</span>
      ))}
      {row.tags.map((tag) => (
        <span key={tag.name} className="history-tag">
          {tag.local && <HistoryIcon name="laptop" size={14} />}
          {tag.remote && <HistoryIcon name="cloud" size={14} />}
          {tag.name}
          {tag.current && ', du är här'}
        </span>
      ))}
      {row.place === 'local' && (
        <span className="history-tag is-place">
          <HistoryIcon name="laptop" size={14} />
          bara på din dator
        </span>
      )}
      {row.place === 'remote' && (
        <span className="history-tag is-place">
          <HistoryIcon name="cloud" size={14} />
          bara på GitHub
        </span>
      )}
      {row.pr && <span>PR #{row.pr}</span>}
      {row.reverts?.ofRevert && <span>ångrar ångringen</span>}
      {row.reverts && !row.reverts.ofRevert && row.reverts.hash && <span>ångrar {short(row.reverts.hash)}</span>}
    </small>
  );
}

function Details({ row, worldOf, handbookUrl }) {
  if (row.kind === 'original') {
    return (
      <div className="history-details-body">
        <p>Commits från originalet: det som fanns när du forkade och det som har kommit sedan. De ändrar aldrig dina filer i src/my/.</p>
        <ol className="history-original-list">
          {row.commits.map((c) => (
            <li key={c.hash}>
              <span>{c.subject}</span>
              <small className="history-quiet">
                {short(c.hash)} · {format(day, c.date)}
              </small>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  const { commit } = row;
  const changes = commit.changes ?? [];
  const conflicts = commit.conflicts ?? [];
  const lines = changes.flatMap((c) => c.lines);
  const part = HANDBOOK_PARTS[row.kind];
  return (
    <div className="history-details-body">
      {conflicts.map((c, i) => (
        <ConflictInFull key={`c${i}`} conflict={c} fromGitHub={row.fromGitHub} worldOf={worldOf} />
      ))}
      {changes.map((c, i) => (
        <ChangeInFull key={i} change={c} worldOf={worldOf} />
      ))}
      {!changes.length && !conflicts.length && <p>Mergen ändrade inget i dina filer.</p>}
      {lines.length > 0 && (
        <details className="history-more">
          <summary>Visa hela ändringen</summary>
          <pre className="history-code">{lines.map((l) => `${l.sign === '+' ? '+' : '−'} ${l.text}`).join('\n')}</pre>
        </details>
      )}
      <p className="history-meta">
        <span>{short(commit.hash)}</span>
        <span>{format(dayAndTime, commit.date)}</span>
        {part && (
          <a href={handbookUrl + part.anchor} target="_blank" rel="noreferrer">
            Läs mer i handboken: {part.title}
          </a>
        )}
      </p>
    </div>
  );
}

function Row({ row, open, onToggle, graphWidth, worldOf, handbookUrl }) {
  const type = TYPES[row.kind];
  const detailsId = `history-details-${row.id}`;
  const message = row.kind === 'original' ? `${row.commits.length} ${row.commits.length === 1 ? 'commit' : 'commits'} från originalet` : row.commit.subject;
  return (
    <li className={`history-row kind-${row.kind}${open ? ' is-open' : ''}`}>
      <div className="history-head">
        <span className="history-graph" style={{ width: `${graphWidth}px` }}>
          <GraphLines graph={row.graph} width={graphWidth} id={row.id} />
          <GraphDot row={row} />
        </span>
        <button type="button" className="history-toggle" aria-expanded={open} aria-controls={detailsId} onClick={onToggle}>
          <span className="history-type">
            <HistoryIcon name={type.icon} />
            {type.word}
          </span>
          <span className="history-message">
            <span className="history-subject">{message}</span>
            <SubLine row={row} worldOf={worldOf} />
          </span>
          <span className="history-summary">
            <Summary row={row} />
          </span>
          <span className="history-chevron" aria-hidden="true" />
        </button>
      </div>
      {open && (
        <div className="history-details" id={detailsId}>
          <span className="history-graph" style={{ width: `${graphWidth}px` }}>
            <GraphGoesOn graph={row.graph} width={graphWidth} />
          </span>
          <Details row={row} worldOf={worldOf} handbookUrl={handbookUrl} />
        </div>
      )}
    </li>
  );
}

// ---------- The whole view ----------

function Legend() {
  const items = [
    ['commit', 'Commit'],
    ['merge', 'Merge'],
    ['revert', 'Revert'],
    ['solved', 'Konflikt löst'],
    ['laptop', 'På din dator'],
    ['cloud', 'På GitHub'],
    ['original', 'Originalet'],
  ];
  return (
    <div className="history-legend">
      <ul aria-label="Förklaring">
        {items.map(([icon, word]) => (
          <li key={icon}>
            <HistoryIcon name={icon} size={18} />
            {word}
          </li>
        ))}
      </ul>
      <span>Nyast överst, som i VS Code</span>
    </div>
  );
}

export default function HistoryView({ gitState, worlds, handbookUrl }) {
  const data = gitState.data;
  const history = useMemo(() => buildHistory(data), [data]);
  const [open, setOpen] = useState(() => new Set());
  const toggle = (id) =>
    setOpen((now) => {
      const next = new Set(now);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const worldOf = (path) => worlds.find((w) => fileBelongsTo(path ?? '', w.id))?.label ?? null;

  let body;
  if (gitState.phase === 'loading') body = <p className="history-empty">Läser Git …</p>;
  else if (!history) body = <p className="history-empty">Appen ser ingen Git här, så det finns ingen historik att visa.</p>;
  else {
    const lanes = Math.max(1, ...history.rows.map((r) => Math.max(r.graph.top.length, r.graph.bottom.length, r.graph.lane + 1)));
    const graphWidth = EDGE * 2 + (lanes - 1) * LANE;
    const hasOwn = history.rows.some((r) => r.kind !== 'original');
    const uncommitted = data.status?.files?.length ?? 0;
    body = (
      <>
        {data.source === 'build' && <p className="history-note">Här syns main, som den var när sidan byggdes.</p>}
        {uncommitted > 0 && (
          <p className="history-note">
            {uncommitted} {uncommitted === 1 ? 'ändring' : 'ändringar'} utan commit. De kommer med i historiken när du har gjort en commit.
          </p>
        )}
        {!hasOwn && <p className="history-note">Du har inga egna commits än. Din första commit hamnar överst.</p>}
        <ol className="history-list" aria-label="Git-historik, nyast överst">
          {history.rows.map((row) => (
              <Row
                key={row.id}
                row={row}
                open={open.has(row.id)}
                onToggle={() => toggle(row.id)}
                graphWidth={graphWidth}
                worldOf={worldOf}
                handbookUrl={handbookUrl}
              />
          ))}
        </ol>
      </>
    );
  }

  return (
    <section className="history" aria-labelledby="history-title">
      <h2 id="history-title" className="sr-only">
        Git-historik
      </h2>
      <p className="history-notice">Git-historiken är under uppbyggnad. Den visar din riktiga historik, men utseendet kan komma att ändras.</p>
      <Legend />
      {body}
    </section>
  );
}
