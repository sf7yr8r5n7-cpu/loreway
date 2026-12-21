# Highway 395 iPhone field test (version 2)

This test checks four things on a real iPhone: **GPS tracking, narration with a device voice, the recorded narration, and session reliability**. It covers the journey map pilot (M02 · 1B; `docs/LIVE-MAP-PILOT.md`) and the narration paths that the passenger story view (1C) will rely on.

**Why it matters now:**
- Edward and Mike approved the 1C-0 design (#47, 20 Dec 2026).
- 1C-1 implementation can be authorized only after three things:
  - Mike has reviewed these results;
  - any blocking defects are fixed in 1B first;
  - Edward has approved the eligible-media list.

**Safety and privacy:**
- Do every check **while parked**, or as a **passenger** with someone else driving. The driver never looks at or touches the phone while moving.
- Loreway is not navigation and not an emergency tool.
- Write down only the **nearest town**: no addresses or coordinates.
- Keep screenshots that show where you are (the map position, street signs) in the private results form, never on GitHub.

## How to record results

- **The form:** every check has an ID (for example `R4`). The private results form in Edward's Drive uses the same IDs.
- **For each check, write:**
  - **Pass**, **Problem** or **Not tested**;
  - what you saw, using the exact status text on screen where possible (it's in quotation marks below);
  - the nearest town and the time, for anything on the road.
- **Reporting:** Steve posts a summary without locations on GitHub for Mike's review.
- **Order and priorities:** do Part A, Part B and the fresh-page checks (GS1, GS4) first: they matter most. Road checks can be spread over trips you're making anyway as a passenger. No special detours or extra driving just for a test; optional checks can be skipped safely.
- **Fresh-page rule:** GS1, GS3 and GS4 always start from a freshly reloaded page, before any sample, simulated chapter or other audio on that page.

## What counts as blocking (confirmed by Mike, #49 review)

A result is **blocking** for 1C-1 if it shows any of these. **Missing evidence for a blocking behaviour isn't a pass:** mark it Not tested.

| # | Blocking if… |
|---|---|
| B1 · correctness | A fresh, accepted fix inside a stop's story radius doesn't queue or start that story **exactly once per session**; a new story interrupts one that is playing or paused; or a queued story plays late, after Pause and before ▶, or after End or a restart. These are **not** failures: a deliberate manual replay; a new or reloaded session hearing a story again; the optional Laws stop; stories missed while Loreway was in the background, location was denied, or there was no fix. Newly reached stories queue nearest first; the map's northbound "next story" is not proof of narration order. Record the actual audio and map state, never just the chip. |
| B2 · audible and truthful | The narration can't be heard, or a failure looks as if it is playing. Record the **selected voice and the actual playback source** (device voice or recording, including any fallback) on GS1, GS3, GS4 and V2. **A tap needed to start the first qualifying GPS story is a failure**, even if later stories work. A device-voice-to-recording fallback that really plays and is labelled truthfully counts as audible, but doesn't prove the device-voice path: both paths must be confirmed separately before 1C-1. |
| B3 · state | A simulated, old or invalid position is called "Live", or a live one "Simulated". A fix older than **45 seconds from its measurement time** must never trigger a story or show as live; an old timestamp never becomes live just because the callback arrives. With location denied or off the corridor, no next-story distance is invented. After the signal recovers, the map, the status line and the next-story line agree. (A lock and unlock may already bring a fresh fix: an intermediate stale label isn't required then.) |
| B4 · recovery | The passenger gets stuck: a silent, falsely playing or endless state that needs a reload, or a control that does nothing. "Loading recording…" must turn into real playback (progress moves) or an honest "Audio unavailable" **within 10 seconds** under the controlled offline failure (R9; an ordinary slow network is recorded separately, S12). An interruption during a sentence and between sentences, for the device voice and for recordings, must be recoverable with one passenger action. End must cancel pending audio and timers. (A deliberate reload ending the trip is by design.) |
| B5 · driver safety | In **Driver or Cycling** role: pictures or a movable map appear, or narration needs any tap or look once underway. First runs of each audio path use a role set **before** starting, on a page with no earlier sample or playback. Never test recovery while driving. **If K1 shows up, stop live Driver testing** until its separate fix is reviewed. A passenger may use the phone; there is no workaround that asks the driver to tap. |
| B6 · GPS privacy | A precise or derived device position is stored, put in a URL, written to logs, sent in a request or shared outside the approved rules. (Local listened-chapter progress is allowed: it isn't a GPS visit.) P1 only checks what is visible after reopening; storage, request and late-callback safety come from the existing automated tests with synthetic positions, which must pass on the tested build (its CI run is recorded). Never use real coordinates or raw network traffic in anything public. |

**Not blocking on their own** (known limits of a web page, recorded for tuning):
- GPS pauses while the screen is locked or another app is in front, so stories passed then are missed (Loreway says so on return).
- The corridor is drawn as straight lines, so the road won't sit on it exactly.
- A slow first fix in canyons.
- Battery use. Record it, and Mike judges whether it's acceptable.

## Known risks to confirm (from reading the code)

These checks target specific risks that only a real iPhone can confirm or rule out:

| # | Risk | Checks |
|---|---|---|
| K1 | **The first GPS-triggered story may not start by itself** (a credible, high-priority hypothesis from the code, not a proven iPhone result). iPhone Safari lets a page start sound only from a tap: `play()` or `load()` must first run from a tap, once for each audio element, and speech needs a tap the first time. In GPS mode, Loreway starts stories from location updates, not taps, and "Begin journey" doesn't prepare the audio. Expected symptom: "Audio unavailable · Retry recording" at the first stop until someone taps ▶. After that tap, later stops probably work, because the same audio element is reused. A simulated run or a voice sample earlier on the same page hides this, so `GS1` starts from a freshly reloaded page. Any fix would be verified with real fresh-page audio on an iPhone: no particular workaround is assumed to work. | GS1–GS4 |
| K2 | **No time limit while a recording loads.** Without the offline pack, a recording comes over the network. In a weak-signal area "Loading recording…" may last a long time, with no message. | R9, S12 |
| K3 | **A call or Siri may leave the device voice silent.** Loreway ignores the speech engine's "interrupted" signal, so after an interruption the screen may stay on "Narrating" with no sound. (The recording reports "Paused" correctly.) | S5 |
| K4 | **The offline pack is hard to find.** It's saved from the hiking field guide and labelled for trails, although it includes all 28 Highway 395 recordings (checked in `pack.json`). This is a usability follow-up, not blocking. | Setup |
| K5 | **A reload ends the trip.** By design, no position or trip state is saved, so pulling down to refresh starts again. Stories heard before the reload can then play again. | S4 |

## Before you go (setup)

- [ ] **Phone details:** note the iPhone model, iOS version (Settings → General → About; Safari's version goes with it), date, start time, weather and whether the phone is in a mount. Use **Safari**, with only one Loreway tab open.
- [ ] **Build (the exact version you test):** a saved older pack can serve an older version of Loreway, so the opening time alone isn't enough.
  1. Right before testing, online, open Loreway and reload once.
  2. Go to Hiking & backpacking (tour setup → Walking → "Hiking & backpacking →") and tap **"Save free offline pack"**, even if one is saved.
  3. A save that finishes means this page, the saved pack and the website are the same version. Copy its message and the time into the form.
  4. If it says an earlier or newer version is saved, or the save fails, don't test that session: tell Steve.
  5. Steve records the exact deployed commit (SHA) and pack version from GitHub for that time, and ties the automated privacy tests (synthetic positions) to that same commit's CI run.

  The public summary gives only the commit and pack version; the page address and phone details stay private.
- [ ] **Narration only:** in the tour setup, leave **Trivia** off (no hands-free trivia), so only narration is tested.
- [ ] **Audio route and Online mode:** note phone speaker, Bluetooth or car audio, and whether Online mode is on.
- [ ] **Location:** Settings → Privacy & Security → Location Services on. Safari Websites set to "Ask" or "While Using the App", with **Precise Location** on.
- [ ] **Battery:** charge to 100% or note the starting %. Low Power Mode **off** (check S11 turns it on for one stretch).
- [ ] **Screen:** Settings → Display & Brightness → Auto-Lock "Never" for the test, or note your setting. The page can't keep the screen awake by itself.
- [ ] **Sound:** volume up, other audio apps closed. Note the ring/silent switch position and whether audio goes through the phone, a Bluetooth speaker or the car (CarPlay itself isn't supported).
- [ ] **Offline pack (recommended, on Wi-Fi, about 85 MB; the Build step above saves or refreshes it):**
  1. Open `?tour=395` and go to the tour setup.
  2. Choose **Walking**, tap **"Hiking & backpacking →"**, then **"Save free offline pack"**, and wait until it says it's saved.
  3. Go back and choose **Passenger** again.

  The pack is labelled for the trails, but it holds every Highway 395 recording. Note whether you saved it: some checks differ.

## Part A · at home or parked: narration and recordings (about 35 minutes, no GPS)

Open `?tour=395`, choose **Passenger**, then **Play in order** → **Begin journey**. The map chip should say **"Simulated drive · not your location"**, with a **SIM** marker and no location prompt.

**Recorded narration (Settings → Voice "Automatic · …", the default)**

- [ ] **R1 · Starts from a tap:** "Begin journey" shows "Loading recording…", then **"Playing recording"**, and you hear it.
- [ ] **R2 · All 14 full recordings:** let the simulated run play through: about 9 minutes of audio, with short gaps between chapters.
  - Each chapter should move on by itself ("Chapter complete", then "Next chapter shortly").
  - Note the chapter number of any recording that's cut off, garbled, silent, much quieter, or says something different from the text on screen. Read along for at least three chapters.
- [ ] **R3 · Pause and resume:** pause mid-recording ("Paused"), wait 30 seconds, press ▶. It continues from the same point ("Playing recording"), with no restart and no second voice.
- [ ] **R4 · Skip:** press next and previous during a recording. The old one stops at once; the new chapter's recording starts; nothing overlaps.
- [ ] **R5 · Quick highlights:** Settings → Story detail → "Quick highlights", then play the 14 short recordings (about 2 minutes in all) the same way. Then set it back to "Full story".
- [ ] **R6 · Speaking pace:** set Speaking pace to a value other than 1.0×, then play one chapter. Note whether the recording's speed changes. Then set it back.
- [ ] **R7 · Screen locked during a recording:** lock the phone mid-chapter for 1–2 minutes. Note whether the recording keeps playing, and whether the next chapter starts while it's locked. Unlock and note what the screen shows.
- [ ] **R8 · Offline with the pack:** only with a pack whose save said it finished. Turn on Airplane Mode **and** turn Wi-Fi off, reload the page, and play two chapters. Note whether they play from the pack. (Skip this if you didn't save the pack.)
- [ ] **R9 · An audio failure in an open page (blocking boundary: 10 seconds):** don't erase your saved pack or progress for this. Use a page that is **already open** and has **no pack**, for example a Private Safari tab opened online (its own storage, so no pack: check that Explore → Hiking & backpacking doesn't say a pack is saved). Start the tour with Play in order and pause it, then turn on Airplane Mode **and turn Wi-Fi off** (as in R8), and check there's no connection (another website won't open). Skip **forward one chapter** with ▶| to a chapter you **haven't played in that tab** (Loreway fetches the current chapter's recording ahead of time, so the next, unplayed one is the true test). Press ▶. Within 10 seconds the screen should either really play (progress moves) or say plainly **"Audio unavailable · Retry recording"**. It must never look as if it's playing. If it plays normally, the recording came from somewhere already saved and the failure path wasn't exercised: try another unplayed chapter, or mark R9 **Not tested**, never Pass. (If the whole site won't open without a pack, that's a different thing from an audio failure: note it separately.)

**Device voice (Settings → Voice → pick a voice)**

- [ ] **V1 · Voice sample:** "Listen to voice sample" speaks. Note the voice's name.
- [ ] **V2 · Which voice plays:** End tour, start **Play in order** again. The status goes "Starting voice", then **"Narrating"**. If nothing is heard within about 3 seconds, Loreway should switch to the recording ("Playing recording"). Record the selected voice and which one you actually heard.
- [ ] **V3 · Pause and resume:** pause mid-chapter and press ▶. It continues from the same sentence or close to it, with no restart and no overlap.
- [ ] **V4 · Skip:** next and previous stop the current speech at once.
- [ ] **V5 · Offline:** in Airplane Mode, play one chapter with the device voice. Note whether the voice works offline, switches to the recording, or says "Audio unavailable".
- [ ] **V6 · Silent switch:** with the ring/silent switch on silent, play a few seconds with the device voice, then with the recording. Note whether either one goes quiet.

When Part A is done: **End tour**, then set Voice back to "Automatic · …".

## Part B · parked, GPS on (about 10 minutes)

- [ ] **G1 · Permission:** choose **Play near me · GPS** → Begin journey. Safari asks for location only now. Before the first fix the chip says "Waiting for GPS…" and there's no dot. Note how many seconds the first fix takes.
- [ ] **G2 · Live label:** after the fix, the chip says **"● Live GPS · ±N m"** with a blue dot. Note typical ±N at a standstill.
- [ ] **G3 · Never mixed:** at no point does a GPS session say "Simulated", or a simulated one say "Live".
- [ ] **G4 · Location refused (optional):** End tour. Set Safari's location for the site to "Deny", then start GPS again as a Passenger. Expected: "Stories won’t start on their own. Allow location…" and a **"Play in order instead"** button that works. Then set location back to "Ask" or "Allow".
- [ ] **S1 · Lock and return (GPS):** with GPS live, lock the phone for about a minute, then unlock. Expected:
  - a message that Loreway was in the background and GPS was paused;
  - "Last known position · N min ago" until a fresh fix arrives;
  - no story started from the old position.
- [ ] **S2 · Another app:** switch to another app (for example Maps) for a minute and come back. Same as S1.

Then **End tour** and **reload the page** (pull down on the page, or close the tab and reopen the link). **Don't play anything else before Part C.**

## Part C · as a passenger on Highway 395

Start fresh: reload the page, choose **Passenger**, Voice "Automatic · …", **Play near me · GPS** → Begin journey. Don't play a sample or a simulated chapter first.

**First story (risk K1)**

- [ ] **GS1 · First stop, no tap:** when you reach the first story stop, does the story start by itself **with sound**? Write the exact status text: "Playing recording", "Loading recording…" or "Audio unavailable · Retry recording", the selected voice, what actually played, and whether anyone had to tap ▶. A needed tap is a failure (B2), even if later stops work.
- [ ] **GS2 · After one tap:** if a tap was needed, tap ▶ once, then note whether the **later** stops start by themselves.
- [ ] **GS3 · Device voice, fresh page (another leg or day is fine):** repeat GS1 with a device voice picked in Settings, from a freshly reloaded page. Record whether the device voice spoke, or Loreway switched to the recording: a working fallback is audible, but doesn't prove the device voice works (B2).
- [ ] **GS4 · Driver role, parked, each voice:** parked within about 3 miles of a story point, with the phone mounted. For each voice: reload the page first and play nothing else, choose **Driver** before starting, then GPS → Begin journey, and see whether the story starts with **no tap**. Record the selected voice and what actually played.
  - **GS4a:** Voice "Automatic · …" (the recording).
  - **GS4b:** a device voice picked in Settings.
  - **GS4c (Cycling):** the same with **Cycling**, once per voice: **GS4c-1** Voice "Automatic" (the recording) and **GS4c-2** a device voice. B5 covers both roles and both voices; if Cycling is skipped, its safety evidence is **Not tested**, not a pass. Never test while moving, on a bike or in a car.

  Nobody touches the phone while the car moves. **If GS1 or GS4 needs a tap (risk K1), stop live Driver testing** until the fix is reviewed (B5).

**GPS tracking**

- [ ] **G5 · Accuracy while moving:** typical ±N, and whether the dot sits roughly where you are. The corridor line is straight between stops, so some offset is expected.
- [ ] **G6 · Heading cone:** it appears only while moving (above about 4–5 mph), points the right way, and becomes a plain dot when you stop.
- [ ] **G7 · Weak signal:** in a weak spot (a canyon, under cover), expect "Weak GPS signal", "Searching for GPS signal…" or "Waiting for a fresh location".
  - The dot turns **grey**, with no distance shown.
  - The top line and the map chip say the same thing.
  - No story starts.
- [ ] **G8 · Old position:** a fix older than **45 seconds** (from when it was measured) shows as "Last known position · …", never "Live", and never starts a story. After a lock and unlock, a fresh fix may already be there: that's fine.
- [ ] **G9 · Recovery:** it returns to "● Live GPS" with a blue dot, and the map, the status line and the next-story line agree. Note how long recovery takes.
- [ ] **G10 · Off the corridor (optional detour):** more than about 8 miles away (for example toward Death Valley) it says "Outside the planned corridor". The next story shows as unknown, never "No more stories".

**Stories along the way**

- [ ] **N1 · Triggering:** each story starts within about **3 miles** of its story point; every stop uses 3 miles, Cerro Gordo included. Cerro Gordo's story point is on the west shore of Owens Lake, a few miles from the highway, not up at the mining town, so note whether it triggers at all. Note the stop number and nearest town for any story that starts early, late or not at all, and what you heard and what the map showed.
  - (Because the corridor reaches 8 miles from the line through the story points, a fix within 3 miles of a point is always inside it: an off-corridor story trigger can't happen with today's radii. It would need a fresh check if a larger radius were ever added.)
- [ ] **N2 · Never twice, never two:** no story plays twice in this trip, and two never play at once.
- [ ] **N3 · Pause wins:** pause, then pass the next stop. Nothing starts while paused. When you press ▶, the paused story continues mid-story, then the waiting story plays, once.
- [ ] **N3b · End clears the queue:** with a story waiting (passed while paused), tap End tour. Nothing plays afterwards. Start again: the waiting story doesn't play late from the old trip.
- [ ] **N4 · Route line:** "Next story · N Title · X mi straight-line" updates in order. There's never a road distance or arrival time. Stops reached turn pale.
- [ ] **N5 · End:** at the end (Bishop, or the optional Laws stop) it says "No more stories ahead on this route."

**Session reliability on the road**

- [ ] **S3 · End and restart:** End tour mid-story. Sound stops at once and you're back home, and nothing plays a few seconds later (no leftover timer). Start GPS again: it waits for GPS and works normally.
- [ ] **S4 · Reload mid-trip (risk K5):** reload while a story plays. Expected:
  - the sound stops and the trip starts over (by design);
  - ✓ marks for heard stories stay;
  - starting again works.

  Note whether a story you'd already heard plays again.
- [ ] **S5 · Call or Siri (risk K3), parked or as a passenger:** have someone call you, or use Siri for a few seconds, twice for each voice: once in the middle of a sentence and once in the short gap between sentences.
  - **Recording:** expect "Paused"; one tap on ▶ continues from the same point.
  - **Device voice:** note whether it carries on, stops with "Narrating" still showing, or needs a tap. One passenger tap must recover it; a reload must never be needed.
- [ ] **S6 · Other audio:** start a song in Music during a story, then come back. Note what Loreway shows and whether ▶ works.
- [ ] **S7 · Rotate:** turn the phone sideways and back during narration. Nothing restarts or overlaps, and the controls stay reachable.
- [ ] **S8 · Long pause:** pause for 5 minutes or more while passing a stop, then press ▶. Same as N3, with no two stories at once.
- [ ] **S9 · Long session:** keep one live session open for 60 minutes or more, screen on (charging is fine). Note any slowdown, repeated story or frozen map.
- [ ] **S10 · Battery:** note the battery % at the start and end of a timed 30 minutes, whether it was charging, and whether the phone got warm. Afterwards, check Settings → Battery for Safari's share.
- [ ] **S11 · Low Power Mode:** turn it on for one stretch and note any change in GPS updates or narration.
- [ ] **S12 · Weak or no signal on the road (risk K2), recorded for tuning:** in a stretch with poor mobile signal (common between Little Lake and Lone Pine):
  - with the offline pack, stories should still start;
  - without it, note how long "Loading recording…" lasts and what follows. An ordinary slow network is recorded here; the blocking 10-second boundary is tested in R9.

**Layout and privacy (parked or as a passenger)**

- [ ] **L1 · Driver mode:** "End tour" is at the top, and ▶ |◀ ▶| are at the bottom without scrolling, in portrait and landscape. The map can't be dragged or zoomed, and there are no photos or trivia.
- [ ] **L2 · Passenger mode:** the map can be dragged; "Recenter" appears and works; stories keep playing.
- [ ] **P1 · No position saved:** after the trip, the address bar shows no coordinates, and reopening the tour starts at "Waiting for GPS…".
- [ ] **P2 · Offline label:** with Online mode off, the map still works and says "· Offline" ("Route view · map background not enabled" either way, by design).

## After the test

- Restore your phone settings: Auto-Lock, the site's location permission, Airplane Mode, Low Power Mode and the voice setting.
- Fill in the private results form in Drive, using the check IDs.
- Steve posts a summary without locations on GitHub. Mike reviews it and confirms which problems are blocking.
- Blocking problems are fixed in 1B first, each with a regression test. Simple risks have obvious remedies: K1, for example, could be fixed by preparing the audio when "Begin journey" is tapped. **None of these fixes is made before the results are in.**
- After a fix: re-run its targeted check, both audio paths, and the neighbouring session, privacy and safety checks, plus the full automated suite (CI). 1C-1 waits for Edward's authorization.
