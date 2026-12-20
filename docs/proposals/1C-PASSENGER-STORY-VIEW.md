# 1C · Passenger story view: proposal for review

**Status:** proposal for Mike's review. It is **not authorized for implementation**.

- Edward approves the scope and then the mockups before any code is written.
- This document changes no app code.
- **Sources:** issue #13 (part B), ROADMAP.md phase 1, and PLAN.md §5 "1C — Passenger story view".
- **Prepared:** 20 Dec 2026 by Steve, after 1A (#43) merged as `78387f6`.

## Why 1C next

- **Roadmap order:** 1A (nationwide home, #43) and the 1B live map pilot (#41, with field-test prep #42) are merged. Phase 1 continues with 1C, then 1D.
- **Edward's priority:** issue #13 names the live map **and** an immersive passenger experience as the priority after stabilization. 1B delivered the map half; 1C is the story half.
- **Builds on the merged pilot:** 1C stays on the same Highway 395 tour and the same journey session, so it adds no new location, network or provider behaviour.

## What exists today (Highway 395 tour, 14 stops)

Audited at `78387f6`:

- **Narration:** the device voice reads each story sentence by sentence (`speakSeq` in `app.js`), and the app always knows which sentence is playing (`at()`).
  - The 395 stories have no recorded narration. Only the statewide California tour has recordings.
- **Story data per stop** (`stories.js`):
  - a title and place;
  - a one-sentence summary (`short`);
  - the narration (5–8 sentences, about 70–140 words, roughly 30–60 seconds);
  - two questions and answers;
  - one or two source links;
  - a year on only 5 stops.
- **Photos** (`photos.js`): 68 shipped image files, unevenly spread across stops.

  | Photos | Stops |
  |---|---|
  | 22 | Los Angeles (aqueduct, mostly Library of Congress HABS/HAER); Bishop (mostly Library of Congress, Carol Highsmith 2012) |
  | 3–4 | Owens Lake; Mojave Desert; Cerro Gordo; Lone Pine |
  | 2 | Red Rock Canyon; Fossil Falls; Laws |
  | 1 | Agua Dulce; Indian Wells; Manzanar (both stops); Big Pine |

  - Every photo has a free-text credit line. The credits name public domain, CC0, CC BY and CC BY-SA, plus Library of Congress items whose rights statement still needs confirming item by item.
  - There's **no structured licence field**. Dates appear for only one stop's photos, and there are **no verified historic/current pairs**.
- **Passenger screen today:**
  - The journey map sits at the top, with the chapter text below it.
  - A slideshow changes every 6.5 s **whatever the narration is saying**, with a caption, credit and pause/previous/next.
  - With Reduce Motion, the slideshow starts paused.
  - Driver and Cycling see no media at all (`safe()`).
- **Gaps against #13 B:**
  - There's no Map/Story choice.
  - Pictures aren't tied to the narration.
  - The default view is a wall of text.
  - Half the stops have one or two photos.
  - Credits aren't checked against a rights record.

## Proposed pilot (1C-1): Highway 395, Passenger role only

1. **Map ↔ Story switch (passenger only).**
   - These are two views of **one** session.
   - Switching never restarts or duplicates narration, the GPS watch, the story cursor or the picture position.
   - Story view keeps a compact map strip: live or simulated chip, next story and straight-line distance.
   - "Map" returns to the full 1B map. Its Recenter, follow and pan behaviour are unchanged.
2. **A chapter instead of a text wall.**
   - The chapter opens with the stop's existing one-sentence summary as a short title card (the hook), then a large picture with its caption.
   - Below the picture: the credit, a licence badge and a source link.
   - The full narration text is a **collapsed transcript** that's keyboard accessible.
   - Trivia stays optional and comes after the narration, using the existing questions.
   - There's no "Ask the Guide" button until 3C.
3. **Pictures that follow the narration.**
   - Each stop gets an authored cue list: sentence number → picture, using **only pictures already shipped**. It lives in a new local data file, for example `dist/chapters395.js`.
   - Pictures change at sentence boundaries. Pausing the narration pauses the pictures.
   - Previous/next switches to manual browsing until the next chapter.
   - **No cue list:** a stop without one spreads its pictures evenly across the sentences. That fallback is visible in the test data.
   - **One-picture stops** hold that picture with a place card (place, year if known, map position). There is no filler.
4. **Respecting preferences.**
   - **Reduce Motion:** no slide or zoom animations. See question 1 for cue changes.
   - **"Hide pictures":** a passenger option for listening only, saved on the device. Story view then shows the title card and transcript only.
5. **Missing and offline pictures.**
   - A picture that can't load (for example, not in the offline pack) shows a labelled "Picture not available" panel with no credit.
   - Another place's picture is never substituted.
   - With Online mode off there are no outside requests (every picture is local).
6. **Rights record for shipped media.**
   - A machine-readable record for the 68 shipped items: licence, creator, source, changes ("resized") and date only if the source states one.
   - CC BY and CC BY-SA credits are shown as their licences require.
   - An item without a clear licence is left out of Story view (the existing gallery is unchanged).
   - No new media is added in this pilot. New media waits for #12 and gate G8.
7. **Historic/current comparisons.**
   - Only where a verified same-place pair with source dates exists.
   - The audit found none in the shipped media, so the pilot shows **none**, and there's no empty slot or "coming soon".
   - Candidate pairs are listed for the #12 source pilot.
8. **Sensitive sites.**
   - Manzanar's two stops (World War II incarceration) keep a plain, respectful treatment.
   - Trivia there stays optional and unscored, with no celebratory effects.
9. **Driver and Cycling unchanged:** no Story view, no pictures, no text, and the same compact 1B screen.

### Not in this pilot

- New photos, archival audio or video (these need #12 and G8).
- Natural voices (3A, G3).
- Ask the Guide (3C, G4).
- Other tours: statewide California, road trips, trains and trails come later, each as its own increment.
- A map background (G1), routing (G2) and Passport (1D).

## Increments

| Step | What | Who approves |
|---|---|---|
| **1C-0 · design** (after this proposal is agreed) | Design-only mockups in a new draft design PR (like #40, never merged), built from local assets with a simulated location (see the list below) | Mike reviews; Edward approves the design and scope |
| **1C-1 · pilot** | The pilot above, as one PR with tests, screenshots, a rights record and docs | Mike reviews; Edward authorizes the merge |
| **1C-2 · later** | New rights-reviewed media from #12, verified comparisons, then other tours | Separate proposals; G8 first |

The 1C-0 mockups would show:
- Story view during narration;
- Map view with a "Story" button;
- paused manual browsing;
- the transcript open;
- a one-picture stop;
- a missing or offline picture;
- Reduce Motion;
- Hide pictures;
- a simulated drive label;
- trivia after the narration.

Each at 320/375/390 px portrait, 844 px landscape and 768 px.

## Acceptance criteria for 1C-1

These map to PLAN.md 1C.

- **Switching views:** Map ↔ Story mid-sentence, repeated, keeps:
  - one narration (no second utterance, no restart);
  - the same story and sentence;
  - the same picture;
  - the same GPS watch and session.

  It also survives pause, previous/next story, end tour and a role that's already fixed.
- **Pictures follow the narration:** the picture changes at the cued sentence, holds while paused, and stops being automatic after manual browsing. A one-picture stop and an uncued stop behave as described above.
- **Transcript and trivia:**
  - The transcript is collapsed by default, opens with the keyboard and announces its state.
  - Trivia appears only after the narration and never interrupts it.
- **Safety:** Driver and Cycling never reach Story view or see pictures, text or trivia. The existing safety tests stay green.
- **Accessibility:**
  - 44 px targets;
  - visible focus;
  - pictures with alt text taken from captions;
  - Reduce Motion;
  - no horizontal overflow at 320, 375, 390, 768 or 844 px landscape.
- **Offline and privacy:**
  - With Online mode off, no outside requests.
  - The offline pack includes the new files, and a missing picture shows the labelled panel.
  - No position stored or sent.
  - Legacy links and 1A/1B behaviour unchanged.
- **Rights:** every picture shown in Story view has a rights record with a licence. A test fails if one is missing, or if a CC BY or CC BY-SA picture lacks its creator or licence on screen.
- **Evidence:**
  - New tests fail on `78387f6`.
  - Mutation checks are reported.
  - Screenshots are attached.
  - A real-phone check as a passenger, never by the driver.

## Planned tests

- Deterministic tests using the existing simulated drive and speech stub, driven sentence by sentence:
  - the cue table → picture;
  - view switches counted against utterances and watch calls;
  - pause and manual browsing;
  - Reduce Motion and Hide pictures;
  - the transcript with the keyboard;
  - one-picture and uncued stops;
  - an image that fails to load;
  - Online mode off;
  - a pack-manifest check;
  - roles;
  - widths and landscape.
- A data test: every cue points at a shipped picture of **that** stop, and every shown picture has a rights record.

## Questions for Mike

1. **Reduce Motion:** keep today's behaviour (pictures start still and change only by hand), or change them at cues instantly with no animation?
2. **Rights:** is a recorded rights manifest for the **already-shipped** media enough for this pilot, or should Edward clear G8 before they're reused in the new layout?
3. **Cues:** hand-author cues for all 14 stops (proposed; 99 sentences in total), or ship the even-spread fallback first?
4. **Field test:** start the 1C-0 mockups now, and hold 1C-1 code until the first Highway 395 iPhone notes, or run both in parallel? Either way, field-test fixes to 1B go first.
5. **File boundaries:**
   - Story view in a new `dist/story.js`, with a small hook in `journey.js` (a compact map strip) and `media.js` (the cue-driven slideshow).
   - No changes to `route.js`, `home.js` or the location code.
