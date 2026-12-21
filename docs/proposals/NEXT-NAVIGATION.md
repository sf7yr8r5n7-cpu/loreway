# Next development proposal: navigation and narration

Prepared by Steve on December 21, 2026, for Mike's review and Edward's decision, following Edward's request and Mike's scope recommendation on #52.

**Docs only. Nothing here is authorized or started.** No paid service, new provider or key is added. Each item below would be its own pull request, reviewed by Mike and merged only with Edward's authorization.

## Where things stand

- **#51, live:** exact street addresses in From and To, private by default.
- **#52, in review:** a standalone web hand-off to Apple Maps or Google Maps that shows what will be sent.
  - The maps app can't send its route or live position back to Loreway.
  - This web version can't reliably start new GPS stories or resume narration while another app is in front or the phone is locked.
- **Planner route:** Loreway draws it city to city. For Los Angeles → New York, 32 of 61 listed stories were more than 25 mi from the road the maps apps chose. The apps' own choice changed with traffic during one evening (I-80, then I-40).
- **Highway 395:** Owens Lake is about 3.5 mi from the highway, outside its 3-mile trigger. That's a desktop measurement; the iPhone field test has to confirm it.

## Proposed order

### 1. Native iOS proof of concept: background narration and GPS (first priority)

**Goal:** show on Edward's iPhone that Loreway can tell stories by location while Apple Maps, Google Maps or Waze navigates, with the screen locked and nobody touching the phone. The web version can't do this reliably; a native app is the way to find out what can.

**Scope:** a small test app, not an App Store release.
- **Follow my drive, route-agnostic:** the nearest story plays by GPS, whatever road the maps app picks.
- **Location (Core Location):** background location updates only while a trip is active. Location stays on the phone.
- **Audio (AVAudioSession):** stories are set up as spoken audio, so navigation prompts interrupt or lower them and the story resumes by itself afterwards.
- **Content:** the existing Highway 395 stories and recordings, bundled for offline use.

**Test matrix:** Apple Maps, Google Maps and Waze, each with Loreway in front, the maps app in front, and the screen locked. Record:
- whether every prompt was audible;
- interruptions and automatic resume;
- new triggers, and any missed or silently skipped stories;
- battery use.

**Acceptance criteria (draft, for Mike):**
- Every cell of the matrix passes all of the following:
  - a story starts soon after entering its trigger area (the time limit to be set with Mike);
  - no story plays over a navigation prompt;
  - the story resumes by itself after each prompt;
  - no story is missed or skipped without a record;
  - no location leaves the phone;
  - the driver never touches it.

**Needs Edward's approval:** the Apple Developer Program, 99 USD a year, for TestFlight and installs that don't expire. A free Apple account can install a test build on Edward's iPhone from Xcode on his Mac, but such a build stops opening after about a week and has to be reinstalled.

**Not included:** App Store release, accounts, analytics, CarPlay.

### 2. Waze as a third hand-off choice (small web change)

- **Drive only:** Waze's documented deep links (`https://waze.com/ul` with `q=` address text or `ll=` coordinates, and `navigate=yes`) don't take a start point. So Waze gets Drive from current location only; there's no "preview from entered address".
- **Same rules as #52:** the "what will be sent" box, per-trip choices and the web-version notice. No address in Loreway links or saves, and nothing opens without the Open tap.
- **Privacy:** Mike's #52 rule applies to Waze too: the explicit, purpose-limited hand-off only.

### 3. User-confirmed address hand-off when Loreway's address search fails

- **When:** the address search finds no exact match or is unavailable, or the trip is under 5 miles (too short for a Loreway road trip).
- **What:** Loreway offers to open the address **as typed** in Apple Maps, Google Maps or Waze. It shows exactly the text that will be sent and needs an explicit tap.
- **Limits:**
  - No Loreway trip or stories are planned, because Loreway has no coordinates for it.
  - Nothing is saved or linked, and nothing opens by itself.

### 4. Real-road route previews

A hand-off can't return the maps app's route, so Loreway needs its own road line to preview which stories are on the way. Options:

- **a) Verified bundled corridors (pilot):** road lines for a few main routes, starting with Highway 395 and then one cross-country route.
  - Computed once from open road data and shipped in the offline pack.
  - Checked against Apple Maps and Google Maps, with map-data attribution.
  - No provider at trip time.
- **b) A road-route service at trip time:** wider coverage, but it sends the start and destination to another provider and may need a key or cost money. **Only with Edward's approval**, with the same disclosure as the address search.
- **Meanwhile, a small text change:** label today's city-to-city plans as approximate in the planner. Needs authorization.
- **No blanket widening of corridors.**

Even a real road line won't always match the maps app's choice, so in the car Follow my drive (by GPS, item 1) remains the reliable way to hear stories.

### 5. Roadside trigger points for missed Highway 395 stops

- **When:** only after the iPhone field test proves a stop is missed. Owens Lake (about 3.5 mi) is the candidate; the optional Laws stop (about 3.8 mi) is another.
- **What:** a separate trigger point on the highway for that story. The landmark keeps its real location on the map and in the text; only the trigger point is new.

## Decisions for Edward

1. Approve this order: the native proof of concept first, with Waze and the address fallback as small web changes alongside?
2. Approve the Apple Developer Program (99 USD a year) when the proof of concept needs it?
3. Route previews: bundled corridors only, or may a road-route service also be evaluated (with no cost commitment)?
4. Label today's plans as approximate now?

## Unchanged

- #52 waits for Mike's approval and Edward's merge authorization.
- #40 and #47 stay unmerged; #49 stays a draft until its media sources are checked; no 1C-1 work.
