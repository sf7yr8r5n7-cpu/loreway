# Highway 395 live journey: iPhone field-test checklist

This checklist is for real-world testing of the journey map pilot (M02 · 1B; `docs/LIVE-MAP-PILOT.md`) on an iPhone.

- **Safety:**
  - Do every check **while parked**, or as a **passenger** with someone else driving.
  - The driver must never look at or touch the phone while moving.
  - Loreway is not navigation and not an emergency tool.
- **What the results are for:** they decide whether the pilot thresholds hold up before any wider release: 45 s maximum fix age, 8 mi off-corridor distance and 2 m/s for the heading cone.

## Before you go

- [ ] **Your setup:** note the iPhone model, iOS version, browser (Safari), date, weather and whether the phone is in a mount.
- [ ] **The link:** open the live site at `?tour=395` (Highway 395 tour). Optional: save the offline pack once, on Wi-Fi.
- [ ] **Location:** Settings → Privacy & Security → Location Services is on. Safari Websites should be set to "Ask" or "While Using the App", with **Precise Location** on.
- [ ] **Battery:** charge to 100%, or note the starting %. Note whether Low Power Mode is on (it can slow location updates).
- [ ] **Sound:** volume up, ring/silent switch noted, Bluetooth/CarPlay audio noted (CarPlay isn't supported; audio simply plays through the phone or a connected speaker).
- [ ] **Screen:** set Display & Brightness → Auto-Lock to "Never" for the test, or note your setting. The page can't keep the screen awake by itself.

## Start here: parked, simulated (no GPS needed)

Do this first, parked, before any GPS test. It checks both narration paths without using your location.

- [ ] **Recording path:** Settings → Voice "Automatic · …" (the default). Start the Highway 395 tour with "Play in order". The status should say "Playing recording". Pause, wait, resume, and skip to the next story once.
- [ ] **Device-voice path:** pick a device voice in Settings, start "Play in order" again, and repeat pause, resume and skip. Note whether the device voice spoke or the app switched to the recording.
- [ ] **Offline:** with Online mode off (and, if the offline pack is saved, in Airplane Mode), play one story each way. Note whether it plays, or whether the screen says plainly that audio is unavailable.

Then test GPS as a passenger (sections 1–8). Results from this parked check are enough to tell whether narration works on your iPhone, even before a drive.

## Simulated vs real: make sure you always know which one you're in

- [ ] **Simulated:** choose "Play in order" and start. The map chip says **"Simulated drive · not your location"** and the marker says **SIM**. No location prompt appears.
- [ ] **Real:** end, then choose "Play near me · GPS" and start. Safari asks for location; after you allow it the chip says **"● Live GPS · ±N m"** and the dot is blue.
- [ ] **Never mixed:** at no point does a simulated drive say "Live", or a real one say "Simulated".

## 1. GPS accuracy (parked, then as a passenger)

- [ ] **First fix:** before the first fix you see "Waiting for GPS…" and no dot. Note how many seconds the first fix takes.
- [ ] **Accuracy:** the "±N m" value on the chip. Note typical values at a standstill and while moving.
- [ ] **Where the dot sits:** it should be roughly where you are. Note any offset (the corridor line is straight between stops, so the road won't sit exactly on it).
- [ ] **Heading cone:** it appears only while moving (above about 4–5 mph) and points the right way. When you stop, it's a plain dot.

## 2. Signal loss and recovery

- [ ] **Weak signal:** go where GPS is weak (a parking garage, a building, dense tree cover).
  - Expected: "Weak GPS signal", "Searching for GPS signal…" or "Waiting for a fresh location". The dot turns **grey**, with no accuracy circle and no distance.
  - The top pill and the map chip say the same thing.
- [ ] **No fix for a while:** stay there for over a minute. Expected: "Last known position · N min ago". It never says live.
- [ ] **Recovery:** come back out. It returns to "● Live GPS" with a blue dot. Note how long recovery takes.
- [ ] **No false starts:** no story starts while the signal is weak or old. Note any story that started at the wrong place.

## 3. Narration

- [ ] **Triggering:** a story starts by itself near each stop (within about 3 miles; Cerro Gordo about 15). Note the stop number and roughly where it started.
- [ ] **Never twice:** no story plays twice in one trip, and two never play over each other.
- [ ] **Pause holds:** pause, then drive past the next stop as a passenger. The story stays paused. ▶ continues mid-story, then the waiting story plays.
- [ ] **Voice:** note which voice played (device voice or backup recording) and any gaps or cut-offs.
- [ ] **Which narration plays:** on iPhone, with Settings → Voice set to "Automatic · …" (the default), the app should play the **recording**; the status says "Playing recording". Then pick a device voice in Settings, start a story, and note whether the **device voice** starts. If it doesn't start within a few seconds, the app should switch to the recording. Note what you saw both ways.
- [ ] **Pause and resume:** pause mid-story and resume, with the recording and then the device voice. Note whether it resumes where it stopped, or near it, without the story starting over or two voices overlapping.
- [ ] **When audio fails:** with Online mode off (and again in Airplane Mode, if the offline pack is saved), start a story. Note whether narration plays from the pack, or whether the screen says plainly that audio is unavailable ("Audio unavailable · Retry recording") instead of looking as if it's playing.
- [ ] **Quick highlights:** in Settings, set Story detail to "Quick highlights" and play one story. Note whether it plays, then set it back to "Full story".

## 4. Route progress

- [ ] **Next story:** the line updates in order with a **straight-line** distance, e.g. "4.8 mi straight-line". It never shows a road distance or an arrival time.
- [ ] **Done stops:** stops you've reached turn pale, and the solid line grows only between stories reached on this trip.
- [ ] **Northbound:** "Northbound: Los Angeles → Bishop" is shown. Driving south isn't supported by the story order; note what happens if you try.
- [ ] **Off the corridor:** leave the corridor by more than about 8 miles (for example toward Death Valley). Expected: "Outside the planned corridor". The dot stays at your real position, and the next story is "unavailable"/"unknown", never "No more stories".
- [ ] **End:** at the end (Bishop, or the optional Laws museum) it says "No more stories ahead on this route."

## 5. Screen orientation and layout (parked or passenger)

- [ ] **Driver mode, portrait:** "End tour" is at the top, and ▶ |◀ ▶| are in a bar at the bottom without scrolling. The map can't be dragged or zoomed, and there are no photos or trivia.
- [ ] **Driver mode, landscape:** rotate the phone. The same controls are still visible and nothing overlaps the notch or home bar.
- [ ] **Passenger mode:** drag the map to look around. "Recenter" appears and brings you back. Stories keep playing as you reach each place.
- [ ] **Screenshots:** take a screenshot of anything that looks cut off or overlapping.

## 6. Battery

- [ ] **A timed session:** run a 30-minute live session with the screen on. Note the battery % at the start and end, and whether the phone was charging.
- [ ] **Battery screen:** afterwards, check Settings → Battery for Safari's share.
- [ ] **Heat:** note whether the phone got warm.

## 7. Background operation (honest limits of a web page)

- [ ] **Lock the screen** for about a minute, then unlock. Expected: Loreway says GPS was paused while in the background, and the map shows "Last known position" until a fresh fix arrives.
- [ ] **Another app:** switch to another app (for example Apple Maps) for a minute and come back. Same as above. Stories passed meanwhile may have been missed: that's a known web-page limit, not a bug.
- [ ] **Audio:** note whether audio kept playing while locked. iPhone may stop it.

## 8. Privacy and offline (spot checks)

- [ ] **No position saved:** after a trip, the address bar shows no coordinates, and reopening the tour starts again at "Waiting for GPS…".
- [ ] **Offline:** with Online mode off in Settings, the map still works and says "· Offline". There's no map background either way ("Route view · map background not enabled"), by design.

## Recording results

For each section, write: pass / problem, plus what you saw, where (nearest town), the time, and a screenshot if useful. The narration results decide when the passenger story view (1C) can start being built: it waits for these notes. Send the notes to Steve, or paste them into a GitHub issue titled "Field test 395 · <date>". Don't include your exact home address or coordinates, and leave out screenshots that show where you are (the map position, street signs) from anything posted publicly. Test only while parked or as a passenger, never by looking at the phone while driving.
