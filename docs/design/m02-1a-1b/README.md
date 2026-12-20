# M02 design mockups: 1A (nationwide home) and 1B (live journey map)

Design only. No app code changes. Nothing here is approved to build until Edward picks a direction.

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

## Decisions needed from Edward

1. Top tabs Explore · My journeys · Passport, with California under Explore by state.
2. The driver view stays audio-first, with no photos or trivia while driving.
3. The passenger view adds the photo, story text and trivia.
4. Route preview asks Driver or Passenger before starting, and offers a simulated drive that never uses location.
5. Map background provider (roadmap gate G1). Until it is decided, the 1B pilot can run with the plain no-background style shown in the offline screen.

## Implementation notes for review (not started)

- 1B reuses `lwWatch` (one GPS session) and `lwClaim`/`lwStops` (one narration at a time). There is no second watcher and no automatic permission prompt.
- The weak-GPS and denied states map to the existing accuracy, age and denied handling from M01d.
- The offline state needs no tiles: the route line, pins and position are drawn from local data.
