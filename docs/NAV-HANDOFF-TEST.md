# Addresses, navigation hand-off and audio: iPhone test guide

Edward's checks for exact addresses (#51, live now) and Start navigation (#52, live only after it's approved and merged).

**What these tests can and can't prove:**
- #52 is a standalone web hand-off: Loreway opens Apple Maps or Google Maps with the route details it lists.
- It is not proof of the full feature (navigation and narration working together).
- This web version does not reliably start new GPS stories while another app is in front. Background narration and automatic resume aren't supported yet.
- Section C records what actually happens, so the next step (a native iPhone proof of concept) starts from real evidence.

## Safety and privacy

- **Public addresses only.** Use the public civic buildings below. Never put a home address in notes, screenshots or GitHub.
- **Driving:** set up while parked. A passenger runs the phone; the driver never touches it.
- **Directions come first:** if a story ever covers up a spoken direction, the passenger pauses Loreway at once and notes it as a failure.
- **Screenshots:** none that show your own position on a map.

## Test addresses

| | Public address |
|---|---|
| California | 200 N Spring St, Los Angeles, CA 90012 (Los Angeles City Hall) |
| New York | 1 Centre St, New York, NY 10007 (Manhattan Municipal Building) |

## A. Addresses on iPhone Safari (available now on the live build)

This is also in Drive on its own as "iPhone address check (live now)".

1. In Safari, open https://sf7yr8r5n7-cpu.github.io/loreway/dist/index.html. Online mode must be on, which is the default.
2. **Home page:** From `200 N Spring St, Los Angeles, CA 90012`, To `1 Centre St, New York, NY 10007`, then tap Preview route.
3. **Pass if** the planner shows "200 North Spring Street, Los Angeles, CA 90012" and "1 Centre Street, New York, NY 10007". Check both house numbers and both ZIPs. The box may cut off the end on a phone: after #52 a "Chosen address" line under each box shows it in full; until then, check the summary line above the map.
4. **Trip planner:** swap the order and type them without commas, e.g. `1 Centre St New York NY 10007`, then press Return (Go). Same pass rule.
5. **Privacy:** pass if the address bar shows no `#route=`, the note says Loreway doesn't save the trip, and there's no "share approximate start" box.
6. **Nothing silently guessed:** type `200 N Spring St` with no city or ZIP. **Pass if** it asks you to choose or add the city or ZIP, and never plans on its own.

**If a house number or ZIP changes after selection, stop and send me the exact text you typed and what it showed.**

## B. Start navigation hand-off (after #52 is merged)

First make sure the new version is loaded:
- reload twice;
- after planning, the result should show a "Start navigation" box with a yellow notice about the web version. If it still shows two "Open in … Maps" buttons, close the tab and open the link again;
- if you saved the offline pack before, Hiking & backpacking will say a pack from an earlier version is saved: tap Save again while online.

Then plan the California → New York trip from section A.

| Step | Apple Maps | Google Maps |
|---|---|---|
| 1. Choose the app, then **Preview from entered address** | | |
| 2. The box lists Start "200 North Spring Street, Los Angeles, CA 90012" and Destination "1 Centre Street, New York, NY 10007" | | |
| 3. Tap Open. Does the maps app show the same two addresses, same house numbers and ZIPs? | | |
| 4. Back in Loreway, choose **Drive from current location**. The box should say "Start: not sent" | | |
| 5. Tap Open. Does the maps app plan from where you are to 1 Centre St? Apple: tap Go to start guidance. Google may start navigation right away or show the route first. Cancel; don't drive this one. | | |
| 6. Which road does the maps app pick? It changes with traffic and weather: Interstate 80 or Interstate 40 in my checks; see D. | | |

Also check:
- **Choices are per trip:** after choosing an app and a way, change the destination and plan again. **Pass if** both choices clear and Open disappears until you choose again.
- **"Use my location" start:** plan from "Use my location" to the New York address. **Pass if** Preview is greyed out with a reason and Drive works.
- **Through city:** plan Los Angeles → New York through Denver (built-in cities). **Pass if** Google lists Through: Denver, CO, and Apple says the link opens the first leg only (to Denver).

**Waze (after the Waze PR is merged; have the Waze app installed):**
1. On the California → New York trip, choose Waze. **Pass if** Preview is greyed out with a reason.
2. Choose Drive from current location. **Pass if** the box says "Start: not sent" and the full destination address.
3. Tap Open. Note whether Waze starts guidance to **1 Centre St, New York, NY 10007**, shows a list to choose from, or finds a different place. Cancel; don't drive this one.
4. Repeat with a Loreway place as the destination, such as Manzanar. Note the place Waze shows.

## C. Audio and navigation on a short local drive (passenger runs the phone)

The maps app and Loreway can't both be on screen. You set up the maps app first, come back to Loreway while still parked, and only then start the story.

**Before you drive (parked):**

1. Pick a public destination at least 5 miles away, such as a library or a city hall. Don't write it down here.
2. Note your voice setting: Settings › Voice. Road-trip stories are read by the device voice; recordings exist only on the Highway 395 tour.
3. In the planner: From "Use my location", To that destination. Set "How far off the road?" to the widest option and tap Line up the stories. **At least one story must be listed**; if none is, pick another destination.
4. Start navigation → Apple Maps → Drive from current location. Read the yellow notice and the "what will be sent" box, then tap Open. In Apple Maps, tap Go so guidance starts.
5. Switch back to Loreway with the app switcher, still parked. Choose Passenger and "In order, one after another" (plays the listed stories without needing GPS), then tap ▶ Start road trip. Confirm a story is being read aloud.

**Drive test 1, Loreway in front:**

6. Drive with Loreway on screen; the maps app guides in the background. At each spoken direction, note whether you could hear the direction clearly and what the story did: (a) kept talking over it, (b) got quieter and then louder again, (c) paused and continued by itself, or (d) stopped and needed a tap. If (d), note whether ▶ continued the sentence or restarted the story.

**Drive test 2, maps app in front:**

7. The passenger switches to the maps app and leaves it in front through at least one spoken direction. Note whether the story kept playing, paused or stopped.
8. Switch back to Loreway. Note whether the story continued, showed Paused or had stopped, any message on screen, and anything lost: a story skipped, or marked as heard without being heard.

**Drive test 3, new GPS stories (only if the drive allows it):**

9. Park. End the road trip, choose "When I get close (uses my location)" and start again. A story starts when you're within about 15 miles of it (further for stories far off the route). If no listed story is that close to your drive, mark this test "not testable here"; the Highway 395 field test covers it.
10. With Loreway in front, note whether the story starts by itself when you get close.
11. With the maps app in front, note whether a new story starts. Expected: it doesn't, because this web version can't do that yet. Then switch back and note whether it starts late or was missed.

12. Park, then repeat steps 4–11 with Google Maps.
13. **Optional, recorded voice:** open the Highway 395 tour (`?tour=395`). While Maps is guiding, play a chapter by hand ("Automatic" plays the recording), then check as in steps 6–8.

**Record for each maps app:**

| | Apple Maps | Google Maps |
|---|---|---|
| Voice selected / voice actually heard | | |
| Story already playing, Loreway in front: what it did at a direction | | |
| Story already playing, maps app in front: kept playing, paused or stopped | | |
| New GPS story, Loreway in front: started? | | |
| New GPS story, maps app in front: started, late, or missed? | | |
| Recovery: by itself, needed a tap, or never | | |
| Anything lost (skipped, or marked heard without playing) | | |
| Any direction covered up by a story (should be none) | | |

What the current code is expected to do, so a "fail" here is a finding rather than a surprise:
- **Recording interrupted:** the player shows "Paused" and waits for a tap. It doesn't resume by itself.
- **Device voice:** nothing tells it to resume after an interruption. It may stop, or stall until ▶ is tapped.
- **GPS mode:** GPS pauses whenever Loreway isn't on screen or the phone is locked. Loreway says so when you come back, and stories passed meanwhile may be missed.

## D. Desktop findings (Steve, December 21, live build 7326bee)

**House number in the hand-off.**
- Apple Maps, given the Manhattan Municipal Building as bare coordinates (today's live build), named it "15 Centre St".
- Given the address text, both Apple and Google showed "1 Centre St" and "200 N Spring St".
- #52 sends the text. Rechecked at 1:30 am with #52's exact links: Apple showed 200 N Spring St → 1 Centre St, and Google showed "200 N Spring St, Los Angeles, CA 90012 to 1 Centre St, New York, NY 10007".
- An address from an older Loreway link is sent as written, with a note that it wasn't looked up again; Loreway adds nothing to it.

**Los Angeles → New York.** The maps apps and the road router agree:
- Google: fastest via I-80 E, about 2,791 mi.
- Apple: fastest about 2,789 mi.
- Open road router: 2,796 mi, mostly I-80, I-70, I-15 and I-76.
- By 1:30 am, Google's fastest had changed to I-40 E (2,779 mi) for traffic, and Apple's (2,775 mi) avoided a wind warning. The road a maps app picks changes with conditions, so Loreway can't assume one road.

Loreway's planner lists 61 stories for this trip, but its line runs city to city, not along roads:
- 21 of the 61 are within 10 mi of the road the apps choose;
- 32 are more than 25 mi away, e.g. Gettysburg about 82 mi and Independence about 67 mi.

**Los Angeles City Hall → Bishop City Hall** (377 W Line St, Bishop, CA 93514):
- Google: fastest via CA-14 N and US-395 N, about 267 mi. The router agrees.
- Of Loreway's 5 stories, only Manzanar is on that road (about 0.6 mi). Loreway's own list says Manzanar is "12 mi off the route" because of the city-to-city line.

Missed:

| Story | Distance from the road |
|---|---|
| Santa Monica Mountains | about 22 mi |
| César E. Chávez National Monument | about 24 mi |
| Sequoia & Kings Canyon | about 22 mi straight-line, across the Sierra with no road |
| Devils Postpile | about 42 mi, beyond the destination |

**Highway 395 tour against the real road.** 12 of 14 stories are within the 3-mile trigger.
- **Owens Lake is about 3.5 mi from the road**, so it may never start by itself in GPS mode.
- Cerro Gordo is about 2.9 mi (just inside).
- The optional Laws stop is about 3.8 mi.
- Flag for the field test; no change made.

**Needs Edward's decision (not started):** real-road route previews and roadside trigger points. See the next development proposal.

## Results to send back

For each of A, B and C, note pass/fail and one line on anything odd. Never include a location.
