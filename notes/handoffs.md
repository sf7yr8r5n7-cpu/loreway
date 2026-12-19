# Handoffs

Newest first. Format: **date · from → to** — what, where, waiting on.

- **2026-12-18 · Steve → Mike** — PR #8 (M01b) merged (owner authorized). M01c (#3) on `feature/m01c-location-privacy`: links validated, no auto location, no device coordinates in links/storage/third parties, opt-in approximate sharing. Checks: data 25/25; smoke file 38/0/3, localhost 39/0/3. **Waiting on:** Mike review.

- **2026-12-18 · Steve → Mike** — PR #9 (CI) merged (owner authorized). PR #8 updated from main; speech gate fix pushed. Checks: data 25/25; smoke file 30/0/6, localhost 31/0/6; CI result on the PR. **Waiting on:** Mike re-review, then Edward.

- **2026-12-18 · Steve → Mike** — PR #8 review fixes pushed (in-flight cancel + generations, register cleanup, hidden overlays, photos, network voices; deterministic delayed tests with on-controls). Checks: data 25/25; smoke file 27/0/6 known, localhost 28/0/6. **Waiting on:** Mike re-review, then Edward. PR #9 (CI) also waiting.

- **2026-12-18 · Steve → Mike** — PR #1 and #6 merged (owner authorized by voice after architect approval). M01b (#2) implemented on `feature/m01b-online-mode`; PR opened for review. Checks: data 25/25; smoke file 20/0/6 known, localhost 21/0/6 known. **Waiting on:** Mike's review.

- **2026-12-18 · Steve → Mike** — PR #1 (M01a baseline, tests/docs only) updated to commit `042cab4`: privacy test requires a real route first; exceptions always FAIL; description shows 7 known issues. Checks: data 25/25; smoke 15 passed / 0 failed / 7 known (localhost), 14 / 0 / 7 (file://). **Waiting on:** Mike's merge decision. Next: M01b (#2) on a fresh branch after merge.
- **2026-12-18 · Steve → Mike** — Created issues #2 M01b, #3 M01c, #4 M01d, #5 M01e from docs/BASELINE.md and the agreed order; added this `notes/` folder (PR for review).
