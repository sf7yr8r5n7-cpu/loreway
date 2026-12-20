# M02 · 1C-0 design mockups: passenger story view (revision 2)

**Design only. No app code changes.** This is a draft PR that is never merged. It's for Mike's final design review and Edward's design approval.

- **Authorized:** Edward authorized 1C-0 design-only and chose **A1** on 20 Dec 2026; A2 is future milestone #46. The approved scope is `docs/proposals/1C-PASSENGER-STORY-VIEW.md` (merged in #45, with decision A1 recorded in #48).
- **1C-1 implementation stays blocked until:**
  - Edward approves this design and, separately, implementation;
  - real-iPhone GPS and both narration paths are tested and reviewed;
  - any blocking 1B fixes are merged;
  - Edward approves the evidenced eligible-media subset.
- **Illustrative only.** Every image here is an illustrative mockup, not the app and not live evidence:
  - every map position is simulated;
  - every picture is a design placeholder;
  - the story text is the app's own (`dist/stories.js`), split as the player splits it.

  Static images don't prove GPS, real audio, keyboard or screen-reader behaviour, safe areas or session correctness. Those remain 1C-1 test obligations.
- **Source:** the editable design canvas "Loreway 1C-0 passenger story view mockups" in Edward's private workspace (30 artboards). These images are renders of the same markup (`source/gen.py`), measured by `source/measure.js`.

## What changed since revision 1 (Mike's review of `bbc50bf`)

| Finding | Change |
|---|---|
| True viewport evidence | Every frame is rendered at the **real** sizes 320×700, 375×667, 390×844, 768×1024 and 844×390. Each is shown at the top of the screen **and scrolled to the end**. There are no stretched "tall sheets". |
| Real scrolling between pinned bars | One scrollable content area sits between a **pinned top bar** (Story) or a **sticky** one (Map, under the site header) and **the same player bar pinned at the bottom of both views**. The last content always ends above the player bar. Safe-area insets are reserved (`env(safe-area-inset-*)`), and focus scrolling keeps controls clear of the bars. |
| Map view at short heights | The "Now playing" card is gone. Map uses the same pinned player, so play/pause, End tour and the current chapter stay visible at 844×390 and 320×700. |
| Back / Journey | Renamed **"‹ Chapters"**. It opens the chapter list while the journey keeps playing (same session, not a reset). **End tour** is the only way to end. |
| 44×44 targets and focus | The Map/Story switch, Resume following, Retry, "Source ↗" links, trivia questions, the full-story toggle, Show/Hide pictures and the Follow narration switch are all real buttons, links or switches with a full **44×44 px** hit area (measured below). Keyboard focus is shown at 320×700 and 844×390 (`20-keyboard-focus.webp`). |
| Turning Hide pictures **on** | A **"Hide pictures"** control sits in a small header row above every picture (`15`). Hidden in Story (`16`) and Map (`17`), with **Show pictures** to undo it without restarting. While hidden, no pictures, credits or picture controls show anywhere. |
| GPS states | A board of every compact-strip state (`21-gps-states.webp`): live, simulated, waiting, weak, lost, stale, outside the corridor and location off (plus "Play in order instead" for a passenger). Chip and next-story wording comes from `journey.js`. The next-stop ring and a distance appear only when live; invalid states show a grey last-known dot or no marker. The strip now says **"Northbound · approximate route · not navigation"**. |
| Completion: simulated vs GPS | GPS: "The next story plays by itself when you reach it" (`06`). Simulated: "the next story in order is 8 · Silver from the mountains" (`07`). With unclear GPS, the strip says the distance is unknown (`18`). |
| Fallback holds the same picture | `09` is a mid-chapter fallback that **stays on picture 2 of 4** (the picture it was following). `08` is a recording from the start (picture 1). |
| Audio error copy | Generic: "The narration couldn't play." with **Retry**. "Missing from the pack" is no longer claimed (`10`). |
| Clean product copy | The no-media state says **"No verified image available"** (`12`). Allowlist jargon stays only on design placeholders. The "no year" filler is removed (`11`). Captions, rights and source links stay attached to each picture. |
| Progress and status | The player shows the current chapter and a full, unclipped status line, such as "Playing · part 3 of 8 · device voice" or "Playing recording · full story". The recording's progress bar is a read-only progress indicator, not a seek control and not a cue. |

## Frames

Each frame has three files:
- `NN-…-390x844.webp`: top and scrolled-to-end at 390×844;
- `NN-…-sizes.webp`: the other four viewports, top of the screen;
- `NN-…-sizes-end.webp`: the same four, scrolled to the end.

| # | Frame |
|---|---|
| 01 | Map view, live GPS (start screen): sticky top bar under the site header, pinned player |
| 02 | Story: device voice, pictures follow the narration |
| 03 | Story: paused during a simulated drive; the picture holds |
| 04 | Story: browsing by hand, with **Resume following** |
| 05 | Story: full story open (the part being read is marked) |
| 06 | Story: chapter complete (GPS); optional trivia, not scored; the next story by location plays first |
| 07 | Story: chapter complete (simulated drive); next in order |
| 08 | Story: recording from the start (A1); one held picture; Follow narration disabled, with the reason; read-only progress |
| 09 | Story: device voice failed mid-chapter, so the recording took over (A1); the picture stays on 2 / 4 |
| 10 | Story: the narration couldn't play, with Retry; pictures hold, nothing is timed |
| 11 | Story: a stop with one picture (Indian Wells) |
| 12 | Story: no verified image available |
| 13 | Story: Reduce Motion on; pictures still by default |
| 14 | Story: Reduce Motion with Follow narration on (instant, no animation) |
| 15 | Story: turning **Hide pictures** on (keyboard focus shown) |
| 16 | Story: pictures hidden, with Show pictures |
| 17 | Map: pictures hidden, with Show pictures |
| 18 | Story: stale GPS (last known position; distance unknown) |
| 19 | Story: Manzanar, chapter complete; neutral "Learn more", not scored |
| 20 | Keyboard focus at 320×700 and 844×390 |
| 21 | Compact map strip: every GPS state |

## Reachability and target-size checklist

Measured with `source/measure.js` in desktop Chrome, at 1× and each exact viewport size, on the 19 frames × 5 viewports (95 screens), plus the 2 focus screens. Raw results: `evidence/measure.json`.

| Viewport | Screens | Controls checked | Horizontal overflow | Last content hidden | Controls under 44×44 | Focused control hidden by a bar |
|---|---|---|---|---|---|---|
| 320×700 | 19 | 229 | 0 | 0 | 0 | 0 |
| 375×667 | 19 | 229 | 0 | 0 | 0 | 0 |
| 390×844 | 19 | 229 | 0 | 0 | 0 | 0 |
| 768×1024 | 19 | 229 | 0 | 0 | 0 | 0 |
| 844×390 | 19 | 221 | 0 | 0 | 0 | 0 |

**How each column was checked:**
- **Horizontal overflow:** no element extends past the viewport width.
- **Last content hidden:** after scrolling to the end, the last content block ends above the player bar. The gap is at least 20 px everywhere.
- **Controls under 44×44:** every link, button, disclosure and switch has a bounding box of at least 44×44 CSS px.
- **Focused control hidden:** each control is focused in turn (the browser scrolls it into view). The control must then sit fully inside the scroll area, and not under the sticky Map bar where that bar is at that moment. Controls in the pinned bars must be inside the viewport.

**Not covered by this checklist:** real iPhone safe areas, VoiceOver, real keyboard order and the live session.

## Design decisions confirmed by Mike (review of `bbc50bf`)

1. One gallery, in Story only, for the active Highway 395 Passenger session.
2. The site header is hidden in Story, with pinned journey controls and the same pinned player in both views.
3. Honest progress: an actual part start for a device voice, the actual audio position for a recording.
4. Optional after-completion trivia only; no Ask/AI, score or timer. Both Manzanar stops use a neutral "Learn more". The next story by GPS wins.
5. Two columns at tablet and landscape sizes, with working vertical scroll and safe areas.
6. Compact labels at 320, with real 44×44 targets and visible focus.

## Not in these mockups

- No real pictures, comparison pairs, video, Ask/AI, other tours or roles, or A2 (#46).
- PR #40 stays an unmerged draft; #44 stays backlog.
- No paid service, provider, outside tiles or location-privacy change.
