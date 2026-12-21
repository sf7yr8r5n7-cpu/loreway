# Addresses, navigation hand-off and audio: iPhone test guide

Edward's checks for exact addresses (#51, live now) and Start navigation (#52, live only after it's approved and merged).

## Safety and privacy

- **Public addresses only.** Use the public civic buildings below. Never put a home address in notes, screenshots or GitHub.
- **Driving:** set up while parked. A passenger runs the phone; the driver never touches it.
- **Screenshots:** none that show your own position on a map.

## Test addresses

| | Public address |
|---|---|
| California | 200 N Spring St, Los Angeles, CA 90012 (Los Angeles City Hall) |
| New York | 1 Centre St, New York, NY 10007 (Manhattan Municipal Building) |

## A. Addresses on iPhone Safari (can be done now on the live build)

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
- after planning, the result should show a "Start navigation" box. If it still shows two "Open in … Maps" buttons, close the tab and open the link again;
- if you saved the offline pack before, Hiking & backpacking will say a pack from an earlier version is saved: tap Save again while online.

Then plan the California → New York trip from section A.

| Step | Apple Maps | Google Maps |
|---|---|---|
| 1. Choose the app, then **Preview from entered address** | | |
| 2. The box lists Start "200 North Spring Street, Los Angeles, CA 90012" and Destination "1 Centre Street, New York, NY 10007" | | |
| 3. Tap Open. Does the maps app show the same two addresses, same house numbers and ZIPs? | | |
| 4. Back in Loreway, choose **Drive from current location**. The box should say "Start: not sent" | | |
| 5. Tap Open. Does the maps app route from where you are to 1 Centre St? (Apple: tap Go. Google should start spoken directions by itself.) Cancel; don't drive this one. | | |
| 6. Which road does the maps app pick? (It changes with traffic and weather: Interstate 80 or Interstate 40 in my checks; see D.) | | |

Also check:
- **"Use my location" start:** plan from 📍 Use my location to the New York address. **Pass if** Preview is greyed out with a reason and Drive works.
- **Through city:** plan Los Angeles → New York through Denver (built-in cities). **Pass if** Google lists Through: Denver, CO, and Apple says it opens the drive to Denver first.

## C. Audio on a short local drive (passenger runs the phone)

Pick a public destination a few miles away, such as a library or a city hall. Don't write it down here.

1. **Parked:** plan from 📍 Use my location to that destination.
2. **Parked:** choose Passenger and "In order, one after another" (plays stories without needing a stop nearby).
3. **Parked:** tap ▶ Start road trip. Confirm a story is being read aloud.
4. Start navigation → Apple Maps → Drive from current location. Read the box, tap Open, then tap Go in Apple Maps.
5. Switch back to Loreway with the app switcher. **Note:** is the story still talking? Did it stop when Maps opened?
6. Drive. At the first spoken direction, **note** whether the story (a) keeps talking over it, (b) gets quieter and then louder again, (c) pauses and continues by itself, or (d) pauses and needs a tap. If (d), does ▶ continue the sentence or restart the story?
7. **Note** whether Maps keeps speaking directions while Loreway is on screen.
8. Park, then repeat steps 4–7 with Google Maps.
9. **Optional, recorded voice:** open the Highway 395 tour (`?tour=395`). While Maps is navigating, play a chapter by hand ("Automatic" plays the recording), then check as in step 6.

What the current code is expected to do, so a "fail" here is a finding rather than a surprise:
- **Recording interrupted:** the player shows "Paused" and waits for a tap. It doesn't resume by itself.
- **Device voice:** nothing tells it to resume after an interruption. It may stop, or stall until ▶ is tapped.
- **GPS mode** ("When I get close"): GPS pauses whenever Loreway isn't on screen. Loreway says so when you come back. Keep Loreway in front while driving.

## D. Desktop findings (Steve, December 21, live build 7326bee)

**House number in the hand-off.**
- Apple Maps, given the Manhattan Municipal Building as bare coordinates (today's live build), named it "15 Centre St".
- Given the address text, both Apple and Google showed "1 Centre St" and "200 N Spring St".
- #52 sends the text. Rechecked at 1:30 am with #52's exact links: Apple showed 200 N Spring St → 1 Centre St, and Google showed "200 N Spring St, Los Angeles, CA 90012 to 1 Centre St, New York, NY 10007".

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

**Needs Edward's decision (not started):** whether Loreway's planner should follow real roads. Options:
- a routing service, which may cost money and would need approval;
- bundled road lines for main routes;
- wider corridors.

## Results to send back

For each of A, B and C, note pass/fail and one line on anything odd. Never include a location.
