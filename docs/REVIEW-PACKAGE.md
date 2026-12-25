# Consolidated review package

For Mike (review) and Edward (decisions and merges). Updated the night of December 24, 2026, after that evening’s full-build directive.

## 1. Everything open, in merge order

| Order | PR | What | Exact head | Status |
|---|---|---|---|---|
| 1 | #52 | Start navigation: Apple or Google Maps, preview or drive, what is sent shown first | `f0d445d` | Mike's findings fixed; **waiting for Mike's re-review** |
| 2 | #54 | Waze, destination only | `08a1f31` | Waiting for review (stacked on #52) |
| 3 | #55 | Typed-address hand-off when an address can't be looked up | `9d23037` | Waiting for review (stacked on #54) |
| 4 | #59 | Address matching: name what differs, never choose it | `81812c5` | **Restacked on #55** (merge commit; its own diff is unchanged); waiting for review |
| 5 | #61 | Address search: provider adapters, Census fallback (off), cancellation, map points, saved places, config and logs | `2bcff5e` | Ready for review (stacked on #59); CI run 51745078818 green |
| 6 | #62 | Address ranking: what matches a typed address word for word is listed first | `f817112` | New; waiting for review (stacked on #61) |
| any | #56 | Highway 395 road line (Los Angeles–Bishop pilot) | `73e0041` | Waiting for review; Olancha-gap decision open; conflicts with the stack in `route.js` (resolve when it's next) |
| any | #57 | iPhone proof of concept (draft) | `57116b8` | Every iPhone check not tested; Edward's Mac, Xcode and iPhone needed |
| docs | #58 | Address evaluation and provider comparison (draft) | `9a67d0d` | Waiting for Mike's third review |
| docs | #60 | National address benchmark, 50 states and DC (draft, on #58) | `f1c955d` | Libraries and homes measured; results in section 3 |
| docs | #53 | Proposal: navigation and native order | `6036863` | Mike supports it; Edward decides |
| drafts | #40, #47, #49 | Design and readiness drafts | — | Kept unmerged as instructed |

Merging any of these publishes the site, so each needs Edward's authorization after Mike's review. A stacked PR merges only after the ones below it.

## 2. Failed reviews handed to Mike

None so far. Under the directive's failed-review protocol, a feature that fails Mike's independent review will be logged here with:
- the exact commit;
- how to reproduce it;
- the files affected;
- expected and actual behavior.

Mike then takes the correction, and I move on to the next independent feature.

## 3. Results to read

- **Address search (#61):** every #50–#59, Waze and typed-address test passes.
  - The 6 new address-search tests fail on the base and pass on #61.
  - 13 mutations run, 12 caught. The one not caught is equivalent, and its stronger variant is caught.
  - CI run 51745078818: 137/0 file, 147/0 localhost with the offline pack.
- **Address ranking (#62):** 1 new test that fails on #61's head. 4 mutations run, all caught.
- **National benchmark (#60):** run 51750749122 at `f1c955d` covered 243 library buildings and 80 homes across all 50 states and DC. Only free services were used. Full tables are in the #60 comment.
  - **Libraries:** the live site's rules use the exact address for 129 (53%). With a Census fallback the person confirms, 189 (78%) are usable or confirmable. Remote places are weakest, at 39% and 68%.
  - **Homes:** 12 exact (15%), because most OpenStreetMap buildings have no house number. With the fallback, 58 (72%), but Census positions are estimates: only 16 of its 53 word matches are within 100 ft of the National Address Database position.
  - **Wrong addresses used:** none.
  - **Open item:** one public library (Moro, OR) that Photon matched exactly was not used by the site. It needs a look; nothing wrong was used.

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
7. **The rest of the directive.** The text received ends partway through section 6, at "Measure: Exact-match percentage", so later sections weren't received.

## 5. What this environment can't do

- **No 48 hours of unattended work:** a session's background work stops shortly after a reply, so progress is saved in commits, this package and `docs/DEV-JOURNAL.md` instead.
- **No iPhone testing:** Safari, the maps apps and the native proof of concept need Edward's devices.
- **No paid provider runs:** there's no key, and none should exist until Edward decides.
