# Testing Loreway

How to open the app three ways, and how to run the regression checks added in milestone M01a. None of this changes the app.

## 1. Ways to open the app

| Mode | How | What works | What does not |
|---|---|---|---|
| **Local ZIP (double-click)** | Download the repo as a ZIP, unzip, double-click `Open Loreway.html` (or `index.html`). Both redirect to `dist/index.html`. | Everything that ships in the folder: catalog, stories, trivia, tours, route planner, travel modes, journal. Data loads from `dist/data.js` and `dist/lines.js`, so no `fetch()` is needed on `file://`. | Service workers (the offline pack cannot be saved). Safari may refuse location on `file://`. Map tiles, remote photos and address search still need internet. |
| **Localhost (secure context)** | From the repository root: `python3 -m http.server 8000`, then open <http://localhost:8000/dist/index.html>. | Same as above, plus service workers, so the offline pack can be saved and tested; geolocation behaves as on a real site. | Same internet dependencies for map tiles, remote photos and address search. |
| **Hosted** | Any static host serving the repository root, e.g. GitHub Pages (Settings > Pages > Deploy from branch `main`, folder `/`). The root `index.html` and `.nojekyll` are already in place. | Same as localhost, over HTTPS, on any device. | Not deployed yet: the repository is private and Pages is not enabled. See the hosted smoke test below. |

## 2. Automated checks

### Data integrity — standard library only

```
python3 tests/check_data.py
```

Checks `places.json` (475 rows, unique IDs, place numbers 1–475 with no gaps, valid coordinates, states, source URLs and photo entries), `lore.json` (one entry per place, story, valid trivia answers and explanations, well-formed sources, credited photos), that `dist/data.js` and `dist/lines.js` match their JSON sources, that `lore/build.py` reproduces the committed `lore.json` (built in a temporary folder), that every script and offline-pack file exists, that `sw.js` and `field.js` use the same cache name, and that both entry pages redirect into `dist/`. Exit code 0 = all passed.

### Browser smoke test — needs Node 18+ and Playwright

```
npm install --no-save playwright-core      # once; uses your installed Google Chrome
node tests/smoke.js                        # file:// (double-click mode)
python3 -m http.server 8000 &              # then, for the localhost run:
node tests/smoke.js --base http://localhost:8000
```

Use `--chrome /path/to/chrome` or `CHROME_PATH` if Chrome is not in a standard location. Add `--only "text"` to run only the tests whose name contains that text (for example `--only "M02 · 1B"` for the journey map pilot, or to run new tests against an older build as a negative check). It checks app start-up without script errors, every main screen, the deep links that must keep working (`?place=57`, legacy `#route=lax-nyc-50` and `#route=lax-nyc-50-abq`, the current `#route=@lat,lon,name~…` format, `#mode=train`, `#trip=train-zephyr`, `?tour=395#listen-0`, `?tour=ca#journey`, both entry redirects), horizontal overflow at 320/375/390/768/1440 px and, on localhost only, that the offline pack saves and the app reopens with the network off.

Results are **PASS**, **FAIL** or **KNOWN**. KNOWN marks a documented defect owned by a later milestone (see `docs/BASELINE.md`); it is printed but does not fail the run. When a milestone fixes one, flip its test from known to required in `tests/smoke.js`. The script also lists every third-party host the app contacted during the run.

Offline pack manifest: after changing files in `dist/`, run `python3 tools/make_pack.py` (standard library only) to refresh `dist/pack.json`; the data check fails if it's stale.

## Continuous checks

`.github/workflows/checks.yml` runs the data check and both smoke tests on every pull request and every push to `main`. They run as two parallel jobs: “data + smoke (file://)” and “smoke (localhost + offline pack)”, each with a 30-minute limit. A red check means an unexpected FAIL; KNOWN issues do not fail it. Results are under the pull request's **Checks** tab.

## 3. Manual checklist (things automation cannot cover)

Run on at least one iPhone (Safari) and one Android phone (Chrome), plus a desktop browser. Record device, browser, URL and result.

- [ ] **Open:** double-click ZIP copy opens Explore; hosted/localhost copy opens Explore.
- [ ] **Voice:** a US place card's Listen reads the story with a natural voice; Stop works; starting another place stops the first; Settings voice sample plays; pace changes apply.
- [ ] **California tour:** pick Highway 395, choose Passenger, play, skip, pause, end; Driver hides photos and text.
- [ ] **Road trip:** type a start and a destination (or Use my location), get stops in order; Driver/Passenger; play in order; End returns to the plan; Google/Apple Maps buttons open the same trip.
- [ ] **Travel modes:** each of Drive, Train, Hike & backpack and Bike lists routes; a route opens with the right labels; the John Muir Trail opens the field guide.
- [ ] **GPS (real device, outdoors or simulated):** permission prompt has context; denying it shows a clear message; Follow my drive and "when I get close" trigger a nearby story once; nothing keeps playing after End.
- [ ] **GPS sessions (M01d, real device):** each GPS player shows “● Live GPS” and a simulated drive says “not using your location”; pause, then wait near a stop: the story stays paused and ▶ continues mid-story; deny location: the message says to allow it in browser settings; lock the screen for a minute during a GPS session and come back: Loreway says GPS was paused. Don't test by looking at the phone while driving. See `docs/GPS-AND-AUDIO.md`.
- [ ] **Journey map pilot (M02 · 1B, real device, stationary or as a passenger only):** start Highway 395 with "Play near me · GPS": the map says "Waiting for GPS…", then "● Live GPS · ±N m" with your dot; "Approximate route · not navigation" and "Route view · map background not enabled" are always shown. As Passenger, drag the map: Recenter appears and brings you back. As Driver, the map can't be moved and has no extra buttons. Deny location: "Location off", no dot. Lock the screen for a minute: "Last known position" when you come back, and the top status agrees with the map. As Driver or Cycling, ▶ and End are on screen without scrolling (portrait and landscape). See `docs/LIVE-MAP-PILOT.md`.
- [ ] **Nationwide home (M02 · 1A):** the header shows Explore, My journeys and Passport. Explore by state lists counts; choosing California shows its three guided tours. Plan a journey: type a start and destination, Preview route, pick Driver or Passenger, start. An ambiguous name like "Springfield" shows choices. "Use my location" asks only when tapped. The page is readable at phone and desktop widths. See `docs/NATIONAL-HOME.md`.
- [ ] **Journey map pilot (M02 · 1B, real device, stationary or as a passenger only):** start Highway 395 with "Play near me · GPS": the map says "Waiting for GPS…", then "● Live GPS · ±N m" with your dot; "Approximate route · not navigation" and "Route view · map background not enabled" are always shown. As Passenger, drag the map: Recenter appears and brings you back. As Driver, the map can't be moved and has no extra buttons. Deny location: "Location off", no dot. Lock the screen for a minute: "Last known position" when you come back, and the top status agrees with the map. As Driver or Cycling, ▶ and End are on screen without scrolling (portrait and landscape). See `docs/LIVE-MAP-PILOT.md`; the full iPhone field checklist is `docs/FIELD-TEST-395.md`.
- [ ] **Near me:** sorts the US guide by distance and shows miles.
- [ ] **Online mode off:** Settings switch off, reload, and confirm no map tiles, address search or remote photos are requested.
- [ ] **Phone layout (M01e):** on a 320–390 px phone, no screen scrolls sideways (road trip stop list, players, travel modes, tour, trail guide, settings); source links and “Read the story” rows are easy to tap. What works offline is listed in `docs/OFFLINE.md`.
- [ ] **Offline pack after an update (M01e):** with a pack saved, update Loreway, then open the Trail guide: it says an earlier pack is saved and still opens offline. Airplane mode → Loreway still opens. Save again online → “Saved”.
- [ ] **Offline pack (localhost/hosted):** save the pack, switch to airplane mode, reopen, confirm Explore, stories and saved California photos.
- [ ] **Keyboard:** Tab reaches every control with a visible focus ring; Enter/Space activate; Escape closes suggestion lists.
- [ ] **Hosted smoke test:** after deployment, run `node tests/smoke.js --base https://<user>.github.io/loreway` and repeat the first five items on a phone.
