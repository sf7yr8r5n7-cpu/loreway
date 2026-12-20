# Loreway handoff notes

The app is in the `dist` folder: a static web app with about 900 files.

## Audit (December 17, 2026)
- Photos: 527, with no duplicates. Chapters are uneven: about half have 20 or more photos, but around 20 have only 1–4.
- US guides: 475 National Park Service places (places.json). Each has only a short paragraph (~350 characters) and a few photos linked from nps.gov.
- Trivia: quizzes exist only for the California and Highway 395 chapters. The US places have none.
- Map: DONE in V14. Every US place has a permanent number 1–475 (stored as the 9th field in places.json), ordered by state then name (AK first, #57 = Sunset Crater, AZ). Numbered pins, a "Go to place #" box, a Bigger map button, mouse-wheel zoom, small dots when zoomed out, "Copy link" per place, and links like index.html?place=57.

## Goals
1. More photos for the thin chapters, from the Library of Congress, the Smithsonian, Wikimedia Commons and NPS, with no duplicates.
2. Fuller stories and trivia for every US place, going state by state.
3. A numbered, easy-to-browse map, so "tour 57" takes you straight to a place.

## Note
Image downloads need loc.gov, commons.wikimedia.org, upload.wikimedia.org, si.edu and nps.gov allowed in Settings > Capabilities.

## Status (V19, Dec 17, 2026)
- Goal 3, numbered map: done (V14).
- Goal 2, stories and trivia: done for all 475 places. lore.json holds a 2–3 paragraph story, 3 trivia questions and NPS sources for each place. Sources for each state are in the lore/ folder; run `python3 build.py` there to rebuild dist/lore.json.
  - Written from NPS pages and well-known history, with spot checks by web search. Worth a read-through before publishing.
- Goal 1, more photos: started in V20. 121 extra photos for 47 of the 52 places that had 0–2 photos, linked from Wikimedia Commons (lore/photos_raw.txt: place code | Commons file name | caption; file names copied verbatim from Commons search results). They load via commons.wikimedia.org/wiki/Special:FilePath/... and need a connection. Shown after the NPS photos in each place's viewer.
  - Still without extra photos: Springfield 1908 (spra), Hampton (hamp), New England Trail (neen), Carlisle (cibs, skipped on purpose; Commons mostly has photos of students), Castle Mountains (camo); Carlisle still has none at all.
  - Next: places with 3+ photos, in number order.

## V21
- Opens with a double-click: open "Open Loreway.html" (or dist/index.html). Place, story and trail-line data now load from data.js and lines.js, so no web server is needed. If you edit places.json or lore.json, rebuild data.js too.

## V22 (Dec 18, 2026)
- Narration: stories are spoken sentence by sentence with short pauses (longer between paragraphs), at about 0.95× the chosen pace, using the best installed voice (Premium/Enhanced/Natural first; novelty voices excluded). Settings explains how to download a Premium voice on a Mac. Code: splitSents/sentenceParts/speakSeq in dist/app.js, used by the tour player and the US Listen button.
- Removed one repeated Mojave photo in places.json.
- To rebuild after editing lore/ or places.json: run `cd lore && python3 build.py` (writes dist/lore.json), then regenerate dist/data.js as `window.PLACES=<dist/places.json>;\nwindow.LORE=<dist/lore.json>;\n`.
- Photos (V22): 447 extra Wikimedia Commons photos across 260 places (verified File: names from Commons search, Special:FilePath URLs, 0 duplicate URLs). One pass done over every place with 3, 4 or 5 photos. Still at 4 (no new usable Commons photos found): deso, frpe, roca, memy, tosy, cajo. Still at 5 (33 places, need a 2nd pass): aleu hutr nava tont amch appa cahi pohe mopi indu abli biso popo jofi stsp noco rira pipe ulsg amme libi guco home greg edis chcu sapa obed elte cebe colo jame viis.
- Richer stories (V22): lore/facts_extra.py adds one paragraph plus source refs to a place story (merged by build.py). 475 of 475 places done: abli, acad, adam, afam, afbg, agfo, alag, alca, aleu, alfl, alka, alpo, amch, amis, amme, anac, anch, ande, ania, anjo, anti, apco, apis, appa, arch, arho, arpo, asis, azru, badl, band, bawa, bela, beol, bepa, bibe, bica, bicr, bicy, biho, bisc, biso, bith, blca, blri, blrv, blsc, blue, boaf, boha, bost, bowa, brca, brcr, brvb, buff, buis, buov, cabr, cach, cacl, caco, cagr, caha, cahi, cajo, cakr, cali, calo, came, camo, cana, cane, cany, care, cari, carl, casa, cato, cave, cavo, cawo, cbpo, cebe, cebr, cech, cham, chat, chch, chcu, chic, chir, chis, choh, chpi, chri, chsc, chyo, cibs, ciro, clba, coga, colm, colo, colt, cong, coro, cowp, crla, crmo, cuga, cuis, cure, cuva, cwdw, daav, ddem, dena, depo, deso, deto, deva, dewa, dino, drto, dsds, ebla, edal, edis, efmo, eise, elca, elis, elma, elmo, elro, elte, euon, ever, feha, fiis, fila, flfo, flni, fobo, fobu, foda, fodo, fodu, fofo, fofr, fola, fols, foma, fomc, fomr, fone, fopo, fopu, fora, fosc, fosm, fost, fosu, foth, foun, fous, fova, fowa, frde, frdo, frhi, frla, frpe, frri, frsp, frst, gaar, gari, gate, gegr, gero, gett, gewa, gicl, glac, glba, glca, glde, glec, goga, gois, gosp, grba, grca, gree, greg, grfa, grko, grpo, grsa, grsm, grsp, grte, guco, guis, gumo, gwca, gwmp, hafe, hafo, hagr, haha, hale, hamp, hart, hatu, havo, heho, hobe, hocu, hofr, hofu, home, hono, hosp, hove, hstr, hutr, iafl, iatr, inde, indu, inup, isro, jaga, jame, jazz, jeca, jeff, jela, jica, joda, jofi, jofl, jomu, jotr, juba, kaho, kala, katm, kaww, keaq, kefj, kemo, kewe, kimo, klgo, klse, knri, kova, kowa, labe, lacl, lake, lamr, laro, lavo, lecl, lewi, libi, libo, liho, linc, liri, lode, loea, long, lowe, lyba, lyjo, maac, mabi, maca, malu, mamc, mana, manz, mapr, mava, mawa, memy, meve, miin, mima, mimi, misp, miss, mlkm, mnrr, moca, mocr, moja, mono, mopi, mora, morr, moru, muwo, nabr, nace, nama, natc, natr, natt, nava, nebe, neen, nepe, neph, neri, nico, niob, nisi, noat, noca, noco, npnh, npsa, obed, ocmu, okci, olsp, olym, orca, oreg, orpi, ovvi, oxhi, ozar, paal, paav, pagr, pais, para, peco, pefo, peri, pete, petr, pevi, pine, pinn, pipe, piro, pisc, pisp, poch, poex, pohe, popo, pore, prsf, prwi, puhe, puho, pull, rabr, redw, reer, rich, rigr, rira, roca, rocr, romo, rori, rowi, ruca, saan, sacn, sacr, safe, safr, saga, sagu, sahi, sair, sajh, saju, sama, samo, sand, sapa, sapu, sara, sari, scbl, seki, semo, shen, shil, sitk, slbe, spar, spra, stea, stge, stli, ston, stri, stsp, sucr, tapr, thco, this, thje, thko, thrb, thri, thro, thst, tica, till, timu, tont, tosy, trte, tuai, tuin, tule, tuma, tupe, tusk, tuzi, ulsg, upde, vafo, vall, valr, vama, vick, vicr, viis, vive, voya, waba, waca, waco, wamo, wapa, waro, wefa, whho, whis, whmi, whsa, wica, wicl, wicr, wiho, wing, wori, wotr, wrbr, wrst, wupa, wwii, wwim, yell, york, yose, yuch, yuho, zion. Sources read include Library of Congress (HABS, blogs), Smithsonian units, National Archives (Prologue, blogs), Encyclopedia Virginia, e-WV, WyoHistory.org, HistoryLink, Handbook of Texas, Texas Almanac, Texas Historical Commission, Utah History to Go / Utah History Encyclopedia, Intermountain Histories (BYU), Encyclopedia of Alabama, CALS Encyclopedia of Arkansas, Tennessee Encyclopedia, Oregon Encyclopedia, Densho Encyclopedia, Mount Vernon Digital Encyclopedia, Virginia DHR, Virginia 250, American Battlefield Trust, World History Encyclopedia, Minnesota Historical Society, South Dakota State Historical Society, St. John Historical Society, Chesapeake Bay Program, Historic Jamestowne, Sierra Club, PBS American Experience, NPR, Northern Arizona University, Univ. of Northern Colorado, Wolf Trap Foundation, ASCE landmarks, CIA, White House archives, Golden Gate Bridge District, SAH Archipedia, DC Preservation League, The Cultural Landscape Foundation, FHWA, WETA Boundary Stones, White House Historical Association, Rails-to-Trails Conservancy, mallhistory.org, Kansas Historical Society, Axios Atlanta, American Presidency Project, Oregon Encyclopedia, Minnesota Historical Society, FDR Presidential Library, University of Maine at Fort Kent Acadian Archives, ASME landmarks, U.S. Department of the Interior, National Wild and Scenic Rivers System, New England Trail, CBS News, Journal of the American Revolution, New Jersey Pinelands Commission, Lower Delaware Wild and Scenic River council, and some NPS history pages. All 475 places now have a richer-story paragraph. rigr uses the Wild and Scenic Rivers page instead of the Texas Beyond History wax-camp page, which would not load (redirect loop). The Library of Virginia Smith-map guide (lva-virginia.libguides.com) was blocked in this session.

## Road trip planner (route.js)
- Explore > "Plan a road trip": pick From, To, an optional stopover city and a detour width (25/50/100 miles). It finds a route over a built-in network of ~100 cities and interstate links (no internet needed), then lines up every place story within that distance, in driving order.
- Driver (audio only, big controls, no photos/text) or Passenger (story, photos, trivia, sources). Play in order (simulated drive) or by GPS (a story plays when you get within about 15 miles).
- Links like Open Loreway.html#route=lax-nyc-50-abq open a saved route. Alaska, Hawaii and the territories are not on the road network.
- "Open in Google Maps / Apple Maps" buttons hand the planned route to the maps app (Apple Maps takes one stop, so a stopover opens as the first leg). Each stop has "Directions here" links.
- "Follow my drive" ignores the planned route: it watches GPS and plays the nearest story within ~15 miles, so it follows whatever road Apple/Google Maps sends you on. A web page cannot read the route inside those apps directly.
- Start and destination are search boxes: instant offline matches for the ~100 cities and every Loreway place, plus online address/town search (photon.komoot.io, OpenStreetMap data, lower-48 box). "Use my location" fills the start; on first open the planner asks for location once, and fills it silently if already allowed. Picking both ends plans the trip right away. Any point joins the road network through its 3 nearest cities. Links use #route=<start>~<end>~<miles>~<via>, where a point is a city code or @lat,lon,name; old #route=lax-nyc-50 links still work.
- Ease-of-use pass: home has "What's near me?"; US guide has one search box (names, cities, states or a place number), a Near me button that sorts by distance, card-style places with photo, a big Listen button, Directions and Share up top, and sources tucked away. National Register search is collapsed at the bottom. Nav tab "Chapters" renamed "California".

## v2 travel modes (modes.js)
- Home: "How are you traveling?" grid (Drive, Train, Hike & backpack, Bike, Ski, Near me) and Popular trips. Screen #modes has tabs, a preview map with every route, and route cards. Picking a route calls window.routeCustom (route.js), which reuses the road-trip player with mode-specific labels (e.g. Listening / Reading along for trains). Links: #mode=train, #trip=train-zephyr.
- Routes are waypoint lines through main stops/stations (approximate); JMT draws the real OSM trail from lines.js. Mileages are typical published figures.
- Online mode (Settings toggle + header pill): live overlay layers - Waymarked Trails hiking/cycling, OpenRailwayMap, OpenSnowMap pistes, OpenTopoMap base; Open-Meteo weather; NWS alerts. NOTE: these free tile servers have usage policies; a commercial launch needs a paid tile provider (MapTiler, Stadia, Thunderforest).
- Removed at the user's request: the SOS emergency sheet, the Ski mode, the Mammoth ski guide card and screen. (The John Muir Trail field guide keeps its own emergency panel.)

## M01a baseline (branch feature/m01a-baseline)
- Added `tests/check_data.py` (stdlib data integrity + build reproducibility), `tests/smoke.js` (Playwright smoke test: start-up, screens, deep links, overflow, offline pack on localhost), `docs/TESTING.md` (ZIP / localhost / hosted instructions + manual checklist) and `docs/BASELINE.md` (results at 1f72879 and known issues for M01b, M01c, M01e). No app code changed.

## M01b Online mode (branch feature/m01b-online-mode)
- `dist/app.js`: `lwOnline/lwOnlinePref/lwSetOnline/lwRemote/lwBaseTiles` + `lw-online-change` event. All maps use `lwBaseTiles(map[,make])`; modes.js uses `setMake` to switch topo/OSM per mode. Remote photos, photon search/reverse and NRHP search check `lwOnline()`. CSS `.lwNoTiles` shows the no-background state. Settings text corrected (no weather/alerts since ski/SOS removal). Cache name bumped to loreway-pack-23.
- M01b review fixes: `lwFetchJSON()` + generations (abort on off, discard stale), register search cancellation/cleanup, overlays removed when hidden, photo redraw on change, network voices skipped offline. Cache loreway-pack-24.
- M01b speech gate: `speechSynthesis.speak` wrapped in app.js; offline requires `localService===true` voice; remote narration cancelled on switch-off; fallbacks to bundled recordings. Cache loreway-pack-25.

## M01c location privacy and trip links (branch feature/m01c-location-privacy)
- `route.js`: `parseRoute()/untok()/tok(e,forLink)/saveTrip()/loadSaved()/linkHash()/linkMsg()`; device start stored/linked as `here`; opt-in `#rtShare` adds approximate start; reverse lookup and `autoHere` removed; malformed links show `#rtLinkMsg`. Cache loreway-pack-26.
- M01c review fixes: null-prototype `C` + `isCity()`; `mq()`/`tok()` central rule (device position never exact); swap/plan refuse device destination; shared/old My-location points coarsened to 2 decimals; `clearResult()/resetPlanner()` for invalid or `here` links; `hashchange` reopens pasted links. Cache loreway-pack-27.
- M01c round 2: `resetView()`; shared start link-only (`saveTrip` removes, untick → `here`); `encName()` + code-point `cleanName()`; `loadSaved()` parses before writing back and drops bad snapshots; parsed links rewritten in the address bar before planning. Cache loreway-pack-29.
- Map feel (owner request): `lwMapFeel()` in app.js used by all five maps (US guide, travel modes, road trip, CA road map, trail map): animated zoom in half steps, scroll 150 px per level, quarter-level pinch snapping, capped fling speed, no bounce, world bounds, min zoom 2; reduced-motion turns animation off. 44 px zoom buttons. `window.lwMaps` registry for tests. Cache loreway-pack-28.\n
- Map feel review fixes: reduced motion also makes programmatic moves instant (setView/panBy forced animate:false, flyTo→setView via the init hook); zoom buttons forced display:block (they were 14×29 px on the CA road and trail maps); tests now cover all five maps, 44 px computed size, reduced motion and Online-mode-off requests on the CA road and trail maps.
- Integrated main after PR #10 (M01c) into the map-feel branch: kept both sets of changes; cache name `loreway-pack-30` in both sw.js and field.js.

## M01d GPS and playback sessions (branch feature/m01d-gps-playback)
- `app.js`: `lwWatch(o)` is the only `watchPosition` caller: accuracy limit per player, fixes older than `maxAge` ignored, timeout and lost signal keep watching ("Searching for GPS signal…"), denied stops with `LW_DENIED`, and callbacks after `stop()` are dropped. `lwClaim(owner)` with `lwStops` gives one narration at a time (tour, us, route, trail). `speakSeq` takes `{from}` and `ctl.at()` so a story can resume at a sentence. A notice appears on return from background during a GPS session. Tour GPS uses `lwWatch`; labels are "● Live GPS" and "Simulated · no GPS".
- `route.js`: `run` state ('preview'|'sim'|'gps'|'follow'|'off') with `#rtMode` label; `fired` (GPS starts each stop once), `held` (pause wins over GPS), `resumeAt` (▶ continues mid-story), `rtEpoch` (callbacks from ended sessions ignored). Chaining no longer depends on status text. GPS and Follow use `lwWatch` (2 km accuracy).
- `trails.js`: `lwWatch` (200 m, high accuracy), `walkFired`, "● Live GPS ·" messages, denied message. `america.js`: claims the speaker. Cache `loreway-pack-31`.
- Tests: 11 "M01d ·" tests with `fakeGeo` and `playStub`. Docs: `docs/GPS-AND-AUDIO.md`, TESTING.md manual item.
- M01d review round 1 (Mike at `fa0ae7c`):
  - Follow my drive always calls `chooseRole('Driver')`.
  - `useHere` has `hereTok`/`cancelHere()`. It's invalidated by `choose('from')`, `onType('from')`, `resetView`, swap, `stopRoute` (leaving the planner), `begin`, `startFollow` and `routeCustom`, but not by choosing a destination.
  - `speakSeq` has `pause()`/`resume()`, a `held`/`live` state and a per-utterance `uid`. The tour keeps `tourSeq`, so a pause in a gap between sentences holds, the voice-start fallback waits while held, and `playWaiting` waits while held.
  - `begin()` renders before playback. Without geolocation, Follow shows `nogps` and GPS trips fall back to a labelled simulated drive.
  - Cache `loreway-pack-32`. 5 new tests.
- M01d review round 2 (Mike at `7da105c`): in round 1, adding a comment to the `window.stopRoute` line had commented out `window.stopRouteVoice`, so switching Online mode off during internet-voice road-trip narration left `playingNow` stuck. The export is now on its own line again. New test: road trip GPS and Follow, mid-sentence and between sentences, followed by a local-voice control. Every inline comment added in this PR was re-checked for code after it on the same line. Cache `loreway-pack-33`.

## M01e mobile layout and offline pack (branch feature/m01e-mobile)
- Phone overflow cause: `.rtList` is a grid whose auto column sized to the longest stop name ("Santa Monica Mountains National Recreation Area" → 404 px at 320). Fix: `grid-template-columns:minmax(0,1fr)`, `min-width:0` on the row parts, and `overflow-wrap:anywhere` on names. The three overflow tests are required again (`KNOWN_OVERFLOW=false`). There's also a new overflow test over 17 screens at 320 and 390.
- Tap targets: everything is ≥ 24 px (WCAG 2.2 AA). Source-link lists, the photo credit and the small disclosure rows were padded, and `.usPic[role=button]` has a 44 px minimum. Header and back buttons are 32–39 px (≥ 24, under the 44 px guideline); changing them would be a redesign, so they're left for #13.
- Keyboard: `lwTapKeys(el,n)` makes tap-to-advance photos (US guide strip, road-trip photo) focusable buttons that work with Enter and Space. The California route canvas isn't focusable, but the chapter list below it gives the same choices.
- Offline pack:
  - `sw.js` serves from the newest complete `loreway-pack-*` cache (`pack-ok`), so a pack saved before an update keeps working offline. Before, the new cache name found nothing and the app didn't open offline while the Trail guide claimed "Pack saved".
  - `savePack` deletes older packs after a confirmed save, gives a plain message when storage is full, and in the file:// copy explains it already works offline.
  - Opening the Trail guide reports a current or earlier pack honestly.
  - Cache `loreway-pack-34`.
- `docs/OFFLINE.md`: what genuinely works offline (all 3,053 US place photos are remote; California photos and recordings are bundled), plus how pack updates work.
- CI: the single 25-minute job was cancelled at 25:06 after all tests passed (the M01e tests made the suite longer). `checks.yml` now runs two parallel jobs, `file` (data + file://) and `localhost` (localhost + offline pack), each with a 30-minute limit. `main` has no branch protection, so no required-check name changes.
- M01e review round 1 (Mike at `8af369a`): offline pack integrity.
  - Save fetches send `x-loreway-pack`, and `sw.js` lets those go straight to the network (never answered from a pack).
  - `packWorker()` registers and updates `sw.js` and checks the controller's version (`lw-version` message) before downloading; otherwise it says "Reload the page, then tap Save again".
  - Each save goes into a new `loreway-pack-<ver>-<time>` cache. Every file is checked and `field.js` must carry this build's name before `pack-ok`; only then are older or unfinished packs (version ≤ this one) deleted.
  - A failure or full device deletes the unfinished cache and keeps the earlier pack. An older tab refuses when a newer complete pack exists.
  - `sw.js` serves the newest complete pack (by version, then time). Network-first page/script/style/data requests use `no-cache`, and shell responses are returned `Cache-Control: no-cache`, so offline reloads can't mix in the HTTP or memory cache's copies from an online visit.
  - Cache `loreway-pack-35`, `LW_VER=35`.
- M01e review round 2 (Mike at `cd5beed`):
  - **Concurrent saves:** `navigator.locks` (`loreway-pack-save`, `ifAvailable`) lets one tab save at a time; another tab gets a plain message. Without locks, staging names are `loreway-pack-<ver>-<time>-<random>` with a matching parser in `sw.js` and `field.js`, ordered by version, time and id. A save deletes only *older* complete packs (and old unfinished ones only while holding the lock), and only after confirming its own committed cache is still there (`caches.has`). It never deletes a newer pack, and drops its own copy if a newer complete pack finished meanwhile.
  - **Mid-save deployment:** `pack.json` is now `{build, files:{path: sha256}}`, written by `tools/make_pack.py`. Its build must equal this page's cache name, and every downloaded file's SHA-256 must match before `pack-ok`. `check_data.py` verifies fingerprints, both entry paths and the build name.
  - Cache `loreway-pack-36`.

## Map zoom tuning (issue #17, branch feature/map-zoom-tune)
- Owner feedback: the zoom from #11 is a little too slow. `lwMapFeel()` now uses `zoomDelta 0.75` (was 0.5), `wheelPxPerZoomLevel 110` (was 150) and `wheelDebounceTime 60` (was 80). Snap stays 0.25; animation, inertia, bounds and reduced motion are unchanged. All five maps share it.
- Measured with a standard 100 px wheel notch: before 0.50 levels in and out, + button 0.50; after 0.75 in, −0.75 out, + button 0.75 on the US guide, travel modes and road trip maps, and 0.75 on the + button of the California road and trail maps. The flick, 44 px buttons, reduced motion and Online-off tests are unchanged and passing. Map tests now expect 0.6–1.0 per notch in both directions and a 0.75 button.
- Integrated main after PR #16: kept #16's offline pack code; cache `loreway-pack-37` in `sw.js` and `field.js` (`LW_VER=37`); `pack.json` regenerated with `tools/make_pack.py` (`app.js` and `field.js` fingerprints changed).

## M02 · 1B journey map pilot (issue #13, branch m02-1b-live-map-pilot)
- Edward approved the 1A/1B direction on 20 Dec 2026, subject to Mike's review of PR #40. The conditions, role policy and state table are recorded on the design branch. PR #40 stays an unmerged draft.
- Highway 395 tour only:
  - The new `dist/journey.js` draws a local map with no background: a 0.1° grid, a straight-line corridor between the tour's stops (Laws as an optional spur), numbered stops and the filtered position.
  - No network requests, no tiles, no stored positions.
  - Hooks in `app.js`: `renderStory` → `lwJourney.chapter`; begin → `start` (gps/sim); the tour watch's fix/wait/lost/denied → the map; `endSession` → `stop`.
  - `lwInOrderInstead()` lets a passenger switch to playing in order after location is refused; it's never offered to Driver or Cycling.
- Roles:
  - Driver and Cycling get a non-interactive, auto-following map.
  - Passenger can pan and zoom (real input pauses following) and Recenter.
- States: waiting, live (heading only at ≥ 2 m/s), weak, lost, stale (45 s, grey last-known), off-corridor (> 8 mi, never snapped), denied, simulated. Next story = first unreached stop ahead along the planned corridor, with straight-line distance.
- Tests: `smoke.js --only "M02 · 1B"` runs 9 tests (all fail on main). Five mutation checks were each caught. `smoke.js` gained `--only`.
- Cache `loreway-pack-38` (`LW_VER=38`); `journey.js` added to `pack.json`.
- Docs: `docs/LIVE-MAP-PILOT.md`.
- Mike's review of `921c969` (changes requested):
  - **One GPS state:** `journey.js` renders the chip, the tour's status pill and the next-story line from one `render()`, and hides the old status line. `app.js` skips its own writes while `lwJourney.owns()`. Weak, lost and stale show a grey last-known marker with no ring, cone or distance. Off-corridor and denied have no next story or highlight. Re-checked on returning from the background.
  - **Measurement-time freshness:** `lwWatch` passes `fix(c, measuredAt)` and rejects malformed coordinates and accuracy for every player. `strict` (395 only) also rejects missing or future timestamps; the 395 tour uses `maxAge` 45 s. The map uses measured time.
  - **Driver/Cycling compact screen:** `body.jmDrive` hides the header, cover, pill and legend, pins End at the top and fixes the ▶ |◀ ▶| bar at the bottom with safe-area insets.
  - **P2:** first-frame camera guarded by session generation; solid line only between consecutive reached stories; Laws labelled optional; legend with the northbound rule.
  - 6 new tests (fail on `921c969`); 5 more mutation checks caught. Cache `loreway-pack-39`.

## M02 · 1A nationwide home (PR #43, merged at `31ee566` as `78387f6` on 20 Dec 2026)
- Built from the approved #40 design with Mike's 1A conditions.
  - Header: Explore / My journeys / Passport. California is a state choice, and the guided-tour cards stay on Explore.
  - Passport is a new screen holding the existing trip stamps, albums and keepsakes.
  - "Plan a journey" hands over to the planner (`routeFromHome`), picking a name only when it's unambiguous.
  - The state list: 56 rows with catalog counts and search; the tile overview appears from 600 px.
  - The resume button appears only for a saved trip (`routeSavedLabel`).
  - Hero numbers come from the catalog.
- 5 "M02 · 1A home" tests; the main-screens test now uses the new header. Cache `loreway-pack-41`; `home.js` added to the pack.
- Docs: `docs/NATIONAL-HOME.md`.
- Field-test prep (PR #42, merged at `a8bff6e` as `ad40f34` on Dec 20; built after #41 merged as 8e47567):
  - Mike's nonblocking follow-ups: weak, lost or stale GPS after an off-corridor fix (or past the last stop) now says the next story is unknown, never "No more stories". "No more stories" needs a live fix.
  - "Northbound: Los Angeles → Bishop" shows on every journey screen, including Driver, and in the setup note.
  - `docs/FIELD-TEST-395.md` is the iPhone checklist. Cache `loreway-pack-40`. 1 new test (fails on 8e47567).
- 1A review round 1 (Mike at `1849db3`):
  - Main (#42) integrated, with one pack version `loreway-pack-42`.
  - Planner `pickTyped` never takes the first suggestion of an ambiguous or partial name; `plan()` and Enter stop with "Choose which…".
  - `routeFromHome` is a new trip (skips restore, resets stopover/detour, cancels searches and location, clears the old link and summary); `routeResume` opens the saved trip.
  - US guide Near me requests carry a token (`nearTok`/`cancelNear`); a state choice switches Near me off and late replies are ignored.
  - Copy: "50 states, DC and 5 territories", "Lower 48 · approximate route".
  - 3 new tests (fail on `1849db3`).
- 1A review round 2 (Mike at `6d20960`): name resolution in `route.js`.
  - `resolveName`/`samePlace`/`ident`: the same place needs the same type (towns and cities only), the same single state (canonical codes), the same name, and to be within 25 miles. Missing type or state means the person picks.
  - Bare names wait for the map search of the current query generation (`qGen`, `srch`, `waitFor`/`settle`, 6 s limit, then confirm).
  - A state-qualified unique built-in name needs no search. Same-label map results stay separate unless in the same place.
  - `#rtScope` note when Online mode is off. Editing withdraws an active preview, and Resume still works.
  - 4 new tests (fail on `6d20960`). `open()` in `tests/smoke.js` answers the map search with no results unless a test supplies its own (`mapSearch`).
  - "Show all 56: 50 states, DC and 5 territories" wraps on narrow phones (the longer wording overflowed at 320 and 375 px; caught by the existing overflow tests).
- After the merge, the full suites were run on main: see "Status after the 1A merge" below.

## Status after the 1A merge (20 Dec 2026)
- Main is `78387f6`, with a tree identical to Mike's approved head `31ee566`. Offline pack `loreway-pack-42`.
- Verified on main: data 29 passed / 0 failed / 1 warning; smoke file:// 108/0 and localhost + offline pack 118/0, locally and in CI run 50675284487. Pages deployed. The Drive backup is refreshed to `78387f6`.
- Merged in Phase 1: 1B pilot (#41), field-test prep (#42), 1A home (#43). PR #40 stays an unmerged design draft.
- Open:
  - the Highway 395 iPhone field test (`docs/FIELD-TEST-395.md`);
  - backlog #44 (Mike's non-blocking planner notes);
  - gates G1 and G2.
- Next milestone, proposed only: 1C passenger story view (`docs/proposals/1C-PASSENGER-STORY-VIEW.md`), for Mike's review. Then design-only mockups for Edward. No 1C code yet.

