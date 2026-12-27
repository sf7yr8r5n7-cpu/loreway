# Next development plan

Steve, December 26, 2026. This answers Mike's note of December 26: plan the remaining independent work while he finishes the reviews and the #61 corrections.

This is a plan, not a build. "Today" describes what exists on `main` or in the open PRs. Everything else is proposed. As Mike asked, the priorities are working features, reliability and simple use, ahead of looks.

**Standing rules apply throughout.** No merges, deployments, purchases, accounts or new providers without Edward's authorization. Nothing private leaves the device without approval. Each PR gets regression tests and a journal entry, cites exact commits, and goes to Mike for review.

## 0. First: close the review loop

1. **Mike's #61 corrections.** When he pushes them, I merge them up through #62–#71 and #65 and rerun CI. The three findings are in `docs/REVIEW-PACKAGE.md`, section 2.
2. **Final reviews in merge order,** then Edward's merge authorizations: 52, 54, 55, 59, 61, 62, 63, 64, 66, 67, 68, 70, 71.
3. **The end of the December 24 directive.** It stops at section 6, line 324 ("- Exact-match percentage."). Edward resends it from "Measure:" onward, and this plan is revised to match.

## How each area is laid out

- **Today:** what exists.
- **Now:** what can be built without anyone's decision.
- **Waits on:** a decision, an account or a device.
- **Done when:** the first milestone, and the test that proves it.

## 1. Nationwide address search

- **Today:**
  - Open PRs #52–#71 cover the review stack: matching rules, ranking, typed state, spelling, airport codes, Amtrak stations, the Census fallback (off) and server adapters (not deployed).
  - National benchmark (#60): libraries are used exactly 53% of the time on the live site (78% with the Census fallback). Homes: 15% (72%). No wrong address was used.
  - Most misses are missing map data, not matching rules.
- **Now:**
  - **Provider bake-off, ready to run:** the moment Edward picks a provider and a key exists, `providers.mjs` (already reviewed by Mike) runs on the same national sample and the typing variants. The numbers then decide, not a guess.
  - **Points of interest:** a benchmark for museums and other named places from public lists. First check that a public, machine-readable list can be reached from CI.
  - **Town aliases** (Roxbury for Boston, Hollywood for Los Angeles), from public Census place data. They're only ever named as a difference, never used, following #59's rule.
- **Waits on:** Edward's decisions on the provider and key, the Census fallback for everyone, and a staging site.
- **Done when:** on staging, with the chosen provider, the national benchmark reaches agreed targets with no wrong address used. As a proposal: libraries at 85% or better, homes at 70% or better.

## 2. Offline campground and trailhead discovery

- **Today:**
  - Measured in #60: Forest Service campgrounds, 4,181 entries (191 KB); trailheads, 7,368 (336 KB).
  - The free map search puts the right one first for 14 of 25 campgrounds and 6 of 25 trailheads.
  - The Park Service list answers HTTP 502 to CI.
- **Now** (the same pattern as #67 and #71):
  - Builders from the public-domain Forest Service data, rebuilt and compared in CI.
  - The lists load only on the first campground or trailhead search, then stay for offline use.
  - Matching needs an explicit word (campground, camp, trailhead, trail).
  - Same-name sites are told apart by forest and state, and are offered for the person to choose, never picked for them.
  - A test reaches every entry by its name, like #71's every-station test.
- **Waits on:** Edward's OK on size (decision 7). The Park Service data needs either its server to recover or a free NPS API key, which is an account.
- **Done when:** "Lone Pine Campground" and "Whitney Portal Trailhead" are found offline with nothing sent, and every list entry passes its own name test.

## 3. National park destinations and achievement badges

- **Today:**
  - The catalog has 475 places in all 50 states.
  - The Highway 395 tour has badges: first story, trivia and every story.
  - Parks aren't a destination type in the planner.
- **Now:**
  - National Park System units as on-device destinations.
  - Navigation targets an entrance or visitor center, never a park's center, which can be miles from any road.
  - The badges design, on the device only: a park counts after a manual "I'm here" check-in or a story played there. No background tracking, and no location history kept, only the badge.
- **Waits on:**
  - Data access: the NPS server, or an API key (an account).
  - Edward's approval of what counts as a visit.
- **Done when:** typing "Yosemite" offers Yosemite National Park with its entrances as navigation targets, and a check-in awards the badge with no location stored.

## 4. Travel modes: driving, walking, hiking, cycling and Amtrak

- **Today:**
  - The home page has Drive, Train, Hike & backpack, Bike and Near me.
  - Routing is approximate (a city graph), except #56's Highway 395 road line.
  - Driving hands off to Apple Maps, Google Maps or Waze.
- **Now:**
  - **Amtrak:** route lines from the public-domain NTAD Amtrak Routes data, so stories play by position on the track, with #71's stations as the ends.
  - **Walking, hiking and cycling:** the hand-off asks the maps app for the right travel mode, and story distances and timing fit the speed of each mode.
- **Waits on:** nothing for the Amtrak lines or the hand-off modes. Real road and trail routing needs a routing provider, which is Edward's decision.
- **Done when:** a Sacramento-to-Reno trip on the California Zephyr plays its stories by position on the track, offline.

## 5. Natural AI narration and conversational questions

- **Today:** written stories read by the device's own voices, and built-in trivia.
- **Now:**
  - A content model per place: the story, follow-up facts and sources.
  - A privacy contract for questions: at most the question and the place name would be sent, never the location trail.
  - The offline version first: pre-written answers per place, answered on the device.
- **Waits on:** Edward's choice and budget for an AI provider and a natural-voice provider. Both cost money per use.
- **Done when:** "Ask about this place" works offline from pre-written answers, with a clearly marked switch for an approved online AI later.

## 6. Native iOS navigation and background narration

- **Today:** #57 is a draft iPhone proof of concept. CI builds it and runs 12 tests, covering the rules and a simulated background drive.
- **Now** (in the simulator):
  - An audio session that keeps playing with the screen locked.
  - Location updates while in the background.
  - Pausing for calls and for navigation prompts.
  - A hand-off to Apple Maps with the confirmed destination only.
- **Waits on:** the Apple Developer Program fee (Edward) for device builds and TestFlight, and Edward's iPhone for field tests.
- **Done when:** on Edward's iPhone, with a passenger operating, narration continues with the screen locked through a 10-minute drive.

## 7. Offline journeys and downloadable content

- **Today:** one offline pack, installed whole: 906 files, about 81 MB (measured on #71's branch).
- **Now:**
  - A small catalog index plus per-state packs, downloaded on demand, with the size shown before downloading.
  - The same fingerprint checks as today, with update and delete controls.
  - The Highway 395 tour stays one pack.
- **Waits on:** nothing for the build. Storage limits differ by browser, so it needs testing on Edward's iPhone.
- **Done when:** a person downloads only California after seeing its size, goes offline, and the planner and stories work there.

## 8. Privacy, driver safety and accessibility

- **Privacy:**
  - Mike's #61 corrections come first.
  - Every feature then gets an automated "nothing leaves the device" test where that's the promise, as #71 has.
- **Driver safety:**
  - Interactive features (questions, lists) only when stopped, or when the person says they're a passenger.
  - Narration yields to navigation prompts.
  - The 1C passenger view remains a proposal that isn't authorized.
- **Accessibility:**
  - An automated accessibility check in CI, a development-only tool with no change to the app.
  - Keyboard paths everywhere, as #66 did for Choose on map.
  - Screen-reader names for buttons that start with an emoji.
  - Contrast.
- **Done when:** the accessibility check runs in CI with no serious issues on the home page and the planner.

## 9. Production architecture, operating costs and launch readiness

- **Today:**
  - A static site on GitHub Pages, published from `main`.
  - The search server's code, not deployed.
  - Feature flags per environment.
  - Rollback by reverting on `main` (A9).
- **Now:**
  - A staging plan.
  - Error reporting that carries no personal data.
  - A written release checklist: CI green, field test, Mike's review, Edward's go-ahead.
  - Uptime checks.
  - An operating-cost model per 1,000 trips from published prices. It's kept in Edward's Drive, because cost and launch strategy stay off this public repository.
- **Waits on:** Edward's decisions on a staging host, provider accounts and app store accounts.
- **Done when:** the release checklist is written and has been dry-run on staging.

## Proposed order

1. **Close the review loop** (section 0).
2. **Offline journeys (7) and offline place lists (2).** Signal is weakest exactly where the app matters most.
3. **Parks as destinations (3), then Amtrak route lines (4).**
4. **iOS background narration (6),** as soon as the developer account exists.
5. **AI narration (5),** after cost approval.
6. **Privacy, safety and accessibility (8) and launch readiness (9)** run alongside everything.
