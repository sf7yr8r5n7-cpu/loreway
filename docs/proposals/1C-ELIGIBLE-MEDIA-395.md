# 1C · Eligible-media review list: Highway 395 (existing shipped photos only)

**Status: draft for Edward's review.**
- **Done:** the relevance and content check.
- **Not done yet:** the source and licence check.
  - Wikimedia Commons and the Library of Congress refused automated page reads from Steve's workspace on 20 Dec 2026.
  - Each **Verified** column says "pending" until the source page has been read directly.
  - Nothing here is approved, and nothing is added to the app.

## Rules this list follows

The rules come from `docs/proposals/1C-PASSENGER-STORY-VIEW.md`, Decision 2:
- **Shipped photos only.** No new downloads or new media.
- **What doesn't count as clearance:** "already shipped" and a free-text credit.
- **What each allowlist entry needs:**
  - exact item ID and path;
  - canonical source URL;
  - creator;
  - licence or rights statement, with its URL;
  - required attribution and changes;
  - a date only if the source states one;
  - verification date and status;
  - allowed use.
- **Edward approves the evidenced subset.** That is a scoped G8 decision for the 1C pilot, not blanket clearance.
- **Anything not on the approved list stays out** of every 1C display, cue and fallback. A stop with nothing approved shows "No verified image available".
- **The existing gallery isn't changed by this list.** Doubts about it go to the separate rights audit (#12 / 2A).
- **The picture must belong to its stop,** and its caption must be accurate.

## Summary (68 shipped photos for the 14 stops)

| Result | Count | Meaning |
|---|---|---|
| **Shortlist** | 23 | Fits its stop; caption accurate or corrected below. Eligible once the source check confirms the licence. |
| **Optional** | 3 | Fits, but weaker. Edward may leave them out. |
| **Excluded after viewing** | 6 | Wrong place or period for the stop, subject unconfirmed, or unsuitable shape. |
| **Excluded at triage** | 36 | Not about the stop's story, a misleading place label, or third-party artwork. No licence check needed. |

**Coverage of the shortlist:** every stop has at least one picture. Stops 2, 3, 5, 10, 11, 12, 13 and 14 have exactly one.

**What none of the shipped photos shows:** the Owens Valley Paiute or their irrigation works, the subject of stop 13's story. Adding such a picture is new media, so it belongs in 1C-2 under #12, sourced with care.

## Shortlist and optional items

Each entry also records:
- **File:** `dist/` + the path shown; fingerprint = first 12 characters of the file's SHA-256.
- **Changes:** "resized and converted to WebP" for every item.
- **Allowed use (proposed):** Loreway Highway 395 tour, the listed stop only, in the Story view and the existing gallery, shown with its caption, credit and licence link.

The **Verified** columns (licence, creator and date confirmed on the source page) are **pending** for every row.

| ID | File · fingerprint | Shows | Caption to use | Source (canonical) | Credit as shipped (unverified) | Notes | Result |
|---|---|---|---|---|---|---|---|
| 1.9 | `photos/01fedcfaf47cb8.webp` · 7c7dde8f1d93 | The Cascades, where the aqueduct comes down into the San Fernando Valley | "The Cascades, the aqueduct's arrival in the San Fernando Valley" | loc.gov/item/ca3180 (HAER record) | Library of Congress · Prints & Photographs | Strongest picture for stop 1. The record holds several images, so the **exact image ID must be confirmed** before it's eligible. | Shortlist (stop 1) |
| 1.3 | `photos/ad860637520063.webp` · 5985069860a8 | The aqueduct intake: water leaving the Owens River | "The aqueduct's intake in the Owens Valley" | loc.gov/item/ca3161 (HAER record) | Library of Congress · Prints & Photographs | The shipped label says "Los Angeles, Los Angeles County", but the intake is in the Owens Valley; the caption is corrected. The exact image ID needs confirming. | Shortlist (stop 1) |
| 1.1 | `photos/25-1.webp` · b365d743e2c3 | Engineering cross-sections: open lined canal (Alabama Hills to Haiwee) and covered conduit (Mojave Division) | "Cross-sections of the aqueduct's canal and covered conduit" | commons File:Cross_Sections_of_Lined_and_Concrete_Conduit.png | Wikimedia Commons · Public domain | The source must confirm it comes from the first (1913) aqueduct, not the 1970 one. | Shortlist (stop 1) |
| 2.1 | `photos/26-0.webp` · 6ab54fcb1f5c | Tilted sandstone at Vasquez Rocks | "Vasquez Rocks" | commons File:Vasquez_Rocks_County_Park.jpg | Thomas from USA · CC BY 2.0 | Originally from Flickr; check that the Flickr licence review passed. | Shortlist (stop 2) |
| 3.1 | `photos/27-0.webp` · 391186ca7e42 | U.S. 395 crossing the desert at Victorville | "U.S. 395 at Victorville" | commons File:US395_victorville.jpg | Atanamir at English Wikipedia · Public domain | Confirm the public-domain reason (the uploader's own release). | Shortlist (stop 3) |
| 4.1 | `photos/28-0.webp` · 746e55c0c803 | Red Rock Canyon cliffs | "Red Rock Canyon" | commons File:Red_Rock_Canyon_State_Park_CA_001.JPG | Jean trans h+ · CC BY-SA 4.0 | — | Shortlist (stop 4) |
| 4.2 | `photos/28-3.webp` · f9dac2fe1ece | Red Rock Canyon with Joshua trees | "Red Rock Canyon, 1999" (year only if the source states it) | commons File:Red_Rock_Canyon_1999.jpg | Dominic Oldershaw · Public domain | Confirm it is Red Rock Canyon in California, and the PD reason. | Shortlist (stop 4) |
| 5.1 | `photos/29-0.webp` · 08d35b6d31fb | Indian Wells, across the highway | "Indian Wells" | commons File:Indian_Wells_across_SR14_2016-04-17.jpg | Junkyardsparkle · CC0 | — | Shortlist (stop 5) |
| 6.1 | `photos/30-0.webp` · a2e777154877 | Fossil Falls, the main drop | "Fossil Falls" | commons File:Fossil_Falls_main_drop.jpg | Blervis · CC0 | — | Shortlist (stop 6) |
| 6.2 | `photos/30-1.webp` · 5b80985cc8e3 | Fossil Falls channels | "Fossil Falls" | commons File:Fossil_Falls.JPG | Wvannorden · CC BY-SA 3.0 | — | Shortlist (stop 6) |
| 7.1 | `photos/31-1.webp` · 8ac539354717 | Owens Lake bed from orbit, labelled | "Owens Lake bed seen from orbit" | commons File:Owens.lake.arp.750pix.jpg | Wikimedia Commons · Public domain | Looks like a NASA astronaut photo. The source must name the creator (the shipped credit doesn't). | Shortlist (stop 7) |
| 7.2 | `photos/31-0.webp` · fafc93b507ff | Owens Lake from the Whitney Portal Road | "Owens Lake from the Whitney Portal Road" | commons File:Owens_Lake_from_Whitney_Portal_Road.jpg | Hurricanehink mobile · CC0 | — | Shortlist (stop 7) |
| 7.4 | `photos/31-3.webp` · 5f69a42376ff | Owens Lake from Horseshoe Meadows Road | "Owens Lake from Horseshoe Meadows Road" | commons File:Owens-Lake-from-Horseshoe-Meadows-Road.jpg | Eeek · CC BY 3.0 | — | Shortlist (stop 7) |
| 8.1 | `photos/32-0.webp` · 331170399d8f | Cerro Gordo and its mine workings | "Cerro Gordo" | commons File:CerroGordo_CA.jpg | LCGS Russ · CC BY 3.0 | — | Shortlist (stop 8) |
| 8.2 | `photos/32-2.webp` · a506e6c2b629 | Cerro Gordo buildings on the hillside | "Cerro Gordo, looking north" | commons File:Silver-mining_ghost_town_of_Cerro_Gordo,_Looking_N,_Inyo_Co.,_CA_-_panoramio.jpg | QKC · CC BY-SA 3.0 | From Panoramio; check that the licence review passed. | Shortlist (stop 8) |
| 8.3 | `photos/32-3.webp` · 985d08bb6ab9 | Cerro Gordo from above | "Cerro Gordo" | commons File:Cerro_Gordo_ghost_town,_Keeler,_California,_US_(5412117469).jpg | David Lofink · CC BY 2.0 | Originally from Flickr; check that the licence review passed. | Shortlist (stop 8) |
| 9.1 | `photos/33-0.webp` · 68c20a5037aa | Alabama Hills arch with the Sierra at dawn | "The Alabama Hills below the Sierra Nevada" | commons File:Alabamahills.jpg | steveberardi · CC BY-SA 2.0 | Originally from Flickr; check that the licence review passed. | Shortlist (stop 9) |
| 9.2 | `photos/33-1.webp` · e06ea92c1e48 | Rounded rock formations | "Rock formations in the Alabama Hills" | commons File:01-2007-AlabamaHills-02.jpg | Bobak Ha'Eri · CC BY-SA 2.5 | — | Shortlist (stop 9) |
| 10.1 | `photos/34-0.webp` · 206ec13a1b74 | Barracks and flagpole at Manzanar, with the Sierra behind | "Barracks at the Manzanar War Relocation Center" (as the National Archives titles it) | commons File:Manzanar_Relocation_Center…NARA_-_538128_-_restored.png → National Archives 538128 | Wikimedia Commons · Public domain | A U.S. government photo. The source must confirm the photographer and the National Archives title. Shown with neutral context only. | Shortlist (stop 10) |
| 11.1 | `photos/35-8.webp` · ac26912dc71f | Japanese Americans working a field at Manzanar, below Mount Williamson | "Farm workers at Manzanar, Mount Williamson behind" | commons File:Ansel_Adams_-_Farm_workers_and_Mt._Williamson.jpg → Library of Congress Ansel Adams Manzanar collection | Ansel Adams · Library of Congress | Confirm the Library of Congress rights statement for the Adams Manzanar collection. Neutral context only. | Shortlist (stop 11) |
| 12.1 | `photos/36-1.webp` · deb35e24d3cd | A radio dish at the observatory's open house | "Owens Valley Radio Observatory (open house)" | commons File:Owens_Valley_Radio_Observatory_Open_House.jpg | Blervis · CC BY 4.0 | The story says the site is private; the caption names the open house. | Shortlist (stop 12) |
| 13.2 | `photos/37-0.webp` · d3a2f2c42c90 | The Owens River winding across the valley floor | "The Owens River in the Owens Valley" | commons File:Owens_River_from_tableland-750px.jpg | The original uploader was Mav at English Wikipedia · CC BY-SA 1.0 | It shows the valley's waterways, which fits the story. It doesn't depict Paiute history, so the caption mustn't suggest it does. | Shortlist (stop 13) |
| 14.1 | `photos/38-0.webp` · 8fc4c6837efe | The Laws station building | "The station at Laws" | commons File:Laws_station_building,_circa_2006.jpg | David Jordan at English Wikipedia · CC BY-SA 3.0 | — | Shortlist (stop 14) |
| 7.3 | `photos/31-2.webp` · 7a5e916231cc | USGS map of Ice Age lakes, Owens Lake among them | "Ice Age lakes of eastern California (USGS map)" | commons File:California_Pleistocene_Lakes_USGS.png | George I Smith · Public domain | Accurate, but about the Ice Age, while the story is about the 1920s; it could mislead without the caption. | Optional (stop 7) |
| 13.15 | `photos/08f3070666055b.webp` · f9dfa57a0192 | Cattle in a meadow north of Bishop, with mountains | "Meadow north of Bishop" | loc.gov/item/2013633741 | Library of Congress · Carol M. Highsmith · 2012 | Only loosely tied to the story. Confirm the Highsmith public-domain statement. | Optional (stop 13) |
| 14.2 | `photos/38-2.webp` · c1361de8e1a2 | An arrastra (ore-grinding wheel) in a museum yard | "An arrastra at the Laws museum" (only if the source confirms it's at Laws) | commons File:Arrastra.jpg | HouseOfChange · CC BY-SA 4.0 | Exclude if the source doesn't place it at Laws. | Optional (stop 14) |

## Excluded after viewing (6)

| ID | Why |
|---|---|
| 1.2 | The table on the drawing says "The Second Los Angeles Aqueduct" (1970). That's misleading for a story about 1913. |
| 3.2 | Volcanic rock by water, location not stated. Not the Mojave stop. |
| 3.3 | U.S. 395 in the Owens Valley: the wrong area for the Mojave stop. |
| 9.3 | An Alson Skinner Clark painting, "California Mountains". It isn't confirmed to show the Alabama Hills. |
| 13.5 | A 1911 panorama of the town of Bishop: too wide for the picture slot, and not about the stop's Paiute story. |
| 13.16 | A black-and-white meadow north of Bishop: weak tie to the story; 13.2 covers the landscape better. |

## Excluded at triage (36)

| Stop | IDs | Why |
|---|---|---|
| 1 · Los Angeles (18) | 1.4–1.8, 1.10–1.22 | Aqueduct sites far from Los Angeles or from later projects: the Mono extension (1940: Mono Craters, Hot Creek), the Second Aqueduct (1970), reservoirs and power plants. The shipped labels place them all in "Los Angeles, Los Angeles County", which is wrong for most. |
| 13 · Bishop (9) | 13.6–13.14 | Bristlecone pines in the White Mountains: not the story's subject. |
| 13 · Bishop (5) | 13.17–13.19, 13.21, 13.22 | Bishop Creek hydroelectric plants: not the story's subject. |
| 13 · Bishop (2) | 13.3, 13.4 | Brown's Town campground: not the story's subject. |
| 13 · Bishop (1) | 13.1 | Blowing dust on Owens Lake: about stop 7's story. Moving it would be a new use, outside this list. |
| 13 · Bishop (1) | 13.20 | A photo of Art Mortimer's 2005 mural. The mural is a separate artwork with its own copyright. |

## What Edward is asked to decide (after the source check)

1. **Approve the shortlist**, item by item, once each row shows a verified licence, creator and source. Rows that fail verification drop out automatically.
2. **Choose which optional items to include:** 7.3, 13.15 and 14.2.
3. **Approve the corrected captions** above. The rest of the shipped captions stay as they are in the existing gallery.

## Next steps

- **Source check:** read each source page directly and fill in the Verified columns. Steve does this once a browser is available.
  - For the Library of Congress records (1.3, 1.9, 13.15), confirm the exact image ID and the rights statement.
  - For the Commons files, confirm the licence template, author, original source and any licence review.
- **Then:** Edward's decision.
- **In 1C-1 (after authorization):** the approved rows become the allowlist data file, with tests that every displayed, cued or fallback picture is on it.
