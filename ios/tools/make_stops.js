#!/usr/bin/env node
// Writes the test app's stop list from dist/stories.js (the Highway 395 tour), so the app and the website use the same places.
// node ios/tools/make_stops.js [--check]
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(root, 'dist/stories.js'), 'utf8');
const stories = new Function('location', 'window', 'document', src + ';return stories')({ search: '?tour=395' }, {}, {});
const cal = fs.readFileSync(path.join(root, 'dist/california.js'), 'utf8');
const wide = /if\(!statewide\)stories\[(\d+)\]\.radius=(\d+)/.exec(cal); // Cerro Gordo's wider trigger, set there
if (!wide) throw Error('radius rule not found in dist/california.js');
const out = JSON.stringify(stories.map((s, i) => ({ id: 'v2-' + i, title: s.title, place: s.place, lat: s.lat, lon: s.lon, radiusMiles: i === +wide[1] ? +wide[2] : s.radius || 3 })), null, 1) + '\n';
const file = path.join(root, 'ios/LorewayPoC/App/stops.json');
if (process.argv.includes('--check')) { if (fs.readFileSync(file, 'utf8') !== out) { console.error('stops.json is out of date'); process.exit(1); } console.log('stops.json matches the website, ' + stories.length + ' stops'); }
else fs.writeFileSync(file, out);
