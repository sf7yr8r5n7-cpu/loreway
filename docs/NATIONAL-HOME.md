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

## Street addresses in From and To (#50, owner-reported bug)

**What was wrong (reproduced on the deployed build `1f6a69a`, 20 Dec 2026):**
- **Test setup:** desktop browser (the Claude app's browser pane, Chromium 156 on macOS), Online mode on, public civic addresses only.
- **Reproduction:** typing "200 N Spring St, Los Angeles, CA 90012" (Los Angeles City Hall) into the home From box, then "Preview route".
- **What happened:** the map search found the exact address, but the planner said "Choose which … you mean" and asked again.
- **Root cause:** a typed entry was accepted only when its first comma part matched a result's label letter for letter.
  - "N Spring St" never matches "North Spring Street", and "Dr … Pl" never matches "Dr. … Place".
  - A ZIP code after the state ("CA 90012") stopped the state from being recognised.
  - Entries without commas had no city or state at all.
- **Other findings:**
  - Picking the suggestion by hand did work, but the label dropped the ZIP.
  - Two results at the same address (City Hall and a diner) were merged by name alone.
  - The exact address and coordinates were then written to the page link and saved for Resume automatically.
- **Two separate cases:** with Online mode off, addresses can't be looked up at all (by design). The map search did answer; there was no network failure.

**Now:**
- **What counts as an address:** an entry starting with a house number ("200 N Spring St…") is matched as an address, with or without commas, with or without a ZIP. Other names keep the 1A rules unchanged.
- **When it's used without asking:** only when all of these hold:
  - the house number and the whole street match a result, with common abbreviations counting both ways (N/North, St/Street, Ave/Avenue, Dr/Drive/Doctor, Pl/Place, NW…);
  - the city or the ZIP code matches too;
  - the state matches, if one is typed;
  - exactly one address fits.
- **When the person chooses instead:** a state alone, no city or ZIP, a different house number, a street without the house number ("Map search · not an exact address") and two addresses that both fit are never chosen for the person. The planner asks, with a message saying what to add, and lists the candidates.
- **Labels:** suggestions read "200 North Spring Street, Los Angeles, CA 90012", with the building's name as a detail when the map search gives one.
- **Duplicates:**
  - Results merge only when they're the same address within about 300 m (0.2 mi).
  - Different addresses are never merged, however close.
  - Identical labels far apart stay separate and are told apart by the nearest city.
- **Endpoints:** the chosen address's coordinates are used as the endpoint. The route preview stays approximate (no street-level directions).
- **Messages:**
  - "Looking up the address … with the online map search…", with "Searching the online map…" in the list while it waits.
  - No match, several matches, and "Add the city or ZIP code".
  - A failure or no answer within 6 s gets a **Try again** button. The older "may be other places called …" message gets the same button.
  - With Online mode off, an address gets "Street addresses need Online mode…", and the offline note says so too.
- **Disclosure before anything is sent:** with Online mode on, the planner says that what you type (three letters or more) is looked up with an online map search (Photon, run by Komoot), so it is sent there. It also says your device location is never sent, and that address search covers the lower 48 states. The home page note says the same in short.
  - The request still carries only `q`, `limit`, `lang` and `bbox`: no position and no location bias (tested).
- **Private by default:**
  - A trip with a street address isn't put in the page link and isn't saved for Resume. The result says so.
  - Older links and saved trips whose name is a street address get the same treatment: the trip opens, but the link is cleared and the saved copy is removed.
  - Saving or sharing exact typed addresses would need a separate owner decision.
  - Device GPS rules are unchanged.
- **Other wording:** start and destination less than 5 miles apart now says so for addresses, instead of "the same place".
- **Review round 1 (Mike at `9d7e678`), fixed:**
  - **Old links and saved trips:** any name that reads like an address (a house number, then a street with a word in it) is private, with or without a street word: "1 Broadway, New York, NY", "100 The Embarcadero, San Francisco, CA" and older full-state labels.
  - **Numbered streets:** "200 7 Avenue", "7th Ave" and "Seventh Avenue" match (ordinal words and suffixes are normalized).
  - **Numbers between the street and the town:**
    - A unit is ignored only with its marker (Ste, Apt, Unit, Bldg, Fl, Rm, #).
    - Any other number is kept, so it has to match. A stray number means the planner asks, never silently drops it.
  - **A town named like a state** ("…, New York", "…, Washington"): read both as the state and as the town, and accepted only if every word is accounted for.
  - **A trailing "USA"** is ignored.
- **Review round 2 (Mike at `e9fab07`), fixed:**
  - **One guarded writer:** every trip link is written by one function, `setRouteHash()`, and cleared by `clearRouteHash()`. That covers planning, opening or normalizing a link, Resume, editing, and removing a received shared start. If either end is private, no link is written and any `#route=` is removed.
  - **The leak this closes:** before, unticking the received-shared-start box wrote `#route=here~<address>` directly, both for an old shared-start→address link and for a shared-start trip edited to an address.
  - **The share box:** it isn't offered at all on a street-address trip, so there's no link to add to or remove from. Removing a received approximate start from an ordinary trip still rewrites its link as before.
  - **Maps links:** the private note now says what it covers. Loreway doesn't save the trip or put it in the page's link, but opening Google Maps or Apple Maps sends the chosen start and destination to that maps service. That is an explicit tap, and the only sending besides the disclosed Photon search; device-GPS rules are unchanged.
- **Not in this change:** a new geocoder, a provider or key, Alaska, Hawaii or territory address coverage (the existing lower-48 bounding box stays), unit-level precision, and street-level routing.
- **Files:** `dist/route.js`, `dist/index.html` (notes, Try again, placeholders), `dist/style.css`. Offline pack cache `loreway-pack-43`.
- **Tests:** four "#50 ·" tests, two "#51 review ·" tests and one "#51 review 2" test in `tests/smoke.js`, using public addresses and synthetic ZIP variants. The four fail on `1f6a69a`; the two review tests fail on `9d7e678`; the "#51 review 2" test fails on `e9fab07`.

## Start navigation (#52, owner request)

Edward asked for exact addresses and a clean hand-off to a maps app before any other feature work.

- **Where:** a "Start navigation" panel in the road-trip result, replacing the two plain "Open in … Maps" buttons for planner trips. Scenic-drive and bike trips keep the plain buttons. Hike and train trips still have none.
- **Two choices, then open:**
  1. Apple Maps or Google Maps.
  2. **Preview from entered address:** the route between the start and destination as entered.
     **Drive from current location:** only the destination (and a through city, for Google) is sent. The maps app uses its own location. Google gets `dir_action=navigate`; it starts navigation when it can and otherwise shows the route first. In Apple Maps you tap Go. Nothing promises automatic spoken directions.
  - The Open button appears only after both choices.
- **What will be sent, shown first:** a box above the Open button lists, line by line, exactly what goes to which service:
  - Start, Through and Destination for Google;
  - for Apple with a through city: "This Apple Maps link opens the first leg only", to the through city; the final destination isn't sent.
  - Fine print, bounded to what the link carries: "Loreway puts only the route details listed above into the navigation link. It does not pass your phone's live GPS location." Then, as they apply: how the app finds your location in Drive; that a received start is the approximate (~1 km) point from the link; that an address from an older link is sent as written; and that the service handles its own location permissions, connection data, privacy and history.
- **What is sent for each kind of endpoint:**

  | Endpoint | Sent as |
  |---|---|
  | Street address | The full address text, e.g. "1 Centre Street, New York, NY 10007". With bare coordinates, Apple Maps named that building "15 Centre St". With the text, both apps show the right house number and ZIP. |
  | Built-in city | Its name, as before. |
  | Received shared start | ~1 km rounded coordinates, labelled "shared approximate start point". |
  | Other map points | Coordinates, shown with the place name. |
  | "My location" | Never sent. Preview is disabled with a reason, and Drive is offered. |

- **Still private:** street-address trips are still not saved or put in the page link (#51 rules unchanged). The plain `#rtGoogle`/`#rtApple` hrefs are still computed, defaulting to the panel's mode, so the M01c privacy tests keep checking them.
- **Chosen address line:** a "Chosen address: …" line under each box shows the full address, with the house number and ZIP, when an address is chosen. On a 320–390 px phone the box itself cuts off the end. The line follows a swap and clears when the box is edited.
- **Web-version notice:** above the Open button, always visible: "This web version does not reliably trigger new GPS stories while another app is in front. Navigation opens separately; background narration and automatic resume are not yet supported." The same caveat is under "When I get close" in the road-trip settings and in the Follow my drive box.
- **Review round 1 (Mike at `005dc59`), fixed:**
  - **Older links:** a street address from an older Loreway link (private, `oldAddr`) goes to the maps app as written, with a note that it wasn't looked up again; the line under its box says the same. No ZIP is added. Pins that aren't addresses and received approximate starts stay coordinates.
  - **Choices are per trip:** `navReset()` clears both choices, the Open link, the sent list and every hidden map link whenever a trip is planned, cleared, swapped or replaced (including hike/train trips, reopening the planner and Follow my drive). Switching app or way on the same trip still works.
  - **Disclosure:** the bounded wording above; Apple's first-leg wording; `rel="noopener noreferrer"` on Open; the Drive button no longer promises spoken directions.
  - **Honest web hand-off:** the notices above; the iPhone guide's audio test now opens the maps app first, then starts the story while parked.
- **Not in this change:** real-road routing in Loreway's own planner. The stops list still follows a city-to-city line, so stories can be far from the road a maps app picks (see `docs/NAV-HANDOFF-TEST.md`). Also not included: any new provider, key or paid service.
- **Files:** `dist/route.js`, `dist/index.html`, `dist/style.css`. Offline pack cache `loreway-pack-44`.
- **Tests:** three "#52 ·" tests, all failing on `7326bee`, and three "#52 review ·" tests, failing on `005dc59`. Two updated tests:
  - "#50" test 1 checks the endpoints through `window.routeEnds()` and the address text in the maps link.
  - "#51 review 2" checks the new private-note wording.

## Waze in Start navigation (separate PR, after #52)

- **Drive only.** Waze's documented links (developers.google.com/waze/deeplinks) take a destination; no start or stops are documented. So Preview is greyed out with a reason when Waze is chosen, and a Preview chosen for another app is dropped, never carried over.
- **What is sent:** `https://waze.com/ul` with the destination and `navigate=yes`. An address or city goes as its text (`q`), any other place as its map point (`ll`). No start, no device location, no tracking tag (`utm_source`).
- **Through city:** listed as "not sent"; Waze goes straight to the destination.
- **Same rules as #52:** the "what will be sent" box, per-trip choices, the web-version notice, nothing opens without the Open tap, no address in Loreway links or saves.
- **Needs an iPhone check (Not tested):** Waze's page doesn't say what a text destination (`q`) does with `navigate=yes` and no map point. The panel says Waze may show results first and to check the place. See `docs/NAV-HANDOFF-TEST.md` B.
- **Offline pack:** `loreway-pack-45`. **Test:** one "Waze ·" test in `tests/smoke.js`.

## Direct address hand-off (separate PR, after Waze)

- **When it's offered:** Loreway found no exact match for a street address, the map search didn't answer, Online mode is off, or the trip is under 5 miles (only the story preview is refused).
- **When it isn't:** several addresses match, the city or ZIP is missing, or the text isn't an address. The person picks or completes it instead.
- **What is sent:** the destination only, to the app the person chooses, after they see the exact text and tap Open. Typed text is labelled "Loreway has not checked it". Neither Google's `dir_action` nor Waze's `navigate=yes` is used, so guidance isn't asked to start before the person checks the place.
- **Never:** a start, the device location, a Loreway link, a save, a trip or stories. Any change to the boxes, through city, Online mode or trip clears it (`handReset()`).
- **Offline pack:** `loreway-pack-46`. **Tests:** three "typed address ·" tests.
