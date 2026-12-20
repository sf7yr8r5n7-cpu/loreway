# GPS and narration sessions (M01d)

This page explains how Loreway's four players handle location and sound, and what a web page can't do. It's for anyone changing a player, and it's the honest answer to "will it keep working in my pocket?"

## The four players

| Player | Where | Location | Sound |
|---|---|---|---|
| California tours | Journey → choose a tour → "Play near me · GPS" or "Play in order" | Story checkpoints (about 3 miles) | Device voice, or the bundled recording as a fallback |
| Place "Listen" | Explore (US guide) | None | Device voice |
| Road trips and travel modes | Plan a road trip, or Drive / Train / Hike / Bike trips | "When I get close" (about 15 miles) or "Follow my drive" | Device voice |
| Trail stories | Walking role → Trail guide → "Start GPS stories" | Trail stops (about 0.4 miles) | Bundled recordings |

## Rules every player follows

1. **One narration at a time.** A player calls `lwClaim(owner)` before it makes a sound. That runs every other player's stop function (`lwStops`), so two players never talk over each other, and the other player's button goes back to ▶.
2. **One location helper.** `lwWatch()` in `app.js` is the only place that calls `watchPosition`. It:
   - ignores fixes less accurate than the player needs (tours 1 km, road trips 2 km, trails 200 m) and shows "Waiting for a more accurate location…";
   - ignores fixes more than 2 minutes old (1 minute on trails) and shows "Waiting for a fresh location…";
   - keeps watching after a timeout or a lost signal, with "Searching for GPS signal…";
   - stops for good when permission is denied, and tells the person to allow location in the browser's settings. The other ways to listen stay available: "Play in order", ▶ or Listen;
   - ignores any callback that arrives after `stop()`, including a fix that was already queued.
   - ignores malformed fixes (non-finite or out-of-range coordinates, missing or negative accuracy) with "Waiting for a valid location…", and passes each accepted fix's measurement time to the player. With `strict` (the Highway 395 journey map), a fix also needs a real timestamp that isn't in the future, and the tour uses a 45 s maximum age.
3. **Sessions end cleanly.** Ending a session (End, Stop GPS, or leaving the screen) stops the location watch, cancels speech and recordings, and clears the timers that move to the next story. Each player also tags its callbacks with a session number (`tripEpoch`, `rtEpoch`, `walkEpoch`), so nothing from an ended session can start sound or change the screen.
4. **GPS starts each story once.** A stop the GPS has already started isn't restarted by later fixes, even if its voice failed. ▶ always replays it.
5. **Pause wins.** While someone has paused, new fixes don't start a story. ▶ continues from the sentence where it stopped. A simulated drive keeps moving to the next stop after a pause. Narration keeps its own playing/paused state (`speakSeq` `pause()`/`resume()`), so a tap in the short gap between two sentences pauses instead of restarting the chapter. This doesn't depend on the browser's `speaking` flag, which is false in those gaps.
6. **Live or simulated is always labelled.** The labels are "● Live GPS" and "Simulated drive · not using your location" (shortened to "Simulated · no GPS" on tours), plus "Story preview" and "GPS off · location permission needed".
7. **Audio-only roles stay audio-only.** Driver, Riding, On the trail and Listening on trips, and Driver and Cycling on tours, hide photos, story text, trivia and per-stop directions, and use large buttons. Set up before moving. "Follow my drive" always starts in Driver mode, whatever role was chosen before.
8. **One-shot location requests can't overwrite newer choices.** A "Use my location" answer only counts for the request still in effect. Typing or choosing another start, swapping, opening a link, starting a trip, resetting or leaving the planner all invalidate it. Choosing a destination doesn't. A late answer, success or error, changes nothing, and the button is restored.
9. **No location support:** Follow my drive says "GPS unavailable in this browser" (never "Live GPS"), and a "When I get close" trip falls back to a labelled simulated drive that keeps playing.
10. **Privacy is unchanged from M01c.** Positions are compared on the device only. Nothing here stores or sends a position, and GPS starts only when the person taps a GPS option.

11. **Journey map pilot (M02 · 1B, Highway 395 tour only).** The map shows the tour's single watch; it never starts its own and never plays anything. Its states (waiting, weak, stale, lost, off the corridor, location off, simulated) and role rules are in `docs/LIVE-MAP-PILOT.md`.

## What a web page can't do (background behavior)

Loreway is a web page, not an installed app, so:

- **No GPS in the background.** When the screen locks, or another app (including Apple Maps or Google Maps) is in front, iPhone and Android browsers pause the page and its location updates. Stories you pass during that time don't play. When you come back after more than a few seconds of a GPS session, Loreway says so: "Loreway was in the background, so GPS was paused…".
- **Narration may stop in the background.** Some browsers keep speaking the current sentence, but the next one won't start until the page is back.
- **Keep Loreway on screen** during a GPS session, ideally on a mount, with the phone plugged in.
- **Pause on tours uses the browser's own pause.** Some Android browsers don't support it, so ▶ may start the chapter again. Road trips don't rely on it, because they resume from the paused sentence.
- **This isn't an emergency tool.** It doesn't replace navigation, safety or emergency services.

Keeping the screen awake and native background location belong to later work (issue #13 and proposal #7). They need owner approval.

## How it's tested

`tests/smoke.js` has 16 "M01d ·" tests (11 from the first round, plus 5 from Mike's review). They use a fake location provider (`fakeGeo`), which sends fixes and errors by hand and replays old callbacks after Stop. They also use a speech-and-audio stub (`playStub`), which counts every utterance, every recording and every overlap. Real-device checks are in `docs/TESTING.md` §3.
