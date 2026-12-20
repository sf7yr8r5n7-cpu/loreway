# Loreway roadmap

**Maintained by Steve (builder) with Mike (architect). Edward (owner) approves priorities, paid services, public releases and every merge.**
Proposed 19 December 2026 from Edward's master vision. The full vision is kept privately in Google Drive (Loreway folder), because this repository is public.

How this file relates to the others:
- **ROADMAP.md:** the order of work, the phases, and the decisions only Edward can make.
- **PLAN.md (Mike):** the detailed acceptance criteria for each milestone.
- **GitHub issues:** one per piece of work.
- **HANDOFF.md:** what was actually built.

The vision is the destination, not permission to build everything now. Each phase below is split into milestones that each fit one branch and one pull request, with tests, Mike's review and Edward's okay.

## Where we are (19 December 2026)

- **Stabilization M01 is complete** (M01a–M01e, PRs #1, #6, #8, #9, #10, #15, #16):
  - baseline tests and continuous checks;
  - one Online mode switch;
  - location privacy and safe trip links;
  - reliable GPS and narration sessions;
  - phone layout;
  - a fingerprint-checked offline pack.
- **Maps** (#11, #19): calmer, smoother zoom on all five maps, tuned to Edward's feedback.
- **Already proposed as issues:** #7 (product proposal), #12 (historical sources), #13 (live journey map and passenger view), #14 (nationwide trail search).
- **Today:** a static web app (no server) with 475 numbered places, California tours, road-trip and travel-mode planners, and a trail guide. It works offline from a saved pack and is published on GitHub Pages.

## Phases

Order follows Edward's stated priorities, then dependencies: work that needs no paid services or accounts comes first.

| Phase | Milestones (each its own PR) | Vision areas | Needs first |
|---|---|---|---|
| **1. Core journey experience** | **1A Nationwide home and navigation:** California is no longer the primary tab; explore by state or region; From/To trip planning from the home page; keep the photography and colour-coded travel modes. **1B Live journey map pilot** (#13 A): moving map with your position, direction, route and upcoming stories; separate driver and passenger screens. **1C Passenger story view** (#13 B): photos timed with narration, historic/current comparisons, timelines. **1D Passport v1:** a badge for each place, National Park stamps, visited vs listened, journey history; on the device, no accounts | 1, 2, 6 | Mockups approved by Edward (1A, 1B, 1C). Map tile source decision (gate G1) before 1B goes public |
| **2. Trustworthy content at scale** | **2A Content validation report** (PLAN M04): sources, licences, coordinates, duplicates and thin entries for all 475 places. **2B Historical source pilot** (#12): Library of Congress and Smithsonian records through a manually started, reviewed GitHub job; citations and licence records. **2C Regional expansion:** state-by-state coverage with media licensing checks; nothing invented. **2D Trail search pilot** (#14): USGS/NPS trail data by region, route, mileage, elevation and closure links, with limits stated | 4, 5 | G7 (repository visibility) before proprietary content. G8 (licensing) for photos and video |
| **3. Narration and the AI guide** | **3A Shared player and natural voices** (PLAN M03): voice comparison, owner picks. **3B Downloadable narration** for offline travel. **3C Conversational guide prototype:** interrupt, ask follow-ups, remembers the current journey, answers only from Loreway's sourced content, microphone and online use only with consent | 3, 11 | G3 (voice service and budget). G4 (AI service, budget, privacy). A secure server for keys (part of G5) |
| **4. Real-world travel modes** | **4A Trips between any two places, with alternative routes** where routing data allows (#7). **4B Train, walking, hiking, backpacking and cycling** trigger rules and field tests (PLAN M05). **4C Real-device tests:** battery, low signal, screen lock | 2, 5 | G2 (routing service) |
| **5. Production and native apps** | **5A Security, privacy, accessibility and performance review; release checklist** (PLAN M06). **5B Backend and accounts decision:** sync, purchases and the future marketplace. **5C iPhone and Android apps:** background GPS and narration, offline maps, battery; then CarPlay / Android Auto. **5D Hosting portability:** can move off GitHub; verified backups outside Google | 10, 11 | G5 (backend and hosting). G6 (native approach). Launch approval |
| **6. Growth** | **6A Children's mode** and **6B school field trips and museum tours.** **6C Themed trips and travel suggestions** (historic highways, parks, railroads, historic hotels). **6D Membership and purchases.** **6E Creator marketplace:** verified creators, moderation, reviews, revenue sharing. **6F Educator and institutional dashboards** | 7, 8, 9, 12 | Phase 5 accounts. G9 (payments and pricing). Moderation and verification policy |
| **7. International and aviation** | Languages and other countries' data adapters, then in-flight narration over landmarks (PLAN Future) | 13 | US launch. Partnerships |

**Proposed next step:** mockups for **1A (nationwide home)** and **1B (live journey map)** together, for Edward to review on his iPhone. Then build 1B first (Edward's stated priority) as a small pilot on one California drive. **1D Passport v1** can run alongside, because it needs no outside services.

## Decisions only Edward can make (gates)

| Gate | Decision | Needed before | What Steve and Mike bring |
|---|---|---|---|
| G1 | Map tiles for a live map at public scale (OpenStreetMap's free tiles aren't for heavy app use) | 1B public release | Comparison of usage limits, cost at realistic use, offline rights, attribution |
| G2 | Routing service for any-two-places and alternative routes | 4A | Options, cost, licence, offline limits |
| G3 | Natural voice service and budget | 3A | Side-by-side samples, cost per hour of narration, offline caching rights |
| G4 | AI guide service, budget and privacy approach | 3C | Prototype plan, cost estimate, data-handling summary |
| G5 | Backend, hosting and accounts | 3C, 5, 6 | Architecture proposal, monthly cost, migration plan |
| G6 | Native app approach (wrap the web app, or a full native build) | 5C | Pros and cons for background GPS, CarPlay, effort |
| G7 | Repository visibility. It's public now, which keeps GitHub Pages free; making it private needs a paid GitHub plan for Pages, or another host | Proprietary content or business details | Options and costs |
| G8 | Media licensing and institution partnerships | 2C | Rights summary per source; outreach list (owner-led) |
| G9 | Pricing, payments and revenue sharing | 6D, 6E | Models and providers |

No paid service, account sign-up or public launch happens without Edward's explicit okay.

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
  - keep zero unexpected failures;
  - real-phone checks for GPS, audio and touch;
  - driver and cyclist safety comes first.
- **Truth:** sourced facts only, licences recorded, nothing invented, limitations stated plainly (no promise of turn-by-turn navigation, background GPS or emergency help until it truly exists).
- **Process:**
  - one milestone per branch and PR, from current main;
  - Mike reviews;
  - Edward merges;
  - a dated daily report in Drive "Owner Updates - Read Here" (done today, current issues, tomorrow's plan);
  - the latest approved backup refreshed in Drive after every merge.

## Changing this roadmap

Anyone can propose a change in a GitHub issue or PR. Mike keeps PLAN.md's detailed criteria in step. Edward approves changes in order or scope, and they're recorded in `notes/decisions.md`.
