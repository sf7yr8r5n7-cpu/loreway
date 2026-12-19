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

- A saved pack keeps working after Loreway is updated. Until it's saved again, the earlier pack is still used offline, and the Trail guide says "A pack from an earlier version of Loreway is saved and still opens offline. Save the pack again while online to update it."
- Saving again replaces the older pack, so the device only keeps one (about 85 MB).
- If the device is full, the message says so ("Not enough free storage…"), and Save can be tried again after freeing space. A save that's interrupted (for example when the connection drops) says "Pack not confirmed", and tapping Save again starts over. An earlier complete pack keeps working in the meantime.
- Browsers can clear website storage when a phone runs low on space, or if the site isn't used for a long time. Before a trip without signal, open Loreway once online and check the Trail guide message.

## How it's checked

- `tests/smoke.js --base http://localhost:PORT` runs these checks:
  - Saves the pack and reopens the app with the network off.
  - Turns a saved pack into an "earlier version" one and checks that it still opens offline, shows the message, and is replaced by the next save.
  - Simulates a full device.
- `check_data.py` confirms every file in `pack.json` exists.
- The M01b tests check that nothing outside is requested with Online mode off.
