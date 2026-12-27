#!/bin/bash
# Drives past two Highway 395 stops in the iPhone simulator with Maps in front, and checks the app's own log.
# This shows the location and queue logic working in the background. It can't show real sound mixing, spoken directions, a locked
# phone or Bluetooth: those need an iPhone.
set -uo pipefail
APP="$1"; DEV="$2"; SETUP="$3"; ID=app.loreway.poc; LOG="/tmp/poc-$SETUP.log"
xcrun simctl terminate "$DEV" $ID 2>/dev/null
xcrun simctl install "$DEV" "$APP"
xcrun simctl privacy "$DEV" grant location $ID
xcrun simctl location "$DEV" set 36.6650,-118.1000                     # about 5 miles before Manzanar, outside every trigger
xcrun simctl spawn "$DEV" log stream --level default --style compact --predicate 'subsystem == "app.loreway.poc"' > "$LOG" 2>&1 & S=$!
sleep 4
xcrun simctl launch "$DEV" $ID -autostart "$SETUP"; sleep 8
xcrun simctl launch "$DEV" com.apple.Maps; sleep 8                     # Loreway is now in the background
xcrun simctl location "$DEV" start --speed=60 --interval=1 36.6650,-118.1000 36.7284,-118.1400 36.7500,-118.1500
sleep 170
xcrun simctl location "$DEV" clear; kill $S
echo "== setup $SETUP"; grep -o 'POC .*' "$LOG"
python3 - "$LOG" "$SETUP" <<'PY'
import re, sys
t = [m.group(1) for l in open(sys.argv[1], errors='replace') if (m := re.search(r'POC (.*)', l))]
has = lambda s: any(re.search(s, x) for x in t)
due = [x for x in t if ' due v2-' in x]
bad = []
if not due or any(not x.startswith('[background]') for x in due): bad.append('stories did not come due in the background')
if len(due) != len(set(due)): bad.append('a story came due twice')
playing = None
for x in t:
    if m := re.search(r' start (v2-\d+)', x):
        if playing: bad.append('two stories overlap')
        playing = m[1]
    if re.search(r'(finished|FAILED) v2-', x): playing = None
if any(re.search(r'-?\d{2,3}\.\d{3,}', x) for x in t): bad.append('a position is in the log')
print('RESULT', sys.argv[2], 'started:', sum(' start v2-' in x for x in t), 'finished:', sum(' finished v2-' in x for x in t), 'audio refused:', sum('audio refused' in x for x in t), '|', '; '.join(bad) or 'background triggers, once each, no overlap, no position logged')
sys.exit(bool(bad))
PY
