# 1C · Eligible-media review list: Highway 395 (existing shipped photos only)

**Status: draft for Edward's review; Mike's #49 review applied.**
- **Mike approved the relevance-triage method,** not any item's eligibility.
- **The source check is not done for any row.** Every evidence block below says "pending" until its source page has been read directly and the shipped file matched to it. The direct reads failed from Steve's workspace; the desktop browser used instead was offline when this revision was written.
- **Nothing here is approved,** and nothing is added to the app.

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
- **Every row needs evidence for the actual shipped file,** not just the source:
  - the exact full source URL, with the item or reproduction ID;
  - creator, rights statement and its link;
  - the attribution required, and every change: our resize and WebP conversion, plus any upstream restoration or crop;
  - the verification date and allowed use;
  - the shipped file's full SHA-256;
  - evidence that the shipped picture is that exact image and version (matching proportions, and a visual check against the source);
  - that the terms allow this derivative and its redistribution in the app and the offline pack.
- **Uncertain rows stay out.**
- **No leaks in a 1C session:** an unapproved picture must not reach the screen through the old gallery or a fallback either.

## Summary (68 shipped photos for the 14 stops)

| Result | Count | Meaning |
|---|---|---|
| **Shortlist** | 22 | Fits its stop; caption accurate or corrected below. Eligible only once its evidence block is complete and verified. |
| **Optional** | 3 | Fits, but weakly. **Recommended: leave them out of the pilot** unless independently verified and clearly useful (Mike). |
| **Excluded after viewing or review** | 7 | Wrong place or period for the stop, subject or provenance unconfirmed, or unsuitable shape. |
| **Excluded at triage** | 36 | Not about the stop's story, a misleading place label, or third-party artwork. No licence check needed. |

**Coverage of the shortlist:** every stop has at least one picture. Stops 2, 3, 5, 10, 11, 12, 13 and 14 have exactly one. If a row fails verification, its stop shows "No verified image available".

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
| 13.2 | `photos/37-0.webp` · d3a2f2c42c90 | The Owens River winding across the valley floor | "The Owens River in the Owens Valley" | commons File:Owens_River_from_tableland-750px.jpg | The original uploader was Mav at English Wikipedia · CC BY-SA 1.0 | A contextual landscape only: it shows the valley's waterways. It doesn't depict Paiute history or irrigation, and neither the caption nor its placement may suggest it does. | Shortlist (stop 13) |
| 14.1 | `photos/38-0.webp` · 8fc4c6837efe | The Laws station building | "The station at Laws" | commons File:Laws_station_building,_circa_2006.jpg | David Jordan at English Wikipedia · CC BY-SA 3.0 | — | Shortlist (stop 14) |
| 7.3 | `photos/31-2.webp` · 7a5e916231cc | USGS map of Ice Age lakes, Owens Lake among them | "Ice Age lakes of eastern California (USGS map)" | commons File:California_Pleistocene_Lakes_USGS.png | George I Smith · Public domain | Accurate, but about the Ice Age, while the story is about the 1920s; it could mislead without the caption. | Optional (stop 7) |
| 13.15 | `photos/08f3070666055b.webp` · f9dfa57a0192 | Cattle in a meadow north of Bishop, with mountains | "Meadow north of Bishop" | loc.gov/item/2013633741 | Library of Congress · Carol M. Highsmith · 2012 | Only loosely tied to the story. Confirm the Highsmith public-domain statement. | Optional (stop 13) |
| 14.2 | `photos/38-2.webp` · c1361de8e1a2 | An arrastra (ore-grinding wheel) in a museum yard | "An arrastra at the Laws museum" (only if the source confirms it's at Laws) | commons File:Arrastra.jpg | HouseOfChange · CC BY-SA 4.0 | Exclude if the source doesn't place it at Laws. | Optional (stop 14) |

## Excluded after viewing or review (7)

| ID | Why |
|---|---|
| 1.1 | Engineering cross-sections. Commons gives LADWP, unknown author, and a 2014 record date: that doesn't show it is from the 1913 aqueduct (Mike's lead). **Out unless its 1913 provenance is corroborated.** |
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

## Evidence record (one block per row; all pending)

The shipped facts below are measured from the files themselves. Every source field is **pending** until it has been read on the source page and the image matched. The four Flickr- or Panoramio-sourced rows (2.1, 8.2, 8.3, 9.1) also need their licence review confirmed.

**1.3** · `dist/photos/ad860637520063.webp`
- Shipped: 850×610 px WebP, 39,854 bytes, SHA-256 `5985069860a888a4e9d3cd6998ab90425a5f6c66e5f78d2bfb5d66d70f0265a8`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://www.loc.gov/item/ca3161/
- Credit as shipped (unverified): Library of Congress · Prints & Photographs · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
- Lead (Mike, not verified): loc.gov/pictures/item/ca3161 lists seven photos with a qualified rights advisory for government images, which is not clearance of every image. Match the exact photo and its credit.

**1.9** · `dist/photos/01fedcfaf47cb8.webp`
- Shipped: 505×700 px WebP, 48,834 bytes, SHA-256 `7c7dde8f1d9337cbd94bc44f828a642136973e818c856fe22802c65e08f3f9ac`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://www.loc.gov/item/ca3180/
- Credit as shipped (unverified): Library of Congress · Prints & Photographs · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
- The HAER record holds several photos: the exact photo, its photographer and whether it was copied from another source must be confirmed.

**2.1** · `dist/photos/26-0.webp`
- Shipped: 960×659 px WebP, 147,294 bytes, SHA-256 `6ab54fcb1f5c396423f8e695fdd38e803f52b274a67992c75658b53739f581c3`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Vasquez_Rocks_County_Park.jpg
- Credit as shipped (unverified): Thomas from USA · CC BY 2.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**3.1** · `dist/photos/27-0.webp`
- Shipped: 960×583 px WebP, 40,364 bytes, SHA-256 `391186ca7e42a209b2840671a2c41a22e791ce19cb4b451bfeae75bc45fc4823`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:US395_victorville.jpg
- Credit as shipped (unverified): Atanamir at English Wikipedia · Public domain · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**4.1** · `dist/photos/28-0.webp`
- Shipped: 907×680 px WebP, 129,088 bytes, SHA-256 `746e55c0c80329e7b6bc32e8ee2e96e57328936253cfbd7ec62e7d9b1bedfda4`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Red_Rock_Canyon_State_Park_CA_001.JPG
- Credit as shipped (unverified): Jean trans h+ · CC BY-SA 4.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**4.2** · `dist/photos/28-3.webp`
- Shipped: 852×680 px WebP, 92,808 bytes, SHA-256 `f9dac2fe1ece1291f897c4f271c0b1d3474f9fcdeebd86a3399f72c1af0cc9bb`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Red_Rock_Canyon_1999.jpg
- Credit as shipped (unverified): Dominic Oldershaw · Public domain · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**5.1** · `dist/photos/29-0.webp`
- Shipped: 960×640 px WebP, 135,670 bytes, SHA-256 `08d35b6d31fbb9740619f9ff8aacef2133158f63f988ec8b73346fe030924f4d`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Indian_Wells_across_SR14_2016-04-17.jpg
- Credit as shipped (unverified): Junkyardsparkle · CC0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**6.1** · `dist/photos/30-0.webp`
- Shipped: 907×680 px WebP, 191,564 bytes, SHA-256 `a2e777154877db34f6b23b92e8779158bea318d26bf8bd73687eb36e760cd999`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Fossil_Falls_main_drop.jpg
- Credit as shipped (unverified): Blervis · CC0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**6.2** · `dist/photos/30-1.webp`
- Shipped: 510×680 px WebP, 93,390 bytes, SHA-256 `5b80985cc8e33d2f31d3666f84e748d758695a6c28499507c22b2309abfe0bf2`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Fossil_Falls.JPG
- Credit as shipped (unverified): Wvannorden · CC BY-SA 3.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**7.1** · `dist/photos/31-1.webp`
- Shipped: 680×680 px WebP, 132,094 bytes, SHA-256 `8ac53935471716f9c7aef3fe04315f76c99c15114e7fa711c94d84099a317f71`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Owens.lake.arp.750pix.jpg
- Credit as shipped (unverified): Wikimedia Commons · Public domain · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**7.2** · `dist/photos/31-0.webp`
- Shipped: 907×680 px WebP, 93,658 bytes, SHA-256 `fafc93b507ffd0e1c1e3c89bc63fdad56cc8c239b19b01026c7ea03c18be73c1`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Owens_Lake_from_Whitney_Portal_Road.jpg
- Credit as shipped (unverified): Hurricanehink mobile · CC0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**7.4** · `dist/photos/31-3.webp`
- Shipped: 886×680 px WebP, 117,538 bytes, SHA-256 `5f69a42376ffd8d606fd5053126c14908ca4570822965173f0d1ba63775efd95`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Owens-Lake-from-Horseshoe-Meadows-Road.jpg
- Credit as shipped (unverified): Eeek · CC BY 3.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**8.1** · `dist/photos/32-0.webp`
- Shipped: 960×597 px WebP, 276,804 bytes, SHA-256 `331170399d8f80f61891cc5e7f2cbe87de887a8562ade489db8c46fbf57c28c7`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:CerroGordo_CA.jpg
- Credit as shipped (unverified): LCGS Russ · CC BY 3.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**8.2** · `dist/photos/32-2.webp`
- Shipped: 500×331 px WebP, 64,062 bytes, SHA-256 `a506e6c2b629d77950742d63bf9d0a3e15fa58e403369a81912c3c04d8473fbc`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Silver-mining_ghost_town_of_Cerro_Gordo%2C_Looking_N%2C_Inyo_Co.%2C_CA_-_panoramio.jpg
- Credit as shipped (unverified): QKC · CC BY-SA 3.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**8.3** · `dist/photos/32-3.webp`
- Shipped: 960×640 px WebP, 199,386 bytes, SHA-256 `985d08bb6ab9a8450bfcbff81c4f7c2016eb2ce3e9d97f97df545a7aa7432687`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Cerro_Gordo_ghost_town%2C_Keeler%2C_California%2C_US_%285412117469%29.jpg
- Credit as shipped (unverified): David Lofink from Orange, United States · CC BY 2.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**9.1** · `dist/photos/33-0.webp`
- Shipped: 960×656 px WebP, 210,358 bytes, SHA-256 `68c20a5037aad96805d769ada977488bbdced7c7aee2cdb577ee9bfc52d0d54a`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Alabamahills.jpg
- Credit as shipped (unverified): steveberardi · CC BY-SA 2.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**9.2** · `dist/photos/33-1.webp`
- Shipped: 500×375 px WebP, 69,618 bytes, SHA-256 `e06ea92c1e486ab03eda20a6cad08a15ad50542f753f6d1a5a8ce7b9bb0cc62c`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:01-2007-AlabamaHills-02.jpg
- Credit as shipped (unverified): Bobak Ha'Eri · CC BY-SA 2.5 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**10.1** · `dist/photos/34-0.webp`
- Shipped: 875×680 px WebP, 41,632 bytes, SHA-256 `206ec13a1b74a04fa821c14682e5a9e0a426fe350d43833223ae4516d6399689`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Manzanar_Relocation_Center%2C_Manzanar%2C_California._Street_scene_of_barrack_homes..._-_NARA_-_538128_-_restored.png
- Credit as shipped (unverified): Wikimedia Commons · Public domain · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
- Lead (Mike, not verified): Commons names Dorothea Lange, 3 July 1942, National Archives ID 538128. Document the restored version and its terms, and check the primary National Archives record.

**11.1** · `dist/photos/35-8.webp`
- Shipped: 907×680 px WebP, 244,952 bytes, SHA-256 `ac26912dc71f67cd37df1c96e61ef10f5ec4d1772aac533edae061de4e17395c`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Ansel_Adams_-_Farm_workers_and_Mt._Williamson.jpg
- Credit as shipped (unverified): Ansel Adams · Library of Congress · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
- Lead (Mike, not verified): loc.gov/item/2002695990 (also loc.gov/pictures/collection/manz/item/2002695990), Ansel Adams, 1943; the record reports no known publication restrictions; print and negative IDs LC-DIG-ppprs-00370 and LC-DIG-ppprs-00211. Match the shipped derivative to the exact one.

**12.1** · `dist/photos/36-1.webp`
- Shipped: 500×375 px WebP, 31,956 bytes, SHA-256 `deb35e24d3cd8e4b0798a11dfe35cc784c971490c10544bebaaaab5da1174efb`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Owens_Valley_Radio_Observatory_Open_House.jpg
- Credit as shipped (unverified): Blervis · CC BY 4.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**13.2** · `dist/photos/37-0.webp`
- Shipped: 960×632 px WebP, 57,052 bytes, SHA-256 `d3a2f2c42c9038d765561de696c04f96e217496829c4bb96108464d7caee158f`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Owens_River_from_tableland-750px.jpg
- Credit as shipped (unverified): The original uploader was Mav at English Wikipedia. · CC BY-SA 1.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**14.1** · `dist/photos/38-0.webp`
- Shipped: 960×632 px WebP, 79,862 bytes, SHA-256 `8fc4c6837efe7cd3eecd544642b941f1878d918dfe21a0fd538080c8e1824727`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Laws_station_building%2C_circa_2006.jpg
- Credit as shipped (unverified): David Jordan at English Wikipedia · CC BY-SA 3.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**7.3 (optional; recommended out)** · `dist/photos/31-2.webp`
- Shipped: 728×680 px WebP, 28,048 bytes, SHA-256 `7a5e916231cc6c15df332962673b30d7b0b2831469fb92098a0f8705bd00f121`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:California_Pleistocene_Lakes_USGS.png
- Credit as shipped (unverified): George I Smith · Public domain · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**

**13.15 (optional; recommended out)** · `dist/photos/08f3070666055b.webp`
- Shipped: 850×567 px WebP, 92,866 bytes, SHA-256 `f9dfa57a019273093a380e133b33ead072f915d8e2674aefd4bd9233a078b7f2`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://www.loc.gov/item/2013633741/
- Credit as shipped (unverified): Library of Congress · Highsmith, Carol M., 1946- photographer. · 2012 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
- Highsmith photos at the Library of Congress: confirm the record's rights statement for this exact item.

**14.2 (optional; recommended out)** · `dist/photos/38-2.webp`
- Shipped: 500×375 px WebP, 70,042 bytes, SHA-256 `c1361de8e1a282a03fad7ac4cef3d29f925e92a7ab6c5925f703c6ae417dd63e`. Changes by Loreway: resized and converted to WebP.
- Source page (as shipped): https://commons.wikimedia.org/wiki/File:Arrastra.jpg
- Credit as shipped (unverified): HouseOfChange · CC BY-SA 4.0 · resized
- Item or reproduction ID · creator · rights statement and link · upstream changes (restoration, crop) · image-match evidence · terms for this derivative and redistribution in the app and offline pack · verified on · status: **pending**
## What Edward is asked to decide (after the source check)

1. **Approve the shortlist**, item by item, once each row shows a verified licence, creator and source. Rows that fail verification drop out automatically.
2. **Optional items 7.3, 13.15 and 14.2:** the recommendation is to leave them out of the pilot.
3. **Approve the corrected captions** above. The rest of the shipped captions stay as they are in the existing gallery.

## Next steps

- **Source check:** read each source page directly and fill in the Verified columns. Steve does this once a browser is available.
  - For the Library of Congress records (1.3, 1.9, 13.15), confirm the exact image ID and the rights statement.
  - For the Commons files, confirm the licence template, author, original source and any licence review.
- **Then:** Mike re-reviews the completed evidence, then Edward decides.
- **In 1C-1 (after authorization):** the approved rows become the allowlist data file, with tests that every displayed, cued or fallback picture is on it.
