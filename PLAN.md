# Loreway — shared architecture and delivery plan

Status: working acceptance criteria, updated 19 December 2026 (PR #20 proposal pending owner approval). ROADMAP.md defines phase order and decision gates; this file defines testable requirements. HANDOFF.md remains the implementation history. Product owner approves changes to scope, design direction, paid infrastructure and release. No application implementation is changed by adding this plan.

## 1. Product direction

Loreway is a GPS-powered historical audio guide: discover the history of the places around you as you travel. Establish a reliable US-first product for driving/passengers, walking and hiking, cycling and train journeys. Prioritize exceptional, human-sounding storytelling, relevant photography, trustworthy historical facts, and optional trivia. The experience should feel like travelling through history, not a generic navigation app.

Keep the experience useful with limited connectivity. GPS-triggered journeys must not imply exact turn-by-turn navigation, background operation or emergency services that the web app cannot provide. International coverage, multilingual content, and eventually in-flight location-triggered narration are future phases, not dependencies of the US launch. Ski mode and the standalone SOS screen were deliberately removed; do not restore them without owner approval.

## 2. Responsibilities and workflow

- Product owner: selects one milestone, approves design/feature scope, tests real-world experience, decides whether to merge.
- ChatGPT (architect/reviewer): maintains PLAN.md; defines interfaces and acceptance criteria; reviews diffs, security, data integrity, behavior and edge cases; diagnoses blockers and supplies exact fixes/instructions. Do not make unrelated implementation edits during reviews.
- Claude (primary builder): implements one approved milestone or subtask at a time; owns UI, CSS, interaction and multi-file changes; tests and documents changes; opens a PR.
- GitHub is the shared source of truth. Start from current main, create a branch such as `feature/m01-stabilize`, keep commits focused, and open a PR against main. Never have both agents edit the same branch simultaneously. An explicit handoff permits the architect to update planning documents on a builder's PR; the builder waits until that handoff completes. Independent approved tasks can run on separate branches with agreed file ownership. Do not force-push, automatically merge, or replace the whole app.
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

ROADMAP.md is the phase-order authority; the existing M02–M06 headings are technical tracks, not a competing chronological sequence. IDs 1A–7 in ROADMAP.md map to the criteria below. Split larger tracks into one reviewable PR per scoped increment, and use one issue per increment (reuse existing issues). All unchecked items remain unverified. Research, mockups and deterministic local fixtures may proceed in parallel once scoped; implementation requires the appropriate owner design/decision gates. No feature goes live merely because a design or roadmap is approved.

### M01 — Stabilize the current prototype (first assignment)

- [x] M01a: Establish reproducible baseline. (Evidence: `docs/BASELINE.md`, `docs/TESTING.md`, `tests/`; PR pending architect review.) Record current commit; document running local ZIP and localhost (for secure-context/offline tests) and hosted smoke test. Add a small dependency-light regression checklist/tests for data integrity, key URLs, and app initialization. Capture current failures rather than silently changing features.
- [x] M01b: Fix Online Mode preference. (Evidence: PR for `feature/m01b-online-mode`, `tests/smoke.js` M01b tests, `docs/BASELINE.md` M01b section; pending architect review.) In `dist/app.js`, prefs is a top-level lexical `let`, but `dist/modes.js` checks `window.prefs`; this can ignore the persisted false setting. Use a single explicit preference accessor (or existing lexical prefs with safe guard), and gate network features consistently, including route autocomplete/reverse geocoding in `dist/route.js`, remote map layers, remote images and historic-register queries. Test toggle, reload, online/offline events, in-flight requests, local search/data, and no third-party requests while offline mode is explicitly disabled. Maps must have a clear fallback. Review all feature network boundaries; don't blanket-disable local assets.
- [x] M01c: Harden route URLs and privacy. (Evidence: PR for `feature/m01c-location-privacy`, `tests/smoke.js` M01c tests, `docs/BASELINE.md` M01c section; pending architect review.) `route.js` decodes hash and endpoint labels without catching malformed percent escapes; validate finite coordinate ranges, width and endpoint tokens, reject malformed hashes cleanly, test valid legacy/current links. Audit auto-location, precise coordinates saved to localStorage/hash, and reverse geocoding; use explicit consent and clearly label shareable locations. Preserve valid intentional sharing.
- [x] M01d: Audit session lifecycle, GPS and safety. Test navigation between California, US, route, and trail players; stop/skip/pause then restart; permission denied, inaccurate/stale fixes, repeated triggers and callbacks after stop. Prevent overlapping audio, orphan watchPosition or timers, and accidental on-screen controls for moving driver/cyclist. Mark simulated vs live GPS. Report unsupported background behavior honestly. *(Done: PR #15 merged at `0f757e9`; 17 required M01d smoke tests; see `docs/GPS-AND-AUDIO.md`.)*
- [x] M01e: Fix reproducible mobile/blocking regressions only. Check all main flows, data links, buttons, responsive layouts, offline pack installation/failure/retry/version compatibility, and keyboard controls. Document what is genuinely offline. No new redesign in M01. *(PR #16 merged at `91d8ffc`; see `docs/OFFLINE.md`. Latest verified main `80e6530`, including zoom PR #19, passed Actions run 50554493379. Real-device pinch, GPS/audio and locked-screen checks remain release/field-test gates; automated passes do not establish them.)*

Exit gate: no reproducible P0/P1 regressions in tested core flows; baseline test evidence and remaining issues documented. Static findings above must be confirmed in tests before claiming fixed. If scope grows, split each M01 letter into its own PR.

### M02 — Premium, consistent interface (ROADMAP 1A–1D; #7, #13)

#### 1A — Nationwide home and navigation
- [ ] First deliver design-only mobile and desktop mockups with a clear US-wide hierarchy: Explore, My Journeys and Passport (placement subject to owner approval), a prominent From/To entry, existing color-coded modes and photography; California becomes a selectable state, not the top-level identity. Show route preview, state/region search, zero results and resume/download entry points; no automatic GPS prompt. Show actual coverage, including states without supported data; never imply all destinations have stories or verified routing.
- [ ] After owner design approval, implement the chosen layout with state/region filtering, names/numbers and ambiguous place resolution, endpoints that can be typed independently, or swapped. Preserve the current catalog, California tours, train/hike/bike experiences, saved journeys, legacy links, and settings. Label approximate routing and retain directions handoff. No external provider added by this milestone.
- [ ] Acceptance: screenshots and navigation-flow tests at 320/375/390/768/1440px; touch targets 44px for new controls, keyboard/focus/contrast, reduced motion, empty/error/offline states; explicit nearby/location action only; complete home → state/place and home → From/To → route preview → role → start flows; no horizontal overflow or third-party requests when Online is off. Owner approves before implementation and before merge.

#### 1B — Live journey map pilot (#13 A)
- [ ] Design-only mockups alongside 1A: route preview, active driver map, passenger map, next-story progress, manual pan/recenter, GPS denied/stale/unavailable, approximate route and offline/no basemap states. Label simulated demo. Owner approves design first; implement one existing US-395/California corridor with bundled or explicitly authorized geometry before expanding. Show on-device filtered position, heading only when credible, accuracy, traveled/remaining corridor and upcoming story. No invented turns, road ETA or unsupported map matching.
- [ ] One GPS watcher and playback session owner; explicit Start, valid filtered fixes, deterministic stop triggers, no duplicate/late callbacks. Follow camera by default; manual pan suspends follow, recenter restores; preserve zoom tuning and Reduce Motion. Pause/end/change role/route, denied/poor GPS and off-corridor are observable and recoverable; moving driver/cyclist gets only glanceable status and minimal audio controls, no galleries/trivia/video.
- [ ] Acceptance: deterministic fixture moves through corridor and shows marker, camera and next story advancing without double triggers; tests for manual pan, recenter, poor/off-route/delayed GPS, end, pause, next, offline requests, location privacy, role and viewport widths. No exact device position persisted or sent by default; no per-fix requests. G1 required before new external tile use or public-scale use, G2 before true routing. Record real iPhone/Android tests before supported release; desktop simulation is not that evidence. Keep existing journey flows green.

#### 1C — Passenger story view (#13 B)
- [ ] Approved design: map/story switch preserves session, GPS, story cursor and playback; narrative chapters with credited time-aligned imagery, historical/current comparisons when verified, accessible transcript, optional trivia, and clearly labeled missing media. No autoplay video competing with audio; copyrighted media requires recorded permission/rights (G8). No fake Ask button or claim of live AI before 3C.
- [ ] Acceptance: switching views mid-story retains progress and single playback; role switch hides distracting media for driver/cyclist; pause/manual browse, captions, keyboard navigation, reduced motion, offline and missing media fallbacks work. Use approved assets only; real phone and owner feedback.

#### 1D — Local passport v1
- [ ] Every supported visitable place has a stable badge by immutable place ID; National Park stamps use verified park identity, not arbitrary duplicate marker names. Provide distinct visited, manually marked (if supported), listened and saved states, progress based on published coverage, journey history, and a clear reset/delete control. Award location-based visits only from fresh accurate fixes plus an explicit local visit check/meaningful proximity, never from a preview, simulation, route start, or listening alone. No persistent raw GPS traces, location upload or accounts; disclose local data loss/backup boundaries.
- [ ] Acceptance: repeated/multiple triggers and reload cannot double-award; legacy journal/visited data migrates safely or remains labeled; malformed storage, quota, missing location and offline mode behave safely; deletion/restore is deterministic, stable IDs survive catalog updates. No mandatory scoring of sensitive historical sites. Verify no precise coordinates or external requests are introduced. Agree 1A navigation/storage file boundaries before parallel work.

#### Shared interface criteria (apply incrementally, not a separate redesign)

- [ ] Unify Explore, travel modes, US map/list, route planner and journey player visual hierarchy using current brand and responsive tokens. Prototype the mobile layout before broad CSS edits.
- [ ] Make search by place number, name, state/city and nearby discovery obvious. Keep numbered pins and deep links. Include empty/loading/error states.
- [ ] Make player controls consistent across California, US and route journeys (clear play/pause/stop, current item, duration/progress where known, voice/pace, safety role). No fake buttons.
- [ ] Improve photography galleries with accessible previous/next controls, captions/credits, fallback and lazy loading. Add keyboard and assistive-technology navigation.
Exit gate: owner approves mobile and desktop screenshots; smoke tests from M01 remain green.

### M03 — Narration excellence (ROADMAP 3A–3C; #18)

- [ ] Test current device narration and existing audio assets across iOS/Android/desktop: sentence breaks, abbreviations, pronunciation, interruptions, progress, pause/resume, non-overlapping sessions and availability.
- [ ] Implement one shared playback interface for catalog, routes and curated tours, with natural voice selection and clearly labeled fallback. Make cancellation idempotent.
- [ ] Evaluate premium neural narration through a vendor-neutral interface, comparing voice samples, latency, cost, cacheability and privacy. Owner chooses provider/budget before integration. Any secret-bearing integration requires a secure server boundary.
- [ ] Make story/quick highlights and pronunciation consistent; cache reusable narration by content version, locale, voice and pace policy; preserve offline fallback where supported.
- [ ] **3B Offline narration:** Test versioned, reusable, source-reviewed audio for a pilot corridor; disclose synthetic voices; verify rights, storage size, download/expiry policy, corruption/quota, old-pack fallback and airplane-mode playback. G3/G8 before generating or redistributing provider audio. No live cloud dependency for downloaded stories.
- [ ] **3C Conversational guide pilot (#18):** scope a stationary/passenger US-395 pilot; compare voices and measured conversation quality, not an exact replica of another product. Opt-in, visible mic state and stop control; natural interruption, follow-up in journey context, resume from prior cursor without duplicate audio; deterministic GPS/stop ownership stays local. Ground read-only answers in approved source records and say when evidence is insufficient. No navigation decisions or inferred route safety from generative AI. Use public place/story IDs, not precise traveler coordinates; no raw mic recordings/transcripts stored by default. Protect tool/data boundaries against untrusted source instructions.
- [ ] G4 budget/privacy and G5 minimal secure backend approved before any live/session credentials or cloud microphone use; separate local mock/fixture tests first. No permanent keys in client, repository or packs. Measure first audio, interruption latency, factual accuracy, cost per active minute including overhead, owner preference. Test denied mic, lost connection, pause/mute/end/online-off cancellation and no reconnect without consent; offline ordinary narration continues, cloud Q&A clearly unavailable. Do not enable moving-driver conversational pilot until separate safety/real-device review.
Exit gate: owner prefers approved voices; audio is reliably interruptible; unsupported/offline cases are accurately represented. A curated content pilot suffices for 3C; nationwide coverage is not a prerequisite.

### M04 — Content, photos and trivia quality (ROADMAP 2A–2D; #12, #14)

- [ ] Build a repeatable content-validation report: one-to-one place IDs/unique stable numbers, valid lat/lon, story availability, valid trivia answers/explanations and sources, media credits/licensing, duplicate detection, missing resources, generated-data consistency.
- [ ] Confirm that the reported 475 places each have useful, sourced content; audit samples state by state and correct inaccuracies. Expand stories only when facts are supported.
- [ ] Prioritize empty/thin galleries and broken remote images; choose meaningful historic and present-day scenes. Avoid unnecessary duplicate assets and preserve attribution.
- [ ] Verify optional trivia appears when enabled and remains hidden when off; use clear explanations and accessibility, with respectful non-scored learning for sensitive topics. Do not require visual trivia for moving travelers.
- [ ] **2B Source pilot (#12):** first audit 2A, then use permissible LOC/Smithsonian/NPS samples and deterministic fixtures. Record stable source IDs, original URL, provenance/date, per-item reuse/credit, coordinates/confidence and claim evidence; candidate vs approved, dedup/ambiguity and restricted-location quarantine; no raw external records automatically published. G8 rights before any download/reuse that requires permission; G7 before any nonpublic content goes into repo. Live refresh only via approved read-only/manual job, with secret handling, rate-limit/retry and artifact review. Test deterministic output, malformed/partial records and stable IDs. Owner approves sample before publishing or scaling.
- [ ] **2C Regional expansion:** report state/region, period/topic and source/rights gaps; stage and review batches, preserve existing stable IDs, support incremental updates/rollback and lazy regional data. Do not promise all history or imply institution endorsement. Ongoing after pilot, not a blocker for other tracks.
- [ ] **2D Trail search (#14; M05 for navigation):** keep featured hikes, search named trails and aliases by state/park; demonstrate nonfeatured and same-name trails, map verified geometry and trailheads, show distance/elevation methodology, source/date/access/closure links and unknown states. Distinguish a trail segment from a complete itinerary, exclude sensitive/restricted routes, no invented connections. Test malformed geometry/CRS/duplicate IDs, region lazy loading, missing results, no-location/offline behavior and default no external network when off. Pilot limited regions; real live trail following after 1B + verified geometry and field tests. G8 before source redistribution.
Exit gate: validation report passes; owner approves curated samples, coverage gaps honestly listed.

### M05 — Real-world travel modes and field tests (ROADMAP 4A–4C; #7, #13, #14)

- [ ] Improve drive planning/follow-my-drive, route ordering, GPS distance/accuracy filtering, trigger radius and cooldown, missed stops/route deviation, retry and resume. Approximate built-in city graph is not turn-by-turn navigation; preserve directions handoff.
- [ ] Validate walking/hiking, cycling and train travelers using separate trigger/interaction policies. Test representative Amtrak and trail journeys and verify geometry/coverage/source accuracy.
- [ ] 4A: After G2 and source/geometry verification, test From/To valid, ambiguous, unreachable and alternate routes (only when actually available); safe external directions fallback, honest distance/ETA and no fake turns. Define routing failure/offline behavior, no uncontrolled GPS-to-provider calls. 4B: test route-specific progress and trigger policies for train/foot/hike/backpack/bike with representative verified routes; no car instructions on rail/trail.
- [ ] 4C: Test low connectivity, battery usage, permissions and screen locks on real iPhone and Android. Clearly state web limitations. Begin an early no-spend native feasibility/requirements review alongside 1B field checks; G6 selects native approach and scope before implementation. If background reliability proves critical, propose moving native work earlier for owner approval, rather than assuming a web-only launch.
- [ ] Strengthen versioned downloadable content packs with quota/error recovery, explicit saved status, safe update/rollback and verified offline coverage. Do not bulk-cache unlicensed map tiles.
Exit gate: repeatable real-world US route tests, with supported capabilities and known limitations documented.

### M06 — Production readiness (ROADMAP 5A–5D; approval-gated)

- [ ] Review map/routing/geocoding/voice provider licenses, privacy, operating costs and capacity; select providers and hosting only with approval.
- [ ] 5B/G5: architecture and cost/privacy/retention approval for minimal secure voice backend is an earlier dependency of 3C, not a requirement to build accounts now. Separate services by least privilege, rate limits, budget caps and test vs production credentials. Accounts/sync/purchases deferred until independently justified; test export/delete, auth boundaries and offline recovery before launch.
- [ ] 5C/G6: select native approach based on measured foreground/background GPS, audio, Bluetooth, battery, permission and offline constraints; test on actual supported iPhone/Android builds, no locked-screen or CarPlay/Android Auto claim until verified and approved. Separate platform integration increments.
- [ ] 5D: document reproduce-from-clean-checkout, portable data/assets/config/deployment, source/rights inventory, verified backup outside any single account and restore drill; no dependency on paid vendor without exit plan.
- [ ] Security/privacy review, accessibility, performance/asset loading, monitoring, release checklist, backups and rollback. Review repository visibility before proprietary work and use private secret storage.
- [ ] Run US beta and gather owner/user feedback; document supported regions, modes and offline features.
Exit gate: explicit launch approval and regression/security review.

### M07 — Growth tracks (ROADMAP 6A–6F; proposed, not launch blockers)

Each track starts with a separate owner-approved prototype and remains optional to the US core. Public plan describes capabilities and safety criteria; commercial strategy, actual pricing, contracts and nonpublic data stay in private owner records. No payments or institutional commitments until approved.

- [ ] **6A Children's mode:** age-appropriate sourced stories, accessible optional learning games; no location sharing, targeted advertising, or unrestricted online Q&A for children by default. Complete privacy/consent/safeguarding review before child accounts or data collection; test role transitions and offline use.
- [ ] **6B School/museum tours:** educator-reviewed route/story packs, group-friendly non-driving mode, clear accessibility/learning goals and verified rights; no student identities collected in a local pilot. Test teacher preview, limited connectivity and content corrections; obtain participant privacy review before group features.
- [ ] **6C Themed journeys/travel suggestions:** source-backed historic routes and places; distinguish historical facts from changing access/hours, show verification date, disclose sponsored placements if ever approved; no claim of live availability or booking without integration. Test missing/changed venue data and offline labels. Local curated themes do not require accounts.
- [ ] **6D Membership/purchases:** G9 and G5 first; test entitlement, restore/refund/cancellation, price and terms transparency, accessibility, offline entitlement behavior, provider failure; no upsell interrupts an active journey or gates safety controls. No commercial launch without review.
- [ ] **6E Creator marketplace:** verified creator identity/qualification claims, editorial fact/rights review, moderation/reporting/takedown and dispute process; no automatic publication; G8/G9/G5 and legal/privacy review before handling payments or third-party contributions. Test untrusted inputs, access control, corrections and removal of content from future packs.
- [ ] **6F Institutional dashboards:** owner/educator-approved aggregate metrics, least-privilege roles, tenant isolation, retention/delete/export controls; no precise traveler tracking or unnecessary child/student data. Test access isolation and misuse scenarios; pilot with consent before rollout.

### Future — international, localization and aviation (ROADMAP 7)
- [ ] After US validation, introduce locale-aware content, verified translations/pronunciation, country/region data adapters, units and privacy review.
- [ ] Separately explore flight map/location data and narration about regions and landmarks flown over, subject to airline integration, connectivity, rights, and safety constraints. Do not implement in US milestones.

## 6. Next handoff (after roadmap approval)

Steve: create design-only mockups for 1A + 1B together using existing branding and fictional/simulated location; show route setup, active driver map, passenger map, GPS/offline and small-phone states. Use local assets; no external requests, no permission prompts, app changes, paid providers or release. Edward reviews the mockups and explicitly selects design/scope. Then build the approved 1B local pilot first, followed by 1A and 1C as separate scoped PRs; 1D may proceed on agreed nonoverlapping files after 1A navigation/storage contract. Mike can independently prepare #12 source/rights schema and read-only feasibility fixtures and #18 voice contract/evaluation without paid services, API keys or production import; agree scope and separate branches first. All feature merges require Edward's explicit approval. Document actual evidence in HANDOFF.md; keep the private owner report current. Steve creates/links GitHub milestones and missing issues after the roadmap is agreed; reuse #7/#12/#13/#14/#18 rather than duplicate them.
