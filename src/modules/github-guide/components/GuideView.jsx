// =====================================================================
// The Git and GitHub guide: the top bar, the scene and the missions panel.
// The top bar stays in place. When the panel is open on a wide screen,
// only the scene makes room for it.
// The scene is built like a bar with a sign with the name, the opening
// hours on the wall, the host behind the counter with a speech bubble,
// the menu board and today's special standing on the counter.
// The text comes from the worlds in ../worlds/, with the participant's
// changes from src/my/github-guide/ on top.
// =====================================================================

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { worlds } from '../worlds/index.js';
import { art } from '../art/index.js';
import { useGitData } from '../../../shared/git/useGitData.js';
import { useStoredState } from '../../../shared/useStoredState.js';
import MissionsPanel from '../../../shared/missions/MissionsPanel.jsx';
import { isChecked } from '../git/checks.js';
import { canAutoCheck, placeOf } from '../git/auto-check.js';
import { ORIGINAL } from '../../../shared/original-repo.js';
import { missionsFor, resolveLink, HANDBOOK_URL, LEGEND_ON, PREFILLED_MISSION } from '../missions/index.js';
import SettingsMenu from './SettingsMenu.jsx';
import WorldSwitcher from './WorldSwitcher.jsx';
import SpeechBubble from './SpeechBubble.jsx';
import { allMissionsDone, prefilledLines } from '../../../shared/missions/progress.js';
import { snapshotOf, workDone } from '../hosts/host-line.js';
import { useHostLine } from '../hosts/useHostLine.js';
import { Bunting } from '../hosts/Party.jsx';
import PartySummary from '../hosts/PartySummary.jsx';
import '../hosts/party.css';
import HostPicture from './HostPicture.jsx';
import SpecialOfTheDay from './SpecialOfTheDay.jsx';
import OpeningHours from './OpeningHours.jsx';
import Menu from './Menu.jsx';
import XRay, { XrayButton } from '../../../shared/xray/XRay.jsx';
import { xrayTargetsFor } from '../xray/xrayTargets.js';
import { MY_FOLDER } from '../xray/targets.js';
import ViewSwitch, { VIEWS } from './ViewSwitch.jsx';
import HistoryView from '../history/HistoryView.jsx';

// Below this width the missions panel lies on top of the scene
// (same limit as in missions-panel-themes.css).
// The panel covers the scene until the window has room for the panel
// (440px), a scene wider than the phone layout (640px) and a scrollbar
// (up to 20px). Keep in step with missions-panel-themes.css and base.css.
const PANEL_COVERS_SCENE = '(max-width: 1100px)';

// The three places a participant works in, and the note in the missions
// panel at each of them. See docs/adr/0007-participant-journey.md.
const PLACES = [
  { place: 'original', text: 'Originalets sida: uppdrag 1' },
  { place: 'published', text: 'Din publicerade sida: resultatet' },
  { place: 'home', text: 'Din dator: uppdrag 2–5' },
];

const NOTICES = {
  // On every mission, so nobody starts working in the original.
  original: {
    place: 'original',
    title: 'Här börjar du: originalet',
    text: 'Uppdrag 1 gör du här. Sedan fortsätter du på din dator.',
    places: PLACES,
  },
  // Instead of the missions: they are not done here.
  published: {
    place: 'published',
    only: true,
    title: 'Det här är din publicerade sida',
    text: 'Här syns resultatet av det du gör. Uppdragen gör du inte här.',
    places: PLACES,
    after: 'Är du mitt i uppdrag 1? Gå tillbaka till originalets sida och fortsätt där.',
    links: [
      { href: ORIGINAL.pagesUrl, text: 'Till originalets sida', primary: true },
      { href: HANDBOOK_URL, text: 'Handboken' },
    ],
  },
  // Only on mission 1, where the participant arrives at home.
  home: {
    place: 'home',
    missions: [PREFILLED_MISSION],
    title: 'Nu är du hemma: din dator',
    text:
      'Här gör du uppdrag 2–5, och här sparas dina bockar. Appen har bockat av det du redan har gjort i uppdrag 1. ' +
      'Den sista raden, att välja värld, bockar du av själv. ' +
      'Stämmer något inte kan du ta bort en bock.',
    places: PLACES,
  },
};

function gitStatus(gitState) {
  if (gitState.phase === 'loading') return { branch: null, changes: 0, text: 'Läser Git …' };
  const data = gitState.data;
  if (!data?.available) return { branch: null, changes: 0, text: 'Appen ser ingen Git här. Bocka av själv.' };
  if (data.source === 'build') return { branch: 'main', changes: 0, text: 'Publicerad sida' };
  const changes = data.status?.files?.length ?? 0;
  const text =
    changes === 0 ? 'Inga ändringar utan commit' : `${changes} ${changes === 1 ? 'ändring' : 'ändringar'} utan commit`;
  return { branch: data.head?.branch ?? null, changes, text };
}

// settings comes from the app shell, so that the same settings apply in every guide.
export default function GuideView({ settings }) {
  const { motion, lines } = settings;
  const [worldId, setWorldId] = useStoredState('world', worlds[0].id);
  const world = worlds.find((w) => w.id === worldId) ?? worlds[0];
  const pictures = art[world.id];

  const gitState = useGitData();
  const owner = gitState.data?.repo?.owner;
  const repoName = gitState.data?.repo?.name;
  const missions = missionsFor(world.id, owner, repoName);

  // How far the participant has come in this world. Kept here, not in the
  // panel, since the hosts and the party need it when the panel is closed.
  const [progress, setProgress] = useStoredState(`missions:${world.id}`, { current: 0, self: {} });
  const autoCheck = canAutoCheck(gitState);
  const place = placeOf(gitState);

  // At home on the computer, mission 1 is ticked in advance the first time
  // the app sees this world there: the app could not run without the fork
  // and the clone. Only once (prefilled), so a line the participant unticks
  // stays unticked. Lines marked <!-- where: home --> are left empty.
  useEffect(() => {
    if (place !== 'home' || progress.prefilled) return;
    const first = missions.find((m) => m.id === PREFILLED_MISSION);
    if (!first) return;
    const self = progress.self ?? {};
    setProgress({
      ...progress,
      current: missions.indexOf(first),
      self: { ...self, [first.id]: prefilledLines(first.mission) },
      prefilled: true,
    });
  }, [place, progress, missions, setProgress]);
  const checkLine = (name) => autoCheck && isChecked(name, gitState.data, world.id);
  const missionIndex = Math.min(progress.current ?? 0, missions.length - 1);
  const party = allMissionsDone(missions, progress, checkLine);

  // What the host says and the face the host makes: the last thing that happened.
  const snapshot = useMemo(() => snapshotOf(world, gitState.data, autoCheck), [world, gitState.data, autoCheck]);
  const host = useHostLine({ world, missionIndex, snapshot, ready: gitState.phase !== 'loading', allDone: party });
  const mood = host.mood;

  // The scene or the Git history. The app remembers which.
  const [storedView, setView] = useStoredState('view', 'scene');
  const view = VIEWS.some((v) => v.id === storedView) ? storedView : 'scene';
  const xrayTargets = xrayTargetsFor(world.id);

  // The panel is open the first time, then the app remembers.
  const [panelOpen, setPanelOpen] = useStoredState('missions:open', true);
  const [openedByHand, setOpenedByHand] = useState(false);
  const missionsButton = useRef(null);
  const topbar = useRef(null);
  const appRef = useRef(null);
  const stageRef = useRef(null);

  // X-ray: off when the page loads. focus is the one thing "Visa var"
  // marks, or null when everything is marked. closedPanel is true when
  // "Visa var" closed the panel to show the scene on a smaller screen.
  const [xray, setXray] = useState({ on: false, focus: null, closedPanel: false });
  const xrayOff = () => setXray({ on: false, focus: null, closedPanel: false });
  // X-ray marks things in the scene, so it switches to the scene first.
  const toggleXray = () => {
    if (xray.on) xrayOff();
    else {
      setView('scene');
      setXray({ on: true, focus: null, closedPanel: false });
    }
  };
  const changeView = (id) => {
    if (id !== 'scene') xrayOff();
    setView(id);
  };
  const showWhere = (name) => {
    setView('scene');
    if (xray.on && xray.focus === name) {
      xrayOff();
      return;
    }
    const covered = window.matchMedia(PANEL_COVERS_SCENE).matches;
    if (covered) setPanelOpen(false);
    setReturnToWhere(null);
    setXray({ on: true, focus: name, closedPanel: covered });
  };
  // Back to the line in the panel where "Visa var" was clicked.
  const [returnToWhere, setReturnToWhere] = useState(null);
  const backToMission = () => {
    setReturnToWhere(xray.focus);
    xrayOff();
    setOpenedByHand(false);
    setPanelOpen(true);
  };

  const closePanel = () => {
    setPanelOpen(false);
    missionsButton.current?.focus();
  };
  const togglePanel = () => {
    if (panelOpen) closePanel();
    else {
      setReturnToWhere(null);
      setOpenedByHand(true);
      setPanelOpen(true);
    }
  };

  // Esc turns X-ray off first, then closes the panel
  // (the settings menu handles its own Esc first).
  useEffect(() => {
    if (!panelOpen && !xray.on) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (xray.on) xrayOff();
      else closePanel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // The top bar stays at the top. The panel starts just below it, so the
  // Missions button is always visible. The bar can wrap onto more lines on
  // narrow screens, so its height is measured whenever it changes.
  useLayoutEffect(() => {
    const place = () => {
      const height = topbar.current?.getBoundingClientRect().height ?? 0;
      appRef.current?.style.setProperty('--mp-top', `${Math.round(height)}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    if (topbar.current) observer.observe(topbar.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={appRef} className={`app world-${world.id}${motion ? '' : ' motion-off'}${panelOpen ? ' panel-open' : ''}`}>
      <div className="topbar" ref={topbar}>
        <div className="topbar-where">
          <div className="topbar-brand">
            code-and-craft
            <small>Git och GitHub</small>
          </div>
          <WorldSwitcher worlds={worlds} currentId={world.id} onChange={setWorldId} />
          <ViewSwitch current={view} onChange={changeView} />
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            ref={missionsButton}
            className="topbar-button"
            aria-pressed={panelOpen}
            onClick={togglePanel}
          >
            Uppdrag
          </button>
          <XrayButton on={xray.on} onToggle={toggleXray} className="topbar-button" />
          <SettingsMenu settings={settings} />
        </div>
      </div>

      {view === 'history' ? (
        <div className="stage history-stage">
          <HistoryView gitState={gitState} worlds={worlds} handbookUrl={HANDBOOK_URL} />
        </div>
      ) : (
      <div className={`stage${xray.on ? ' xray-stage-on' : ''}`} ref={stageRef}>
      <div className="bar">
        {pictures && <div className="bar-scene" dangerouslySetInnerHTML={{ __html: pictures.scene }} />}
        {party && <Bunting />}

        <header className="sign name-sign">
          <h1>{world.name}</h1>
          <p className="tagline">{world.tagline}</p>
        </header>

        <main className="bar-main">
          <div className="bar-left">
            <OpeningHours hours={world.openingHours} />
            {lines && <SpeechBubble world={world} text={host.text} />}
          </div>
          <HostPicture world={world} mood={mood} party={party} />
          <div className="bar-right">
            <Menu items={world.menu} />
            <SpecialOfTheDay text={world.specialOfTheDay} />
          </div>
        </main>

        <div className="bar-counter" aria-hidden="true">
          <span className="footrail" />
        </div>
      </div>
      <XRay
        on={xray.on}
        focus={xray.focus}
        targets={xrayTargets}
        stageRef={stageRef}
        folder={MY_FOLDER}
        motion={motion}
        onOff={xrayOff}
        onBack={xray.closedPanel ? backToMission : null}
      />
      </div>
      )}

      {panelOpen && (
        <MissionsPanel
          missions={missions}
          storageKey={world.id}
          progress={progress}
          onProgress={setProgress}
          finale={
            party ? (
              <PartySummary world={world} work={autoCheck ? workDone(gitState.data, world.id) : null} missionCount={missions.length} />
            ) : null
          }
          isChecked={(name) => isChecked(name, gitState.data, world.id)}
          canAutoCheck={autoCheck}
          resolveLink={resolveLink}
          handbookUrl={HANDBOOK_URL}
          legendOn={LEGEND_ON}
          status={gitStatus(gitState)}
          onClose={closePanel}
          focusOnOpen={openedByHand}
          notice={place ? NOTICES[place] : null}
          returnToWhere={returnToWhere}
          showWhere={{
            active: xray.on ? xray.focus : null,
            can: (name) => xrayTargets.some((t) => t.name === name),
            onShow: showWhere,
          }}
        />
      )}
    </div>
  );
}
