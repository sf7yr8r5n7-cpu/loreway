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

## What counts as blocking (proposed; Mike confirms when reviewing)

A result is **blocking** for 1C-1 if it shows any of these:

| # | Blocking if… |
|---|---|
| B1 | A story fails to start when it should, starts at the wrong place, plays twice in one trip, or two narrations overlap. |
| B2 | With the recommended setup (Safari, Voice "Automatic"), narration can't be heard, or a failure looks as if it's playing. |
| B3 | The screen calls a simulated or old position "Live", or calls a live position "Simulated". |
| B4 | The passenger gets stuck and has to reload the page: for example "Loading recording…" that never ends, "Narrating" with no sound, or ▶ that does nothing. |
| B5 | Driver mode shows pictures or a movable map, or needs a tap from the driver to keep narration going. |
| B6 | A position is saved, shown in the address bar, or sent anywhere. |

**Not blocking on their own** (known limits of a web page, recorded for tuning):
- GPS pauses while the screen is locked or another app is in front, so stories passed then are missed (Loreway says so on return).
- The corridor is drawn as straight lines, so the road won't sit on it exactly.
- A slow first fix in canyons.
- Battery use. Record it, and Mike judges whether it's acceptable.

## Known risks to confirm (from reading the code)

These checks target specific risks that only a real iPhone can confirm or rule out:

| # | Risk | Checks |
|---|---|---|
| K1 | **The first GPS-triggered story may not start by itself.** iPhone Safari lets a page start sound only from a tap: `play()` or `load()` must first run from a tap, once for each audio element, and speech needs a tap the first time. In GPS mode, Loreway starts stories from location updates, not taps, and "Begin journey" doesn't prepare the audio. Expected symptom: "Audio unavailable · Retry recording" at the first stop until someone taps ▶. After that tap, later stops probably work, because the same audio element is reused. A simulated run or a voice sample earlier on the same page hides this, so `GS1` starts from a freshly reloaded page. | GS1–GS4 |
| K2 | **No time limit while a recording loads.** Without the offline pack, a recording comes over the network. In a weak-signal area "Loading recording…" may last a long time, with no message. | R9, S12 |
| K3 | **A call or Siri may leave the device voice silent.** Loreway ignores the speech engine's "interrupted" signal, so after an interruption the screen may stay on "Narrating" with no sound. (The recording reports "Paused" correctly.) | S5 |
| K4 | **The offline pack is hard to find.** It's saved from the hiking field guide and labelled for trails, although it includes all 28 Highway 395 recordings (checked in `pack.json`). This is a usability follow-up, not blocking. | Setup |
| K5 | **A reload ends the trip.** By design, no position or trip state is saved, so pulling down to refresh starts again. Stories heard before the reload can then play again. | S4 |

## Before you go (setup)

- [ ] **Phone details:** note the iPhone model, iOS version, date, weather and whether the phone is in a mount. Use **Safari**, with only one Loreway tab open.
- [ ] **Location:** Settings → Privacy & Security → Location Services on. Safari Websites set to "Ask" or "While Using the App", with **Precise Location** on.
- [ ] **Battery:** charge to 100% or note the starting %. Low Power Mode **off** (check S11 turns it on for one stretch).
- [ ] **Screen:** Settings → Display & Brightness → Auto-Lock "Never" for the test, or note your setting. The page can't keep the screen awake by itself.
- [ ] **Sound:** volume up, other audio apps closed. Note the ring/silent switch position and whether audio goes through the phone, a Bluetooth speaker or the car (CarPlay itself isn't supported).
- [ ] **Offline pack (recommended, on Wi-Fi, about 85 MB):**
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
- [ ] **R8 · Offline with the pack:** turn on Airplane Mode (Wi-Fi off), reload the page, and play two chapters. Note whether they play from the pack. (Skip this if you didn't save the pack.)
- [ ] **R9 · Offline without the pack, or a failure:** with Online mode off and no pack, start a chapter. The screen should say plainly **"Audio unavailable · Retry recording"** and never look as if it's playing. Note anything that stays on "Loading recording…" for more than 10 seconds.

**Device voice (Settings → Voice → pick a voice)**

- [ ] **V1 · Voice sample:** "Listen to voice sample" speaks. Note the voice's name.
- [ ] **V2 · Which voice plays:** End tour, start **Play in order** again. The status goes "Starting voice", then **"Narrating"**. If nothing is heard within about 3 seconds, Loreway should switch to the recording ("Playing recording"). Note which one you heard.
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

- [ ] **GS1 · First stop, no tap:** when you reach the first story stop, does the story start by itself **with sound**? Write the exact status text: "Playing recording", "Loading recording…" or "Audio unavailable · Retry recording". Also note whether anyone had to tap ▶.
- [ ] **GS2 · After one tap:** if a tap was needed, tap ▶ once, then note whether the **later** stops start by themselves.
- [ ] **GS3 · Device voice, fresh page (another leg or day is fine):** repeat GS1 with a device voice picked in Settings, from a freshly reloaded page.
- [ ] **GS4 · Driver role (parked only):** with the phone mounted and the car parked near a stop, reload the page, choose **Driver** and GPS, and see whether the story starts with no tap. Nobody touches the phone while the car moves.

**GPS tracking**

- [ ] **G5 · Accuracy while moving:** typical ±N, and whether the dot sits roughly where you are. The corridor line is straight between stops, so some offset is expected.
- [ ] **G6 · Heading cone:** it appears only while moving (above about 4–5 mph), points the right way, and becomes a plain dot when you stop.
- [ ] **G7 · Weak signal:** in a weak spot (a canyon, under cover), expect "Weak GPS signal", "Searching for GPS signal…" or "Waiting for a fresh location".
  - The dot turns **grey**, with no distance shown.
  - The top line and the map chip say the same thing.
  - No story starts.
- [ ] **G8 · Old position:** with no fix for over a minute, it says "Last known position · N min ago" and never "Live".
- [ ] **G9 · Recovery:** it returns to "● Live GPS" with a blue dot. Note how long recovery takes.
- [ ] **G10 · Off the corridor (optional detour):** more than about 8 miles away (for example toward Death Valley) it says "Outside the planned corridor". The next story shows as unknown, never "No more stories".

**Stories along the way**

- [ ] **N1 · Triggering:** each story starts near its stop (within about 3 miles; Cerro Gordo about 15). Note the stop number and the nearest town for any story that starts early, late or not at all.
- [ ] **N2 · Never twice, never two:** no story plays twice in this trip, and two never play at once.
- [ ] **N3 · Pause wins:** pause, then pass the next stop. Nothing starts. When you press ▶, the paused story continues mid-story, then the waiting story plays.
- [ ] **N4 · Route line:** "Next story · N Title · X mi straight-line" updates in order. There's never a road distance or arrival time. Stops reached turn pale.
- [ ] **N5 · End:** at the end (Bishop, or the optional Laws stop) it says "No more stories ahead on this route."

**Session reliability on the road**

- [ ] **S3 · End and restart:** End tour mid-story. Sound stops at once and you're back home. Start GPS again: it waits for GPS and works normally.
- [ ] **S4 · Reload mid-trip (risk K5):** reload while a story plays. Expected:
  - the sound stops and the trip starts over (by design);
  - ✓ marks for heard stories stay;
  - starting again works.

  Note whether a story you'd already heard plays again.
- [ ] **S5 · Call or Siri (risk K3):** during narration, have someone call you, or use Siri for a few seconds.
  - **Recording:** expect "Paused"; ▶ continues from the same point.
  - **Device voice:** note whether it carries on, stops with "Narrating" still showing, or needs a tap.
- [ ] **S6 · Other audio:** start a song in Music during a story, then come back. Note what Loreway shows and whether ▶ works.
- [ ] **S7 · Rotate:** turn the phone sideways and back during narration. Nothing restarts or overlaps, and the controls stay reachable.
- [ ] **S8 · Long pause:** pause for 5 minutes or more while passing a stop, then press ▶. Same as N3, with no two stories at once.
- [ ] **S9 · Long session:** keep one live session open for 60 minutes or more, screen on (charging is fine). Note any slowdown, repeated story or frozen map.
- [ ] **S10 · Battery:** note the battery % at the start and end of a timed 30 minutes, whether it was charging, and whether the phone got warm. Afterwards, check Settings → Battery for Safari's share.
- [ ] **S11 · Low Power Mode:** turn it on for one stretch and note any change in GPS updates or narration.
- [ ] **S12 · No signal (risk K2):** in a stretch with no mobile signal (common between Little Lake and Lone Pine):
  - with the offline pack, stories should still start;
  - without it, note how long "Loading recording…" lasts and what follows.

**Layout and privacy (parked or as a passenger)**

- [ ] **L1 · Driver mode:** "End tour" is at the top, and ▶ |◀ ▶| are at the bottom without scrolling, in portrait and landscape. The map can't be dragged or zoomed, and there are no photos or trivia.
- [ ] **L2 · Passenger mode:** the map can be dragged; "Recenter" appears and works; stories keep playing.
- [ ] **P1 · No position saved:** after the trip, the address bar shows no coordinates, and reopening the tour starts at "Waiting for GPS…".
- [ ] **P2 · Offline label:** with Online mode off, the map still works and says "· Offline" ("Route view · map background not enabled" either way, by design).

## After the test

- Fill in the private results form in Drive, using the check IDs.
- Steve posts a summary without locations on GitHub. Mike reviews it and confirms which problems are blocking.
- Blocking problems are fixed in 1B first, each with a regression test. Simple risks have obvious remedies: K1, for example, could be fixed by preparing the audio when "Begin journey" is tapped. **None of these fixes is made before the results are in.**
- Re-test only what changed. 1C-1 waits for Edward's authorization.
