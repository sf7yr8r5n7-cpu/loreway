# Address search: provider evaluation and proposed architecture

**Status:** draft for Mike's third review, 22 Dec 2026, corrected after his review of `c2854f6`. Evaluation tool and docs only: **no app change, no account, no key, no purchase, no provider chosen.** #55 stays a fallback. The matching fixes are in their own PR, #59.

## 1. Summary

- **The live search fails for most ordinary addresses.** On 167 addresses sampled from public records, it accepted 39 (23%). Only **29 (17%) were fully exact**; the other 10 had an apartment number that nothing confirmed, and the live site doesn't say so.
- **The cause is missing data.** Photon had the right building for only 44 of the 167. Better matching can't fix that.
- **Census had the right building for 102 of 167**, but it estimates positions, has no as-you-type search, and changes addresses without saying so.
- **Google, Mapbox and HERE are still not run.** When they are, every service gets the same addresses.
- **Next:** HERE first, then Google as the quality benchmark.

## 2. What changed after Mike's second review

| Mike asked for | Done |
|---|---|
| Apartment numbers must not be scored as exact when missing or different | A missing one is **"unit unconfirmed"**, a different one "differs". Neither counts as exact |
| A missing direction must not pass as an exact suggestion | A suggestion may leave out **only the ZIP code**, because Google's do. The final result must still have it |
| Separate the words from the position | Two separate tables (section 3). A service that claims an exact point but is over 300 ft off is flagged |
| Choose and retrieve in the same session | The test types, chooses the right suggestion, retrieves it with the same session, then checks what came back. HERE has no session token, so its result is retrieved by the chosen suggestion's ID |
| Same addresses for every provider | One fixed comparison set of 77, with a printed fingerprint. A paid run also runs Photon and Census on it, and stops before any paid request if the fingerprint differs |
| Stronger paid-run authorization | Section 6 |
| Northeast / NE confusion (found in #59) | This tool's scoring had a similar flaw; fixed here too |

## 3. Results

### Words: is it the address that was typed?
"Exact" means nothing typed was changed or left out: house number, direction, street, type, unit, city, state, ZIP.

| Records | Tested | Live site: exact | Live site: unit unconfirmed | Photon: exact / unit unconfirmed | Census: exact / unit unconfirmed |
|---|---|---|---|---|---|
| Homes | 15 | 3 | – | 3 / – | 11 / – |
| City, type not recorded | 45 | 10 | – | 12 / – | 31 / – |
| Apartment buildings | 50 | 4 | 10 | 4 / 13 | 3 / 31 |
| Businesses | 24 | 6 | – | 6 / – | 18 / – |
| Rural | 33 | 6 | – | 6 / – | 8 / – |
| **All** | **167** | **29 (17%)** | **10** | **31 / 13** | **71 / 31** |

- **Neither free service ever confirmed an apartment number.** The few exact apartment buildings are records without a unit.
- **The live site never accepted a different address** in this sample. It fails by refusing.
- **With #59:** the same 29 and 10. It explains refusals better; it doesn't find more addresses.

### Place: how far from the official position?
Only for results with the right building.

| | Positions checked | Within 100 ft | 100–300 ft | Over 300 ft |
|---|---|---|---|---|
| Photon | 44 | 36 | 6 | **2, though marked as an exact point** |
| Census (always estimated) | 102 | 30 | 54 | 18 |

So the right words don't guarantee the right place, and a provider's own "exact" label needs checking too.

### The comparison set every provider will get
Fingerprint **`5037505efde7`**: 60 records, 11 public buildings, 6 made-up numbers.

| | Live site | Photon | Census | HERE, Google, Mapbox |
|---|---|---|---|---|
| Records (60): exact / unit unconfirmed | 10 / 3 | 11 / 4 | 28 / 11 | not run |
| Public buildings (11): exact | 10 | 10 | 8 | not run |
| Made-up numbers returned as a match (6) | – | 0 | **3** | not run |

### As you type, then choose (Photon)
| Right address in the first five | Public buildings (11) | Records (42) |
|---|---|---|
| After 1–3 letters of the street | 4 | 2 |
| After 4–6 letters | 6 | 5 |
| After the whole street line | 0 | 3 |
| Never | 1 | **32** |
| **Chosen result still exact** | 10 of 10 | 10 of 10 |

Photon's list already holds the final details, so for Photon this doesn't test a separate retrieval. For the other three it does.

### Limits
- The sample isn't a national average. The database doesn't cover every county (Los Angeles and Inyo County had none), and only some states record whether an address is a home.
- Some records carry a direction or city name people wouldn't type, so a few "differs" results are harsh.
- Official positions can be a building, a driveway or a parcel, so small distances mean little.
- Edward's failing address isn't in any file, log or test. An ordinary city street address failing is **consistent** with these results, but that isn't a reproduction.

## 4. Providers compared

| | Google | Mapbox | HERE | Census |
|---|---|---|---|---|
| **Free each month** | 10,000 suggestions + 10,000 details | 500 Search Box sessions, or 100,000 temporary lookups | 30,000 per product* | All free |
| **First paid rate per 1,000** | $2.83 suggestion, $5 details | $3 session, or $0.75 lookup | About $0.88* | – |
| **With our OpenStreetMap map** | Places API: **not allowed**. Places UI Kit: allowed (section 5) | Geocoding: **Mapbox map only**. Search Box: not confirmed | Appears allowed if sources are distinguishable and credited | No restriction found |
| **Keeping results** | Positions up to 30 days | Temporary use only; permanent lookups cost $5 | Up to 30 days | No limit found |
| **Privacy** | Collects search terms and IP addresses, and may keep and use them | Not reviewed yet | We must show users HERE's terms and privacy policy if personal data is sent | Policy not reviewed |
| **Says how exact a result is** | Yes | Yes | Yes (point address or interpolated) | No, always estimated |
| **Confirms an apartment number** | To be tested | No unit field documented | US units need [restricted access](https://docs.here.com/geocoding-and-search/reference/get_geocode); the [autocomplete guide](https://docs.here.com/geocoding-and-search/docs/code-autocomplete-mpa) lists only Australia and New Zealand | Never did |

\* Secondary sources; HERE's rates vary by account. One source lists only 5,000 free for *Autosuggest*. The test uses *Autocomplete*. Confirm inside an account.

**Vehicle and voice terms:** Google bars its map content from text-to-speech and its core services from apps embedded in a vehicle. HERE also bars built-in vehicle systems, but exempts a phone screen projected to the car.

**Photon** is what we use now. Its maintainer describes the public server as for demos and testing, with no availability promise.

### Estimated monthly cost
Assumes 8 suggestion requests and 1 final lookup per address. Map costs are extra.

| Addresses a month | Google Places API | Google UI Kit | Mapbox Search Box | HERE* |
|---|---|---|---|---|
| 1,000 | $0 | $0 | $1.50 | $0 |
| 10,000 | $198 | $0 | $28.50 | $44 |
| 100,000 | $2,123 | $990 | $299 | $739 |

## 5. Google Places UI Kit

**Mike is right about the exception.** Section 15.1 of Google's service terms allows the UI Kit with any map, including a non-Google one, and says it overrides the general ban.

| Question | Finding |
|---|---|
| Can we keep our map? | Yes, under 15.1, with Google's attribution unaltered and Google content clearly marked |
| What do we get back? | The search box returns only a place ID. Google's example then reads the position from a Place Details element |
| Keeping results | Positions up to 30 days |
| Price | Autocomplete: 10,000 sessions free, then $10 per 1,000. Details: 10,000 free, then $1 per 1,000 |
| Can we test it automatically? | **No documented way.** The suggestion list isn't documented as readable, so it needs a scripted test by hand |
| Can our strict rules apply? | **Partly.** Google draws the box and clears it on selection. We'd have to capture the typed text ourselves and read the address from the details element; the second part is unconfirmed |
| Is it finished? | **Unclear.** Its overview page still says Experimental, while the service terms and price list treat it as a normal product. Ask Google |
| Routing with the position | Not addressed in the UI Kit terms |

**Decision (Mike):** keep it as an experimental candidate and don't depend on it for production yet. The open points are whether it's stable, and whether it lets us prove that nothing was substituted. The voice and vehicle terms still apply.

## 6. Rules for paid tests

**No paid request can happen today:** there's no key, and the paid workflow can't start until it's on `main`.

### Edward's control: the key
The authorization line is a **record**, not proof, because Edward, Steve and Mike work through one GitHub account. What really controls a run is the key:

1. **Edward owns the provider account.** Steve and Mike never have its login.
2. **A new key for each evaluation,** limited to the search services being tested, with a daily quota and budget alert set in the provider's account.
3. **Edward enters it himself** in that provider's own GitHub environment, never in chat, a file or a repository secret.
4. **Edward deletes the key at the provider after the run.** After that, nothing in GitHub can spend anything.

**Remaining gap:** while a key is in GitHub, anyone using the shared account could change the workflow or approve a run. The provider's quota is the backstop. A separate GitHub login for Edward, as the only approver, would narrow this; it's his choice.

### What the workflow enforces
| Control | How |
|---|---|
| **Exact authorization** | "Edward authorizes here up to $1 on 2026-12-23 for sample 5037505efde7 at commit (40 characters)": one service, amount, day (UTC), address sample and commit |
| **Used once** | The same line can't start a second run, and a run can't be re-run |
| **Only from `main`,** started by hand | Refused from any branch, pull request, push, fork, other workflow or computer |
| **Checked before the key is available** | A first job with no key checks all of this, and that the provider's environment requires a reviewer and allows only `main`. If it can't check, it stops |
| **One key at a time** | Each provider has its own environment. A run stops if another provider's key is present |
| **Request caps** | 300 suggestions and 110 retrievals per run. Failed paid requests aren't retried; it stops after 8 failures in a row |
| **Most one run can cost** | HERE $0.36, Google $1.40, Mapbox $0.90, at list price with no free allowance. The code refuses any setup that could pass $2 |
| **Nothing stored** | Provider text, positions and IDs stay in memory. Only totals are printed; no file or artifact is saved |
| **Private addresses** | Refused on GitHub, and refused from inside the repository folder. On Edward's own computer the tool prints totals only |

HERE's price for retrieving a suggestion wasn't confirmed; the estimate uses the same $0.88 rate. Check it in the account before authorizing.

## 7. Proposed architecture

```
From / To box ──> address module ──> provider adapter ──> small server function ──> provider
                      │                                    (holds the key, limits use,
                      └─ one rule decides the status        logs no addresses)
```

1. **One address module for both boxes,** with the provider behind an adapter so it can be swapped. The UI Kit wouldn't fit this shape: it runs in the page with a website-restricted key.
2. **Suggestions as you type:** from 3 characters, after a short pause, older requests cancelled. Built-in cities and Loreway places still come first and work offline.
3. **Every result has one status, always shown:**

| Status | When | What happens |
|---|---|---|
| **Exact address** | Every typed part is confirmed, including a typed unit, and the provider reports a building or address point | Used |
| **Approximate** | Every typed part matches, but the position is estimated | Labelled; used only if the person confirms |
| **Different from what you typed** | House number, direction, street, type, highway type, city, state or ZIP was changed or left out | The difference is named; the person decides |
| **Building found, unit not confirmed** | An apartment was typed but not returned | Says so |
| **Several matches** | More than one fits | The person picks |
| **Not found** or **no answer** | | Says which, with Try again and the #55 hand-off |

4. **Keys:** never in the repository or page source, except a website-restricted key if the UI Kit is chosen. GitHub Pages can't hold a secret, so the server function is a **new hosting decision**.
5. **Privacy:** no device location sent; no addresses in logs, links or saved trips. The notice names the new provider before anything is typed.
6. **Spending limits:** a daily cap in the function and in the provider account. At the cap, search says it's unavailable.

## 8. Order and pass mark

| Step | What | Needs |
|---|---|---|
| A | Mike reviews this version and #59 | Mike |
| B1 | Run HERE | Edward: account, authorization, key |
| B2 | Run Google; test the UI Kit by hand | Edward: the same, separately |
| B3 | Mapbox, only if HERE and Google leave a reason to | Edward |
| C | Choose provider, map and hosting | Edward |
| D | Build behind a switch, in its own PR, then test on an iPhone | Mike's review, Edward's OK |

**Preliminary pass mark (Mike):** 95% exact, and **zero** silent substitutions. The comparison set has 71 real addresses, so 95% allows three misses and the margin is wide. A provider that passes should get a second, larger authorized run before anyone commits to it.

## 9. Questions for Mike

1. **Apartments and the 95%:** HERE may not be able to confirm US units without restricted access. Should "right building, unit unconfirmed" count toward the 95% if it's labelled, or should units be reported on their own?
2. **Position:** should there be a pass mark for distance too? I suggest 95% of exact results within 300 ft.
3. **Order of merging:** the paid workflow can only start from `main`, so #58 would have to be merged before HERE can be tested. Do you agree, once you've approved it and Edward has authorized it?

## 10. Public addresses, one by one

✓ exact, ≠ a part differs, ✗ not found or another address.

| Address | Live site | Photon | Census |
|---|---|---|---|
| 200 N Spring St, Los Angeles, CA 90012 | accepted | ✓ | ≠ direction: 200 S SPRING ST, LOS ANGELES, CA 90012 |
| 1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102 | accepted | ✓ | ✗ 1 DR CARLTON P GOODLETT PL, SAN FRANCISCO, CA 94102 |
| 400 Broad St, Seattle, WA 98109 | accepted | ✓ | ✓ |
| 1000 Vin Scully Ave, Los Angeles, CA 90012 | accepted | ✓ | ✓ |
| 200 E Colfax Ave, Denver, CO 80203 | accepted | ✓ | ✓ |
| 300 Alamo Plaza, San Antonio, TX 78205 | refused | ✗ Alamo Plaza, San Antonio, TX 78205 | ✓ |
| 233 S Wacker Dr, Chicago, IL 60606 | accepted | ✓ | ✓ |
| 600 E Grand Ave, Chicago, IL 60611 | asks which | ✓ | ✗ nothing |
| 700 Clark Ave, St. Louis, MO 63102 | accepted | ✓ | ≠ ZIP: 700 CLARK AVE, SAINT LOUIS, MO 63119 |
| 350 5th Ave, New York, NY 10118 | accepted | ✓ | ✓ |
| 4 Jersey St, Boston, MA 02215 | refused | ≠ ZIP: 4 Jersey Street, Boston, MA 02115 | ✓ |
| 1 Citizens Bank Way, Philadelphia, PA 19148 | refused | ✗ 2001 South Broad Street, Philadelphia, PA 19148 | ✗ nothing |
| 1600 Pennsylvania Ave NW, Washington, DC 20500 | accepted | ✓ | ✓ |
| 4 Westmoreland Pl, Pasadena, CA 91103 | accepted | ✓ | ✓ |
| 1340 Pennsylvania St, Denver, CO 80203 | accepted | ✓ | ✓ |
| 951 Chicago Ave, Oak Park, IL 60302 | accepted | ✓ | ✓ |
| 5757 S Woodlawn Ave, Chicago, IL 60637 | accepted | ✓ | ✓ |
| 2648 W Grand Blvd, Detroit, MI 48208 | refused | ≠ ZIP: 2648 West Grand Boulevard, Detroit, MI 48200 | ≠ direction: 2648 E GRAND BLVD, DETROIT, MI 48208 |
| 413 S 8th St, Springfield, IL 62701 | accepted | ✓ | ✓ |
| 501 Auburn Ave NE, Atlanta, GA 30312 | accepted | ✓ | ✓ |
| 907 Whitehead St, Key West, FL 33040 | accepted | ✓ | ✓ |
| 3764 Elvis Presley Blvd, Memphis, TN 38116 | refused | ✗ 3411 3411 Elvis Presley Boulevard, Memphis, TN 38116 | ✓ |
| 306 Elvis Presley Dr, Tupelo, MS 38804 | accepted | ✓ | ✓ |
| 83 Beals St, Brookline, MA 02446 | accepted | ✓ | ✓ |
| 351 Farmington Ave, Hartford, CT 06105 | accepted | ✓ | ✓ |
| 28 E 20th St, New York, NY 10003 | accepted | ✓ | ✓ |
| 5001 Highway 395, Independence, CA 93526 | accepted | ✓ | ✗ nothing |
| 20 S Entrance Rd, Grand Canyon, AZ 86023 | accepted | ✓ | ✗ nothing |
| 149 State Highway 110, Devils Tower, WY 82714 | refused | ✗ 56 State Highway 110, Devils Tower, WY 82714 | ≠ highway type missing: 149 HWY 110, DEVILS TOWER, WY 82714 |
| 64 Grinnell Dr, West Glacier, MT 59936 | refused | ✗ Grinnell Drive, West Glacier, MT 59936 | ✓ |
| 1 Zion Park Blvd, Springdale, UT 84767 | accepted | ✓ | ✗ 1 PARK LN, SPRINGDALE, UT 84767 |
| 1000 US Highway 36, Estes Park, CO 80517 | accepted | ✓ | ✓ |
| 727 Carlsbad Caverns Hwy, Carlsbad, NM 88220 | refused | ✗ 727 Carlsbad Cavern Highway, Carlsbad, NM 88220 | ✗ 727 CARLSBAD CAVERN HWY, CARLSBAD, NM 88220 |
| 13000 SD Highway 244, Keystone, SD 57751 | refused | ≠ highway type missing: 13000 Highway 244, Keystone, SD 57751 | ✓ |
| 25216 Ben Reifel Rd, Interior, SD 57750 | accepted | ✓ | ≠ street type: 25216 BEN REIFEL PL, INTERIOR, SD 57750 |
| 9922 Front St, Empire, MI 49630 | refused | ≠ direction: 9922 West Front Street, Empire, MI 49630 | ≠ direction: 9922 W FRONT ST, EMPIRE, MI 49630 |
| 107 Park Headquarters Rd, Gatlinburg, TN 37738 | refused | ✗ 1230 East Parkway, Gatlinburg, TN 37738 | ✓ |
| 3655 US Highway 211 E, Luray, VA 22835 | refused | ✗ US Highway 211, Luray, VA 22835 | ≠ direction missing: 3655 US HWY 211, LURAY, VA 22835 |
| 240 W 5th Ave, Anchorage, AK 99501 | refused | ✗ nothing | ✓ |
| 364 S King St, Honolulu, HI 96813 | refused | ≠ direction + city + state + ZIP: 364 North King Street, Xenia, OH 45385 | ✓ |
| 1 Arizona Memorial Pl, Honolulu, HI 96818 | refused | ✗ nothing | ✗ nothing |
| 501 Calle Norzagaray, San Juan, PR 00901 | refused | ✗ nothing | ✗ 501 CLL NORZAGARAY, SAN JUAN, PR 00901 |

## 11. Sources

- Test addresses: [National Address Database](https://catalog.data.gov/dataset/national-address-database-nad), U.S. Department of Transportation and its state and local partners
- Google: [prices](https://developers.google.com/maps/billing-and-pricing/pricing), [session billing](https://developers.google.com/maps/documentation/places/web-service/session-pricing), [terms](https://cloud.google.com/maps-platform/terms) §3.2.3 and §4.4, [service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms) B.6, B.14, B.15
- Places UI Kit: [overview](https://developers.google.com/maps/documentation/javascript/places-ui-kit/overview), [search box](https://developers.google.com/maps/documentation/javascript/places-ui-kit/basic-autocomplete)
- Mapbox: [prices](https://www.mapbox.com/pricing) (Search Box rates are introductory), [geocoding](https://docs.mapbox.com/api/search/geocoding/), [Search Box](https://docs.mapbox.com/api/search/search-box/)
- HERE: [platform terms](https://legal.here.com/en-gb/terms/here-platform-terms) 6.2–6.4, [Autocomplete](https://docs.here.com/geocoding-and-search/docs/autocomplete), [price page](https://www.here.com/get-started/pricing), secondary prices from [Geocodio](https://www.geocod.io/compare-geocoding-services/here-geocoding-vs-geocodio-comparison) (a competitor) and [Placematic](https://placematic.com/here-location-services/here-pricing/) (a reseller); 5,000 Autosuggest figure from [Company URL Finder](https://companyurlfinder.com/blogs/best-google-maps-apis/)
- Census: [geocoder API](https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html)
- Photon: [maintainer's note on the public server](https://lists.openstreetmap.org/pipermail/photon/2023-June/000209.html)

Some terms pages were read from copies saved in October 2026. Re-check them before signing up.
