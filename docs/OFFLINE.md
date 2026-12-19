# What works offline (M01e)

This is the honest list of what Loreway can do without internet, so nobody is surprised in a canyon. Measured on the M01e branch.

## Three ways to have Loreway

| Copy | Works without internet? |
|---|---|
| **Double-click copy** (the zip, opened with `Open Loreway.html`) | Yes. Everything listed under "Works offline" below. Saving an offline pack isn't needed here, and the Save button says so. |
| **Web version with a saved pack** (Trail guide → "Save offline pack", about 85 MB) | Yes, the same list, after you open the main Loreway link once while online and save the pack. Test it in airplane mode before you leave. |
| **Web version without a pack** | No. It needs internet to open. |

## Works offline

- **Explore:** all 475 numbered places, their stories, trivia, sources (as text), search by name or number, and state filters.
- **California tours:** every chapter's text, the bundled photos (527), the backup recordings and the trivia. GPS tours work offline. Phones get location from satellites without internet, but only while Loreway is open on screen (see `GPS-AND-AUDIO.md`).
- **Trail guide (John Muir Trail):** stop recordings, the bundled trail line, the checklist, contacts, and the PDF of trailheads.
- **Road trips and travel modes:** planning between the built-in cities, the stop lists, stories, trivia, simulated drives, "When I get close" GPS and Follow my drive. Route lines and stop markers are drawn without a background map.
- **Narration with a downloaded device voice.** Voices marked "needs internet" in Settings are skipped offline; choose an installed voice there.
- **Saved progress:** passport, journal, trip albums and the last planned trip are stored on the device.

## Needs internet

- **Background map tiles** (street, topo, rail and trail overlays). Offline, maps show only Loreway's own lines and markers.
- **Photos for the 475 US places.** All 3,053 are hosted by the National Park Service, the Library of Congress and other sources, so offline the card says "Photo shows in Online mode".
- **Address and place search** beyond the built-in city list, and "More historic places near…".
- **Voices that need the internet.** Loreway stops them when Online mode goes off and tells you why.
- **Every outside link:** sources, permits, conditions, directions in Apple Maps or Google Maps, and sharing.

The **Online mode** switch in Settings turns all of these off at once, even with a connection. With it off, Loreway makes no requests to outside sites; the browser smoke tests check this.

## Updates and the saved pack

- **Saving downloads everything fresh and checks every byte.** Each file comes from the website, never from the pack already on the device, into a new, separate pack. `pack.json` lists this version's files with a fingerprint (SHA-256) for each. A file that doesn't match is rejected, whether the website was updated during the save or the download was damaged. Only when every file has arrived and matched does the new pack count as saved; only then are older saved packs removed.
- **Until then, the earlier pack keeps working.** If the connection drops, the device runs out of space, or a file doesn't match, the half-finished download is deleted, the message says what happened, and the earlier pack still opens offline. Tap Save again (after reloading the page, if it says so).
- **Space while updating:** both packs exist briefly, so an update needs about 85 MB *more* free space than the pack already uses, about 170 MB in total for a moment. A first save needs about 85 MB.
- **No update without internet.** Offline, Save says it can't update now, and the saved pack keeps working.
- **More than one tab:**
  - Where the browser supports cross-tab locks (current Safari, Chrome, Edge and Firefox), only one tab saves at a time. Another tab says "Another Loreway tab or window is saving the pack right now."
  - Where it doesn't, saves can overlap. A save never deletes another tab's unfinished pack or any newer pack, and it removes older packs only after confirming its own is saved. At least one complete pack always remains. A save that finds a newer copy finished meanwhile drops its own copy and still says Saved, because a complete pack is on the device.
- **What the Trail guide says:**
  - A pack from an earlier version: "A pack from an earlier version of Loreway is saved and still opens offline. Save the pack again while online to update it."
  - A newer pack than the open page (an old tab): "A newer version of Loreway is saved on this device. Reload the page while online to use it." The old tab won't overwrite or delete it.
  - Loreway updated while the page was open: "Reload the page, then tap Save again."
  - An offline copy can't know that a newer version exists until it's opened online.
- **Offline, every page, script and data file comes from the saved pack**, never from the browser's own cache of an earlier online visit, so an offline reload can't mix two versions.
- Browsers can clear website storage when a phone runs low on space, or if the site isn't used for a long time. Before a trip without signal, open Loreway once online and check the Trail guide message.

### What is and isn't guaranteed
- **Guaranteed:** a pack marked saved contains exactly the files listed in that version's `pack.json`, byte for byte. With no connection, Loreway opens from the newest complete pack, and never from a partly saved one. A failed or interrupted save never removes the earlier complete pack.
- **Not guaranteed:**
  - **Online use is ordinary web browsing.** If the website is updated while a page is loading online, or the connection drops part way through loading, that one load can show a mix, just as on any website. Reload to fix it. This isn't the same as an offline reload, which always comes from the pack.
  - **Unfinished packs left by a tab that was closed mid-save** are removed at the next successful save made while holding the cross-tab lock. Where locks aren't available, they stay until site data is cleared. They're never used.
  - **The browser itself may clear storage** (see above).

### For developers
After changing anything in `dist/` that the pack includes, run `python3 tools/make_pack.py`. It rewrites `pack.json` with the build name from `sw.js` and fresh fingerprints. `tests/check_data.py` fails if `pack.json` is out of date or for a different build.

## How it's checked

- `tests/smoke.js --base http://localhost:PORT` runs these checks:
  - Saves the pack and reopens the app with the network off.
  - Builds an "earlier version" pack with genuinely different files: both page addresses, a script, a photo and an audio file. It checks that this pack opens offline, and that after an update every one of those files matches the website (nothing stale).
  - Drops the connection part way through an update: the earlier pack keeps working and the message is plain. A retry then succeeds.
  - Fills the device during an update: the earlier pack is kept, and nothing half-saved is left.
  - Protects a newer pack from an older tab.
  - Refuses to save through an older service worker.
  - Simulates a full device on a first save.
  - Runs two tabs saving at once without a lock, in both finish orders: one complete pack at every step and at the end, and honest messages. With a lock, the second tab is told to wait.
  - Lets a newer build's pack appear while an older save runs: the newer pack is kept.
  - Changes a file during a save (newer bytes after `field.js`, then a damaged audio file): the save is rejected, the earlier pack stays, and a retry succeeds.
- `check_data.py` confirms every file in `pack.json` exists and matches its fingerprint, that both entry paths are listed, and that the manifest is for this build.
- The M01b tests check that nothing outside is requested with Online mode off.
