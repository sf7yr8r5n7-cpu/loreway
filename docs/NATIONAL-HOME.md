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
- Offline pack: cache `loreway-pack-41`, with `home.js` added.

## Tests

`tests/smoke.js` has 5 "M02 · 1A home" tests, and the "every main screen" test now uses the new header:
1. The three-item navigation opens real screens, and the California tours are still on Explore.
2. The state list: real counts for all 56 rows, search, the zero-result message, 44 px rows; California opens with its tours, Texas without them.
3. From/To: home → planner → route preview → role → start, plus ambiguous names, empty and half-filled boxes, swap, and no location request before the tap.
4. Resume only for a real saved trip; hero numbers from the catalog.
5. At 320, 375, 390, 768 and 1440 px: no overflow, new controls at least 44 px, map overview only from 600 px, and no outside requests with Online mode off.
