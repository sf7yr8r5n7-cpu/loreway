# Native iOS proof of concept (from #53)

A small test app, not a product and not an App Store build. It answers one question: **can Loreway start stories by location and speak them while Apple Maps, Google Maps or Waze is navigating, with the phone locked and nobody touching it?** The website is unchanged.

- **Content:** the 14 Highway 395 stories and recordings the website already has. The app takes them from `dist/`; nothing is copied or rebuilt.
- **Rules:** the same as the website's tour: each story once per trip, one at a time, a person's pause always wins, and readings that are old (45 s), inaccurate (1 km) or invalid never start a story.

## Feasibility without paying anything

| Question | Finding |
|---|---|
| Edward's Mac | Apple Silicon MacBook Air. **Xcode isn't installed.** It's free from the App Store, but large. |
| Building and testing | GitHub's standard Mac runner, free while this repository is public. No signing, no Apple account. |
| Installing on Edward's iPhone | Free with his own Apple account in Xcode ("Personal Team"). The app stops opening after about 7 days and must be installed again. |
| Paid Apple Developer Program | **Not needed for this test.** Needed for TestFlight or the App Store. |
| Minimum iOS | 17.0 (`CLBackgroundActivitySession`) |
| Permission | "While Using the App" only. "Always" is never requested. |
| Rights to the recordings | **Unknown.** The repository doesn't record which voice service made them or its terms. Settle this before giving the app to anyone else. |

## The main risk: starting a story from the background

Apple's `.spokenAudio` mode is meant to pause for another app's spoken prompt. But iOS can refuse to start sound that doesn't mix with other apps when the app isn't on screen. That is exactly the first-story case. So the app has three setups to compare, one per run:

| Setup | Session | Expected strength | Open question |
|---|---|---|---|
| A | playback, spoken audio | Pauses for directions | Can it start with Maps in front? |
| B | playback, spoken audio, mixes | Can start from the background | Does it pause for directions? |
| C | playback, voice prompt, lowers others | Can start from the background | Does a direction overlap the story? |

**If none passes,** automatic narration alongside a separate maps app isn't reliable on iOS, and Edward should know before spending more.

Loreway can't see the maps app's route or when it's about to speak. It only learns of an interruption when iOS reports one.

## Privacy and safety

- Location is used only between Start and Stop, is compared on the phone, and is never stored, logged or sent. iOS shows its location indicator. The app has no network code, analytics or account.
- The log is on screen only and is gone when the app closes: story IDs, times, app in front, background or locked, and the kind of sound output. No position, route or device name.
- If Bluetooth or a cable disconnects, the story pauses instead of jumping to the loudspeaker.
- Set up while parked. During a trip there's one status line, Pause and Stop. A passenger runs the tests; the driver never touches the phone.

## What automated tests cover

- **Rules** (`Tests/`): once per trip, no overlap, bad readings, interruption and automatic resume, nothing starting during a direction, a person's pause, Stop, failures, and all 14 recordings opening.
- **Simulated drive** (`ios/tools/simulator_drive.sh`): passes Manzanar's two stops with Maps in front, for each setup.
- **They can't show** real sound mixing, a spoken direction, a locked phone, Bluetooth, GPS quality or battery use. A simulator pass is not a pass below.

## iPhone test matrix: everything here is Not tested

**Install:** install Xcode, open `ios/LorewayPoC/LorewayPoC.xcodeproj`, sign in with your Apple account under Signing & Capabilities, change the bundle identifier if Xcode asks, connect the iPhone and press Run.

**Part 1, parked.** Start guidance in the maps app, tap Start trip in this app, then "Practice story in 30 seconds", and switch or lock the phone before it comes due. Practice stories don't need you to be near Highway 395.

| Check | Apple Maps | Google Maps | Waze |
|---|---|---|---|
| First story starts with the maps app in front | Not tested | Not tested | Not tested |
| First story starts with the phone locked | Not tested | Not tested | Not tested |

Also parked, once each: a phone call, Siri, denying location, Bluetooth connecting and disconnecting mid-story, and Stop during a story.

**Part 2, passenger on a short drive with guidance running.**

| Check | Apple Maps | Google Maps | Waze |
|---|---|---|---|
| Direction in mid-sentence: fully audible | Not tested | Not tested | Not tested |
| Direction between stories: fully audible | Not tested | Not tested | Not tested |
| Story resumes by itself, no tap | Not tested | Not tested | Not tested |
| Same through car Bluetooth | Not tested | Not tested | Not tested |

**Part 3, passenger on Highway 395:** real GPS triggers with the maps app in front and with the phone locked.

Run setup A first. Move to B, then C, only if A fails. Mark anything you couldn't exercise **Not tested**, never pass.

**Pass (Mike's #53 terms):**
- a story starts within 10 s of the qualifying reading when nothing else is speaking (the log's "after N s");
- every direction is audible;
- resume needs no tap ("NEEDS A TAP" in the log is a fail);
- nothing is lost without a "MISSED" or "FAILED" line;
- Stop ends sound and location at once.
