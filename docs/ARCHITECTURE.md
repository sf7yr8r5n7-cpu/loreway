# Loreway architecture: where it stands and the decisions behind it

Written December 24, 2026, for Edward's full-build directive (section 5). Short on purpose: each decision says what, why, and what would change it.

## 1. What Loreway is today

- **A static web app** in `dist/`, served by GitHub Pages from `main`:
  - plain scripts, no build step;
  - Leaflet maps;
  - an offline pack with its own service worker and manifest (`sw.js`, `pack.json`).
- **Content ships as data files:** about 475 places, stories, trivia, photo credits and Highway 395 recordings.
- **Tests:**
  - a Playwright smoke suite run twice (double-click mode, and localhost with the offline pack);
  - data checks;
  - tool tests.
  - All run on GitHub Actions for every branch.
- **Native code:** only the iPhone proof of concept in `ios/` (#57, draft).

## 2. Can it carry the long-term product?

| Need | Today's web app | What it takes |
|---|---|---|
| Explore, stories, trivia, photos, education | Yes | Keep building on it |
| Offline downloads | Yes (offline pack) | Per-journey packs later |
| Plan a trip, compare routes, hand off to a maps app | Yes (#52, #54, #55) | Real road lines (#56 pilot, a road-route service is a decision) |
| Exact addresses nationwide | Partly: one free service | A paid provider behind a server (search server in `server/search-proxy`), or Census as a free fallback |
| Stories by GPS with another app in front or the screen locked | **No** (browser limits on iPhone) | A native app (#57 proof of concept first) |
| Accounts, sync across devices, achievements in the cloud, payments | No | A backend and providers: decisions |
| Conversational AI guide | No | A model provider, a server and a privacy design: decisions |

## 3. Decisions

**A1. Keep the web app as the core; no framework change now.**
- **Why:** it works, it's tested, and it runs offline; a rewrite would stop progress and risk regressions.
- **What would change it:** a need the plain-script structure can't meet. One example is shared code with the native apps beyond data files.

**A2. A native iPhone app for driving; Android after the iPhone proves the model.**
- **iPhone stack:** Swift with Core Location and AVAudioSession, as in #57, because background GPS and spoken audio beside navigation are native-only on iPhone.
- **Shared content:** the native app reuses the same content files.
- **Android:** later, in Kotlin with the same content.
- **Why not React Native or Capacitor:** the hard parts (background location, audio focus) would still be native code.

**A3. Providers behind interfaces.** Each outside service sits behind one small interface, so a vendor can be swapped:
- **Address search:** `dist/search.js` (Photon, Census, Loreway's search server).
- **Base maps:** `lwBaseTiles`.
- **Navigation hand-off:** `navEnd`/`mapsLinks` (Apple, Google, Waze).
- **Road lines:** the #56 pilot.
- **Narration:** device voice or recordings.

**A4. One configuration, four environments.** `dist/config.js` tells the environment from the address alone: local (double-click, localhost), test (`?env=test`, local only), staging (a host or path marked staging) and production. Feature flags have defaults per environment. A URL may turn off a feature anywhere, but only a local/test page can opt into an unapproved provider or private-place saving. **Production and staging ignore URL attempts to turn these on.** Provider adapters also refuse disabled searches and recognizable coordinate input.

**A5. No secrets in the page or the repository.**
- **Keys:** a paid provider's key lives only in a small server (`server/search-proxy`, platform-neutral, not deployed). The page holds that server's address, never the key.
- **CI:** keys live in protected GitHub environments that only Edward fills.

**A6. Errors and logs stay on the device.** `dist/log.js` keeps the last 200 messages in memory. It also catches every uncaught error and rejected promise, and never records typed text, addresses or positions. Analytics, if Edward wants them, would be a separate, consented decision.

**A7. Versioned data.**
- Saved data on the device carries a version (`lorewayPlaces` v1).
- Offline packs carry their build (`loreway-pack-N`) and refuse a mix of builds.
- New fields are added without breaking old ones; an unreadable value is dropped, never guessed.

**A8. Privacy by default.**
- Device GPS fixes are not sent to search providers; online map tiles can reveal the viewed area.
- Street addresses, map points and typed coordinates are private: never put in links, never saved for Resume, and cannot be saved as a place unless the separate privatePlaces flag is explicitly enabled for local testing. Recognizable coordinate prefixes are never searched online (including incomplete or invalid pairs, Plan, Retry and the home hand-off).
- Before anything is typed, the notice above the boxes names every service that will receive it.

**A9. Releases and rollback.**
- **Release:** merging to `main` publishes the site, so a merge needs Edward's authorization.
- **Rollback:**
  1. Revert the merge commit (`git revert -m 1 <merge>`) on a branch.
  2. Let CI pass.
  3. Merge with Edward's authorization.
  - Pages republishes in minutes.
- **Offline users:** a saved offline pack keeps the last complete version working until a new pack is saved.
- **Recovery:** Edward's Google Drive (Loreway › Backups) keeps two zips of code and stories, each with its SHA-256 and a version-history entry: the latest approved build and the previous stable one (decision of 2026-12-18 in `notes/decisions.md`). GitHub stays the source of truth.

**A10. Staging is a decision.** GitHub Pages serves one site per repository, so a branch can't be tried on an iPhone before it's merged. Options are in the decision list: a protected preview host, a second repository, or Pages environments.

**A11. The suggestion list's order follows what was typed; nothing else changes (#62, #63).**
- **Typed street address:** word-for-word matches come first (sure positions before estimated ones), then near misses with one named difference, then the rest in their existing order.
- **Typed state:** for a place name with a state ("Springfield, IL"), the map results in that state come first. Loreway's own places stay on top.
- **Why:** the service's order is not the person's intent. Changing only the order never hides or chooses anything, so it is safe to reverse.

**A12. Corners are not looked up (#63).** No service Loreway uses answers intersections; Photon answers with one of the streets. The list says so and offers Choose on map, rather than letting a street stand in for a corner. Revisit if a provider with intersection search is approved.

**A13. Matching equivalences come from measured misses, and the evaluator learns them at the same time (#64, #60).**
- **Adopted:**
  - Every kind of apostrophe counts as one apostrophe (approved by Mike, Dec 26).
  - A town's leading "The" is set aside **only when a typed ZIP code matches** the map's ("650 W 235th St, Bronx, NY 10463" is The Bronx). Without a ZIP code, the town must match word for word, article included. This follows Mike's answer on Dec 26: treat the article conservatively rather than assuming every town name is equivalent. It was unconditional at `5d77ba0`.
- **Not adopted:**
  - Naming the same direction on the other side of the name ("N 5th Av" for "5th Avenue North") as a difference. #59's review ruled that a difference in two direction slots is never named, and Mike confirmed on Dec 26: never equate directions in different positions automatically.
  - A missing map ZIP code: it would let an unconfirmed ZIP count as a match.
  - Town aliases such as Roxbury for Boston: they need data.
- **The evaluator** (`tools/address-eval/grade.mjs`) gets each equivalence the site gets, so a correct use is never scored as wrong. A different town still scores as different.
- **What the sweep showed:** most misses are missing map data (92 of 114 library misses), not matching rules.

**A14. One slip of the keyboard is named, never chosen (#70).**
- **What counts:** one typed word of five letters or more that is one letter away from one of the map entry's street or town words (a letter changed, added or dropped, or two neighbours swapped), when correcting that word makes the whole address fit word for word.
- **What the person sees:** the entry moves into the near-miss group and its difference is named in the map's own spelling: "spelled Huntsville, not Hutnsville". It's chosen only if they tap it.
- **Not counted:** four-letter words (Main and Mian, but also Hill and Hall, which are often two real streets); two slips; a slip together with any other difference; a word one slip from two of the entry's words.
- **Why:** the directive asks for common spelling mistakes. In #60's typing-variants sweep (50 library addresses the live site uses when typed in full), the free map search still listed the right address first for every slipped street (34 of 34) and town (42 of 42). Before this change the site asked the person every time but didn't say what differed. Naming the map's spelling lets the person recognise the address without the site guessing for them.

**A15. Amtrak stations come from Loreway's own list (#71).**
- **The list:** `dist/stations.js`, 568 train stations from the U.S. DOT National Transportation Atlas Database (public domain), 38 KB (12 KB compressed). It's rebuilt and compared in CI like #67's airport list.
- **What matches:** the text must say Amtrak or train ("Amtrak Reno", "Truckee train station", "train station in Sacramento, CA"). What's left must be a station's town exactly, with its state if one is typed (after a comma, or at the end). Amtrak's nine Canadian stations take a province the same way ("Toronto Amtrak, ON"). A test checks that every station in the list is offered for "<Town> Amtrak Station, <ST>".
- **What's chosen:** the town's one station is chosen on Enter. With two or more (Sacramento; Springfield, IL and MA), the person chooses from the list, where the stations come first.
- **Not matched:** Amtrak's three-letter codes, because several are airport codes ("LAX" is also Los Angeles Union Station) and a typed code means the airport (#67). Text with neither word ("fire station Reno") is not matched either.
- **Why:** the directive lists train stations. #60's sweep found the free map search put the right station first for 11 of 25, and for "Maricopa Amtrak Station, AZ" it listed Flagstaff's. Nothing is sent, so it also works offline.
- **Size:** decision 7 asked Edward about lists on the device. This one is about the size of the airport list. The Forest Service lists, about 530 KB together, are still his call.

## 4. Where each concern lives

| Concern | Files |
|---|---|
| Interface | `index.html`, `style.css`, `home.js`, the interface parts of `route.js` |
| Application state | `route.js` (`ends`, `trip`), `journey.js`, `localStorage` (versioned) |
| GPS and location | `app.js` (`lwWatch`, `lwClaim`), `field.js` (Highway 395 tour) |
| Address search | `search.js` (providers), `route.js` (matching and status rules) |
| Routing | `route.js` (city graph, approximate), `lines.js`; road lines in #56 |
| Navigation hand-off | `route.js` (`navEnd`, `mapsLinks`, Start navigation) |
| Mapping | `leaflet.js`, `lwBaseTiles`, `lwMapFeel` |
| Historical content | `stories.js`, `data.js`, `america.js`, `california.js`, `photos.js`, `media.js` |
| Narration and audio | `app.js` (`speakSeq`), `field.js`, recordings |
| Offline | `sw.js`, `field.js`, `pack.json`, `tools/make_pack.py` |
| Achievements | `passport.js` (on the device) |
| Configuration and logs | `config.js`, `log.js` |
| Provider servers | `server/search-proxy` |
| Accounts, payments, analytics, administration | not built (decisions) |
