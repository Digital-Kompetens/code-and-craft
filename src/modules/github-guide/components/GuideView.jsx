// =====================================================================
// The Git and GitHub guide: the top bar and the scene, built like a bar
// with a sign with the name, the opening hours on the wall, the host
// behind the counter with a speech bubble, the menu board and today's
// special standing on the counter.
// The text comes from the worlds in ../worlds/, with the participant's
// changes from src/my/github-guide/ on top.
// =====================================================================

import { useState } from 'react';
import { worlds } from '../worlds/index.js';
import { art } from '../art/index.js';
import MotionToggle from '../../../shared/MotionToggle.jsx';
import WorldSwitcher from './WorldSwitcher.jsx';
import SpeechBubble, { chooseMood } from './SpeechBubble.jsx';
import HostPicture from './HostPicture.jsx';
import SpecialOfTheDay from './SpecialOfTheDay.jsx';
import OpeningHours from './OpeningHours.jsx';
import Menu from './Menu.jsx';

// settings comes from the app shell, so that the same settings apply in every guide.
export default function GuideView({ settings }) {
  const { motion, setMotion } = settings;
  const [worldId, setWorldId] = useState(worlds[0].id);
  const world = worlds.find((w) => w.id === worldId) ?? worlds[0];
  const mood = chooseMood(world);
  const pictures = art[world.id];

  return (
    <div className={`app world-${world.id}${motion ? '' : ' motion-off'}`}>
      <div className="bar">
        {pictures && <div className="bar-scene" dangerouslySetInnerHTML={{ __html: pictures.scene }} />}

        <div className="topbar">
          <WorldSwitcher worlds={worlds} currentId={world.id} onChange={setWorldId} />
          <MotionToggle motion={motion} onChange={setMotion} />
        </div>

        <header className="sign name-sign">
          <h1>{world.name}</h1>
          <p className="tagline">{world.tagline}</p>
        </header>

        <main className="bar-main">
          <div className="bar-left">
            <OpeningHours hours={world.openingHours} />
            <SpeechBubble world={world} mood={mood} />
          </div>
          <HostPicture world={world} mood={mood} />
          <div className="bar-right">
            <Menu items={world.menu} />
            <SpecialOfTheDay text={world.specialOfTheDay} />
          </div>
        </main>

        <div className="bar-counter" aria-hidden="true">
          <span className="footrail" />
        </div>
      </div>
    </div>
  );
}
