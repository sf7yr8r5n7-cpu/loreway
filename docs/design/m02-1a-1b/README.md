# M02 design mockups: 1A (nationwide home) and 1B (live journey map)

Design only. No app code changes.

**Status (20 Dec 2026):** Edward approved the 1A and 1B direction subject to Mike's review conditions (PR #40 review of `4abf994`). The conditions are recorded below and override the images where they differ. This PR stays a draft and is not merged. Only the 1B local pilot is authorized for implementation; 1A, 1C and 1D wait.

- **Source:** an editable design canvas in Edward's private workspace. These images are review copies of its 12 artboards.
- **Positions:** every map position is simulated. No real location, outside map service, font service or paid provider was used.
- **Content:** colours, type, photos and stories come from the current app (`dist/`). Place counts come from today's catalog of 475 places.
- **Rendering:** each image is a 1× render with the system font stack, the same one the app uses.

## 1A: nationwide home and navigation

| Screen | File | What it shows |
|---|---|---|
| Home, phone (390) | `1a-home-390.jpg` | New top tabs: **Explore · My journeys · Passport**. The California tab moves under Explore by state. Home has a prominent From/To planner, the existing colour-coded travel modes, state chips with honest counts, the California tours as a state selection, and resume and offline-pack entries. Location is used only when tapped. |
| Home, small phone (320) | `1a-home-320.jpg` | The same hierarchy, condensed. |
| Explore by state | `1a-states-390.png` | Tile map of all 50 states and DC, shaded by place count, plus the territories. Selected state shows its 3 California journeys (35, 14 and 12 stories). A "just getting started" note lists states with only 2–4 places. |
| Search, no results | `1a-search-empty-390.png` | Zero results, an honest explanation, and two ways forward. |
| Route preview | `1a-route-preview-390.png` | Los Angeles → Bishop with 14 numbered stops, labelled "Approximate route, not exact roads". The distance is straight-line. The listener picks **Driver** or **Passenger**. "Start journey · uses your location" is separate from "Try a simulated drive · no location". Directions hand off to Apple Maps or Google Maps. |
| Home, desktop (1440) | `1a-home-1440.jpg` | Two-column hero with the planner, mode row, state tile map, tours and popular trips. |

## 1B: live journey map (pilot: Highway 395)

| Screen | File | What it shows |
|---|---|---|
| Driver | `1b-driver-390.png` | Audio-first: now playing, one 80 px pause control, back 15 s and skip, then the next story and its distance. No photos or trivia. The "Live GPS · ±10 m" pill shows the source and accuracy. The traveled route is solid, the remaining route dashed. |
| Passenger, simulated | `1b-passenger-sim-390.png` | Map, photo, story text excerpt, progress (stop 10 of 14), trivia and sources. The "Simulated drive · not your location" label and the SIM marker make the demo state explicit. |
| Recenter | `1b-recenter-390.png` | The map was moved by hand, so following pauses. Stories still play by position. A large Recenter button returns to following. |
| Location off | `1b-location-off-390.png` | Permission denied: no marker and no auto-play. Offers "Play stories in order" and "Choose a stop", with plain guidance to re-allow location for the site. No repeated prompt. |
| Offline, no map background | `1b-offline-no-basemap-390.png` | Tiles unavailable: plain grid with the route, pins and live position, and an honest note. |
| Driver, small phone, weak GPS | `1b-driver-weak-gps-320.png` | Weak or stale fix: grey marker with a wide accuracy circle and "Searching for GPS…". The current story keeps playing and the next waits for a clear position. "Play next story now" is a manual way on. |

## Decisions (Edward, 20 Dec 2026)

Edward approved the direction: the three-tab national home, the audio-first driver view, the richer passenger view, and a no-basemap local pilot (gate G1 not needed for the pilot). These choices carry the conditions below.

## Design refinements still to make (from Mike's review)

### 1A (implemented later, in its own PR)

- **State choice:** the tile map is an optional overview, not the only way to pick a state.
  - Add a full-name, searchable list of states and territories with 44 px rows and counts. It includes states with no places.
  - Show the selected state by more than colour.
  - Give it keyboard focus and screen-reader labels.
- **Counts:**
  - Label them "places in the catalog" and compute them from the data; don't hard-code them.
  - A place that spans states counts in each state but once nationally. The catalog has 475 places and 645 state memberships.
  - Make no claim of complete coverage.
- **Small screens:** at 320 px, Near me and every mode, state search, endpoint swap, settings, resume and pack stay reachable further down. Check 375 and 768 px too.
- **No fake states:** My journeys, Passport, "Offline ready" and "saved" appear only when they reflect real data.
- **Hero:** drop the redundant "4 ways to travel" stat.
- **Planner:** From and To are edited independently. It needs states for ambiguous, empty, invalid and unavailable routes.
- **Laws:** stop 14 (Laws museum) is an optional stop beyond Bishop, not the destination.

### 1B role policy (safety, P1)

- **Choosing the role:** the role is chosen and confirmed before starting, while stopped. It can't be changed during an active tour. To change it, end the tour when safely stopped and start again.
- **No way around the driver view:** switching to Passenger is never presented as a way to unlock content while driving. Stopped detection does not rely on speed.
- **Driver (and Cycling):**
  - The map follows automatically. Panning, zooming and tapping pins are turned off.
  - There is no Recenter button, chapter list, choose-stop, retry or role switch on the tour screen.
  - Controls are limited to play/pause, back and skip.
  - Nothing requires touch or reading while moving.
- **Passenger:**
  - Can pan and zoom the map. Following pauses, and a Recenter button restores it.
  - Stories keep triggering by position throughout.
  - With Reduce Motion, recentering is instant.
- **Later options:** a separate screen-free/audio-only mode is a possible later owner choice, not a 1B dependency. Full 1C media and timed chapters stay out of 1B.
- **Manzanar:** no scored or starred trivia. Optional reflection only; the current app already has no quiz there. Credits and sources appear in passenger detail.

### 1B states (what each screen must say)

| State | Shown as | Rules |
|---|---|---|
| Active, live | "● Live GPS · ±N m", marker, accuracy circle | Heading cone only when the device reports a heading while moving; otherwise a dot. "Approximate route · not navigation" stays visible. Next-story distance is straight-line ("4.1 mi straight-line"), never road distance or an ETA. Solid line = completed planned section (up to the last story played); dashed = ahead. No recorded trace, nothing stored. |
| Simulated | "Simulated drive · not your location" in both roles, SIM marker at the current stop | No location prompt or watcher. Not counted as a visit by location. |
| Waiting for first fix | "Waiting for GPS…", no marker | Nothing plays by position until a valid fix. |
| Weak (fresh but inaccurate) | "Weak GPS signal" | Keep the last good marker if there is one; never advance from the inaccurate fix. |
| Stale / last known | "Last known position · N min ago", grey marker, no accuracy circle | Only when a real earlier fix exists. Not labelled live. The current story finishes; the next waits. |
| Signal lost (timeout/unavailable error) | "Searching for GPS signal…" | Keeps watching (M01d). |
| Location off (denied) | "Location off", no marker | No auto-trigger and no repeated prompt. Explicit "Play in order instead" and settings guidance. |
| Location unavailable (no support) | Setup message and "Play in order" | Never pretends to be live. |
| Off the corridor | "Outside the planned corridor" | Marker at the real position (never snapped). Next-story distance hidden. No reroute or ETA. A story still plays only from a valid fix inside its radius. |
| No map background | "Route view · map background not enabled" | On purpose: the pilot has no tile provider. Adds "· Offline" only when Online mode is off or the device is offline. GPS and saved audio don't depend on it. |
| Paused / end / late callbacks | Existing M01d behaviour | Pause holds; End removes the watch, marker and timers; late fixes after End do nothing. |

Two to three annotated variants were enough for review; the pilot PR shows the real screens.

## Original questions (answered above)

1. Top tabs Explore · My journeys · Passport, with California under Explore by state.
2. The driver view stays audio-first, with no photos or trivia while driving.
3. The passenger view adds the photo, story text and trivia.
4. Route preview asks Driver or Passenger before starting, and offers a simulated drive that never uses location.
5. Map background provider (roadmap gate G1). Until it is decided, the 1B pilot can run with the plain no-background style shown in the offline screen.

## Implementation notes

- 1B reuses `lwWatch` (one GPS session) and `lwClaim`/`lwStops` (one narration at a time). There is no second watcher and no automatic permission prompt.
- The offline state needs no tiles: the route line, pins and position are drawn from local data.
- No tiles, remote fonts, geocoding, directions SDK or per-fix requests, whatever the Online setting.
