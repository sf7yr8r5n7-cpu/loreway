# Address search: provider evaluation and proposed architecture

**Status:** draft for Mike's review, 21 Dec 2026. Docs and a test tool only: **no app change, no account, no key, no purchase, no provider chosen.** #55 stays a fallback and isn't part of this.

## 1. Summary

- **The live search is weak in two separate ways.** For 38 full public addresses in the lower 48, the live site would accept 25. Photon had no exact answer for 9. In the other 4 it returned the right address and **Loreway's own matching turned it down or asked again**.
- **Census can't be the main provider.** It has no as-you-type search, and it accepted three house numbers we made up.
- **Google, Mapbox and HERE are not accuracy-tested yet.** Each needs an account and key. The tool is ready to run them on the same list.
- **The map matters as much as the price.** Google's and Mapbox's terms don't allow their geocoding results alongside our OpenStreetMap map. HERE's terms appear to, with conditions.
- **Proposed next step:** test all three on free allowances. HERE is the first candidate because it fits the current map; Google is the quality yardstick. This is a testing order, not a choice of provider.

## 2. What was tested

- **42 real addresses:** 13 city, 13 residential-street, 12 rural, 4 in Alaska, Hawaii and Puerto Rico. Three spellings each: abbreviated, spelled out, and lower case without commas or ZIP.
- **Also:** 6 made-up house numbers, 3 ambiguous entries, 11 as-you-type checks.
- **How:** `tools/address-eval/run.mjs`, live in GitHub Actions. It uses the app's own matching functions from `dist/route.js`.
- **"Right"** means house number and street match, plus the ZIP, or the city and state.

**Limits**
- Public buildings and parks only, because this repository is public. "Residential" means a house museum on a residential street, so **ordinary homes are untested**.
- I didn't have the address Mike used, so his exact failure isn't reproduced here. The failures below are the same kind.
- There's no surveyed position to compare with. Distances are Census against Photon.
- One run on one day. It isn't a load or uptime test.

## 3. Results

| | Photon (live today) | Census | Google | Mapbox | HERE |
|---|---|---|---|---|---|
| City (13) | 11 | 8 | not run | not run | not run |
| Residential street (13) | 12 | 12 | not run | not run | not run |
| Rural (12) | 6 | 6 | not run | not run | not run |
| AK, HI, PR (4) | 0 (the app limits it to the lower 48) | 2 | not run | not run | not run |
| Made-up numbers accepted (6) | 0 | **3** | not run | not run | not run |
| As-you-type | yes | no | yes | yes | yes |
| Median reply | 0.16 s | 0.13 s | – | – | – |

At least one of the two free services had the right address for 35 of the 38 lower-48 addresses.

### Failures Loreway can fix itself
| Address | What went wrong |
|---|---|
| 4 Jersey St, Boston 02215 | Photon found it but lists ZIP 02115, so we rejected it |
| 2648 W Grand Blvd, Detroit 48208 | Same: Photon lists ZIP 48200 |
| 13000 SD Highway 244, Keystone | Found as "Highway 244"; we don't treat the "SD" as optional |
| 600 E Grand Ave, Chicago | Several results with the same address, so we ask which one |

### Census: silent substitution
This is exactly what the brief rules out. Census returned these as matches:

| Asked for | Got |
|---|---|
| 200 **N** Spring St, Los Angeles | 200 **S** Spring St |
| 2648 **W** Grand Blvd, Detroit | 2648 **E** Grand Blvd |
| 1 **Zion Park Blvd**, Springdale | 1 **Park Ln** |
| 700 Clark Ave, St. Louis **63102** | 700 Clark Ave, **63119** |
| 1602 Pennsylvania Ave NW (made up) | accepted as real |

- Our matching rules caught the first three. Without the ZIP, they **accepted** the wrong Clark Ave.
- Census estimates a position along a street's number range, so it can't show that a house exists.
- Census and Photon were typically about 230 ft apart (20 addresses). Three were far apart: Vin Scully Ave and Highway 244 by nearly half a mile, and **1000 US Highway 36, Estes Park, by about 3 miles**.

### As you type (Photon, 11 addresses)
| Typed | Right address in the list |
|---|---|
| House number and about 3 letters | 4 |
| Whole street line | 9 |
| Street and city | 10 |

Google-style search should get there within the first few letters. This is the clearest gap.

## 4. Providers compared

| | Google | Mapbox | HERE | Census |
|---|---|---|---|---|
| **Free each month** | 10,000 suggestions + 10,000 details | 100,000 temporary lookups, or 500 Search Box sessions | 30,000 per product* | All free |
| **First paid rate per 1,000** | $2.83 suggestion, $5 details | $0.75 lookup, or $3 session | About $0.88* | – |
| **With our OpenStreetMap map** | **Not allowed** | Geocoding: **only with a Mapbox map**. Search Box: not confirmed | Appears allowed if sources are distinguishable and credited | No restriction found |
| **Keeping results** | Positions up to 30 days; place IDs longer | Temporary results can't be stored; permanent lookups cost $5 | Up to 30 days | No limit found |
| **Privacy** | Collects search terms and IP addresses, and may keep and use them | Not reviewed yet | We must show users HERE's terms and privacy policy if personal data is sent | Policy not reviewed |
| **Says how exact a result is** | Yes | Yes (rooftop, parcel, interpolated…) | Yes (point address or interpolated) | No, always estimated |
| **Default rate limit** | Not checked | 1,000/min lookups; 10/s Search Box | Not checked | Not published on the API page |

\* Secondary sources. HERE's own page shows the 30,000 free tier but rates vary by account. One source lists only 5,000 free for *Autosuggest*. Confirm inside an account.

**Two terms that matter for Loreway**
- **Google** bars its map content from text-to-speech, and its core services from apps embedded in a vehicle. A narrator reading out a Google-supplied address would be a problem.
- **HERE** also bars built-in vehicle systems, but exempts a phone screen projected to the car.

**Photon** is what we use now. Its maintainer describes the public server as for demos and testing, with no availability promise. It isn't a base for a commercial launch. Hosting our own copy is possible, but has the same address gaps.

### Estimated monthly cost
Assumes 8 suggestion requests and 1 final lookup per address (two addresses per trip).

| Addresses a month | Google | Mapbox lookups | Mapbox Search Box | HERE* |
|---|---|---|---|---|
| 1,000 | $0 | $0 | $1.50 | $0 |
| 10,000 | $198 | $0 | $28.50 | $44 |
| 100,000 | $2,123 | $540 | $299 | $739 |

These leave out map costs. Google, and Mapbox lookups, would also mean replacing the planner's map.

## 5. Proposed architecture

```
From / To box ──> address module ──> provider adapter ──> small server function ──> provider
                      │                                    (holds the key, limits use,
                      └─ one rule decides the status        logs no addresses)
```

1. **One address module for both boxes,** on the home page and in the planner. The provider sits behind an adapter, so it can be swapped.
2. **Suggestions as you type:** from 3 characters, after a short pause, older requests cancelled. Built-in cities and Loreway places still appear first and work offline.
3. **Every result has one status, always shown:**

| Status | When | What happens |
|---|---|---|
| **Exact address** | Number, street, and city or ZIP match, and the provider reports a building or address point | Used |
| **Approximate** | The provider only estimated the position | Labelled; used only if the person confirms |
| **Different from what you typed** | Any part was changed, including N/S/E/W or ZIP | The difference is shown; the person confirms |
| **Several matches** | More than one fits | The person picks |
| **Not found** or **no answer** | | Says which, with Try again and the #55 hand-off |

4. **Never silent:** a changed house number, direction, street, city, state or ZIP is never accepted automatically.
5. **Abbreviations:** the provider does most of this. Our own check stays as the safety net.
6. **Keys:** never in the repository or page. GitHub Pages can't hold a secret, so a small server function is needed. That is a **new hosting decision**.
7. **Privacy:** no device location sent, no addresses in logs, links or saved trips (the #50 rules stay). The notice names the new provider before anything is typed.
8. **Spending limits:** a daily cap in the function and in the provider account. At the cap, search says it's unavailable; it doesn't run up a bill.

**Census's place:** at most a second opinion, never proof that an address is exact. It would also need the server function, because it doesn't support normal browser requests.

## 6. Proposed order

| Step | What | Needs |
|---|---|---|
| A | Mike reviews this document | Mike |
| B | Run Google, Mapbox and HERE on the same list; Edward and Mike also try ordinary home addresses privately, never in the repository | Edward's OK for test accounts |
| C | Choose the provider, map and hosting | Edward |
| D | Build behind a switch, in its own PR | Edward's OK |
| E | Test on a real iPhone, then release | Mike's review, Edward's OK |

**Optional now:** a small PR fixing the four failures in section 3 that are our own. It would show a ZIP difference and ask, not ignore it. It costs nothing but doesn't solve the as-you-type gap.

**Proposed pass mark for step B:** at least 95% of the lower-48 list right, no made-up number shown as exact, no silent changes, and the right address in the first five by the time the street line is typed.

## 7. Questions for Mike

1. Is the status table in section 5 strict enough?
2. Is the 95% pass mark right, and which kinds of address should be added?
3. Do you read the HERE and Google map terms the same way? Someone qualified should confirm them before a contract.
4. Should the four matching fixes go ahead now, or wait for the new module?
5. Which kind of address failed for you: home, rural or business? Please **don't post a private address** here.

## 8. Every address

✓ right, ✗ wrong or missing. Abbreviated form with city, state and ZIP.

| Address | Kind | Live site today (Photon) | Photon’s best answer | Census’s best answer |
|---|---|---|---|---|
| 200 N Spring St, Los Angeles, CA 90012 | urban | accepted | ✓ 200 North Spring Street, Los Angeles, CA 90012 | ✗ 200 S SPRING ST, LOS ANGELES, CA 90012 |
| 1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102 | urban | accepted | ✓ 1 Dr. Carlton B. Goodlett Place, San Francisco, CA 94102 | ✗ 1 DR CARLTON P GOODLETT PL, SAN FRANCISCO, CA 94102 |
| 400 Broad St, Seattle, WA 98109 | urban | accepted | ✓ 400 Broad Street, Seattle, WA 98109 | ✓ 400 BROAD ST, SEATTLE, WA 98109 |
| 1000 Vin Scully Ave, Los Angeles, CA 90012 | urban | accepted | ✓ 1000 Vin Scully Avenue, Los Angeles, CA 90012 | ✓ 1000 VIN SCULLY AVE, LOS ANGELES, CA 90012 |
| 200 E Colfax Ave, Denver, CO 80203 | urban | accepted | ✓ 200 East Colfax Avenue, Denver, CO 80203 | ✓ 200 E COLFAX AVE, DENVER, CO 80203 |
| 300 Alamo Plaza, San Antonio, TX 78205 | urban | “No exact match” | ✗ Alamo Plaza, San Antonio, TX 78205 | ✓ 300 ALAMO PLZ, SAN ANTONIO, TX 78205 |
| 233 S Wacker Dr, Chicago, IL 60606 | urban | accepted | ✓ 233 South Wacker Drive, Chicago, IL 60606 | ✓ 233 S WACKER DR, CHICAGO, IL 60606 |
| 600 E Grand Ave, Chicago, IL 60611 | urban | asks to choose | ✓ 600 East Grand Avenue, Chicago, IL 60611 | ✗ nothing |
| 700 Clark Ave, St. Louis, MO 63102 | urban | accepted | ✓ 700 Clark Avenue, Saint Louis, MO 63102 | ✗ 700 CLARK AVE, SAINT LOUIS, MO 63119 |
| 350 5th Ave, New York, NY 10118 | urban | accepted | ✓ 350 5th Avenue, New York, NY 10118 | ✓ 350 5TH AVE, NEW YORK, NY 10118 |
| 4 Jersey St, Boston, MA 02215 | urban | “No exact match” | ✓ 4 Jersey Street, Boston, MA 02115 | ✓ 4 JERSEY ST, BOSTON, MA 02215 |
| 1 Citizens Bank Way, Philadelphia, PA 19148 | urban | “No exact match” | ✗ 2001 South Broad Street, Philadelphia, PA 19148 | ✗ nothing |
| 1600 Pennsylvania Ave NW, Washington, DC 20500 | urban | accepted | ✓ 1600 Pennsylvania Avenue Northwest, Washington, DC 20500 | ✓ 1600 PENNSYLVANIA AVE NW, WASHINGTON, DC 20500 |
| 4 Westmoreland Pl, Pasadena, CA 91103 | residential | accepted | ✓ 4 Westmoreland Place, Pasadena, CA 91103 | ✓ 4 WESTMORELAND PL, PASADENA, CA 91103 |
| 1340 Pennsylvania St, Denver, CO 80203 | residential | accepted | ✓ 1340 Pennsylvania Street, Denver, CO 80203 | ✓ 1340 PENNSYLVANIA ST, DENVER, CO 80203 |
| 951 Chicago Ave, Oak Park, IL 60302 | residential | accepted | ✓ 951 Chicago Avenue, Oak Park, IL 60302 | ✓ 951 CHICAGO AVE, OAK PARK, IL 60302 |
| 5757 S Woodlawn Ave, Chicago, IL 60637 | residential | accepted | ✓ 5757 South Woodlawn Avenue, Chicago, IL 60637 | ✓ 5757 S WOODLAWN AVE, CHICAGO, IL 60637 |
| 2648 W Grand Blvd, Detroit, MI 48208 | residential | “No exact match” | ✓ 2648 West Grand Boulevard, Detroit, MI 48200 | ✗ 2648 E GRAND BLVD, DETROIT, MI 48208 |
| 413 S 8th St, Springfield, IL 62701 | residential | accepted | ✓ 413 South 8th Street, Springfield, IL 62701 | ✓ 413 S 8TH ST, SPRINGFIELD, IL 62701 |
| 501 Auburn Ave NE, Atlanta, GA 30312 | residential | accepted | ✓ 501 Auburn Avenue Northeast, Atlanta, GA 30312 | ✓ 501 AUBURN AVE NE, ATLANTA, GA 30312 |
| 907 Whitehead St, Key West, FL 33040 | residential | accepted | ✓ 907 Whitehead Street, Key West, FL 33040 | ✓ 907 WHITEHEAD ST, KEY WEST, FL 33040 |
| 3764 Elvis Presley Blvd, Memphis, TN 38116 | residential | “No exact match” | ✗ 3411 3411 Elvis Presley Boulevard, Memphis, TN 38116 | ✓ 3764 ELVIS PRESLEY BLVD, MEMPHIS, TN 38116 |
| 306 Elvis Presley Dr, Tupelo, MS 38804 | residential | accepted | ✓ 306 Elvis Presley Drive, Tupelo, MS 38804 | ✓ 306 ELVIS PRESLEY DR, TUPELO, MS 38804 |
| 83 Beals St, Brookline, MA 02446 | residential | accepted | ✓ 83 Beals Street, Brookline, MA 02446 | ✓ 83 BEALS ST, BROOKLINE, MA 02446 |
| 351 Farmington Ave, Hartford, CT 06105 | residential | accepted | ✓ 351 Farmington Avenue, Hartford, CT 06105 | ✓ 351 FARMINGTON AVE, HARTFORD, CT 06105 |
| 28 E 20th St, New York, NY 10003 | residential | accepted | ✓ 28 East 20th Street, New York, NY 10003 | ✓ 28 E 20TH ST, NEW YORK, NY 10003 |
| 5001 Highway 395, Independence, CA 93526 | rural | accepted | ✓ 5001 Highway 395, Independence, CA 93526 | ✗ nothing |
| 20 S Entrance Rd, Grand Canyon, AZ 86023 | rural | accepted | ✓ 20 South Entrance Road, Grand Canyon, AZ 86023 | ✗ nothing |
| 149 State Highway 110, Devils Tower, WY 82714 | rural | “No exact match” | ✗ 56 State Highway 110, Devils Tower, WY 82714 | ✓ 149 HWY 110, DEVILS TOWER, WY 82714 |
| 64 Grinnell Dr, West Glacier, MT 59936 | rural | “No exact match” | ✗ Grinnell Drive, West Glacier, MT 59936 | ✓ 64 GRINNELL DR, WEST GLACIER, MT 59936 |
| 1 Zion Park Blvd, Springdale, UT 84767 | rural | accepted | ✓ 1 Zion Park Boulevard, Springdale, UT 84767 | ✗ 1 PARK LN, SPRINGDALE, UT 84767 |
| 1000 US Highway 36, Estes Park, CO 80517 | rural | accepted | ✓ 1000 US Hwy 36, Estes Park, CO 80517 | ✓ 1000 US HWY 36, ESTES PARK, CO 80517 |
| 727 Carlsbad Caverns Hwy, Carlsbad, NM 88220 | rural | “No exact match” | ✗ 727 Carlsbad Cavern Highway, Carlsbad, NM 88220 | ✗ 727 CARLSBAD CAVERN HWY, CARLSBAD, NM 88220 |
| 13000 SD Highway 244, Keystone, SD 57751 | rural | “No exact match” | ✓ 13000 Highway 244, Keystone, SD 57751 | ✓ 13000 STATE HWY 244, KEYSTONE, SD 57751 |
| 25216 Ben Reifel Rd, Interior, SD 57750 | rural | accepted | ✓ 25216 Ben Reifel Road, Interior, SD 57750 | ✗ 25216 BEN REIFEL PL, INTERIOR, SD 57750 |
| 9922 Front St, Empire, MI 49630 | rural | “No exact match” | ✗ 9922 West Front Street, Empire, MI 49630 | ✗ 9922 W FRONT ST, EMPIRE, MI 49630 |
| 107 Park Headquarters Rd, Gatlinburg, TN 37738 | rural | “No exact match” | ✗ 1230 East Parkway, Gatlinburg, TN 37738 | ✓ 107 PARK HEADQUARTERS RD, GATLINBURG, TN 37738 |
| 3655 US Highway 211 E, Luray, VA 22835 | rural | “No exact match” | ✗ US Highway 211, Luray, VA 22835 | ✓ 3655 US HWY 211, LURAY, VA 22835 |
| 240 W 5th Ave, Anchorage, AK 99501 | outside | nothing found | ✗ nothing | ✓ 240 W 5TH AVE, ANCHORAGE, AK 99501 |
| 364 S King St, Honolulu, HI 96813 | outside | “No exact match” | ✗ 364 North King Street, Xenia, OH 45385 | ✓ 364 S KING ST, HONOLULU, HI 96813 |
| 1 Arizona Memorial Pl, Honolulu, HI 96818 | outside | nothing found | ✗ nothing | ✗ nothing |
| 501 Calle Norzagaray, San Juan, PR 00901 | outside | nothing found | ✗ nothing | ✗ 501 CLL NORZAGARAY, SAN JUAN, PR 00901 |

## 9. Sources

- Google: [prices](https://developers.google.com/maps/billing-and-pricing/pricing), [session billing](https://developers.google.com/maps/documentation/places/web-service/session-pricing), [terms](https://cloud.google.com/maps-platform/terms) §3.2.3 and §4.4, [service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms) B.6, B.14 and A.3
- Mapbox: [prices](https://www.mapbox.com/pricing) (Search Box rates are introductory), [geocoding](https://docs.mapbox.com/api/search/geocoding/), [Search Box](https://docs.mapbox.com/api/search/search-box/)
- HERE: [platform terms](https://legal.here.com/en-gb/terms/here-platform-terms) 6.2–6.4, [price page](https://www.here.com/get-started/pricing), secondary prices from [Geocodio](https://www.geocod.io/compare-geocoding-services/here-geocoding-vs-geocodio-comparison) (a competitor) and [Placematic](https://placematic.com/here-location-services/here-pricing/) (a reseller); 5,000 Autosuggest figure from [Company URL Finder](https://companyurlfinder.com/blogs/best-google-maps-apis/)
- Census: [geocoder API](https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html)
- Photon: [maintainer's note on the public server](https://lists.openstreetmap.org/pipermail/photon/2023-June/000209.html)

Some terms pages were read from copies saved in October 2026. Re-check them before signing up.
