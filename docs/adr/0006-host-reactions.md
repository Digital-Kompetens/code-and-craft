# 0006: The hosts react, and the party

Date: 2026-12-04. Status: accepted.

## Context

The hosts said one of three lines, chosen from what was missing in the world (opening hours, the special). They never noticed what the participant did in Git, and nothing happened when every mission was done. The participants are adults, many with NPF: a reaction should feel like being seen, never like being judged, and nothing should move or change by itself.

## Decision

- **The last thing that happened decides what the host says** (`src/modules/github-guide/hosts/host-line.js`). A new mission gives the mission's opening line. Something new the app sees in Git gives that event's line: `fork`, `pages`, `commit`, `push`, `branch`, `merge`, `pull`, `revert`, and `solved` (a solved conflict, from the Git history, ADR 0005). When several turn up at once, the biggest step wins (a pull brings a merge and commits). A change in the participant's file gives `special`, `menu` or `sign`, and an emptied special or removed opening hours give the old lines for what is missing.
- **The line stays until something new happens, never on a timer.** When the page loads or the world changes, the host starts with the mission's line, so nobody is met by an old event. Something going away (Undo Last Commit) is not an event.
- **The face follows the line.** Five faces per host: happy, proud, curious, and one each for missing opening hours and a missing special. Big steps (merge, pull, a solved conflict, the party) make the host proud. A revert, and the opening lines of missions 4 and 5, where something goes wrong on purpose or clashes, make the host curious. A missing thing has its own face, and everything else is happy, including the other opening lines: the host welcomes, and is not disappointed before anything has been done. The new faces change only eyes, brows and mouth (plus small sparkles or Brokk's music notes), so the style holds. Nothing moves; the face only changes when something happens.
- **The lines live in the world files** (`worlds/*.js`, `lines`), one per mission and one per event. SERV-7 is dry, Mäster Brokk speaks in two-line verse (`" / "` starts a new line), Madame Paradox is warm wonder about time, never sarcasm, since irony can be read literally. "Automagiskt" is used where it fits, in a host's line, not in an explanation.
- **The party**: when every required line in every mission of a world is done, pennants hang across the top of the scene and the host wears a party hat, both in the world's colours. A summary in the missions panel, on the last mission and under the list of all missions, says what the participant has done, counted from Git. No confetti and no motion: sudden motion is hard for many. The party lasts as long as everything is done; unchecking a line takes it away again, which is predictable.
- **The progress moved from the panel to the guide** (`src/shared/missions/progress.js`), since the hosts and the party need it when the panel is closed.
- **The host's role is shown when the name tag is clicked**, as a small extra. It is a button, so it works with keyboard and touch; hover does not exist on touch screens. Always visible was too small to read on the tag.

## Consequences

- A new event needs a line in all three world files. A test checks that every host has every line.
- The lines are easy to change: they are text in the world files, and the test only checks that they exist.
