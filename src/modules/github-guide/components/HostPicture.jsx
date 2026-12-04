// =====================================================================
// The host behind the counter, with a name tag on the chest.
// The picture changes with the host's mood. It is decorative, so screen
// readers skip it; the name tag and the speech bubble are real text.
// Clicking the name tag shows the host's role, a small extra for the
// curious (not needed for anything). At a party the host wears a hat.
// =====================================================================

import { useState } from 'react';
import { art } from '../art/index.js';
import { PartyHat } from '../hosts/Party.jsx';

export default function HostPicture({ world, mood, party }) {
  const pictures = art[world.id];
  const [showRole, setShowRole] = useState(false);

  // The picture and the name tag sit in one figure as wide as the picture,
  // so the tag's position is a share of the picture on every screen.
  return (
    <div className="bar-host">
      <div className="host-figure">
        {pictures && (
          <div
            key={`${world.id}-${mood}`}
            className="host-picture"
            dangerouslySetInnerHTML={{ __html: pictures.host[mood] }}
          />
        )}
        {party && <PartyHat />}
        <div className="nametag-place">
          <button
            type="button"
            className="nametag"
            aria-expanded={showRole}
            aria-controls={`host-role-${world.id}`}
            onClick={() => setShowRole(!showRole)}
          >
            {world.host.name}
          </button>
          <p id={`host-role-${world.id}`} className="nametag-role" hidden={!showRole}>
            {world.host.role}
          </p>
        </div>
      </div>
    </div>
  );
}
