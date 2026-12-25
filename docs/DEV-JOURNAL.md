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

**Open in this session:** mutation checks on the address-search branch; the national sweep results; the review package and Edward's decision list; the Drive report.
