# M01a baseline — 18 December 2026

Recorded on branch `feature/m01a-baseline`, starting from `main` at **`1f72879`** ("docs: establish Loreway architecture and phased delivery plan"). M01a adds tests and documentation only; no application file under `dist/` or `lore/` was changed.

## Environment

- Linux container, Python 3.13, Node 22, Google Chrome for Testing 158 (headless) via playwright-core.
- Network: this build environment cannot reach third-party hosts (map tiles, nps.gov photos, address search, weather). Requests to them fail, so **online features were exercised only up to the request, not their responses**. Visual map and photo rendering with a live connection is unverified here.
- Not tested: Safari/iOS, Android, real GPS movement, audible speech output, a hosted (HTTPS) deployment. These are on the manual checklist in `docs/TESTING.md`.

## Results

### `python3 tests/check_data.py` — 25 passed, 0 failed, 1 warning

All data integrity checks pass: 475 places, numbers 1–475 unique and contiguous, #57 is Sunset Crater, 475 lore entries (one per place) with stories, valid trivia and well-formed sources; `data.js` and `lines.js` match their JSON; `lore/build.py` reproduces `lore.json` exactly; every script and offline-pack file exists; cache names agree (`loreway-pack-22`).

Warning: 18 places have no photo in `places.json` (chis, appa, deso, popo, roca, bica, pine, foun, …). Several may still have photos from `lore.json`; full media coverage belongs to M04.

### `node tests/smoke.js` (file://) — 14 passed, 0 failed, 7 known, 1 skipped
### `node tests/smoke.js --base http://127.0.0.1:8765` — 15 passed, 0 failed, 7 known

Passing on both: start-up with 475 places and no script errors; every main screen (California chapters, journal, settings, Explore, US guide, Drive/Train/Hike/Bike modes, road trip planner); deep links `?place=57`, `#route=lax-nyc-50`, `#route=lax-nyc-50-abq`, current `#route=@lat,lon,name~city~width~`, `#mode=train`, `#trip=train-zephyr`, `?tour=395#listen-0`, `?tour=ca#journey`; both entry redirects; no horizontal overflow at 768 and 1440 px.

Localhost only: the offline pack saved, and with the browser set offline the app reopened with 475 places and Explore shown.

Test rules: KNOWN is used only when a test runs to completion and observes the documented defect. A broken precondition (e.g. no route created) or any exception thrown inside a test is always FAIL. Both were verified with temporary negative copies of the test (not committed).

Third-party hosts contacted during a run (all currently ungated, see M01b): tile.openstreetmap.org, tile.opentopomap.org, tiles.openrailwaymap.org, tile.waymarkedtrails.org, photon.komoot.io, www.nps.gov.

## Known issues (captured, not fixed — owned by later milestones)

| ID | Finding | Evidence | Where |
|---|---|---|---|
| ~~**M01b**~~ (fixed in M01b, see below) | Online mode switched off does not take effect. With `online:false` saved in `lorewayV2Prefs`, after reload `lwOnline()` returns `true` and the Settings switch shows on. `prefs` is a top-level `let` in `app.js`, so `window.prefs` is `undefined` and the check in `modes.js` never reads it. Map layers, address search and remote photos keep loading. | smoke: `lwOnline() = true, toggle checked = true, typeof window.prefs = undefined` | `dist/modes.js:9`, toggle init in `modes.js` `init()`; `dist/app.js:2` |
| ~~**M01c**~~ (fixed in M01c) | A malformed route link throws an uncaught `URIError: URI malformed` (`#route=%E0%A4%A~nyc~50`). | smoke: uncaught error | `dist/route.js:170` (`openRoute`), `:69` (`untok`) |
| ~~**M01c**~~ (fixed in M01c) | Opening the road-trip planner asks for location by itself (first visit, or whenever permission is already granted), with no tap on "Use my location". | smoke: `getCurrentPosition` called once on open | `dist/route.js:115` (`autoHere`) |
| ~~**M01c**~~ (fixed in M01c) | A route started from "Use my location" leaks the precise position: it is written into the shareable URL hash and `localStorage['lorewayRoute']` as soon as a destination is chosen, and sent to photon.komoot.io for a place name, with no consent step. The test first confirms the route was really created (start box, summary, stop list, `#route=` hash) and fails outright if not, so a broken planner cannot make it pass. Verified: forcing a destination with no match turns this into a FAIL. | smoke: `route made (9 stops); coordinates in link: true, in localStorage: true, sent to: photon.komoot.io` | `dist/route.js:74` (`plan`), `useHere` |
| **M01e** | On phones the road-trip page is wider than the screen: +101 px at 320, +46 at 375, +31 at 390. The overflowing elements are the stop-list buttons (`#rtList li > button`, ~404 px wide). Cause not yet diagnosed. | smoke overflow check; element scan | `dist/style.css` `.rtList` rules |

## Agreed next order (architect, 18 Dec)

M01b online/offline behavior → M01c location privacy and malformed route links → M01d GPS and playback reliability → M01e mobile layout (including the overflow above, unless it blocks a core mobile task). Each in its own PR from merged main.

## How to reproduce

See `docs/TESTING.md`. In short: `python3 tests/check_data.py`, then `node tests/smoke.js` and `node tests/smoke.js --base http://localhost:8000` with `python3 -m http.server 8000` running from the repository root.

## M01b update — Online mode (branch feature/m01b-online-mode, from main `d03bbbe`)

Fixed: one accessor in `dist/app.js` (`lwOnline()`, `lwOnlinePref()`, `lwSetOnline()`, `lwRemote()`, `lwBaseTiles()`) replaces the broken `window.prefs` check. Every network feature is gated by it: map backgrounds on all four maps (US guide, road trip, travel modes, California road map), trail/bike/rail overlay layers, remote photos (US place cards, trip player, route thumbnails), address search and "My location" place names (photon.komoot.io), and historic-places search (mapservices.nps.gov). Maps keep working with no background and say so; the planner explains that addresses need Online mode. A change of setting or connection takes effect immediately (`lw-online-change` event), and a late address-search reply is discarded once Online mode is off.

Results (executed): `check_data.py` 25 passed / 0 failed / 1 warning · smoke file:// 20 passed / 0 failed / 6 known / 1 skipped · smoke localhost 21 passed / 0 failed / 6 known (offline pack still saves and reopens offline).

New required tests: off survives reload; Settings switch off → reload → on; **no third-party requests across 10 flows with Online mode off** (home, US guide with photos, historic search, all four modes, JMT player, road-trip player, planner with Use my location, address typing and a route); tiles return without reload when switched on; browser offline/online events; late reply ignored. Sanity check: the same 10-flow test with Online mode **on** fails and lists all 10 hosts, so it is not passing vacuously.

Not changed (outside M01b): automatic location request and coordinates in links/storage (M01c, still KNOWN); with Online mode **on**, "My location" is still sent to photon.komoot.io (M01c). External links the user taps (Google Maps, sources) are user-initiated navigation and are not gated.

### M01b review fixes (architect review of `b1906ba`)

- **In-flight requests:** new `lwFetchJSON()` in `app.js` registers an `AbortController` per request; switching Online mode off (or losing the connection) aborts them, and every change of state starts a new generation so a reply from an older generation is discarded even after off→on. Used for address search and the "My location" place-name lookup.
- **Historic-places search:** pending JSONP frames are tracked; switching off settles them (removes frame, timer and message listener), resets the button and message, and late results are ignored (generation + Online check).
- **Hidden screens:** trail/bike/rail overlays are removed from the travel-mode and road-trip maps as soon as Online mode goes off, even if those screens are hidden; base tiles were already handled by `lwBaseTiles`.
- **Photos:** open US place cards and the trip player redraw on change, so remote photos hide (and stop loading) when going off and come back when going on. The photo caption now cycles through photos too, so captions stay browsable offline.
- **Speech:** voices with `localService === false` (they send text to an online speech service) are skipped when Online mode is off and are labelled "needs internet" in Settings.

Executed: `check_data.py` 25 / 0 / 1 warning · smoke file:// **27 passed / 0 failed / 6 known** / 1 skipped · smoke localhost **28 / 0 / 6** (offline pack passes).

Delayed-reply tests are deterministic (1.5 s stubbed replies) and assert the request actually began; each has an Online-mode-**on** control that shows the same late reply, so the cancel tests cannot pass vacuously.

**Coverage limits (do not over-read the request logs):** Playwright's request log and routing do not see requests made from the historic-search sandboxed `srcdoc` iframe, so that test simulates the reply inside the frame and checks the app's gating and cleanup instead. Requests made by the operating system or browser outside the page (online speech voices, OS geolocation services, service-worker update checks) are not visible in the logs either; speech is handled by voice selection, not by logging.

### M01b second review fix — speech (architect re-review of `abcbaf2`)

- **Central speech gate** (`app.js`): `speechSynthesis.speak` is wrapped once, so every utterance in the app (story narration, place Listen, trip player, voice sample, trivia) is checked. With Online mode off only a voice the browser reports as `localService === true` may speak; anything else (including an utterance with no voice, which would use the browser default) fails with error `lw-offline`, and callers fall back: California tours and the voice sample play the bundled recorded audio; place Listen and the trip player show "No offline voice on this device…".
- **Transition off:** if online narration is in progress it is cancelled (current sentence, queued sentences via the sentence sequencer, voice sample), Listen/Play buttons reset, and a message explains why.
- Tests (speech stubbed, including the utterance class): remote-only voices + off → nothing spoken in place Listen, trip player or voice sample, direct `speak()` rejected; active remote narration + switch off → no further sentences, `cancel()` called, button reset; control: a local voice keeps narrating offline.

Executed: data 25 / 0 / 1 warning · smoke file:// **30 passed / 0 failed / 6 known** / 1 skipped · localhost **31 / 0 / 6** (offline pack OK). Cache `loreway-pack-25`.

Limit: the app can only choose which voice speaks and cancel speech through the Web Speech API. How a browser or operating system implements a voice, and any traffic it makes outside the page, cannot be controlled or observed by the app.

## M01c update — location privacy and trip links (branch feature/m01c-location-privacy, from main `516f6fd`)

- **No automatic location request.** The planner never calls geolocation on open; only a tap on "Use my location" does (old `autoHere` and the `lorewayAskedLoc` flag removed).
- **No precise device position in links or storage.** A start from "Use my location" is written as the token `here` in the trip link and in `localStorage.lorewayRoute`. Opening such a link (or a saved trip) fills the destination and asks the viewer to tap "Use my location". Sharing a start is opt-in: a checkbox under the summary puts an approximate start (2 decimals, about 1 km) in the link, labelled "Shared start point"; storage still keeps `here`.
- **Nothing sent to third parties.** The photon.komoot.io reverse lookup is removed; "My location (near Fresno, CA)" comes from the built-in city list. Google/Apple Maps buttons already omit the origin for a device start, so the phone's maps app uses its own location.
- **Older data.** Saved trips from earlier versions are rewritten on open without device coordinates. Old links that carry a "My location" name open as "Shared start point".
- **Trip links validated.** `parseRoute()` accepts only known 3-letter city codes, `here` (start only), or `@lat,lon,name` with finite coordinates in range and a decodable name (control characters and angle brackets stripped, 80 characters max), widths 25/50/100, a known stopover, 2 to 4 parts, 600 characters max. Anything else shows "This trip link isn't valid…", clears the link and plans nothing. Legacy `#route=lax-nyc-50[-abq]` and current links still work.

Executed: data 25 / 0 / 1 warning · smoke file:// **38 passed / 0 failed / 3 known** / 1 skipped · localhost **39 / 0 / 3** (offline pack OK). Remaining KNOWN: M01e phone overflow at 320/375/390.

Tests (required): 12 malformed links rejected cleanly · names shown as plain text (injection attempt) · `here` link: no automatic request, works after the tap · no location request on opening the planner · "Use my location" route: no coordinates in link, storage or third-party requests (route-created precondition kept) · share opt-in (approximate, storage stays `here`) · old saved trips cleaned · old "My location" links relabelled · no place-name lookup. The two M01b tests that exercised the removed reverse lookup were replaced. **Negative check:** all 8 new M01c tests fail against main `516f6fd` (temporary worktree, not committed).

Limits: map tiles are fetched for whatever area a map shows, so a map centered near the user (for example after "Near me") tells the tile server roughly which area is on screen; that is inherent to online maps and is stopped by switching Online mode off. Geolocation accuracy and the browser's own location services are outside the app's control.

### M01c review fixes (architect review of `34ae22f`)

- **One privacy rule for every link Loreway builds.** Trip links (`tok`) and Google/Apple Maps links (`mq`) both refuse to write a device position: it becomes `here`, or about 1 km only with the share box ticked. The device position can only ever be the start: Swap clears the destination instead of moving "My location" into it, and `plan()` refuses a device destination.
- **Prototype names are not cities.** The city table has no prototype, and every untrusted city or stopover token (links and saved trips) is checked with an own-property test, so `constructor`, `toString`, `__proto__` and similar are rejected.
- **Old exact positions are coarsened.** A link from an older version labelled "My location…", or any "Shared start point", is reduced to 2 decimals when opened, so it is never re-shared, saved or sent to map links exactly. **Limit:** copies of old links that people already have still contain whatever the sender's link contained; no app change can recall them.
- **Revocable sharing.** Unticking the share box returns the link to `here`. The default is off.
- **No stale trips.** Opening an invalid or `here` link (including pasting one while the planner is open, via `hashchange`) clears the previous trip, its result and both boxes first.
- New tests: swap after a GPS start (4 map hrefs, link, storage, reload round-trip) · 7 prototype-name link cases (19 malformed in total) · 3 tampered saved trips · coarsened old links (link, storage, map hrefs) · unticking the share box · stale result cleared for invalid and `here` links · scan of every href/src on the page plus all saved data after a GPS route and opening a stop.
- **Negative check against `34ae22f`:** swap, coarsening and stale-result tests fail on the reviewed commit; a `toString` stopover link drew a route there and is rejected now.
Executed after review fixes: data 25 / 0 / 1 warning · smoke file:// **43 passed / 0 failed / 3 known** / 1 skipped · localhost **44 / 0 / 3** (offline pack OK).

### M01c review round 2 (architect review of `13e5ff2`)

- **Shared start is link-only.** `saveTrip()` never stores a shared start (received, or our own after a reload): it removes the saved trip instead. After a reload the share box stays visible and ticked; unticking removes the shared start from the link (`here`) without needing GPS, and the planner asks for a start. The box text says the point is approximate, may show a neighborhood, and anyone with the link can see it.
- **No dead player.** `resetView()` resets player, result, tour header and share box in one step and stops speech and GPS. It runs on every planner open and for invalid or `here` links. GPS callbacks, the fit timer and Prev/Next/End ignore a cleared trip. Custom tours hide the share box.
- **Symmetric names.** `cleanName()` trims by whole characters (no split emoji, no lone surrogates). `encName()` keeps the encoded name at 180 characters or fewer, and `untok()` reads up to 200.
- **Saved trips** are parsed before anything is written back. Invalid, unreadable or shared-start snapshots are removed; valid ones are rewritten in normalized form. A parsed link is rewritten in the address bar right away, before planning, so an old exact position doesn't stay there even when no route can be made.
- New tests: shared start reload/remove without GPS · broken link during passenger, GPS-driver and train-tour playback (watch count 1 → 0, no speech) · 4 long/emoji/accented names round-trip · 4 damaged saved trips removed · old exact link with no route cleaned. **Negative check:** all 5 fail on `13e5ff2`.
Executed after round 2: data 25 / 0 / 1 warning · smoke file:// **48 passed / 0 failed / 3 known** / 1 skipped · localhost **49 / 0 / 3** (offline pack OK).
