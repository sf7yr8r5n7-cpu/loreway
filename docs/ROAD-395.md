# Highway 395 road pilot

The road-trip planner used to draw every trip city to city. For one corridor, **Los Angeles to Bishop**, it now follows the real road, in either direction.

- **When it applies:** both ends are within 3 miles of the road, the trip is at least 5 miles, and there's no through city. Everything else is unchanged. There's no nationwide expansion.
- **What changes:** the route line, the trip length and each story's distance from the road. Manzanar was listed as 12 miles off the route; it's now "on the route".
- **What doesn't:** GPS triggers, the detour choices, the Highway 395 tour and its journey map, and the maps-app links. No landmark was moved.
- **Nothing is requested:** the line ships with the app (`dist/road395.js`, about 7 KB) and is in the offline pack. No key, service or cost.
- **Wording:** "approximate and not navigation: your maps app may choose another road".

## Source and checks

| | |
|---|---|
| Source | U.S. Census Bureau TIGER/Line 2026, Primary and Secondary Roads, California. Public domain. |
| Road | 268.7 mi: US-395 122.0, CA-14 117.8, I-5 27.1, and about 1.6 in downtown Los Angeles |
| Built by | `tools/road395/build.py`. The file's SHA-256 is recorded in `dist/road395.js`. |
| Joints | 2 straight joints, 266 m in all, where interchange ramps aren't in the source |
| Rebuild check | the "Road 395 data" workflow rebuilds it and fails if one byte differs |
| Independent check | the same workflow compares a point every 100 m with OpenStreetMap: median 4 m, 95% within 20 m. OSM data is compared only, never stored. |

## Known gap: Olancha

Caltrans moved US-395 to a new road between Olancha and Cartago; all traffic has used it since June 11, 2025 ([project page](https://dot.ca.gov/caltrans-near-me/district-9/district-9-projects-list/olancha-cartago-4-lane-project)). The 2025 and 2026 Census files still show the old road, so about 6 miles of the line are up to 1.7 km (1.1 mi) off. The planner says so on trips through there. The check allows only that stretch.

**Decision for Edward and Mike:** wait for the Census update, or patch the stretch from OpenStreetMap. A patch would bring its licence (ODbL) and credit into the bundled file.

## Tour stops, straight-line distance from this road

| Within the 3-mile trigger | Outside it |
|---|---|
| 12 of 14; Cerro Gordo is closest to the limit at 3.0 mi (its trigger is 15 mi) | Owens Lake 3.5 mi, Laws 3.7 mi |

The rebuilt road runs west of the old one, so the real distance to Owens Lake may differ. No trigger was changed; that waits for the field test.

## Before expanding

1. Compare the preview with Apple Maps and Google Maps on an iPhone for Los Angeles to Bishop and back.
2. Check Owens Lake on a real drive.
3. Decide how to handle rebuilt roads: the independent check has to be part of any wider rollout, because it's what found Olancha.
