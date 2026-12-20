# 1C · Passenger story view: proposal (revised after Mike's review)

**Status:** approved by Mike and merged in #45 (20 Dec 2026). Edward authorized **1C-0 design-only** (draft #47) and decision **A1**. It is **not authorized for implementation**.

- **Edward decides:** whether to merge this planning PR, and whether to authorize **1C-0 design-only** mockups.
- **1C-0 review:** the mockups get their own draft PR, reviewed by Mike and Edward.
- **1C-1 code waits** until the first real-iPhone **GPS and narration** results have been reviewed, and any blocking 1B fixes are merged. This is Edward's instruction, and matches Mike's answer 4.
- **Excluded:** no new media, purchases, providers or AI, and no change to location privacy.
- **Sources:** issue #13 (part B), ROADMAP.md phase 1, PLAN.md §5 "1C — Passenger story view", and Mike's review on #45.

## Why 1C next

- **Roadmap order:** 1A (#43) and the 1B pilot (#41, with field-test prep #42) are merged. Phase 1 continues with 1C, then 1D.
- **Edward's priority:** issue #13 names the live map **and** an immersive passenger experience. 1B delivered the map; 1C is the story half.
- **Small and contained:** 1C stays on the same Highway 395 tour and journey session. It adds no location, network or provider behaviour.

## What exists today (Highway 395 tour, 14 stops)

Audited at `78387f6`.

### Narration (corrected after Mike's review)

The first draft said the 395 stories had no recorded narration. **That was wrong.**

- **Recordings exist for all 14 stories**, full and short versions, as `dist/voice/v2-<n>-full.js` and `v2-<n>-short.js` (28 files, about 5 MB, in the offline pack).
- **Which path plays:**
  - **Device voice:** used when the Voice setting names a device voice, or on a desktop or Android browser with "Automatic". It reads sentence by sentence (`speakSeq`). If a device voice never starts within 3.2 s, the app falls back to the recording.
  - **Recording:** on an **iPhone or iPad with "Automatic"** (the default), `playStory()` plays the recording, not the device voice. It also plays the recording when no device voice is available.
- **Consequence for 1C:** Edward's default iPhone narration has **no per-sentence start events**, only the audio element's playback position. See decision A1 below.
- **How the device voice splits text** (`app.js`):
  - `sentenceParts()` splits on sentence ends and **joins short sentences** (under 40 characters) with the next one.
  - `at()` moves to the next part before the gap, so it doesn't prove that the next utterance has started.

### Story data, photos and the screen today

- **Story data per stop** (`stories.js`):
  - title and place;
  - a one-sentence summary (`short`);
  - the narration (5–8 sentences, about 70–140 words);
  - two questions and answers;
  - one or two source links;
  - a year on only 5 stops.
- **Photos** (`photos.js`): 68 local image files, unevenly spread.

  | Photos | Stops |
  |---|---|
  | 22 | Los Angeles; Bishop |
  | 3–4 | Owens Lake; Mojave; Cerro Gordo; Lone Pine |
  | 2 | Red Rock Canyon; Fossil Falls; Laws |
  | 1 | Agua Dulce; Indian Wells; Manzanar (both stops); Big Pine |

  - Credits are **free text**. They name public domain, CC0, CC BY and CC BY-SA, plus Library of Congress items without a confirmed rights statement.
  - **No photo is verified as cleared** to the standard below.
  - There are no verified historic/current pairs.
- **Passenger screen today:**
  - The 1B map sits on top, with the chapter text below it.
  - A slideshow changes every 6.5 s whatever the narration says, with a caption, credit and pause/previous/next.
  - With Reduce Motion, the slideshow starts paused.
  - Driver and Cycling see no media.

## Decisions from Mike's review (binding for 1C-0 and 1C-1)

### 1. Reduce Motion and Hide pictures

- **Reduce Motion on** (read live, including changes during a session): pictures are **still**, and browsing is manual.
  - The passenger may explicitly turn on **Follow narration**. Pictures then change instantly, with no transition, zoom, parallax or animation.
- **Normal mode:** pictures follow the cues with a restrained transition.
  - Manual browsing holds the picture until the next chapter, or until the passenger taps **Resume following**.
  - Pausing holds the picture.
- **Screen readers:** focus never jumps, and cues aren't announced over the narration.
- **Hide pictures:** saved on the device. It hides pictures, credits and gallery controls in **both** Map and Story views, **including the existing gallery**. Nothing overrides it.

### 2. Rights: a limited G8 decision with an eligible-media allowlist

- **What doesn't count as clearance:** "already shipped" or a free-text Library of Congress credit. A structured record is necessary but not sufficient.
- **The allowlist:** 1C uses only an **owner-approved eligible-media allowlist**. Each entry records:
  - exact item ID and path;
  - canonical source/item URL;
  - creator;
  - licence or rights statement, with its URL;
  - required attribution and changes (for example "resized");
  - date **only if the source states one**;
  - verification date and status;
  - allowed use.
- **Edward approves the evidenced subset** before it is reused in the pilot. This is a scoped G8 decision, not blanket G8 clearance.
- **Anything not on the list stays out:** unknown or restricted items are excluded from every 1C display, cue and fallback. If no item is cleared for a stop, it shows a respectful "Picture not cleared for this view" state.
- **Mockups (1C-0)** use only previously verified local media or **neutral placeholders**. No new downloads.
- **The existing gallery** isn't expanded. Its old inclusion isn't treated as approval. Any doubts about it go to a separate rights audit under #12 / 2A, not part of 1C.
- **Not in 1C:** new media, comparison pairs, paid services, commitments to institutions, and audio-licence decisions.

### 3. Picture cues tied to real speech

- **Scope:** a small, truthful, reviewed set of cues covering all 14 chapters. Not one new picture per sentence: one relevant picture may hold across many parts.
- **What a cue holds:**
  - the stable story ID;
  - the narration version (a hash of the exact text, plus full or short);
  - the **spoken part number** as produced by the player's own splitter (`sentenceParts`);
  - a short text anchor from that part;
  - a picture ID from the allowlist.
- **When pictures change:**
  - **Device voice:** on a read-only, token-guarded **actual utterance start** event for each part.
  - **Never** on a wall-clock interval, browser word-boundary offsets, or a guess from elapsed progress.
- **Fallbacks** hold one eligible, relevant still or a manual-only panel:
  - one-picture stops;
  - uncued, unverified or short-summary chapters;
  - no audio;
  - recordings (decision A1, below).

  The screen never implies that an evenly spread slideshow is synchronized or historically matched.
- **Validation:** tests check each cue against exactly the player's splitter for both full and short text. They also check the caption against the cue, that the picture belongs to the right stop, and that the picture is on the allowlist.
  - The narration hash means an edit to a story can't silently shift its cues: a changed story drops its cues until they're re-reviewed.

### 4. Order and the iPhone field test

- **After Edward approves the scope,** the 1C-0 mockups may proceed **in parallel** with the 1B iPhone checklist.
- **1C-1 code waits** until the first real-iPhone GPS **and narration** evidence is reviewed and any blocking 1B fixes are merged.
- **Narration checks** (added to `docs/FIELD-TEST-395.md`):
  - which path plays (with "Automatic" on iPhone, expect the recording);
  - whether a chosen device voice also works;
  - play, pause and resume;
  - failures and offline behaviour, with an honest "audio unavailable" state.
- **If audio fails:** fix that separately in 1B first. Media holds, and no timing is invented.
- **How to test:** only while safely parked or as a passenger. No public notes with GPS data or location-revealing screenshots.

### 5. File boundaries

- **New files:**
  - `dist/story.js`;
  - local cue and allowlist data;
  - small scoped hooks in `media.js` and `journey.js`;
  - `index.html`, CSS, tests, docs and the pack manifest.
- **`app.js`:** at most a tiny **read-only player observer** (token, chapter, depth, playing/paused/complete, part started). No rewrite of voice selection, speech ownership, the GPS watch, the queue, routing, the home page or privacy behaviour.
- **Who sees it:** only the **Passenger** role in an **active full Highway 395 session**, not just "not Driver/Cycling". It doesn't appear in Walking, single chapters or other tours. Statewide California and every other role are unchanged, and the Driver/Cycling safety tests stay green.
- **Trivia:** if `quiz.js` needs a small pilot-only hook for after-completion trivia, it's named before coding. No unrelated refactoring.
- **Excluded:** paid APIs, packages, new providers, live microphone and outside tile requests.

## Revised pilot (1C-1): Highway 395, Passenger role only

1. **Map first.** Start tour opens the map, as today.
   - **What the toggle is:** Map ↔ Story is a toggle within the same session. It isn't `go('tour')`, `setChapter`, `renderStory`, a new watch, a new map, a new player or a new permission prompt.
   - **Compact map in Story view:** Story view keeps a compact view of the **actual moving 1B map**, with:
     - the honest live, simulated, denied, stale, weak or off-corridor status;
     - the next-story line;
     - straight-line/approximate labels.

     It is never a static strip that could contradict the map.
   - **Compact layout:** it may turn off map interaction. Expanding restores the passenger's earlier pan, follow and Recenter state.
   - **Resizing:** the map resizes without resetting the camera or duplicating markers.
   - **GPS:** keeps updating while Story view shows, even while narration or pictures are paused.
   - **Controls:** End and play stay visible, along with the current chapter. No horizontal overflow, no focus trap, and no second copy of the player or gallery.
2. **A chapter instead of a text wall.**
   - A short text hook (the existing summary), then a large genuine captioned picture from the allowlist.
   - Below the picture: the source, credit and licence link.
   - The transcript is collapsed and accessible.
   - Trivia is optional and comes **only after the chapter is complete**: no compulsory pause, no competing quiz audio. A waiting GPS story wins, or can be resumed.
   - Clear states: ready, waiting, playing, paused, completed, unavailable. There's no fake elapsed-time progress.
   - A new chapter resets any manual picture choice; switching views doesn't.
3. **Pictures follow real speech** (decision 3), with the fallbacks above.
4. **Reduce Motion and Hide pictures** (decision 1).
5. **Missing or uncleared pictures:** a labelled panel. Another place's picture is never substituted, and no outside requests are made.
6. **Manzanar (both stops):** neutral, accurate wording and photo context. No celebratory effects, no scored or gamified questions, and no misleading illustrative substitute.
7. **Driver and Cycling unchanged:** no Story view, pictures, text or trivia.

### Not in this pilot

- New photos, archival audio or video (these need #12 and G8).
- Comparison pairs.
- Natural voices (3A, G3).
- Ask the Guide (3C, G4).
- Other tours, a map background (G1), routing (G2), Passport (1D), 1C-2.
- PR #40 stays a draft, and #44 stays backlog.

## Steps

| Step | What | Who approves | When |
|---|---|---|---|
| **1C-0 · design** | Design-only mockups in a new draft PR (never merged), from local assets and neutral placeholders, with a simulated location and no remote content (frames below) | Mike reviews; Edward approves the design, after looking at it on his iPhone as a passenger | After Edward approves this scope; can run alongside the iPhone field test |
| **1C-1 · pilot** | The pilot above: one PR with tests, screenshots, the allowlist record and docs | Mike reviews; Edward authorizes the merge | After the iPhone GPS and narration results are reviewed and any blocking 1B fixes are merged |
| **1C-2 · later** | Newly reviewed media from #12, verified comparisons, then other tours | Separate proposals; G8 first | Not scheduled |

**1C-0 frames:**
- Map view with the Story toggle;
- Story view during narration, with the compact moving map strip;
- the same while paused;
- manual browsing with "Resume following";
- the transcript open;
- after-completion trivia;
- a one-picture stop;
- an uncleared or missing picture;
- Reduce Motion with Follow narration off and on;
- Hide pictures, in both views;
- audio unavailable;
- simulated drive and stale/weak GPS labels;
- a Manzanar chapter.

Each frame at 320/375/390 px portrait, 844×390 landscape and 768 px, with legible credits and visible focus states.

## Acceptance criteria and tests for 1C-1

These follow PLAN.md 1C, plus Mike's refinements.

- **Same session throughout:** the tests check internal identity, not just visible text. They assert the same session, GPS watch, utterance or recording, story and part cursor, and map instance across:
  - rapid Map ↔ Story toggles, mid-utterance and in the gaps;
  - pause, resume and replay;
  - errors;
  - End and restart.
- **Cues:**
  - each cue is checked against the player's splitter for full and short text;
  - the narration hash is checked;
  - a deliberately mismatched cue is caught;
  - device-voice changes happen only on actual part starts.
- **Rights:** every picture displayed is on the allowlist. An ineligible or missing-rights item is never shown, cued or used as a fallback.
- **Fallbacks:** no audio or a failed start, one picture, uncued, short narration and recordings all behave as above.
- **Map and GPS:**
  - a waiting GPS next story;
  - off-corridor, lost, weak and stale status shown honestly in the strip;
  - manual map pan and follow restored on expand;
  - GPS updates while Story view shows.
- **Preferences:** Reduce Motion changed mid-session; Hide pictures in both views and in the old gallery.
- **Safety and scope:** Driver and Cycling never see Story view or media. Walking, single chapters and statewide California are unchanged.
- **Layout:** 320/375/390 portrait, 844×390 landscape and 768. 44 px targets, focus visible, no overflow or focus trap.
- **Unchanged behaviour:** Online mode off sends no outside requests; offline pack, legacy links and privacy stay as they are; no position stored or sent.
- **Evidence:**
  - new tests fail on `78387f6`;
  - mutation checks are reported;
  - screenshots;
  - a real-iPhone passenger check before a supported release.

## Decision A: recorded narration (decided 20 Dec 2026)

**A1 chosen** for 1C-0 and 1C-1: approved by Mike on #45 and authorized by Edward. **A2** is a future milestone, tracked in #46 and not authorized.

Mike's conditions for A1:
- **A first-class view:** recorded narration isn't a broken or reduced player. It keeps real audio playback, progress, pause and resume.
- **Pictures:** a relevant eligible still is shown, with manual browsing, and the screen says that timed pictures work only with a device voice.
- **Decided by the actual player:** whether pictures can follow comes from the **actual active player and source**, including a fallback from the device voice to the recording, not from the settings or the browser name.
- **While a recording plays:** "Follow narration" is disabled or hidden, with the reason. The chosen voice is never switched and a device voice is never forced. Hide pictures and Reduce Motion still win.
- **When the device voice fails or falls back:** cue updates stop at once, the current eligible still (or the manual choice, where valid) holds, and late part events are ignored. A recording, or no audio, never cycles pictures on a timer.
- **Mockups** show both the recorded and the device-voice paths, including a fallback and an unavailable example (draft #47, frames 02, 07, 08 and 09).
- **Session identity:** the same session, watch, player and map across view toggles. End tears down every observer, watch and player, and a restart creates exactly one fresh session.
- **A2 (#46):** after 1C-1 evidence, a bounded pilot of reviewed, file-hash-pinned anchors for the actual full and short recordings. It would be driven only by `currentTime` and the actual source, and would cover rate changes, pause, seek/replay, interruptions, switching voice or depth, file mismatch and offline. No A2 work, new audio or media, provider or general rights clearance is authorized now.
