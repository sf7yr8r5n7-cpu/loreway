# Loreway roadmap

**Maintained by Steve (builder) with Mike (architect). Edward (owner) approves priorities, paid services, public releases and every merge.**
Proposed 19 December 2026 from Edward's master vision. The full vision is kept privately in Google Drive (Loreway folder), because this repository is public.

How this file relates to the others:
- **ROADMAP.md:** the order of work, the phases, and the decisions only Edward can make.
- **PLAN.md (Mike):** the detailed acceptance criteria for each milestone.
- **GitHub issues:** one per piece of work.
- **HANDOFF.md:** what was actually built.

The vision is the destination, not permission to build everything now. Each phase below is split into milestones that each fit one branch and one pull request, with tests, Mike's review and Edward's okay.

## Where we are (20 December 2026)

- **Stabilization M01 is complete** (M01a–M01e, PRs #1, #6, #8, #9, #10, #15, #16): baseline tests and continuous checks; one Online mode switch; location privacy and safe trip links; reliable GPS and narration sessions; phone layout; a fingerprint-checked offline pack. Maps (#11, #19): calmer, smoother zoom, tuned to Edward's feedback.
- **Roadmap and design:**
  - This roadmap was approved (#20).
  - The 1A/1B design direction was approved on 20 Dec. Its record is the draft PR #40, which stays unmerged.
- **Phase 1 progress:**

  | Milestone | Status |
  |---|---|
  | **1B Live journey map pilot** (#13 A) | Merged (#41, `8e47567`). Highway 395 only, no map background, no outside requests. |
  | **1B field-test preparation** | Merged (#42, `ad40f34`). Includes the iPhone checklist `docs/FIELD-TEST-395.md`. The **real iPhone test is still pending**: done by a passenger or while safely parked. |
  | **1A Nationwide home and navigation** | Merged (#43, `78387f6`). Explore / My journeys / Passport, a state list for all 56 states and territories, and a From/To planner that never guesses between same-named places. |
  | **1C Passenger story view** | **Scope approved (#45). Design approved:** Mike approved draft #47 at 431b2817 and Edward approved the direction; #47 stays an unmerged draft. Decision A1 for recorded narration; A2 is a future milestone (#46). Code (1C-1) waits for three things: Mike's review of the iPhone field-test results (`docs/FIELD-TEST-395.md` v2), fixes for any blocking defects, and Edward's approval of the eligible-media list (`docs/proposals/1C-ELIGIBLE-MEDIA-395.md`) and of implementation. |
  | **1D Passport v1** | Not started. |

- **Backlog, not started:** #44, 1A planner hardening (Mike's non-blocking notes on #43); #46, A2 picture timing for recorded narration (future milestone).
- **Gates:** G1 (map background) and G2 (routing) remain open. Nothing has been bought or signed up for.
- **Today:** a static web app (no server) with 475 numbered places, a nationwide home, California tours with the Highway 395 live map, road-trip and travel-mode planners, and a trail guide. It works offline from a saved pack and is published on GitHub Pages.

## Phases

Order follows Edward's stated priorities, then dependencies. Phases are a delivery sequence, not a blanket dependency chain: 2C expansion continues incrementally, and 3A/3B/3C and 2D can use approved pilot content without waiting for all-state coverage. Local design, research and fixtures can run in parallel on nonoverlapping branches. Each larger milestone is a track, split into reviewable PR-sized increments.

| Phase | Milestones (each its own PR) | Vision areas | Needs first |
|---|---|---|---|
| **1. Core journey experience** | **1A Nationwide home and navigation:** California is no longer the primary tab; explore by state or region; From/To trip planning from the home page; keep the photography and colour-coded travel modes. **1B Live journey map pilot** (#13 A): moving map with your position, direction, route and upcoming stories; separate driver and passenger screens. **1C Passenger story view** (#13 B): photos timed with narration, historic/current comparisons, timelines. **1D Passport v1:** a badge for each place, National Park stamps, visited vs listened, journey history; on the device, no accounts | 1, 2, 6 | Mockups approved by Edward (1A, 1B, 1C). G1 before adding new external tile use or public-scale use; local fixture map needs no provider |
| **2. Trustworthy content at scale** | **2A Content validation report** (PLAN M04): sources, licences, coordinates, duplicates and thin entries for all 475 places. **2B Historical source pilot** (#12): Library of Congress and Smithsonian records through a manually started, reviewed GitHub job; citations and licence records. **2C Regional expansion:** state-by-state coverage with media licensing checks; nothing invented. **2D Trail search pilot** (#14): USGS/NPS trail data by region, route, mileage, elevation and closure links, with limits stated | 4, 5 | G7 before nonpublic content; G8 source/rights review from first pilot acquisition/reuse, not only expansion |
| **3. Narration and the AI guide** | **3A Shared player and natural voices** (PLAN M03): voice comparison, owner picks. **3B Downloadable narration** for offline travel. **3C Conversational guide prototype** (#18): interrupt, ask follow-ups, remembers the current journey, answers only from Loreway's sourced content, microphone and online use only with consent | 3, 11 | G3 for provider voices, G8 for reuse, G4 and early minimal G5 secure backend approval before live AI credentials or microphone/cloud session |
| **4. Real-world travel modes** | **4A Trips between any two places, with alternative routes** where routing data allows (#7). **4B Train, walking, hiking, backpacking and cycling** trigger rules and field tests (PLAN M05). **4C Real-device tests:** battery, low signal, screen lock | 2, 5 | G2 (routing service) |
| **5. Production and native apps** | **5A Security, privacy, accessibility and performance review; release checklist** (PLAN M06). **5B Backend and accounts decision:** minimal secure backend decision is needed earlier for 3C; accounts/sync and purchases can wait. **5C iPhone and Android apps:** background GPS and narration, offline maps, battery; then CarPlay / Android Auto. **5D Hosting portability:** can move off GitHub; verified backups outside Google | 10, 11 | G5 (backend and hosting). G6 (native approach). Launch approval |
| **6. Growth** | **6A Children's mode** and **6B school field trips and museum tours.** **6C Themed trips and travel suggestions** (historic highways, parks, railroads, historic hotels). **6D Membership and purchases.** **6E Creator marketplace:** verified creators, moderation, reviews, revenue sharing. **6F Educator and institutional dashboards** | 7, 8, 9, 12 | Local education/themed pilots may precede accounts; account-bearing/institutional/payment features need G5, G8 where rights apply, G9 for commerce, moderation/verification and child/student privacy review |
| **7. International and aviation** | Languages and other countries' data adapters, then in-flight narration over landmarks (PLAN Future) | 13 | US launch. Partnerships |

**Next step (20 Dec 2026):**
- **Mike:** conditionally approved the 1C direction on #45. The proposal now records his decisions.
- **Edward approved the 1C-0 design** (draft #47, never merged).
- **Field test:** the Highway 395 iPhone test (GPS, narration, recorded audio and session reliability; `docs/FIELD-TEST-395.md` v2) runs whenever Edward can, as a passenger or while safely parked.
- **Media:** Edward approves the evidenced subset of `docs/proposals/1C-ELIGIBLE-MEDIA-395.md` once each row's source and licence are verified.
- **1C-1 code** starts only after those results are reviewed and any blocking 1B fixes are merged.
- **Rights:** pictures in 1C come only from an owner-approved eligible-media allowlist. This is a scoped G8 decision.

**Original next step (19 Dec 2026, done):** mockups for **1A (nationwide home)** and **1B (live journey map)** together, for Edward to review on his iPhone. Then build 1B first (Edward's stated priority) as a small pilot on one California drive. **1D Passport v1** can run alongside only after agreeing the 1A navigation/storage contract and nonoverlapping files. 1A implementation follows the first 1B increment; 1C follows the shared session/map contract. Early no-spend native feasibility/real-device validation runs alongside 1B; if background reliability is critical, present an earlier G6 decision to Edward. Mike can prepare #12 source schema/rights research and #18 voice contract using offline fixtures independently; no production import or spend. Mockups are design-only and do not authorize implementation.

## Decisions only Edward can make (gates)

| Gate | Decision | Needed before | What Steve and Mike bring |
|---|---|---|---|
| G1 | Map tiles / geometry at pilot and public scale | Before any new external tile integration or public-scale use; offline fixture design may proceed | Comparison of permitted usage, realistic cost, offline rights, attribution and privacy; no unlicensed bulk caching |
| G2 | Routing service for any-two-places and alternative routes | 4A | Options, cost, licence, offline limits |
| G3 | Natural voice service and budget | Before any new paid or external voice integration/generation; local voice audit may proceed | Side-by-side samples, cost per hour of narration, offline caching rights |
| G4 | AI guide service, budget and privacy approach | Before live AI API calls, cloud microphone or spend in 3C; local mocked contract may proceed | Prototype plan, hard spending limits, cost estimate, data-handling and grounded-answer evaluation |
| G5 | Backend, hosting and accounts | Minimal secure service before 3C live cloud credentials; separate account/sync/payment decision before account-bearing 5/6 | Architecture proposal, credential handling, idempotency/rate and cost limits, retention/deletion, migration plan |
| G6 | Native app approach (wrap the web app, or a full native build) | Before 5C implementation; evaluate early during 1B field checks | Evidence-backed comparison of background GPS/audio, battery, platform permissions, CarPlay/Android Auto and effort |
| G7 | Repository visibility and hosting separation (currently public) | Before any nonpublic content, proprietary business details, or visibility/hosting change; details remain private meanwhile | Confirm current hosting/plan implications, access controls, options and costs; note prior public history is not made private retroactively |
| G8 | Source/data/media licensing and institution partnerships | Before first reuse/import/redistribution with rights obligations (2B/2C/2D, 1C, 3B, 6); only eligible fixtures for design | Per-item permitted use/attribution, provenance and exclusion policy; outreach list (owner-led) |
| G9 | Pricing, payments and revenue sharing | 6D, 6E | Models and providers |

No paid service, account sign-up, external deployment or public launch happens without Edward's explicit okay. Roadmap merge approves a planning baseline only, not implementation, gates, publication, spend or provider selection. On the public repo keep implementation criteria and issue links, not private strategy, credentials, personal information or restricted material.

## Rules for every milestone

- **Security and ownership** (vision 11):
  - no exact device location stored or sent by default;
  - explicit consent for online AI and the microphone;
  - Online mode respected;
  - no keys in code, the browser, logs or backups;
  - project ownership portable (GitHub is the source of truth, with verified backups in Drive and a copy outside Google).
- **Quality:**
  - preserve what works;
  - add automated regression tests and prove they fail without the fix;
  - keep zero unexpected failures; docs-only PRs verify cross-links/checklists without claiming app tests were run;
  - real-phone checks for GPS, audio and touch;
  - driver and cyclist safety comes first.
- **Truth:** sourced facts only, licences recorded, nothing invented, limitations stated plainly (no promise of turn-by-turn navigation, background GPS or emergency help until it truly exists).
- **Process:**
  - one milestone per branch and PR, from current main;
  - Mike reviews;
  - Edward explicitly authorizes each merge; approved executor merges only that PR;
  - a dated daily report in Drive "Owner Updates - Read Here" (done today, current issues, tomorrow's plan);
  - the latest approved backup refreshed in Drive after every merge.

## Changing this roadmap

Anyone can propose a change in a GitHub issue or PR. Mike keeps PLAN.md's detailed criteria in step. Edward approves changes in order or scope, and they're recorded in `notes/decisions.md`.
