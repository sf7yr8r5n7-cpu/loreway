# Nationwide home (M02 · 1A)

This is the Explore page and header as built from the approved design in draft PR #40 (`docs/design/m02-1a-1b/README.md`) and Mike's 1A conditions.

## What changed

- **Header:** the top navigation is **Explore · My journeys · Passport**. The California tab is gone.
- **California** is now a state choice:
  - It appears in "Explore by state" with "34 places · 3 guided tours".
  - Choosing it opens the United States guide filtered to California, with the three guided journeys (California, Highway 395, High Sierra) at the top.
  - The guided-tour cards stay on Explore under "Guided tours · California".
  - The chapter list still opens from each tour.
- **My journeys** keeps tour progress, badges and trivia points.
- **Passport** is a new screen. It holds what was already there: trip stamps, trip photo albums and the hidden-find keepsakes, moved from My journeys. Nothing new is invented, and everything stays on the device.
- **Plan a journey** (From / To):
  - The two boxes are edited independently, and a swap button swaps them.
  - "Preview route" hands over to the existing road-trip planner. A name is picked automatically only when it's unambiguous (one match, or an exact name). Otherwise the planner shows its suggestions and focuses that box.
  - Empty boxes get a plain message. If only one is filled, the planner focuses the other.
  - "Use my location" asks the browser only after the tap, through the planner's existing location code (same privacy rules as before).
  - Unknown, invalid or out-of-area routes use the planner's existing messages.
- **Continue your saved road trip** appears only when a road trip is really saved on the device. It shows its start and end (never a "My location" start) and opens it.
- **Explore by state:**
  - A searchable list of all 50 states, DC and 5 territories (56 rows, 48 px each) with **counts computed from the catalog**. A place that spans states is listed in each; the national total counts it once.
  - By default it shows the six states with the most places (California always included), with "Show all 56 states and territories".
  - Searching filters the list, and Enter opens the first match. No match gets a message.
  - A state with no places would say "No places yet" (none today).
- **Map overview:** on screens 600 px and wider, a tile overview (one square per state, shaded by count) sits above the list. It's an extra way to choose, mouse and touch only; the list is the accessible route, so tiles are out of the tab order and hidden from screen readers.
- **Hero:**
  - The numbers come from the catalog (475 places, 50 states + DC).
  - The redundant "4 ways to travel" stat is gone; the travel-mode cards already show the modes.
  - Photography, colour-coded travel modes, popular trips, "Explore the United States" and "Plan your own road trip" are unchanged.

## Review round 1 (Mike at `1849db3`): fixed

- **Ambiguous or partial names are never guessed.**
  - The planner resolves a typed box only when its name is exact and unique ("Denver" → Denver, CO). Otherwise ("Springfield", "Chica") it shows the choices, says "Choose which “Springfield” you mean…", and keeps focus in that box. This holds for the home hand-off, Enter and Plan, for both start and destination.
  - Choosing a suggestion plans the trip. Focus returning to the box keeps the choices open.
  - An unknown name says "No place called “…” was found."
- **A new From/To is a new trip; Resume is separate.**
  - The home hand-off doesn't restore the last link or saved trip. It resets the optional stopover and detour to their defaults (none, 50 miles), cancels pending searches and location requests, removes an old `#route=` link from the address bar and clears the old summary.
  - The saved trip is unchanged until a new route is actually planned, so "Continue your saved road trip" still opens exactly that trip (`routeResume()` ignores whatever link is in the address bar).
  - A shared-start link isn't brought back.
- **Choosing a state wins over Near me.**
  - Each Near me request has a token. Choosing a state (from Explore or the guide's menu) switches Near me off.
  - Typing a search or leaving the guide cancels a request still waiting, so a late location reply or error is ignored instead of replacing the chosen state. The button resets.
  - No extra location request.
- **Map-search duplicates (found in CI after the first fix).** With Online mode on, the map search also returns "Denver, Colorado" for "Denver", which made the built-in Denver, CO look ambiguous. A map result within 25 miles of the single built-in match is now the same place; built-in matches are always distinct, and a same-named place farther away still asks. A name only the map search knows is used when there is exactly one result.
- **Wording:** "Show all 56: 50 states, DC and 5 territories"; the road-trip card says "Lower 48 · approximate route". The longer "Show all" label wraps on narrow phones (it overflowed at 320 and 375 px before the wrap fix).

## Not changed

- **Legacy links:** `?place=…`, `#route=…`, `#mode=…`, `#trip=…`, `?tour=395#listen-0` and `?tour=ca#journey` work as before (tested).
- **Saved data:** journeys, trivia, trip albums, settings and the offline pack.
- **Network and services:** no new external service or request. With Online mode off, using the state list and planner contacts no outside host (tested).
- **Location privacy:** location is never requested on page load or while typing.

## Files

- `dist/home.js` (new): state list, counts, map overview, planner hand-off, resume, hero numbers.
- `dist/index.html`: header, home sections, Passport screen.
- `dist/america.js`: `openState(code)`, the California journeys block and the state name in the count.
- `dist/route.js`: `routeFromHome()` and `routeSavedLabel()`.
- `dist/app.js`: album cleanup when leaving Passport.
- `dist/style.css`: new section styles, and 44 px header navigation buttons.
- Offline pack: cache `loreway-pack-42` (after integrating #42), with `home.js` added.

## Tests

`tests/smoke.js` has 5 "M02 · 1A home" tests and 4 "M02 · 1A review" tests, and the "every main screen" test now uses the new header:
1. The three-item navigation opens real screens, and the California tours are still on Explore.
2. The state list: real counts for all 56 rows, search, the zero-result message, 44 px rows; California opens with its tours, Texas without them.
3. From/To: home → planner → route preview → role → start, plus ambiguous names, empty and half-filled boxes, swap, and no location request before the tap.
4. Resume only for a real saved trip; hero numbers from the catalog.
5. At 320, 375, 390, 768 and 1440 px: no overflow, new controls at least 44 px, map overview only from 600 px, and no outside requests with Online mode off.
6. Review: no guessing between places (both boxes; hand-off, Enter and Plan; a chosen suggestion plans).
7. Review: new trip vs Resume. Covers a saved Los Angeles → New York trip via Albuquerque at 100 miles, a half-filled new entry, Resume, a full new trip with default options, and a shared-start link not brought back, with no location request.
8. Review: state choice vs Near me, with late answer, late refusal and a finished Near me, with Online mode off.
9. Review, Online mode: a map-search result for the same place ("Denver, Colorado") keeps "Denver" unambiguous; "Denver, Pennsylvania" or three Springfields still ask; a single map result ("Bishop, California") is used.

The planner tests answer the online map search themselves (empty, or the rows above), so they give the same result whether or not the machine can reach it. GitHub's runners can reach it, and the real results made the destination list cover the Plan button in test 6.

Tests 6–8 fail on `1849db3`. Test 9 fails on `f755df5`, where any second exact match made a name ambiguous; four deliberate breakages of the new rule were all caught (old rule, no distance check, map-only names never used, a 3,000-mile limit). Deliberate breakages were caught by these tests (Plan taking the first suggestion, a kept stopover/detour, an old link left in place, a late Near me reply). The one change they can't see is skipping the planner's restore on a new trip, because the new-trip reset already gives the same result.
