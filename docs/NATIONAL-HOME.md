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
- **Map-search duplicates (found in CI after the first fix).** With Online mode on, the map search also returns "Denver, Colorado" for "Denver", which made the built-in Denver, CO look ambiguous. Round 1 fixed this by distance alone; round 2 replaces that (below).
- **Wording:** "Show all 56: 50 states, DC and 5 territories"; the road-trip card says "Lower 48 · approximate route". The longer "Show all" label wraps on narrow phones (it overflowed at 320 and 375 px before the wrap fix).

## Review round 2 (Mike at `6d20960`): fixed

- **Distance alone isn't identity.** Two entries are the same place only when:
  - both are towns or cities (a built-in city, or a map result whose type is city, town, village, hamlet or municipality);
  - they are in the same single state (state names and codes compared canonically: CO = Colorado, MO ≠ Kansas);
  - they have the same name;
  - they are within 25 miles of each other.
- **What never merges:**
  - An address never merges with a city.
  - A Loreway place (a historic site or park) never merges with a town.
  - A map result with no type or no state never merges, so the person picks.
  - Two different built-in matches always ask (Portland, OR and Portland, ME).
- **Kansas City:** the built-in Kansas City, MO and the map search's Kansas City, Kansas (about 3 miles away) are different places, so "Kansas City" asks.
- **Same-label results stay separate.** A map result is dropped as a repeat only when it has the same label, the same state, and lies within 2 miles of a listed entry. Two different places with the same label both stay, each with "about N mi from <built-in city>" so they can be told apart. That location note is worked out locally, so nothing is sent anywhere.
- **No resolving before the search answers.** In Online mode, a bare name (no state), or a name the built-in list doesn't have, waits for the map search for exactly that entry before anything is chosen. This applies to the home hand-off, Enter and Plan. Meanwhile the planner says "Checking the online map search for places called “…”…", and no preview or Start button appears.
  - Both boxes search at once, and the waiting action carries on when the reply comes.
  - **No answer:** if the search fails or doesn't answer within 6 s, the person confirms from the list ("The online map search didn’t answer, so there may be other places called “…”. Choose from the list…").
  - **No wait needed:** a state-qualified name with exactly one built-in match (for example "Kansas City, MO") is used at once.
- **Query generation.** Every edit, choice, swap, reset or new hand-off starts a new generation for that box. A reply counts only for the generation it was asked for, and its results are kept with that search. So a late reply to an earlier entry, even of the same text, can't bring choices back. Focusing a box shows its choices again without starting a new search.
- **Online mode off:** there are no map-search requests. Built-in names still resolve.
  - The planner says "Online mode is off, so places are matched only against the built-in cities and Loreway places."
  - The list ends with "Online mode is off: only built-in cities and Loreway places are searched."
- **Editing a planned trip** withdraws its preview, Start button, summary and `#route=` link. The saved trip is unchanged, so "Continue your saved road trip" still opens it.
- No new service, no device location, and no privacy-policy change.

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
9. Review 2, identity: "Denver, Colorado" as a city is Denver, CO. A non-city or untyped "Denver" asks. Two "Columbus, Ohio" results about 100 miles apart both stay, told apart, and ask. Three Springfields and two built-in Portlands ask. A single map-only "Bishop, California" is used.
10. Review 2, "Kansas City": the hand-off, Enter and Plan show "Checking…" while the reply is late, choose nothing and show no preview. After the reply they ask, with Kansas City, Kansas listed. A failed search, or one with no answer in 6 s, asks the person to confirm.
11. Review 2, generations and full names:
    - A late reply to an earlier entry of the same text is ignored, and the current reply decides.
    - Choosing "Kansas City, Kansas" plans to it.
    - "Kansas City, MO" plans at once while its search is still running.
    - "Kansas City, Kansas" plans after its reply.
12. Review 2, Online mode off and editing:
    - With Online mode off there are no map-search requests. "Kansas City" plans to Kansas City, MO with the scope note shown, and Springfield still asks.
    - Editing a planned trip withdraws its preview and Start button, and Resume still opens the saved trip.

Every test now answers the online map search with "no results" unless the test supplies its own rows or a delay. So no result depends on whether the machine can reach the real service: GitHub's runners can, and this workspace can't. Requests still count in the outside-request checks.

Tests 6–8 fail on `1849db3`, and tests 9–12 fail on `6d20960`.

Round-2 breakages caught:
- state or type ignored;
- an untyped result counted as a city;
- no waiting for the search;
- replies matched by text instead of generation;
- same labels always merged;
- the old preview kept after an edit;
- a qualified built-in name made to wait;
- a failed search resolved from built-ins;
- no 6 s limit;
- the scope note never shown;
- built-in matches merged.

Two single edits are blocked by a second safeguard, so the tests can't see them alone:
- Dropping only the generation check changes nothing, because each search keeps its own results. Removing both is caught.
- Dropping only the early "two built-in matches" return changes nothing, because built-ins are also grouped separately. Removing both is caught. Deliberate breakages were caught by these tests (Plan taking the first suggestion, a kept stopover/detour, an old link left in place, a late Near me reply). The one change they can't see is skipping the planner's restore on a new trip, because the new-trip reset already gives the same result.
