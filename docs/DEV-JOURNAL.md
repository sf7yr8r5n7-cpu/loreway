# Loreway development journal

A durable record of what was done, in order, so work can resume from here if a session ends. Newest entries at the bottom. Times are Pacific.

## 2026-12-24 (evening): full-build directive received

**Directive:** Edward and Mike's master development directive ("Full product build, continuous execution"). Edward attached it as a text file.
- **The file stops partway through section 6** (nationwide address search), at "Measure: Exact-match percentage", so later sections weren't received.
- **Followed:** sections 1–6.
- **Unchanged rules:** no purchases or paid agreements, no public release or app-store submission, no exposed credentials, no force-push, nothing deleted. Typed text isn't sent to a new provider without Edward's authorization, and every merge to `main` needs his authorization.

**Baseline verified**
- **`main` is `7326bee`** (#51 street addresses, merged Dec 20, pack 43). Nothing has merged since.
- **Open PRs:** #52–#59, plus drafts #40, #47 and #49. CI was green on every head.

  | PR | Head | Base | State |
  |---|---|---|---|
  | #52 Start navigation | `f0d445d` | main | Mike's round-1 and follow-up findings fixed; **waiting for Mike's re-review** |
  | #53 Proposal (docs) | `6036863` | main | Mike supports the order; decisions are Edward's |
  | #54 Waze | `08a1f31` | #52 | No posted review |
  | #55 Typed-address hand-off | `9d23037` | #54 | No posted review |
  | #56 Highway 395 road line | `73e0041` | main | No posted review; open decision on the Olancha gap |
  | #57 iPhone proof of concept | `57116b8` | main | Draft; every iPhone check "Not tested" |
  | #58 Address evaluation | `9a67d0d` | main | Draft; Google, Mapbox and HERE not run (no key) |
  | #59 Address matching | `7eb6764` | main | No posted review |

- **The directive's reported commits were out of date:** #58 had moved from `c2854f6` to `9a67d0d`, #59 from `9432599` to `7eb6764`.
- **Findings confirmed:**
  - The live site accepts 29 of 167 sampled addresses fully exact, plus 10 with an unconfirmed unit.
  - Photon had the right building for 44, Census for 102.
- **Census can't be called from a web page:** a call from the live page failed, and Census's API documentation says it doesn't support CORS and offers JSONP instead.

**Work done this session**
1. **Restacked #59 on #55.**
   - Merged `feat/typed-address-handoff` into `fix/address-matching` as merge commit `81812c5`, with no force-push, and retargeted #59 onto the hand-off branch.
   - Conflicts in `route.js` were resolved by keeping both sides' additions. Pack is 49.
   - All 26 address and hand-off tests pass. #59's own diff is unchanged (+92/−11).
2. **Address search module (`feat/address-search`, on #59):**
   - `config.js` sets the environment and feature flags. New providers stay off in production.
   - `log.js` keeps an on-device log with no typed text.
   - `search.js` gives every provider one record shape:
     - Photon;
     - Census by JSONP, behind the `census` flag;
     - Loreway's search server, behind `proxySearch`.
   - `route.js` changes:
     - a newer entry cancels the older request;
     - the primary search is tried first, then fallbacks only for an address it can't match exactly;
     - an estimated position is labelled, explained and never chosen for the person.
   - New entry types and lists:
     - typed coordinates and Choose on map, both private;
     - ZIP codes as approximate areas;
     - saved places (only when the person taps Save) and recent searches (public places only), on the device, cleared in Settings.
   - The notice names every service that receives typed text, and any test feature turned on.
3. **Search server (`server/search-proxy`, not deployed):**
   - platform-neutral handler with HERE only, because Google and Mapbox terms don't allow our OpenStreetMap map;
   - origin allowlist, per-visitor and daily limits, `no-store`, no logging of typed text, positions refused;
   - five offline tests, now run in CI.
4. **National benchmark (#60, draft, on #58):** a separate sweep of all 50 states and DC.
   - Library buildings from the IMLS Public Libraries Survey, by locale from city to remote.
   - Homes from the National Address Database, where it has them.
   - Photon judged by the live site's rules, plus Census. Six offline tests; CI runs it live.
   - The reviewed comparison set and its fingerprint are unchanged.
5. **`docs/ARCHITECTURE.md`:** where things stand, decisions A1–A10, and where each concern lives.

## 2026-12-24 (late night): checks, national results, ranking

1. **#61 checked and handed to Mike** at `2bcff5e`.
   - 13 mutations run, 12 caught. The one not caught removed the cancel in `online()`, which is equivalent because typing already cancels in `onType()`. Removing both cancels is caught.
   - CI run 51745078818: 137/0 file, 147/0 localhost with the offline pack, data 29/0, search server 5/0.
   - The 6 new tests fail on the base `81812c5`. The first description said 7 because it counted M01b; corrected in the PR and in a comment.
2. **National sweep (#60).**
   - **First run** (`b34fe5e`): 243 library buildings, 0 homes. Both National Address Database requests failed in every state, and the tool didn't record why.
   - **Second run** (`d17b83d`): homes asked for from a small window around each state's sampled town or rural library, as `run.mjs` samples small windows. The first errors are now logged. Homes came back with no source errors.
   - **Found in the second run:** home picks shared the libraries' random stream, so adding homes changed which libraries were picked.
   - **Third run** (`f1c955d`): homes get their own stream, and each sample prints a fingerprint. Results, run 51750749122:
     - **Libraries:** identical to the first run. Live exact 129/243 (53%); 189 (78%) with the Census fallback.
     - **Homes:** 12/80 exact (15%); 58 (72%) with the fallback.
     - **Wrong addresses used:** none.
     - **Source errors:** one timeout (DC homes).
     - **Fingerprints:** `c2b364cc5e25` (libraries) and `d39ccd7ef089` (homes). The comparison set `5037505efde7` is unchanged.
3. **Address ranking (`feat/address-ranking`, on #61):** for a typed street address, results are listed in this order:
   - word-for-word matches, sure positions before estimated ones;
   - then near misses with one named difference;
   - then everything else, in its existing order.

   Only the order changes. One new test fails on `2bcff5e`, and 4 of 4 mutations are caught. Pack is 51.

**Open:** Mike's reviews (#52 re-review first); Edward's decisions in `docs/REVIEW-PACKAGE.md`; the rest of the directive after section 6.

## 2026-12-25: Edward approves working through the 48-hour window without asking

Edward asked me to keep going for the rest of the window and finish with a note for Mike. Check-ins are scheduled for 4 PM today and a final hand-off at 9 PM on Dec 26 (Pacific). The standing rules don't change: no merges, purchases, accounts, publishing or new providers.

1. **Why public-building addresses miss (#60, `00b935f`).** The sweep now prints each service's closest entry for a library the site didn't use, with the house number shown only as same or not. Of the 114 misses out of 243:
   - **92:** Photon has no usable entry for that house number on that street. For 53 of them it returned no numbered address at all. This is missing map data.
   - **12:** the street is written differently. Nearly all are a direction on one side only, which #59 already names.
   - **5:** the town is written differently.
   - **3 other:** a wrong state in the survey, no map ZIP code, and a doubled state.
   - **1:** a different ZIP code.
   - **1:** Moro, OR, which has two exact entries more than 0.2 mile apart, so the site asks, by design.
2. **#63 place search** (`3291226`, CI green):
   - A typed state ("Springfield, IL") lists that state's map results first.
   - A corner ("Main St & Line St") gets a plain note and Choose on map, instead of a street standing in for the corner.
   - The new test fails on #62's code; 6 of 6 mutations are caught.
3. **#64 matching** (`b326525`, docs `5d77ba0`):
   - Every kind of apostrophe counts as one (`Coeur D`alene`), and a town's leading "The" is ignored ("Bronx" = "The Bronx").
   - The evaluator (#60) learned the same two.
   - **Sweep result:** libraries used exactly went from 129 to 131. Homes didn't change, and no wrong address was used.
   - **My mistake, caught by CI:** the first push (`9fef678`) also named a direction written on the other side of the street name as a difference. That broke #59's reviewed rule, and the #59 review test failed. I removed it in `b326525`, and it's now a question for Mike.
   - **Lesson:** run every #50–#59 test before pushing a matching change, not just the new test.
4. **#66 keyboard** (`c5a32ad`, merge `f35246b`): #61's picker moved focus to a button that is disabled when zoomed out. So focus stayed behind the dialog and Escape did nothing.
   - **Fix:** focus now goes to the map, and Tab stays inside the dialog.
   - **Tests:** the new test fails on #64's code; 3 of 3 mutations are caught.
5. **#65 integration check (do not merge):** the stack through #66, plus #56 and #57, in one branch.
   - The real conflict was #56 against the stack, in `route.js` and `index.html`. The resolution is recorded in the PR.
   - **First run:** the only failure was the #59 test, from point 3. **Rerun:** `4a91da3`.
6. **Named-places sweep (#60, `a443571`, then `674a68f`):** can Photon find places typed by name? It uses public U.S. government lists: FAA airports, Amtrak stations, Forest Service campgrounds and trailheads, and National Park visitor centers and museums. It also tries airline airports by their three-letter code.
   - **First run:** found first 45 of 100.
   - **Sampler fixes after that run:** stations are now typed as "<City> Amtrak Station"; Forest Service names drop trail numbers; and a town entry no longer counts as the place.
   - **Results at `674a68f`:**
     - airports by name, 17 of 25 found first;
     - **airports by code, 0 of 25** (1 lower in the list);
     - Amtrak stations, 11 of 25;
     - campgrounds, 14 of 25;
     - trailheads, 6 of 25.
   - **Park Service:** its server answered HTTP 502 twice. `e1fc6cc` asks it the plainest way.
8. **#67 airport codes** (`3353885`): `dist/airports.js` lists 516 U.S. airline airports by three-letter code. It comes from FAA NASR via NTAD, which is public domain.
   - **Built by** `tools/airports/build.mjs`. A CI job rebuilds it and fails on any difference.
   - **Provenance:** the committed file is the job's printed output, and its SHA-256 prefix `6db82fa9598e` matches the job's fingerprint.
   - **In the app:** typing exactly a code offers the airport from the device, offline too. Capitals put it first; otherwise it comes after Loreway's places. Enter on a code picks it.
   - **Tests:** the new test passes and 4 of 4 mutations are caught. All #50–#59 tests (21/0) and search tests (10/0) pass.
   - **Airport list check in CI:** passed on the first run with the file.
7. **Saved data:** every saved-data read and write in the app is wrapped in try/catch, and corrupt saved data is ignored. Nothing to fix.

9. **#68 search server providers** (`aba33d2`): adapters for Stadia Maps, Geoapify and LocationIQ. All three are built on open data that includes OpenAddresses, and their published terms allow our map.
   - **Tests:** fixture tests in each documented shape; server tests 8/0.
   - **Not done:** no account, key or deployment.
   - **Paid evaluation tool:** the provider is added there only after Edward picks one, because Mike has reviewed that tool twice.
10. **Shared town names (#60, `831ce1f`):** of 50 random "Town, ST" pairs with names in three or more states, Photon put the right town first 47 times. A same-named town elsewhere was never first, so #63's state ordering has no measured effect; said so on #63.
11. **Park Service lists:** HTTP 502 to every request from CI, including the plainest query. Not measured.

12. **4 PM check-in.** #68's CI is green, and on #65 everything is green, including #57's iOS job (12 tests).
13. **#69 rights evidence for the 68 Highway 395 photos** (old task #34, for the 1C allowlist; evidence only, on `main`). Built from the Commons and Library of Congress APIs in CI:
    - **Eligible with credit:** 30, of which 28 are Commons and 2 are Library of Congress.
    - **HAER/HABS:** 8, which need a check that each is a government photograph.
    - **Unanswered:** 30 Library of Congress pages didn't answer automated requests from GitHub's servers and need a hand check.
    - The tool prints rows as it goes and can rebuild from logs.

14. **5:27 PM: Edward asks me to start now** rather than wait for the 8 PM check-in.
15. **#69, runs 4 and 5.** The tool now saves the answers (`docs/media/highway-395-evidence.json`) and asks only for pages still unanswered. Run 4 answered 13 of 40 Library of Congress pages and run 5 answered 1 of 24. Now 33 photos are eligible with credit, 12 HAER/HABS need the government-made check, and 23 pages need a hand check. I didn't add an untested second Library of Congress address: guessed field names could misread a rights line.
16. **#60 typing-variants sweep** (`tools/address-eval/variants.mjs`). 50 library addresses the live site uses, each typed 9 ways:
    - **Formatting:** no ZIP, no commas, lower case, street words switched and a suite number are all still used exactly (48 to 50 of each).
    - **One slip** in the street or town: Photon listed the right address first every time (76 of 76). The site asked the person, as it should, but didn't say what differed.
    - **Wrong addresses used:** none.
17. **#70: name one slip in the map's spelling** ("spelled Huntsville, not Hutnsville"), never choose it. Words of five letters or more, one candidate, and everything else must fit. 1 test, 4 mutations caught, 143/0 locally. A14. Added to #65, with pack 57 there.

18. **Evening checks.**
    - #70's CI is green (run 51881685449).
    - #65 with #70 is all green (`c25e39a`): 144/0 file, 154/0 localhost, iOS 12/0. When merging #70 into #65 I had to put #56's `road395.js` back into that pack's list.
    - #60's variants job reproduced its counts twice.
    - **The named-places job now measures each list as it would ship on the device** (decision 7): Amtrak 563 stations, 28 KB; Forest Service campgrounds 191 KB; trailheads 336 KB. My earlier "about 1 MB" was for all Forest Service sites; these three lists are about 556 KB together. Decision 7 and today's Drive report now give the measured numbers.

19. **8 PM check-in.** No reviews or comments from Mike or Edward; `main` is unchanged. I asked the Library of Congress again by rerunning #69's evidence job.
20. **Self-review found a real bug in #67.** Enter on three letters chose the airport whenever they were an airline code, so "Ord" (a town in Nebraska) became Chicago O'Hare, and "Ida" (Michigan) and "Sun" (Louisiana) had the same problem.
    - **Fix** (`9465f66`): only a code typed in capitals is chosen; otherwise the airport is offered in the list. New test; the old code fails it.
    - **Carried up the stack:** #68 `688c29a` (pack 58, the same as #67) and #70 (pack 59). #65 follows.

21. **#69 rerun:** 4 more Library of Congress pages answered. 36 of 68 are now eligible with credit; 13 HAER/HABS need the government-made check, and 19 pages need a hand check (`7ec5119`).

22. **12:30 AM check-in (Dec 26).** No reviews or comments; `main` unchanged. Every changed head is green: #67, #68, #70 alone and #65 together, iOS included. #59 had been left a draft on GitHub, although its comments said it was ready for Mike, so I marked it ready for review. I asked the Library of Congress again for #69.

23. **Overnight check-ins (Dec 26).** At 12:30 AM a rerun of #69's check got one more page, a HAER picture, so the counts are 36 eligible, 14 HAER/HABS and 18 unanswered (`95634f6`). Nothing else changed at 4:30 or 8:30 AM: no reviews, `main` unchanged, every head green. The Library of Congress answered none of the 18 on the 4:30 rerun.

24. **10:17 AM: Edward asks me to continue now.** I built **#71, Amtrak stations on the device**, following #67.
    - **The list:** 568 train stations from NTAD (public domain), 38 KB, rebuilt and compared in CI. The CI log gave the field names: towns with several stations are named by facility or street address, and duplicate rows are dropped.
    - **Matching:** "Amtrak Reno" or "Truckee train station" picks the town's one station, offline. Several stations are listed first. Codes are never matched, because LAX is also an Amtrak code.
    - **Tests:** 2 new; 4 mutations caught. A15.
    - **Decision 7:** Amtrak now has a PR to approve by merging. The Forest Service lists stay Edward's call.
    - **Two slips, both caught before review.**
      - CI's data check found a stale pack fingerprint: I had changed a message after building the pack (`af58081`).
      - A new test that types every station's town found 9 stations it couldn't reach. They're Amtrak's Canadian stops (Vancouver BC, Toronto, Montreal…), whose provinces weren't read as states. Now all 568 are reached, and "Amtrak Vancouver" lists both Vancouvers (WA and BC).

25. **4:30 PM check-in.** #71 (`2192d9e`, run 52000923206: 146/0 file, 156/0 localhost, station list green) and #65 (`72ba507`: everything green, iOS 12/0) both passed. Still no reviews or comments, and `main` is unchanged.
26. **9 PM: final hand-off.** No new features after 4:30.
    - **Checks:** every open PR's latest checks pass. There are 23 open PRs; #59's two older runs were cancelled, and its latest passed.
    - **Docs:** the review package and this journal are final.
    - **Delivered:** the Drive report for December 26 and the note for Mike. Edward pastes the note to Mike.
    - **Merges:** none happened. They wait for Mike's review and Edward's go-ahead, in this order: 52, 54, 55, 59, 61, 62, 63, 64, 66, 67, 68, 70, 71.

27. **10:06 PM: Mike's review, relayed by Edward.**
    - **#61 fails review on three findings:** a production `?ff=census` turns on an unauthorized provider; Plan can send typed coordinates to Photon before the coordinate parser runs; and saving addresses is on before Edward approved it.
    - **What I did with them:** Mike owns the corrections, so I recorded the exact files and lines in the review package and added a related leak (partial coordinates sent while typing). I haven't touched #61.
    - **Approved in principle:** #52's fix, #54 (still needs an iPhone test) and #55.
    - **His answers to the five questions** are now the decision log. Question 2 changed code: the town article is set aside only with a matching ZIP code, in #64 `4b68be5` and the evaluator in #60 `1c2e21e`. That change is carried through #66, #67, #68, #70, #71 and #65.
    - **Truncation:** the directive file stops at section 6, line 324 ("- Exact-match percentage."). Line 326 is a pasted voice reply, not directive text.
    - **Next:** Mike asked for a plan for the remaining independent work: `docs/NEXT-DEVELOPMENT-PLAN.md`.

**Open:** Mike's corrections to #61, then carrying them up the stack; Mike's final reviews; Edward's decisions; the missing end of the directive.
