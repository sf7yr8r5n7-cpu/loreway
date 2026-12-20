# M02 · 1C-0 design mockups: passenger story view

**Design only. No app code changes.** This is a draft PR that is never merged. Mike reviews it, and Edward approves the design.

- **Authorized:** Edward authorized 1C-0 design-only on 20 Dec 2026, choosing **A1** for recorded narration and keeping A2 as a future milestone (#46). The approved scope is `docs/proposals/1C-PASSENGER-STORY-VIEW.md`, merged in #45.
- **1C-1 implementation stays blocked until all of these are true:**
  - this design is approved;
  - GPS and narration have been tested on a real iPhone (`docs/FIELD-TEST-395.md`);
  - any blocking problems are resolved;
  - Edward approves the eligible-media subset;
  - Edward approves implementation.
- **How the images were made:**
  - **Source:** an editable design canvas in Edward's private workspace ("Loreway 1C-0 passenger story view mockups", 24 artboards). The images here are review copies rendered from the same markup, at 1× with the system font stack. `source/gen.py` generates both.
  - **Positions:** every map position is simulated.
  - **Pictures:** all labelled placeholders. No picture is on the owner-approved eligible-media list yet (limited G8), so none is shown. There are no new photos, downloads or remote content.
  - **Text:** the story text is the app's own (`dist/stories.js`), split into parts exactly as the player splits it (`sentenceParts`).
- **Who sees it:** the Passenger role in a full Highway 395 tour only. Driver and Cycling see none of this.

## Frames (390 px; each also at 320×700, 375×667, 768×1024 and 844×390 in `NN-…-sizes.jpg`)

| # | Frame | What it shows | Decision it covers |
|---|---|---|---|
| 01 | `01-main-390.png` | **Map view (start screen):** the 1B map with live GPS, the **Map / Story** switch at the top, a "Now playing" card with controls, and a Story view button. No pictures in Map view. | Map first; one gallery |
| 02 | `02-story-playing-390.png` | **Story view, device voice:** compact *moving* map strip (chip, next story, approximate label), chapter hook, picture placeholder with caption/credit/licence lines, "Following the narration 2 / 4", collapsed full story, fixed player bar with "part 3 of 8" | Cues from actual speech; compact moving map |
| 03 | `03-story-paused-390.png` | Paused during a **simulated drive**: the picture holds; "Simulated drive · not your location" in the strip | Pause holds; simulated label |
| 04 | `04-story-manual-390.png` | Browsing by hand: following pauses until the next chapter or **Resume following** | Manual override |
| 05 | `05-story-transcript-390.png` | Full story open (collapsed by default): the part being read is marked; nothing is announced over the voice | Transcript |
| 06 | `06-story-complete-390.png` | Chapter complete: optional trivia (no timer, no score), and the next story by location plays first | Trivia after completion only |
| 07 | `07-story-recording-390.png` | **Recording playing (A1):** one held picture, browse by hand, **Follow narration disabled** with the reason, real audio progress bar | A1 |
| 08 | `08-story-fallback-390.png` | The device voice didn't start, so the recording took over. Pictures stopped following and hold where they were. | A1 fallback |
| 09 | `09-story-audiounavailable-390.png` | Audio unavailable (not in the offline pack), with Retry. Pictures hold; nothing is timed. | Unavailable state |
| 10 | `10-story-onepicture-390.png` | A one-picture stop (Indian Wells): the picture holds for the chapter, with a place card. No year is shown, because the data gives none. | One-picture fallback |
| 11 | `11-story-notcleared-390.png` | **Picture not cleared for this view:** nothing is shown in its place | Allowlist only |
| 12 | `12-story-reducemotion-390.png` | Reduce Motion on: pictures still by default, with a Follow narration switch | Reduce Motion |
| 13 | `13-story-reducemotionfollow-390.png` | Reduce Motion with Follow narration on: instant changes, no transition, zoom or parallax | Reduce Motion |
| 14 | `14-story-hidepictures-390.png` | **Hide pictures:** hidden in both views and the old slideshow, saved on the phone | Hide pictures |
| 15 | `15-story-stalegps-390.png` | Stale GPS: "Last known position · 2 min ago", grey marker, "Next story unknown until GPS is clear." | Honest GPS status in Story view |
| 16 | `16-story-manzanar-390.png` | Manzanar, chapter complete: neutral wording, captioned-photo placeholder, "Learn more · optional" questions, not scored, no celebration | Sensitive site |


## Design choices for Mike to confirm

1. **One gallery.** Pictures live only in Story view. Map view shows the map, a "Now playing" card and a Story view button, so there are never two copies of the gallery or player.
2. **Story view gives the screen to the story.**
   - The site header is hidden, as in the 1B Driver compact screen.
   - "Journey", the Map/Story switch and "End tour" stay at the top.
   - A player bar is fixed at the bottom, so play/pause and the current chapter are always visible at every size.
3. **Honest progress.** A device voice shows its real part ("part 3 of 8"). A recording shows the audio element's real progress bar. There's no estimated elapsed time.
4. **No "Ask".** Today's tour has an "Ask about this chapter · Preview" section (prepared questions, not live AI). Story view doesn't use the word "Ask". The same prepared questions appear as optional trivia only after a chapter is complete. At Manzanar they're "Learn more", unscored.
5. **Tablet and landscape** (768, 844×390): two columns (the picture on the left; the strip, text and transcript on the right). At 844×390 the content scrolls between the top bar and the player bar.
6. **Small phones (320):** shorter labels ("Following", "Not following"). Every control stays 44 px.

## Not in these mockups

- No real pictures, comparison pairs, video or Ask/AI.
- No other tours or roles.
- Nothing about A2 (time anchors for recordings; future milestone #46).
- PR #40 stays an unmerged draft; #44 stays backlog.
- No paid service, provider, outside tiles or location-privacy change.

## Review

- **Mike:** design and accessibility review against the proposal's decisions, plus the six choices above.
- **Edward:** look at the canvas on an iPhone as a passenger (or parked), and approve or change the design.
- **Then:** the iPhone field test results, and Edward's approval of the eligible-media subset, before any 1C-1 code.
