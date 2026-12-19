# Decisions log

Newest first. Format: **date — decision** (decided by) — reason / link.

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
