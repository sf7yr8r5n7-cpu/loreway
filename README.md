# Loreway

A travel-story app: narrated tours plus a numbered map of 475 places across the United States, each with a story, trivia and photos.

## Open it
Download the project (Code > Download ZIP), unzip it, and double-click **Open Loreway.html**. Maps and linked photos need an internet connection.

## How it's built
See `HANDOFF.md`. Stories and trivia live in `lore/` (one file per state); run `python3 lore/build.py`, then rebuild `dist/data.js`, after editing them.

## Testing
See `docs/TESTING.md`: `python3 tests/check_data.py` for data checks and `node tests/smoke.js` for the browser smoke test. Current results are in `docs/BASELINE.md`.
