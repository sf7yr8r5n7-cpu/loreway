# Journey map pilot (M02 · 1B, issue #13)

A live journey map for **one route only: the Highway 395 tour** (`?tour=395`, Los Angeles to Bishop, 14 stories).

- **Design:** Edward approved the direction on 20 Dec 2026, subject to Mike's review conditions. The design record is the draft PR #40 (`docs/design/m02-1a-1b/README.md`).
- **Not in this pilot:** 1A (new home), 1C (passenger story view) and 1D (passport) are separate milestones and haven't started.
- **No paid or external service:** no map provider was chosen or paid for.

## What it is

- **Where:** a map panel at the top of the tour screen. It appears when a Highway 395 tour starts with "Play near me · GPS" or "Play in order". It doesn't appear for a single chapter or for the California tour.
- **No map background** (gate G1 isn't needed for this pilot):
  - It shows a plain 0.1° grid, the planned corridor and the 14 numbered stops.
  - The panel always says **"Route view · map background not enabled"**, plus "· Offline" when Online mode is off or the device is offline.
- **The corridor:**
  - It's drawn as straight lines between the tour's own stops, Los Angeles to Bishop.
  - Stop 14, the Laws railroad museum, is an optional spur beyond Bishop, drawn grey and dashed.
  - The panel always says **"Approximate route · not navigation"**.
  - It has no turns, road distance, ETA or map matching. Directions still hand off to Apple or Google Maps from the chapters page.
- **Requests:** none at all. There are no tiles, fonts, geocoding, routing or per-fix requests, whatever the Online setting (tested).
- **Code:** `dist/journey.js` (new) plus small hooks in `dist/app.js`. The page markup is `#jmap` in `dist/index.html` and the styles are at the end of `dist/style.css`.

## How it reuses the existing sessions

- **One watch:** the tour's single `lwWatch` watch is the only location watch (M01d). `journey.js` never calls `navigator.geolocation`. `app.js` reports each valid fix, wait, lost and denied event to it.
- **One narration:** narration is unchanged: one speaker through `lwClaim`, and story triggers are the tour's existing rule (within the story's radius, each story once). The map only displays them.
- **Clean ends:** End, leaving the tour, or starting again removes the marker, the timer and the panel. Late callbacks after End do nothing (`tripEpoch` and `lwWatch`'s stop).
- **Privacy:** positions stay in memory. They are never stored, never put in the address bar, never sent, and never shown as coordinates.

## Roles (safety)

- **Choosing the role:** the role is chosen before starting, on the setup screen. It can't be changed during an active tour. To change it, end the tour when safely stopped and start again (the existing rule: Driver can't leave the tour screen without ending it).
- **Driver and Cycling:**
  - The map follows automatically: dragging, pinch, wheel, double-tap, keyboard and the zoom buttons are off, and stops can't be tapped.
  - There's no Recenter, and no "Play in order instead" button. If location is refused, the text says to end the tour when safely stopped and choose "Play in order".
  - Photos, text and trivia stay hidden (existing safety mode).
  - The map is 280 px tall, with a larger next-story line.
- **Passenger:**
  - Can drag and zoom the map. Any real input (drag, pinch, wheel, arrow and +/− keys, the zoom buttons) pauses following, and the map's own moves never do.
  - **Recenter** (48 px) returns to the position at the follow zoom. With Reduce Motion the jump is instant.
  - Stories keep triggering by position while the person looks around.
- **Stopped detection:** none. Nothing depends on detecting that the vehicle has stopped, and speed isn't trusted for that.

## States

| State | What the panel shows | Behaviour |
|---|---|---|
| Waiting for first fix | "Waiting for GPS…" | No marker. The corridor is fitted in view. Nothing plays by position. |
| Live | "● Live GPS · ±N m" | Marker at the real position with an accuracy circle. The camera follows at zoom 10. |
| Heading | Cone on the marker | Only when the device reports a heading and speed ≥ 2 m/s; otherwise a plain dot. |
| Weak | "Weak GPS signal" or "Waiting for a fresh location" | The fix was too inaccurate or too old, and `lwWatch` dropped it. The last good marker stays. Nothing advances. |
| Signal lost | "Searching for GPS signal…" | Keeps watching. |
| Stale | "Last known position · N min ago" | No valid fix for 45 s and a real earlier fix exists. Grey marker, no accuracy circle, not called live, no distance shown. The current story can finish; the next waits for a valid fix. |
| Off the corridor | "Outside the planned corridor" | More than 8 miles from the corridor. The marker stays at the real position (never snapped). The next-story distance is hidden. No reroute or ETA. |
| Location off (denied) | "Location off" | Marker removed. No auto-play and no repeated prompt. Passenger gets "Play in order instead", which switches the same tour to a labelled simulated drive with no watch. |
| No location support | Setup message | Back to setup with "Play in order" selected; never shown as live. |
| Simulated drive | "Simulated drive · not your location" | Shown in both roles throughout. A SIM marker sits on the current stop and follows ◀/▶ and auto-advance. No location call at all. |

- **Next story:**
  - The first stop ahead on the planned route (tour order, northbound) that hasn't been played or queued in this session. The position is projected onto the corridor only for this ordering; the marker isn't moved.
  - Its distance is **straight-line** ("4.8 mi straight-line").
  - The solid line is the **completed planned section**, up to the last stop reached. It isn't a recorded track.
- **Thresholds:** 8 mi off-corridor, 45 s stale, 2 m/s heading. They are constants at the top of `journey.js`. They are pilot values to confirm in field tests, not final.

## Tests

`tests/smoke.js` has 9 "M02 · 1B journey map" tests. They use the fake location provider and reduced motion, so camera positions compare exactly:

1. A drive of 36 points from Los Angeles to Bishop: marker and camera on every fix, next story advancing in order, each of the 13 corridor stories queued once, no overlap.
2. Passenger: look around and Recenter.
3. Driver: no map input and no extra buttons.
4. Waiting, weak, lost, stale, heading and off-corridor states.
5. Location refused, and "Play in order instead".
6. Simulated drive in both roles, with no location calls.
7. No outside requests and no tiles, with Online on and off.
8. End, late callbacks, and no stored position.
9. California tour unchanged, and no overflow at 320, 375, 390 and 768 px.

All 9 fail against `main` (the feature is absent). Five deliberate breakages were each caught by their test:
- a draggable driver map;
- no stale state;
- panning that doesn't pause following;
- a timer left running after End;
- a marker snapped to the corridor.

Run only these with `node tests/smoke.js --only "M02 · 1B"`.

## Limits (what this pilot does not prove)

- **No real-device evidence yet:** desktop simulation is not evidence of phone behaviour. Real iPhone and Android tests are needed, done stationary or by a passenger, never by looking at the phone while driving.
- **Web limits remain:** no GPS in the background or with the screen locked, and no screen wake lock (see `docs/GPS-AND-AUDIO.md`).
- **The corridor is approximate:** it's straight lines between stops, not the road. True routing needs gate G2. A map background for public use needs gate G1 (provider, cost, offline rights, attribution).
- **Next story assumes northbound:** it assumes the tour's direction. Southbound driving would show the next stop to the north.
- **Simulated drives still count chapters as listened:** completing a chapter in a simulated drive still marks it "discovered" in the tour's existing progress (unchanged). Location-based passport visits are 1D and don't exist yet.
