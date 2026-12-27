# Consolidated review package

For Mike (review) and Edward (decisions and merges). First written the night of December 24, 2026, after that evening’s full-build directive; final update at the end of the 48 hours, the evening of December 26.

## 1. Everything open, in merge order

| Order | PR | What | Exact head | Status |
|---|---|---|---|---|
| 1 | #52 | Start navigation: Apple or Google Maps, preview or drive, what is sent shown first | `f0d445d` | Mike's findings fixed; **waiting for Mike's re-review** |
| 2 | #54 | Waze, destination only | `08a1f31` | Waiting for review (stacked on #52) |
| 3 | #55 | Typed-address hand-off when an address can't be looked up | `9d23037` | Waiting for review (stacked on #54) |
| 4 | #59 | Address matching: name what differs, never choose it | `81812c5` | **Restacked on #55** (merge commit; its own diff is unchanged); waiting for review. It had been left a draft on GitHub; marked ready for review on Dec 26 so it can merge in turn |
| 5 | #61 | Address search: provider adapters, Census fallback (off), cancellation, map points, saved places, config and logs | `2bcff5e` | Ready for review (stacked on #59); CI run 51745078818 green |
| 6 | #62 | Address ranking: what matches a typed address word for word is listed first | `4181181` (code `f817112`) | CI run 51753228902 green; waiting for review (stacked on #61) |
| 7 | #63 | Place search: typed state first; an honest note for corners | `3291226` | CI green; waiting for review (stacked on #62) |
| 8 | #64 | Address matching from the national sweep: apostrophes, a town's leading "The" | `5d77ba0` (code `b326525`) | Waiting for review (stacked on #63). The first push broke a #59 rule; fixed (section 3) |
| 9 | #66 | Choose on map from the keyboard (focus, Tab, Escape) | `f35246b` | Waiting for review (stacked on #64) |
| 10 | #67 | Airport codes ("LAX") from Loreway's own FAA list, offline too | `9465f66` | Airport list check green; **self-caught fix in `9465f66`** (section 3); waiting for review (stacked on #66) |
| 11 | #68 | Search server: Stadia Maps, Geoapify and LocationIQ adapters (not deployed, no key) | `688c29a` (code `aba33d2`, with #67's fix merged) | Server tests 8/0; CI green; waiting for review (stacked on #67) |
| 12 | #70 | Spelling: one slip of the keyboard is named in the map's spelling, never chosen | `76fb8bb` (code `b2fc232`, with #67's fix merged) | Waiting for review (stacked on #68); 4 mutations caught |
| 13 | #71 | Amtrak stations on the device ("Amtrak Reno"), offline too | head of `feat/amtrak-stations` (code `3752317`) | CI run 51996986943 green; waiting for review (stacked on #70); 4 mutations caught; station list check |
| check | #65 | DO NOT MERGE: every open PR together (the stack through #71, #56, #57) | head of `integration/all-open` | Proves they fit; records how #56's conflict was resolved; close after the real merges |
| any | #56 | Highway 395 road line (Los Angeles–Bishop pilot) | `73e0041` | Waiting for review; Olancha-gap decision open; conflicts with the stack in `route.js` (resolve when it's next) |
| any | #57 | iPhone proof of concept (draft) | `57116b8` | Every iPhone check not tested; Edward's Mac, Xcode and iPhone needed |
| docs | #58 | Address evaluation and provider comparison (draft) | `9a67d0d` | Waiting for Mike's third review |
| docs | #69 | Highway 395 photos: rights evidence for the 1C eligible-media allowlist (evidence only, on `main`) | `95634f6` | Edward approves the eligible subset (36); 32 need a hand check |
| docs | #60 | National address benchmark: addresses in all 50 states and DC, why they miss, named places and typing variants (draft, on #58) | head of `eval/national-benchmark` | Results in section 3 and the PR comments |
| docs | #53 | Proposal: navigation and native order | `6036863` | Mike supports it; Edward decides |
| drafts | #40, #47, #49 | Design and readiness drafts | — | Kept unmerged as instructed |

Merging any of these publishes the site, so each needs Edward's authorization after Mike's review. A stacked PR merges only after the ones below it.

## 2. Mike's review (Dec 26) and failed reviews handed to Mike

### Failed review: #61 at `2bcff5e`, changes requested
Mike owns these corrections under the failed-review protocol and has started them. I haven't changed #61.

1. **A URL can turn on an unauthorized provider.**
   - **Where:** `dist/config.js`, `compute()`. The `?ff=` loop (lines 30–33) applies in every environment, production included.
   - **To reproduce:** with #61 live, open the site with `?ff=census` and type an address the map can't match. The address goes to `geocoding.geo.census.gov`.
   - **Expected:** in production, no URL parameter turns on a provider Edward hasn't authorized (`census`, `proxySearch`).
   - **Actual:** the override works in production; the planner only notes which test features are on.
2. **Typed coordinates can reach Photon.**
   - **Where:** `dist/route.js`, `plan()` (line 129). It calls `startSearch(w)` for each unresolved box before `pickTyped(w)` (line 451), where `LWSearch.parseCoords` would catch coordinates.
   - **To reproduce:** put `37.3634, -118.3951` in a box without typing it (paste, then Plan at once) and press Plan. A request with the coordinates goes to `photon.komoot.io`.
   - **Related leak, for the same fix:** `onType()` (lines 291–296) sends any text of 3 or more characters after a 550 ms pause, and `parseCoords` needs a complete pair. A pause partway through typing coordinates (`37.3634, -118`) sends the partial pair.
   - **Expected:** typed coordinates never leave the device.
3. **Saving addresses is on before Edward approved it.**
   - **Where:** `dist/config.js` turns the `places` flag on in production, and `dist/route.js` `savePlace()` (line 239) stores an address when the person taps Save. Recent searches already leave addresses out.
   - **Edward's standing rule:** "No address sharing or saving without my explicit approval."
   - **Expected:** no address is saved until Edward approves it.
   - **Actual:** Save stores the address on the device (`localStorage`).

**Effect on the stack:** every later PR (#62–#71) and #65 carries #61's code. None of mine adds another instance: they don't change the flags in `config.js`, the order in `plan()`, or `savePlace()`. When Mike pushes the corrections to `feat/address-search`, I'll merge them up through #62–#71 and #65 and rerun CI, unless he'd rather do it.

### Mike's preliminary review
- **#52:** the latest fix addresses his consent-state finding.
- **#54:** destination-only Waze is acceptable in principle. It still needs an actual iPhone hand-off test on Edward's phone.
- **#55:** the unchecked-address disclosure and the explicit hand-off are appropriate.
- **All other PRs:** each still needs its own final review before merge authorization.

### Mike's answers (decision log, Dec 26)
1. **Directions:** keep the conservative #59 rule and never equate directions in different positions automatically. A13 stands.
2. **Apostrophes:** approved. **The leading "The":** treat it conservatively. Done:
   - **The rule now:** the article is set aside only when a typed ZIP code matches. Without one, the town must match word for word ("Bronx, NY" without a ZIP is listed, not used).
   - **Where:** #64 at `4b68be5` and the evaluator in #60 at `1c2e21e`.
   - **Carried up:** #66 `c87723d`, #67 `cafe6b8`, #68 `fb3c5e1`, #70 `b04790d`, #71 `f797326` and #65 `4e5d9d3`.
3. **Named places:** approved as a discovery benchmark. Nearness alone doesn't establish an exact location; this is now noted in `places.mjs`.
4. **State ordering (#63):** keep it as a safeguard if it causes no regressions, and keep the street-corner note.
5. **Spelling (#70):** keep the five-letter minimum. Accuracy comes first. A14 stands.

## 3. Results to read

- **Address search (#61):** every #50–#59, Waze and typed-address test passes.
  - The 6 new address-search tests fail on the base and pass on #61.
  - 13 mutations run, 12 caught. The one not caught is equivalent, and its stronger variant is caught.
  - CI run 51745078818: 137/0 file, 147/0 localhost with the offline pack.
- **Address ranking (#62):** 1 new test that fails on #61's head. 4 mutations run, all caught.
- **Place search (#63):** 1 new test that fails on #62's head; 6 mutations run, all caught; CI green.
- **Matching from the sweep (#64):**
  - Libraries used exactly: 129 → 131, with no wrong address (run at `674a68f`). Homes unchanged at 12 of 80.
  - **Self-caught failure:** the first push `9fef678` also named a direction on the other side of the name. That broke #59's reviewed rule, and the "#59 review · directions …" test failed in CI. I removed it in `b326525`; see question 1.
  - **Now:** every #50–#59 test passes (21/0), as does every search test (9/0).
- **Keyboard (#66):** on #64's code, #61's picker left focus behind the dialog when zoomed out, and Escape didn't close it. 1 new test; 3 mutations, all caught.
- **Airport codes (#67):** the free map search found 0 of 25 airline airports by code (#60). #67 adds 516, from the FAA, on the device. 1 new test; 4 mutations, all caught. The airport list check is green.
  - **Self-caught failure, fixed in `9465f66`:**
    - **What happened:** at `3fdc3e1`, Enter on any three letters that are an airline code chose the airport without asking.
    - **Why it matters:** "Ord", "Ida" and "Sun" are also towns, so typing "Ord" (Nebraska) planned to Chicago O'Hare. That breaks "never silently substitute a different city".
    - **The fix:** Enter now chooses the airport only for a code typed in capitals ("ORD", "BIH"). A code typed otherwise is offered in the list.
    - **Tests:** the new test, "a town spelled like a code", fails on `3fdc3e1` (O'Hare chosen) and passes now. The airport test now checks both "bih" and "BIH". All #5… review tests pass (21/0), as do all search tests (10/0).
- **Amtrak stations (#71):** 2 new tests, offline and online; 4 mutations, all caught; every #5… review test passes (21/0), as do the search tests (11/0) and airport tests (2/0). The list check rebuilds the 568 stations in CI.
- **Spelling (#70):** 1 new test; 4 mutations, all caught; every #5… review test passes (21/0); the full suite passes locally (143/0).
- **Integration (#65):** the whole stack, #56 and #57 together.
  - **First run:** the only failure was the #59 test from #64's first push. **Rerun:** `4a91da3`.
  - **Through #68** (`f0db4cb`): every check green, including #56's road-line check and #57's iOS job (12 tests, 0 failures).
  - **With #70** (`c25e39a`, run 51883946860, pack 57): 144/0 file, 154/0 localhost, airport and road-line rebuilds green, iOS 12 tests 0 failures.
  - **With #67's fix** (`2ff4302`, run 51894839213, pack 60): 145/0 file, 155/0 localhost, airport and road-line rebuilds green, iOS 12 tests 0 failures.
  - **Each PR alone after the fix:** #67 `9465f66` 143/0 and 153/0; #68 `688c29a` 143/0 and 153/0; #70 `2cdf1aa` 144/0 and 154/0.
  - **With #71** (`72ba507`, runs 51997061058 and 51997061057, pack 62): 147/0 file, 157/0 localhost, airport, station and road-line rebuilds green, iOS 12 tests 0 failures. #71 alone (`3752317`): 146/0 and 156/0.
- **Why addresses miss (#60):** of 114 library misses, 92 have no usable Photon entry for that house number. That's missing map data, the case for decision 2.
- **Named places (#60, run at `674a68f`):** found first:
  - airports by name, 17 of 25;
  - airports by code, 0 of 25;
  - Amtrak stations, 11 of 25;
  - campgrounds, 14 of 25;
  - trailheads, 6 of 25.

  The Park Service lists answered HTTP 502 to every request from CI, so they aren't measured.
- **Shared town names (#60):** for 50 random "Town, ST" pairs whose town name exists in three or more states, Photon put the right town first 47 times. A same-named town elsewhere was never first. #63's state ordering changed nothing; I said so on #63 and offered to drop it.
- **National benchmark (#60):** run 51750749122 at `f1c955d` covered 243 library buildings and 80 homes across all 50 states and DC. Only free services were used. Full tables are in the #60 comment.
  - **Libraries:** the live site's rules use the exact address for 129 (53%). With a Census fallback the person confirms, 189 (78%) are usable or confirmable. Remote places are weakest, at 39% and 68%.
  - **Homes:** 12 exact (15%), because most OpenStreetMap buildings have no house number. With the fallback, 58 (72%), but Census positions are estimates: only 16 of its 53 word matches are within 100 ft of the National Address Database position.
  - **Wrong addresses used:** none.
  - **Moro, OR:** Photon has two exact entries for this library more than 0.2 mile apart, so the site asks the person, by design.
- **Typing variants (#60, CI job 160392602899 at `3c80cf0`):** 50 library addresses that the live site uses when typed in full (30 states), each typed 9 other ways. Free map search only.

  | Typed as | Photon lists it | Used exactly | Asks the person |
  |---|---|---|---|
  | No ZIP code | 50 of 50 | 49 | 1, right one first |
  | No commas | 50 of 50 | 50 | 0 |
  | Lower case, no commas | 50 of 50 | 50 | 0 |
  | Street words switched (Avenue ↔ Ave) | 48 of 48 | 48 | 0 |
  | With a suite number | 50 of 50 | 50 | 0 |
  | No state or ZIP code | 50 of 50 | 49 | 1, right one first |
  | Street and ZIP code only | 49 of 50 | 49 | 1 |
  | One slip in the street | 34 of 34 | 0 | 34, right one first |
  | One slip in the town | 42 of 42 | 0 | 42, right one first |

  No wrong address was used. The live site's rules and #67's gave the same numbers. The slips are why #70 names the map's spelling.

## 4. Decisions for Edward

1. **Census fallback for everyone.** When the map search can't find a typed street address, the address would also go to the U.S. Census Bureau's geocoder.
   - **Cost:** free.
   - **What it gives:** estimated positions only, and Census can't confirm a building exists. The person always confirms.
   - **How it's called:** by JSONP, because Census doesn't allow ordinary calls from a web page.
   - **Today:** built and tested, off in production; testable with `?ff=census`.
2. **A paid provider for exact addresses.**
   - **Recommendation:** HERE first. Google's and Mapbox's terms don't allow their results on our OpenStreetMap map.
   - **What Edward would do:** create the account and a restricted key with a daily quota and budget alert, and choose hosting for the search server.
   - **Price:** HERE lists about 30,000 free requests a month, then about $0.88 per 1,000 (secondary sources; confirm in the account).
   - **Before anyone else uses it:** an authorized evaluation run on the fixed comparison set (#58's workflow).
   - **Cheaper candidates found Dec 25.** These add OpenAddresses (government address points) to OpenStreetMap, which is exactly where Photon is thin, and they allow results on our map. The search server can use each one (#68, no key):
     - **Stadia Maps:** the free plan doesn't allow commercial use. Starter is 20 USD a month for 1M credits, and a forward geocode is 20 credits.
     - **Geoapify:** free for 3,000 credits a day, commercial use allowed with "Powered by Geoapify" and data credit. Its API 10 plan is 59 USD a month for 10,000 a day.
     - **LocationIQ:** free for 5,000 a day, with limited commercial use and a prominent link back.
   - **Next step after choosing:** confirm the prices in the account. Then I add the chosen one to the paid evaluation tool (about an hour) for an authorized comparison run.
3. **Staging for iPhone testing before a merge.** GitHub Pages serves only `main`. Options:
   - a protected preview host;
   - a second repository;
   - testing only after merges, as now.
4. **Saved places.** Is saving a street address by explicit tap, on the device only, acceptable? Recent searches never include addresses.
5. **Merge authorizations,** in the order of section 1, as Mike approves each PR.
6. **Still open from earlier:**
   - the Apple Developer Program (99 USD a year) when the iPhone proof of concept needs it;
   - real road lines beyond the #56 pilot, including the Olancha gap;
   - the Owens Lake trigger (field evidence first);
   - automatic narration resume after a maps direction (field evidence first).
7. **Places the free map search misses.** It found only 6 of 25 Forest Service trailheads and 11 of 25 Amtrak stations by name.
   - **Option:** search public lists on the device (Forest Service campgrounds and trailheads, Park Service places, Amtrak stations), as #67 does for airports. Nothing would be sent.
   - **Cost, measured** (#60's named-places job at `4781937`, each list as it would ship: name, state and position):
     - Amtrak stations: 563 places, 28 KB (9 KB compressed), smaller than #67's airport list (516 airports, 41 KB, 16 KB compressed);
     - Forest Service campgrounds: 4,181 places, 191 KB (60 KB compressed);
     - Forest Service trailheads: 7,368 places, 336 KB (112 KB compressed);
     - Park Service places: not measured, because its server answers HTTP 502.
   - Loaded only when searching, and each needs a refresh check like #67's.
   - **Amtrak is now built in #71** (568 stations, 38 KB, about the size of the airport list). Merging #71 is the OK for that part. The Forest Service lists are still your call.
   - **Needs:** Edward's OK for the size and for adding the data.
8. **Highway 395 photos for 1C (#69).** Approve the 36 photos with stated free terms as the eligible subset, or ask for changes. The other 32 stay out until checked by hand: 18 Library of Congress pages didn't answer automated checks, and 14 HAER pictures need a look at whether each is a government photograph.
9. **The rest of the directive.** The attached text (326 lines, 11,288 bytes) holds sections 1–5 in full and section 6 up to line 324.
   - **Where it stops:** at the first item of section 6's "Measure:" list, "- Exact-match percentage." The rest of that list, the rest of section 6 and anything after section 6 are missing.
   - **Line 326 isn't directive text.** It's a voice assistant's reply pasted in with it. It says the full directive ran "through launch and expansion" and told Steve to save progress if his session ends and to leave failed checks for Mike.
   - **To restore it:** resend the directive from "Measure:" onward. Check the end of the paste, because the first copy stopped at about 11 KB.

## 5. What this environment can't do

- **No continuous 48 hours:** background work stops shortly after a reply. Since Dec 25, with Edward's approval, work resumes at check-ins scheduled into the same session, ending with a final hand-off on Dec 26. Progress is saved in commits, this package and `docs/DEV-JOURNAL.md`.
- **No iPhone testing:** Safari, the maps apps and the native proof of concept need Edward's devices.
- **No paid provider runs:** there's no key, and none should exist until Edward decides.
