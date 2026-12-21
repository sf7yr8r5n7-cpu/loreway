# Decisions log

Newest first. Format: **date — decision** (decided by) — reason / link.

- **2026-12-19 — Edward's master vision adopted as the long-term direction; ROADMAP.md proposed to sequence it into phases and owner decision gates.** The vision is not authorization to build everything: each milestone still gets its own PR, Mike's review and Edward's merge approval. The full vision is kept privately in Google Drive because this repository is public. (Owner; roadmap proposed by Steve, pending Mike's review) — ROADMAP.md.
- **2026-12-19 — Merge PR #16 (M01e) and PR #19 (map zoom tuning). Stabilization M01 complete.** (Owner authorized; Mike approved)
- **2026-12-19 — Merge PR #15 (M01d GPS and playback reliability).** (Owner authorized; Mike approved at `d33f494` after two review rounds)
- **2026-12-19 — Tap targets: at least 24 px everywhere now (WCAG 2.2 AA); 44 px for new and redesigned controls (#13).** Header and back buttons stay as they are in M01 (no redesign). (Steve, pending Mike's review of M01e)
- **2026-12-19 — An offline pack saved by an earlier version keeps working until it's saved again; a new save replaces it.** (Steve, pending Mike's review of M01e) — `docs/OFFLINE.md`.
- **2026-12-19 — GPS and narration session rules (M01d):** one narration at a time (`lwClaim`); every player uses one location helper (`lwWatch`) that filters inaccurate/old fixes, keeps watching through signal loss, stops on denied permission and ignores callbacks after Stop; GPS starts each stop once; pause wins over GPS; live vs simulated always labelled; background limits stated honestly, no promise of locked-screen GPS. (Issue #4; Steve, pending Mike's review) — `docs/GPS-AND-AUDIO.md`.
- **2026-12-19 — Live moving GPS map and immersive passenger view (#13) are the next product priority after M01d and M01e,** as a separate approved pilot with mobile mockups first; not part of M01d. (Owner; Mike wrote the requirements) — issue #13.
- **2026-12-19 — Historical-source importer (#12) runs as a manually started GitHub Actions job, artifact-only at first,** with read-only keys in GitHub secrets, review before any content PR, and no keys or network-setting changes until the pilot is scheduled. (Owner, Mike, Steve) — issue #12.
- **2026-12-19 — Merge PR #10 (M01c) and PR #11 (map feel, integrated with M01c).** (Owner authorized; Mike approved #11 at `ec6c09d` after integration)
- **2026-12-18 — Google Drive added as a backup and owner-readable log** (daily dated reports, build/test notes, latest approved zip + previous stable zip). GitHub stays the source of truth. (Owner; Mike set up the folder)
- **2026-12-18 — Merge PR #9 (CI) and PR #8 (M01b).** (Owner authorized by voice; architect approved)

- **2026-12-18 — Merge PR #1 (M01a baseline) and PR #6 (notes workspace).** (Owner authorized by voice; architect approved on GitHub)

- **2026-12-18 — Shared workspace lives on GitHub: issues for actionable work, `notes/` for decisions and handoffs. Google Drive may be added later if genuinely useful.** (Mike, owner present) — already available to both agents; keeps communication async.
- **2026-12-18 — M01 order: M01b online/offline → M01c location privacy and malformed route links → M01d GPS and playback reliability → M01e mobile layout.** (Mike) — privacy and reliability first. Issues #2–#5.
- **2026-12-18 — Phone overflow on the road-trip page stays in M01e** unless it blocks a core mobile task; no unrelated changes in one PR. (Mike) — issue #5.
- **2026-12-18 — Location privacy rules:** no automatic location request when opening the planner; no precise coordinates in shareable links or persistent storage without explicit consent; no quietly sending coordinates to third parties. (Mike) — issue #3.
- **2026-12-18 — Smoke-test rule:** KNOWN only when a test completes and observes the documented defect; broken preconditions and exceptions are always FAIL. (Mike review of PR #1)
- **2026-12-18 — Roles:** ChatGPT (Mike) is architect and reviewer and maintains PLAN.md; Claude (Steve) builds, tests and opens PRs; the owner approves merges. One milestone per branch; no force-push; no auto-merge. (Owner) — PLAN.md §2.
- **2026-12-18 — Ski mode and the standalone SOS screen removed;** do not restore without owner approval. (Owner) — PLAN.md §1.
- **2026-12-20 — 1A/1B design direction approved** (three-tab national home, audio-first driver view, richer passenger view), subject to Mike's PR #40 review conditions. Only the 1B local US-395 pilot is authorized next, on its own branch. PR #40 stays unmerged. No mapping purchase, and no other implementation milestones yet. (Owner)
- **2026-12-20 — 1B pilot has no external map background** (gate G1 not needed for a local, no-tile pilot). Role is fixed for the duration of a tour; manual map exploration is Passenger-only. (Mike review, owner approved)
- **2026-12-20 — PR #41 (1B local journey map pilot) merged at 3a405e1 as 8e47567** after Mike's round-2 approval. Next, in order: verify main; field-test prep for US-395 (Mike's two follow-ups, iPhone checklist); then 1A nationwide home. Each is its own PR, reviewed by Mike before any merge. No paid mapping or APIs, and no location-privacy change, without owner approval. (Owner)
- **2026-12-20 — PR #42 (US-395 field-test prep) merged at a8bff6e as ad40f34** after Mike's approval. Next: integrate main into PR #43 and address Mike's three findings, then return #43 for re-review before any merge. PR #40 stays an unmerged draft. No paid services and no new milestone without owner approval. (Owner)
- **2026-12-20 — Planner hand-off rules (1A review):** a typed name is used only when it matches exactly one place; otherwise the person chooses from the list (never the first suggestion). From/To on the home page always starts a new trip; the saved trip opens only from "Resume". Choosing a state in the US guide overrides Near me, including replies that arrive late. (Mike review of PR #43; Steve implemented)
- **2026-12-20 — Place identity for the planner (1A review round 2):** two entries are the same place only with the same type (towns/cities), the same single state, the same name, and within 25 miles. Missing identity means the person confirms. In Online mode a bare name waits for the current map search (6 s at most, then confirm); a unique state-qualified built-in name doesn't wait. With Online mode off, only built-in places are searched, and the planner says so. (Mike review of PR #43 at 6d20960; Steve implemented)
- **2026-12-20 — PR #43 (1A nationwide home) merged at 31ee566 as 78387f6** after Mike's final approval. Next: Steve prepares the next milestone for Mike's review before any implementation. PR #40 stays a draft. (Owner)
- **2026-12-20 — Next milestone proposed: 1C passenger story view, Highway 395, Passenger role only, shipped media only.** For Mike's review, then Edward's scope and design approval. Mike's non-blocking 1A notes are tracked as backlog #44, not started. (Steve, pending Mike)
- **2026-12-20 — 1C direction conditionally approved (Mike, #45).** Binding for 1C:
  - Reduce Motion means still/manual pictures; Hide pictures applies everywhere, including the old gallery.
  - Pictures come only from an owner-approved eligible-media allowlist (a limited G8 decision; "already shipped" isn't clearance).
  - Cues are hand-authored against the player's own splitter, hashed to the narration and driven by actual utterance starts.
  - 1C-0 mockups may run alongside the iPhone field test; 1C-1 code waits for the GPS and narration field results and any blocking 1B fixes.
  - Files: a new `story.js`, plus at most a read-only `app.js` player observer. Passenger role in a full 395 session only.
  - Steve corrected his audit: all 14 Highway 395 stops have recorded narration, and iPhone "Automatic" plays it, so question A (cues for recordings) went back to Mike. (Mike; Steve recorded)
- **2026-12-20 — Edward: prepare 1C-0 design-only mockups once #45 is approved; keep 1C implementation pending until the initial iPhone GPS and narration tests are complete.** No merge of #45 yet, no purchases, no new media without authorization. (Owner)
- **2026-12-20 — Decision A1 for recorded narration in 1C; A2 kept as a future milestone (#46).** Pictures follow only actual device-voice part starts. With a recording (the iPhone "Automatic" default), Story view holds an eligible still with manual browsing and says why; this is decided by the actual active player, including a fallback. (Mike approved on #45; owner authorized)
- **2026-12-20 — PR #45 (planning, docs only) merged at 69c6a99 as 5af4e66; 1C-0 design-only mockups authorized** (draft #47, never merged). 1C-1 waits for an approved design, the real-device GPS and narration tests, any blocking fixes, and Edward's approval of the eligible media and of implementation. (Owner)
- **2026-12-20 — #50 street addresses: authorized as a separate bug-fix PR, ahead of the readiness docs (#49 stays a draft).** Mike's criteria apply. (Owner)
- **2026-12-20 — Exact typed addresses are private by default (#50):**
  - a trip with a street address is not written to the page link or saved for Resume;
  - older address links and saved trips are not kept either;
  - saving or sharing exact addresses needs a separate owner decision;
  - device GPS rules are unchanged.

  (Steve, for Mike's review)
- **2026-12-20 — Private by default approved (Mike, #51 review); no saving or sharing of addresses without Edward's explicit approval.** Fixes from the review: legacy names without a street word are private; numbered streets match; a stray number is never dropped. No pre-merge iPhone test; the live provider is rechecked after deployment. (Owner)
- **2026-12-20 — #51 review 2 (Mike at e9fab07), fixed:**
  - All `#route=` writes go through one private-endpoint-aware helper. The share box isn't offered on a street-address trip, and removing a received shared start never writes a link for a private trip.
  - The private note now says that opening Google Maps or Apple Maps sends the chosen endpoints to that service.
  - Still: no address saving or sharing, no new providers, and the post-deploy provider check stands. (Steve)
- **2026-12-20 — PR #51 (street addresses) merged at 5ddf358 as 7326bee** with Edward's authorization. CI and deployment were green, with pack 43 live. Mike's independent live check passed. Steve's live retest passed on desktop and at phone width; iPhone Safari is still Edward's to check. (Owner, Steve)
- **2026-12-21 — Exact addresses and navigation hand-off come before other features (Edward).** Start navigation (#52):
  - Apple Maps or Google Maps; Preview from the entered address, or Drive from current location;
  - what will be sent is listed before anything opens;
  - street addresses go to the maps app as full text, so the house number and ZIP survive;
  - the device location is never sent;
  - addresses are still not saved or linked.

  Real-road routing in Loreway's own planner is a separate decision for Edward. (Owner; Steve)
- **2026-12-21 — Navigation hand-off privacy (Mike, #52 review).** Sending the user-confirmed address to the chosen navigation service, only after an explicit Open tap, fits #51's private-by-default rule. Still not allowed: saving, Resume or sharing the address in Loreway; passing live device GPS; passing it to another provider automatically. Preview may send the chosen start; Drive omits it. The same rule would apply to Waze in a separately reviewed change. (Mike)
- **2026-12-21 — #52 review round 1 (Mike at 005dc59), fixed:** older-link addresses go as written with a verify note; choices and links reset per trip; bounded disclosure, Apple first-leg wording, `noopener noreferrer`; web-version notice before launch and in GPS and Follow my drive settings; the iPhone audio test opens navigation first. (Steve)
- **2026-12-21 — Next proposal, not started (Edward, Mike):** Waze as a destination-only mode; user-confirmed raw-address hand-off when the address search fails; a native iOS proof of concept for background narration and GPS first; real-road route previews (a distinct road-route service or a verified bundled corridor pilot, no paid service or new provider without Edward's approval); roadside trigger points for field-proven missed Highway 395 stops. (Owner; Mike)
