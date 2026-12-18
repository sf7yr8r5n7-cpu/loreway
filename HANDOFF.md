# Loreway handoff notes

The app is in the `dist` folder: a static web app with about 900 files.

## Audit (December 17, 2026)
- Photos: 527, with no duplicates. Chapters are uneven: about half have 20 or more photos, but around 20 have only 1–4.
- US guides: 475 National Park Service places (places.json). Each has only a short paragraph (~350 characters) and a few photos linked from nps.gov.
- Trivia: quizzes exist only for the California and Highway 395 chapters. The US places have none.
- Map: DONE in V14. Every US place has a permanent number 1–475 (stored as the 9th field in places.json), ordered by state then name (AK first, #57 = Sunset Crater, AZ). Numbered pins, a "Go to place #" box, a Bigger map button, mouse-wheel zoom, small dots when zoomed out, "Copy link" per place, and links like index.html?place=57.

## Goals
1. More photos for the thin chapters, from the Library of Congress, the Smithsonian, Wikimedia Commons and NPS, with no duplicates.
2. Fuller stories and trivia for every US place, going state by state.
3. A numbered, easy-to-browse map, so "tour 57" takes you straight to a place.

## Note
Image downloads need loc.gov, commons.wikimedia.org, upload.wikimedia.org, si.edu and nps.gov allowed in Settings > Capabilities.

## Status (V19, Dec 17, 2026)
- Goal 3, numbered map: done (V14).
- Goal 2, stories and trivia: done for all 475 places. lore.json holds a 2–3 paragraph story, 3 trivia questions and NPS sources for each place. Sources for each state are in the lore/ folder; run `python3 build.py` there to rebuild dist/lore.json.
  - Written from NPS pages and well-known history, with spot checks by web search. Worth a read-through before publishing.
- Goal 1, more photos: started in V20. 121 extra photos for 47 of the 52 places that had 0–2 photos, linked from Wikimedia Commons (lore/photos_raw.txt: place code | Commons file name | caption; file names copied verbatim from Commons search results). They load via commons.wikimedia.org/wiki/Special:FilePath/... and need a connection. Shown after the NPS photos in each place's viewer.
  - Still without extra photos: Springfield 1908 (spra), Hampton (hamp), New England Trail (neen), Carlisle (cibs, skipped on purpose; Commons mostly has photos of students), Castle Mountains (camo); Carlisle still has none at all.
  - Next: places with 3+ photos, in number order.

## V21
- Opens with a double-click: open "Open Loreway.html" (or dist/index.html). Place, story and trail-line data now load from data.js and lines.js, so no web server is needed. If you edit places.json or lore.json, rebuild data.js too.

## V22 (Dec 18, 2026)
- Narration: stories are spoken sentence by sentence with short pauses (longer between paragraphs), at about 0.95× the chosen pace, using the best installed voice (Premium/Enhanced/Natural first; novelty voices excluded). Settings explains how to download a Premium voice on a Mac. Code: splitSents/sentenceParts/speakSeq in dist/app.js, used by the tour player and the US Listen button.
- Removed one repeated Mojave photo in places.json.
- To rebuild after editing lore/ or places.json: ./rebuild.sh (rebuilds dist/lore.json and dist/data.js).
- Photos (V22): 447 extra Wikimedia Commons photos across 260 places (verified File: names from Commons search, Special:FilePath URLs, 0 duplicate URLs). One pass done over every place with 3, 4 or 5 photos. Still at 4 (no new usable Commons photos found): deso, frpe, roca, memy, tosy, cajo. Still at 5 (33 places, need a 2nd pass): aleu hutr nava tont amch appa cahi pohe mopi indu abli biso popo jofi stsp noco rira pipe ulsg amme libi guco home greg edis chcu sapa obed elte cebe colo jame viis.
- Richer stories (V22): lore/facts_extra.py adds one paragraph plus source refs to a place story (merged by build.py). 203 places done, in place order (reached #384 Touro Synagogue): agfo, alag, alca, aleu, amme, anac, ande, ania, appa, asis, azru, bela, bepa, bicr, biho, bisc, blri, boaf, bost, brvb, buov, cabr, cach, cacl, cagr, caha, cakr, calo, cari, carl, cato, cech, chcu, chic, chir, chis, chsc, chyo, cibs, clba, colm, colt, coro, crla, crmo, cuis, cuva, daav, ddem, dena, depo, deva, dewa, dino, drto, edal, edis, eise, elis, feha, flni, fofr, foma, fomc, fone, fopu, fora, foth, fous, fova, frde, frdo, frla, frpe, frri, gaar, gett, glac, glba, glca, glec, grba, grca, grsa, grsm, guco, guis, hale, hart, hatu, havo, hocu, home, hosp, hstr, inde, inup, isro, jaga, jeff, jela, joda, jofl, jomu, jotr, juba, kala, katm, kefj, kemo, kewe, klgo, knri, kova, lacl, lavo, lecl, lewi, libi, linc, loea, lowe, maca, manz, mapr, mava, memy, meve, mima, mlkm, mocr, moja, mono, morr, natr, natt, nebe, nico, noat, okci, olsp, orca, orpi, ovvi, pagr, peco, pefo, pinn, pipe, poch, poex, pore, puhe, puho, redw, reer, romo, rori, rowi, saga, sagu, sahi, sama, samo, sand, scbl, seki, semo, sitk, spar, spra, stea, stli, ston, sucr, thco, thje, thko, thri, thro, timu, tosy, tuai, tuin, tusk, ulsg, vafo, vall, valr, vick, vive, waba, wamo, waro, wefa, whsa, wicr, wori, wrbr, wrst, yell, yose, yuch. Sources read: Library of Congress (HABS/HAER/HALS data PDFs, blogs incl. law blog, exhibits, research guides, collection pages), Smithsonian (Magazine, NMAH, NMAAHC, SAAM, American Women's History Museum, National Anthropological Archives, Postal Museum, Air and Space, Global Volcanism Program, Archives, Insider, research repository), History Colorado, Georgia Historical Society, Massachusetts Historical Society, Montana Historical Society, Tennessee Historical Society encyclopedia, Mississippi Dept. of Archives and History, Utah Division of State History, Alaska Historical Society, NC Dept. of Natural and Cultural Resources, NCpedia (State Library of NC), State Historical Society of North Dakota, History Nebraska, New Jersey Historical Commission, Oklahoma Historical Society, Oregon Encyclopedia (Oregon Historical Society). Next place to try: #385 chpi, then cong, cowp, fosu, kimo, ... Places skipped had no new fact on a readable page (their story already covered it) or the page would not load — e.g. anch, liri, ruca, arpo, buff, fosm, peri, wicl, npsa, fobo, hutr, lake, moca, nava, tuzi, waca, many DC memorials, frst, bicy, cana, casa, deso, ever, wapa, alka, hono, kaho, efmo, heho, ciro, nepe, till, liho, neph, fols, fosc, cane, cuga, fodo, misp, adam, neen, sair, anti, gwca, ozar, voya, stge, natc, acad, bica, grko, niob, greg, pine, band, cave, cavo, elca, elma, elmo, foun, gicl, petr, sapu, afbg, gegr, elro, fiis, fost, hagr, sara, vama, fiis, pevi, wiho, alpo, glde, hofu, lode, frhi, saju, blrv. Not yet tried (worth a later pass): brcr, tupe, gate, gois, hofr. Also fixed: Frances Perkins monument date (December 2024) in lore/md_me.py.
