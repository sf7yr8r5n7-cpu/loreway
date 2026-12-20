# Journey map pilot (M02 · 1B, issue #13)

A live journey map for **one route only: the Highway 395 tour** (`?tour=395`, Los Angeles to Bishop, 14 stories).

- **Design:** Edward approved the direction on 20 Dec 2026, subject to Mike's review conditions. The design record is the draft PR #40 (`docs/design/m02-1a-1b/README.md`).
- **Not in this pilot:** 1A (new home) is a separate milestone, merged in #43. 1C (passenger story view) is proposed only (`docs/proposals/1C-PASSENGER-STORY-VIEW.md`), and 1D (passport) hasn't started.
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
- **Freshness by measurement time:** the tour watch uses a 45 s maximum age for this pilot, measured from when the fix was taken (its timestamp), not from when the callback arrived. A fix measured more than 45 s ago never shows as live and never queues a story.
- **Malformed fixes:** fixes with non-finite or out-of-range coordinates, missing or negative accuracy, or a missing or future timestamp are dropped before any story check or map drawing. The coordinate and accuracy check applies to every player's `lwWatch`; the timestamp check (`strict`) applies to this pilot only.
- **Queued stories:** stories already reached by earlier valid fixes stay queued and play in order. No invalid, inaccurate or out-of-date fix adds a new one.
- **One GPS status on the screen:** while a Highway 395 session runs, `journey.js` is the only thing that describes GPS. It renders the map chip, the tour's status pill and the next-story line, and hides the old status line; `app.js` leaves them alone (`lwJourney.owns()`). The screen is checked again as soon as the page returns from the background, since timers may not run there.
- **One narration:** narration is unchanged: one speaker through `lwClaim`, and story triggers are the tour's existing rule (within the story's radius, each story once). The map only displays them.
- **Clean ends:** End, leaving the tour, or starting again removes the marker, the timer and the panel. Late callbacks after End do nothing (`tripEpoch` and `lwWatch`'s stop).
- **Privacy:** positions stay in memory. They are never stored, never put in the address bar, never sent, and never shown as coordinates.

## Roles (safety)

- **Choosing the role:** the role is chosen before starting, on the setup screen. It can't be changed during an active tour. To change it, end the tour when safely stopped and start again (the existing rule: Driver can't leave the tour screen without ending it).
- **Driver and Cycling:**
  - The map follows automatically: dragging, pinch, wheel, double-tap, keyboard and the zoom buttons are off, and stops can't be tapped.
  - There's no Recenter, and no "Play in order instead" button. If location is refused, the text says to end the tour when safely stopped and choose "Play in order".
  - Photos, text and trivia stay hidden (existing safety mode).
  - **Compact screen:** the site header, cover art, status pill and legend are hidden, leaving one status line (the map chip). "End tour" stays pinned at the top and ▶, |◀ and ▶| stay in a bar fixed at the bottom (with the phone's safe-area inset), so nothing essential needs scrolling at 320×700, 375×667, 390×844 or 844×390 landscape (tested). The map height adapts (30% of the screen, 130–280 px). No new controls were added.
- **Passenger:**
  - Can drag and zoom the map. Any real input (drag, pinch, wheel, arrow and +/− keys, the zoom buttons) pauses following, and the map's own moves never do.
  - **Recenter** (48 px) returns to the position at the follow zoom. With Reduce Motion the jump is instant.
  - Stories keep triggering by position while the person looks around.
- **Stopped detection:** none. Nothing depends on detecting that the vehicle has stopped, and speed isn't trusted for that.

## States

| State | What the screen shows (chip / status pill) | Behaviour |
|---|---|---|
| Waiting for first fix | "Waiting for GPS…" / "Waiting for GPS" | No marker, no next-stop highlight, no distance. The corridor is fitted in view. Nothing plays by position. |
| Live | "● Live GPS · ±N m" / "● Live GPS" | Only while the last accepted fix was measured within 45 s. Marker with an accuracy circle; heading cone only when the device reports a heading and speed ≥ 2 m/s. The camera follows at zoom 10. Straight-line distance to the next story. |
| Weak or out-of-date fix | "Weak GPS signal" or "Waiting for a fresh location", plus "· last known position shown" / "Weak GPS" | The fix was dropped. Any earlier position turns grey (last known): no accuracy circle, no cone, and "distance unknown until GPS is clear". Nothing advances. |
| Signal lost | "Searching for GPS signal…" (+ last known) / "Searching for GPS" | Keeps watching; earlier position grey, no distance. |
| Last known (silence) | "Last known position · N min ago" / "Last known position" | No accepted fix for 45 s by measurement time, even with no error callback at all. Grey marker, not called live, no distance. The current story can finish; the next waits for a valid fix. |
| Off the corridor | "Outside the planned corridor · GPS ±N m" / "● Live GPS · off route" | A fresh fix more than 8 miles from the corridor. Marker at the real position (never snapped). No next story, highlight or distance: "Next story unavailable until you're back on the planned corridor." No reroute or ETA. |
| Location off (denied) | "Location off" / "Location off" | Marker and next-stop highlight removed; stays this way after ▶ or ▶|. No auto-play and no repeated prompt. Passenger gets "Play in order instead", which switches the same tour to a labelled simulated drive with no watch. |
| No location support | Setup message | Back to setup with "Play in order" selected; never shown as live. |
| After an off-corridor fix, GPS goes weak, lost or stale | (as above) | "Next story unknown: the last known position is outside the planned corridor." Never "No more stories". |
| Simulated drive | "Simulated drive · not your location" / "Simulated · no GPS" | In both roles throughout. A SIM marker sits on the current stop and follows ◀/▶ and auto-advance. No location call at all. |

- **Next story:**
  - The first stop ahead on the planned route (tour order, northbound) that hasn't been played or queued in this session. The position is projected onto the corridor only for this ordering; the marker isn't moved.
  - Its distance is **straight-line** ("4.8 mi straight-line").
  - "No more stories ahead on this route" appears only with a live fix past the last stop; with weak, lost or stale GPS it says the next story is unknown.
  - The direction is shown before starting (setup note) and on every journey screen, including Driver: "Northbound: Los Angeles → Bishop".
  - The solid line is the **planned route between consecutive stories reached on this trip** (played or queued). It isn't a recorded track. Joining mid-route marks nothing before the first story reached. The legend says so, says "Next story" counts northbound, and says stop 14 (Laws) is optional; Laws is also labelled optional on its pin and in the next-story line.
- **Thresholds:** 8 mi off-corridor, 45 s maximum age (by measurement time), 2 m/s heading. They are constants at the top of `journey.js`. They are pilot values to confirm in field tests, not final.

## Tests

`tests/smoke.js` has 15 journey map tests. They use the fake location provider and reduced motion (normal motion where it matters), so camera positions compare exactly. Run them alone with `node tests/smoke.js --only "M02 · 1B"`.

**First round (9 "M02 · 1B journey map" tests):**
1. A 36-point drive from Los Angeles to Bishop: marker and camera on every fix, next story in order, each corridor story queued once, no overlap.
2. Passenger: look around and Recenter.
3. Driver: no map input and no extra buttons.
4. GPS states.
5. Location refused, and "Play in order instead".
6. Simulated drive in both roles, with no location calls.
7. No outside requests or tiles, with Online on and off.
8. End, late callbacks, and no stored position.
9. California tour unchanged, and no overflow from 320 to 768 px.

**Mike's review of `921c969` (6 "M02 · 1B review" tests):**
1. Every visible status element agrees (pill, status line, chip, marker, accuracy circle, distance, highlight): waiting, live, weak, recovery, 50 s of silence, lost, denied after a fix, and ▶| after it.
2. Measurement-time freshness:
   - a 75 s-old fix inside a story radius neither shows live nor queues;
   - a 30 s-old fix turns last-known 16 s later;
   - a 50 s-old fix is rejected;
   - eight kinds of malformed fix are ignored without errors;
   - a fresh fix recovers;
   - returning from the background re-checks at once.
3. Driver and Cycling controls fully on screen without scrolling, at 4 phone sizes and in live, simulated, location-off and last-known states (20 screens), with map input off and visuals hidden.
4. A fix before the first frame, a quick restart, and following with normal motion.
5. Joining mid-route, the solid line, the optional Laws stop and the northbound legend.
6. Pause/resume while the map moves, End and same-page restart, Online toggle and the browser's offline event.

**Checks on these tests:**
- All 15 fail against `main`.
- The 6 review tests fail against `921c969`. There, a 75 s-old fix showed as live and queued stories 10 and 11; a malformed fix crashed the map; and the driver controls were below the screen.
- Ten deliberate breakages were each caught by their test (5 in each round).

## Field testing

`docs/FIELD-TEST-395.md` (version 2) is the iPhone checklist. It covers GPS tracking, narration with a device voice, the recorded narration and session reliability, plus route progress, layout, battery, background behaviour and keeping simulated and real journeys apart. Every check is done parked or as a passenger.

## Limits (what this pilot does not prove)

- **No real-device evidence yet:** desktop simulation is not evidence of phone behaviour. Real iPhone and Android tests are needed, done stationary or by a passenger, never by looking at the phone while driving.
- **Web limits remain:** no GPS in the background or with the screen locked, and no screen wake lock (see `docs/GPS-AND-AUDIO.md`).
- **The corridor is approximate:** it's straight lines between stops, not the road. True routing needs gate G2. A map background for public use needs gate G1 (provider, cost, offline rights, attribution).
- **Next story assumes northbound:** it assumes the tour's direction. Southbound driving would show the next stop to the north.
- **Simulated drives still count chapters as listened:** completing a chapter in a simulated drive still marks it "discovered" in the tour's existing progress (unchanged). Location-based passport visits are 1D and don't exist yet.
