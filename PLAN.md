# Loreway — shared architecture and delivery plan

Status: proposed working baseline, 18 December 2026. This document defines the work sequence; HANDOFF.md remains the implementation history. Product owner approves changes to scope, design direction, paid infrastructure and release. No application implementation is changed by adding this plan.

## 1. Product direction

Loreway is a GPS-powered historical audio guide: discover the history of the places around you as you travel. Establish a reliable US-first product for driving/passengers, walking and hiking, cycling and train journeys. Prioritize exceptional, human-sounding storytelling, relevant photography, trustworthy historical facts, and optional trivia. The experience should feel like travelling through history, not a generic navigation app.

Keep the experience useful with limited connectivity. GPS-triggered journeys must not imply exact turn-by-turn navigation, background operation or emergency services that the web app cannot provide. International coverage, multilingual content, and eventually in-flight location-triggered narration are future phases, not dependencies of the US launch. Ski mode and the standalone SOS screen were deliberately removed; do not restore them without owner approval.

## 2. Responsibilities and workflow

- Product owner: selects one milestone, approves design/feature scope, tests real-world experience, decides whether to merge.
- ChatGPT (architect/reviewer): maintains PLAN.md; defines interfaces and acceptance criteria; reviews diffs, security, data integrity, behavior and edge cases; diagnoses blockers and supplies exact fixes/instructions. Do not make unrelated implementation edits during reviews.
- Claude (primary builder): implements one approved milestone or subtask at a time; owns UI, CSS, interaction and multi-file changes; tests and documents changes; opens a PR.
- GitHub is the shared source of truth. Start from current main, create a branch such as `feature/m01-stabilize`, keep commits focused, and open a PR against main. Never have both agents edit the same branch simultaneously. Do not force-push, automatically merge, or replace the whole app.
- PR description: milestone ID and goal, base commit, files changed, behavior before/after, screenshots for UI (mobile and desktop), tests and actual results, known limitations, rollback instructions. Keep secrets and personal location out of commits, logs and screenshots.
- ChatGPT reviews the named PR against this file. Report findings by severity (P0 crash/security/safety, P1 broken core behavior, P2 usability/maintainability); include file/line, reproduction, impact, exact proposed fix and verification step. Distinguish static inspection from executed tests.
- Claude applies only agreed fixes to that branch; re-review until P0/P1 issues are resolved. Owner approves merge. Update HANDOFF.md with actual changes, and mark this plan's checklist only when evidence exists. Begin the next milestone from merged main.

## 3. Current architecture (observed on main)

Static HTML/CSS/vanilla JavaScript, classic scripts and Python 3 content generation. There is no package manifest or backend in the current tree. Leaflet is vendored. Both local ZIP/double-click and hosted use matter. Current baseline includes a numbered US catalog (475 places reported in HANDOFF.md), place stories/trivia/photos, California/Highway 395 tours, travel modes, approximate road routes, route-following GPS, journal, and optional offline packs. Existing content coverage and experience quality need verification, not assumption.

```
README.md / HANDOFF.md / PLAN.md    opening instructions, history, plan
index.html / Open Loreway.html     entry redirects
dist/
  index.html / style.css           current interface and style tokens
  app.js                           shared navigation, preferences, tour/audio/GPS
  media.js / quiz.js                chapter media, trivia and voice interaction
  stories.js / california.js       existing curated tours
  america.js / register.js          US catalog, search/map, historic-register lookup
  route.js / modes.js / trails.js   route planner, travel modes, trail playback
  field.js / passport.js            offline pack, field guide, journal, local storage
  places.json                       catalog rows (stable ID and permanent place number)
  lore.json / data.js               generated enrichment and browser data wrapper
  lines.json / lines.js             trail geometry and wrapper
  photos.js / photos/ / audio/ / voice/   existing media
  pack.json / sw.js                 offline manifest and cache handling
  leaflet.*                        vendored map library
lore/
  [state].py / facts_extra.py       historical text, trivia, sources
  photos_raw.txt / photos_extra.py  additional photograph references
  build.py                         content build
```

Source boundaries: preserve the current script load order until a tested migration. Change canonical data rather than hand-editing generated copies. After content edits run `python3 build.py` from `lore/` and regenerate `dist/data.js` as `window.PLACES=<places.json>;\nwindow.LORE=<lore.json>;\n`. Validate generated outputs and synchronize the offline manifest/cache if assets change. Preserve place IDs/numbers (existing 1–475), legacy links, and preferences/visited history. Keep `?place=57`, legacy route hashes, current route hashes, `#mode=train` and `#trip=train-zephyr` working.

## 4. Technical and design rules

- Retain HTML/CSS/JS + Leaflet and Python build for now. Avoid a framework migration, large dependency install or backend replacement without a separate architecture proposal and owner decision.
- Separate UI rendering from state, geometry, content, storage and playback; add small focused helpers with tests before extracting larger modules. Use one owner per active playback/geolocation session with a session token and cleanup.
- Use the current latest CSS tokens as the starting palette: paper #f4f7f8, ink #153344, muted #516975, border #dce6e6, teal #126d80, pale teal #e0f1f3, gold #c57b24. Preserve the clean, editorial, map-and-photo-led style. Consolidate conflicting token declarations gradually; do not rebrand without approval. Use readable typography, consistent spacing (4/8/12/16/24/32px baseline), accessible contrast, visible focus, reduced-motion support, meaningful controls and large touch targets. No decorative clutter, repeated labels, or misleading features.
- Mobile first: check 320/375/390/768/1440px widths; Safari/iOS + Chrome/Android + desktop. Maintain a clear Explore → travel mode or place → choose role → start/listen → end journey flow. Keep primary play/pause/stop and location status evident.
- Driver and moving cyclist: audio-first, no required reading, screen quizzes, photo carousels or extra interaction while moving; only simple controls usable when safely stopped. Passenger/train and stopped explorer: allow visuals, sources and optional trivia. Never rely on uninterrupted browser GPS in background/locked-screen conditions.
- Historical claims and quizzes must have authoritative sources (e.g. NPS, archives and museums); flag contested/uncertain facts. Treat sensitive history respectfully; avoid gamifying trauma. For every image keep credit, source, caption, relevant place, and verified license/permission. Avoid duplicate or misleading photos, and show a usable missing-image state. No invented history, source URLs, or captions.
- Natural voices only in the normal selection; no novelty, gimmick or robotic voices. Clearly identify any basic recorded fallback as synthetic, never promise human-quality offline audio. User chooses voice/pace and full vs short story; playback must be interruptible. Progress and controls must recover on error.
- Request location/microphone only when needed with clear context. Prefer local processing; explain and opt in to third-party requests containing precise coordinates. Do not share or store precise starting coordinates by default without a clear reason and user choice. No secrets/API keys in static JavaScript, Git history or client storage. Validate hash/url input, coordinates, external URLs and response shapes; render untrusted text via textContent or safe DOM APIs.
- Treat external maps, geocoding and remote photos as optional online dependencies. Do not advertise true offline maps or audio unless tested. Follow provider terms/attribution and get approval before commercial use, paid services or data collection.

## 5. Milestones and acceptance criteria

Only one branch or independent subtask at a time. All unchecked items remain unverified.

### M01 — Stabilize the current prototype (first assignment)

- [x] M01a: Establish reproducible baseline. (Evidence: `docs/BASELINE.md`, `docs/TESTING.md`, `tests/`; PR pending architect review.) Record current commit; document running local ZIP and localhost (for secure-context/offline tests) and hosted smoke test. Add a small dependency-light regression checklist/tests for data integrity, key URLs, and app initialization. Capture current failures rather than silently changing features.
- [x] M01b: Fix Online Mode preference. (Evidence: PR for `feature/m01b-online-mode`, `tests/smoke.js` M01b tests, `docs/BASELINE.md` M01b section; pending architect review.) In `dist/app.js`, prefs is a top-level lexical `let`, but `dist/modes.js` checks `window.prefs`; this can ignore the persisted false setting. Use a single explicit preference accessor (or existing lexical prefs with safe guard), and gate network features consistently, including route autocomplete/reverse geocoding in `dist/route.js`, remote map layers, remote images and historic-register queries. Test toggle, reload, online/offline events, in-flight requests, local search/data, and no third-party requests while offline mode is explicitly disabled. Maps must have a clear fallback. Review all feature network boundaries; don't blanket-disable local assets.
- [x] M01c: Harden route URLs and privacy. (Evidence: PR for `feature/m01c-location-privacy`, `tests/smoke.js` M01c tests, `docs/BASELINE.md` M01c section; pending architect review.) `route.js` decodes hash and endpoint labels without catching malformed percent escapes; validate finite coordinate ranges, width and endpoint tokens, reject malformed hashes cleanly, test valid legacy/current links. Audit auto-location, precise coordinates saved to localStorage/hash, and reverse geocoding; use explicit consent and clearly label shareable locations. Preserve valid intentional sharing.
- [x] M01d: Audit session lifecycle, GPS and safety. Test navigation between California, US, route, and trail players; stop/skip/pause then restart; permission denied, inaccurate/stale fixes, repeated triggers and callbacks after stop. Prevent overlapping audio, orphan watchPosition or timers, and accidental on-screen controls for moving driver/cyclist. Mark simulated vs live GPS. Report unsupported background behavior honestly. *(Done: PR #15 merged at `0f757e9`; 17 required M01d smoke tests; see `docs/GPS-AND-AUDIO.md`.)*
- [ ] M01e: Fix reproducible mobile/blocking regressions only. Check all main flows, data links, buttons, responsive layouts, offline pack installation/failure/retry/version compatibility, and keyboard controls. Document what is genuinely offline. No new redesign in M01. *(PR in review: overflow tests required again; new M01e tests for every screen, tap targets, keyboard photos and offline pack versions; see `docs/OFFLINE.md`.)*

Exit gate: no reproducible P0/P1 regressions in tested core flows; baseline test evidence and remaining issues documented. Static findings above must be confirmed in tests before claiming fixed. If scope grows, split each M01 letter into its own PR.

### M02 — Premium, consistent interface

- [ ] Unify Explore, travel modes, US map/list, route planner and journey player visual hierarchy using current brand and responsive tokens. Prototype the mobile layout before broad CSS edits.
- [ ] Make search by place number, name, state/city and nearby discovery obvious. Keep numbered pins and deep links. Include empty/loading/error states.
- [ ] Make player controls consistent across California, US and route journeys (clear play/pause/stop, current item, duration/progress where known, voice/pace, safety role). No fake buttons.
- [ ] Improve photography galleries with accessible previous/next controls, captions/credits, fallback and lazy loading. Add keyboard and assistive-technology navigation.
Exit gate: owner approves mobile and desktop screenshots; smoke tests from M01 remain green.

### M03 — Narration excellence

- [ ] Test current device narration and existing audio assets across iOS/Android/desktop: sentence breaks, abbreviations, pronunciation, interruptions, progress, pause/resume, non-overlapping sessions and availability.
- [ ] Implement one shared playback interface for catalog, routes and curated tours, with natural voice selection and clearly labeled fallback. Make cancellation idempotent.
- [ ] Evaluate premium neural narration through a vendor-neutral interface, comparing voice samples, latency, cost, cacheability and privacy. Owner chooses provider/budget before integration. Any secret-bearing integration requires a secure server boundary.
- [ ] Make story/quick highlights and pronunciation consistent; cache reusable narration by content version, locale, voice and pace policy; preserve offline fallback where supported.
Exit gate: owner prefers approved voices; audio is reliably interruptible; unsupported/offline cases are accurately represented.

### M04 — Content, photos and trivia quality

- [ ] Build a repeatable content-validation report: one-to-one place IDs/unique stable numbers, valid lat/lon, story availability, valid trivia answers/explanations and sources, media credits/licensing, duplicate detection, missing resources, generated-data consistency.
- [ ] Confirm that the reported 475 places each have useful, sourced content; audit samples state by state and correct inaccuracies. Expand stories only when facts are supported.
- [ ] Prioritize empty/thin galleries and broken remote images; choose meaningful historic and present-day scenes. Avoid unnecessary duplicate assets and preserve attribution.
- [ ] Verify optional trivia appears when enabled and remains hidden when off; use clear explanations and accessibility, with respectful non-scored learning for sensitive topics. Do not require visual trivia for moving travelers.
Exit gate: validation report passes; owner approves curated samples, coverage gaps honestly listed.

### M05 — Real-world travel modes and field tests

- [ ] Improve drive planning/follow-my-drive, route ordering, GPS distance/accuracy filtering, trigger radius and cooldown, missed stops/route deviation, retry and resume. Approximate built-in city graph is not turn-by-turn navigation; preserve directions handoff.
- [ ] Validate walking/hiking, cycling and train travelers using separate trigger/interaction policies. Test representative Amtrak and trail journeys and verify geometry/coverage/source accuracy.
- [ ] Test low connectivity, battery usage, permissions and screen locks on real devices. Clearly state web limitations; evaluate native wrapper/app only if field tests show web is insufficient.
- [ ] Strengthen versioned downloadable content packs with quota/error recovery, explicit saved status, safe update/rollback and verified offline coverage. Do not bulk-cache unlicensed map tiles.
Exit gate: repeatable real-world US route tests, with supported capabilities and known limitations documented.

### M06 — Production readiness (approval-gated)

- [ ] Review map/routing/geocoding/voice provider licenses, privacy, operating costs and capacity; select providers and hosting only with approval.
- [ ] Decide whether a secure backend, native mobile app, accounts/sync or monetization are needed; propose architecture and migration, not a speculative rewrite.
- [ ] Security/privacy review, accessibility, performance/asset loading, monitoring, release checklist, backups and rollback. Review repository visibility before proprietary work and use private secret storage.
- [ ] Run US beta and gather owner/user feedback; document supported regions, modes and offline features.
Exit gate: explicit launch approval and regression/security review.

### Future — international, localization and aviation
- [ ] After US validation, introduce locale-aware content, verified translations/pronunciation, country/region data adapters, units and privacy review.
- [ ] Separately explore flight map/location data and narration about regions and landmarks flown over, subject to airline integration, connectivity, rights, and safety constraints. Do not implement in US milestones.

## 6. First prompt for Claude

Read PLAN.md and HANDOFF.md on current main. You are Loreway's primary builder; preserve the existing app and current content. Start only M01a: establish a reproducible baseline and small data/deep-link/initialization regression checklist, with results and any limitations. Create branch feature/m01a-baseline from current main, make a focused PR with tests and evidence, and do not merge. Do not implement M01b or subsequent features until the architect reviews the baseline. Do not introduce a new framework or paid services. Ask the owner before changing the product direction. Return the branch/PR URL for ChatGPT review.
