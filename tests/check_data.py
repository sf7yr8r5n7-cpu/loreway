#!/usr/bin/env python3
"""Loreway data integrity checks (M01a baseline).

Standard library only. Run from the repository root:

    python3 tests/check_data.py

Exit code 0 means every check passed; 1 means at least one check failed.
Warnings are printed but do not fail the run. Nothing in the repository is
modified: the content build is reproduced in a temporary folder.
"""
import json, math, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
fails, warns, passes = [], [], []

def ok(name): passes.append(name)
def fail(name, detail): fails.append(f'{name}: {detail}')
def warn(name, detail): warns.append(f'{name}: {detail}')
def check(cond, name, detail=''):
    (ok(name) if cond else fail(name, detail))
    return cond

def load_json(rel):
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        return json.load(f)

def load_js_assign(rel):
    """Parse a 'window.X=<json>;' wrapper file into {X: value}."""
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        text = f.read()
    out, dec, i = {}, json.JSONDecoder(), 0
    for m in re.finditer(r'window\.(\w+)\s*=\s*', text):
        if m.start() < i: continue
        val, end = dec.raw_decode(text, m.end())
        out[m.group(1)] = val
        i = end
    return out

URL = re.compile(r'^https?://[^\s"<>]+$')
STATES = set('AK AL AR AS AZ CA CO CT DC DE FL GA GU HI IA ID IL IN KS KY LA MA MD ME MI MN MO MP MS MT NC ND NE NH NJ NM NV NY OH OK OR PA PR RI SC SD TN TX UT VA VI VT WA WI WV WY'.split())

# ---------- places.json ----------
places = load_json('dist/places.json')
check(isinstance(places, list) and places, 'places.json is a non-empty list')
ids, nums, bad_rows = set(), [], []
for i, r in enumerate(places):
    if not (isinstance(r, list) and len(r) == 9):
        bad_rows.append(f'row {i}: expected 9 fields'); continue
    pid, title, st, lat, lon, desc, url, pics, num = r
    if not (isinstance(pid, str) and pid): bad_rows.append(f'row {i}: empty id')
    if pid in ids: bad_rows.append(f'row {i}: duplicate id {pid}')
    ids.add(pid)
    if not (isinstance(title, str) and title.strip()): bad_rows.append(f'{pid}: empty title')
    codes = st.split(',') if isinstance(st, str) else []
    if not codes or any(c not in STATES for c in codes): bad_rows.append(f'{pid}: bad state "{st}"')
    if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in (lat, lon)) or not (-90 <= lat <= 90 and -180 <= lon <= 180):
        bad_rows.append(f'{pid}: bad coordinates {lat},{lon}')
    if not (isinstance(url, str) and URL.match(url)): bad_rows.append(f'{pid}: bad source URL')
    if not isinstance(pics, list): bad_rows.append(f'{pid}: pics not a list')
    else:
        for p in pics:
            if not (isinstance(p, list) and len(p) == 3 and URL.match(str(p[0]))): bad_rows.append(f'{pid}: malformed photo entry'); break
    if not isinstance(num, int): bad_rows.append(f'{pid}: number not an integer')
    nums.append(num)
check(not bad_rows, 'every place row is well-formed', '; '.join(bad_rows[:10]) + (f' (+{len(bad_rows)-10} more)' if len(bad_rows) > 10 else ''))
check(len(set(nums)) == len(nums), 'place numbers are unique', f'{len(nums)-len(set(nums))} duplicates')
check(sorted(nums) == list(range(1, len(places) + 1)), f'place numbers run 1..{len(places)} with no gaps')
check(len(places) == 475, 'catalog has 475 places (HANDOFF baseline)', f'found {len(places)}')
by_num = {r[8]: r for r in places if isinstance(r, list) and len(r) == 9}
check(by_num.get(57, [None, ''])[1].startswith('Sunset Crater'), 'place #57 is Sunset Crater (documented example)', f'#57 is {by_num.get(57, [None, None])[1]!r}')
no_pics = [r[0] for r in places if not r[7]]
if no_pics: warn('places without a catalog photo', f'{len(no_pics)}: {", ".join(no_pics[:8])}')

# ---------- lore.json ----------
lore = load_json('dist/lore.json')
check(isinstance(lore, dict), 'lore.json is an object')
orphans = [k for k in lore if k not in ids]
check(not orphans, 'every lore entry belongs to a catalog place', ', '.join(orphans[:10]))
missing = [pid for pid in ids if pid not in lore]
check(not missing, 'every catalog place has a lore entry', f'{len(missing)} missing: {", ".join(sorted(missing)[:10])}')
bad_lore = []
for k, v in lore.items():
    s = v.get('story')
    if not (isinstance(s, str) and len(s.strip()) > 200): bad_lore.append(f'{k}: story missing or very short')
    t = v.get('trivia')
    if not (isinstance(t, list) and t): bad_lore.append(f'{k}: no trivia')
    else:
        for q in t:
            if not (isinstance(q, list) and len(q) == 4 and isinstance(q[0], str) and isinstance(q[1], list) and len(q[1]) >= 2
                    and isinstance(q[2], int) and 0 <= q[2] < len(q[1]) and isinstance(q[3], str) and q[3].strip()):
                bad_lore.append(f'{k}: malformed trivia question'); break
    refs = v.get('refs')
    if not (isinstance(refs, list) and refs): bad_lore.append(f'{k}: no sources')
    else:
        for rf in refs:
            if not (isinstance(rf, list) and len(rf) == 2 and str(rf[0]).strip() and URL.match(str(rf[1]))):
                bad_lore.append(f'{k}: malformed source {rf!r}'[:120]); break
        urls = [rf[1] for rf in refs if isinstance(rf, list) and len(rf) == 2]
        if len(urls) != len(set(urls)): bad_lore.append(f'{k}: duplicate source URL')
    for p in v.get('pics', []) or []:
        if not (isinstance(p, list) and len(p) == 3 and URL.match(str(p[0])) and str(p[2]).strip()):
            bad_lore.append(f'{k}: photo missing URL or credit'); break
check(not bad_lore, 'every lore entry has a story, valid trivia, sources and credited photos', '; '.join(bad_lore[:10]) + (f' (+{len(bad_lore)-10} more)' if len(bad_lore) > 10 else ''))

# ---------- generated browser wrappers ----------
try:
    w = load_js_assign('dist/data.js')
    check(w.get('PLACES') == places, 'dist/data.js PLACES matches places.json', 'regenerate data.js (see PLAN.md section 3)')
    check(w.get('LORE') == lore, 'dist/data.js LORE matches lore.json', 'regenerate data.js (see PLAN.md section 3)')
except Exception as e:
    fail('dist/data.js parses', repr(e))
try:
    lines = load_json('dist/lines.json')
    check(load_js_assign('dist/lines.js').get('LINES') == lines, 'dist/lines.js matches lines.json')
except Exception as e:
    fail('trail geometry parses', repr(e))

# ---------- content build is reproducible ----------
tmp = tempfile.mkdtemp(prefix='loreway-build-')
try:
    shutil.copytree(os.path.join(ROOT, 'lore'), os.path.join(tmp, 'lore'), ignore=shutil.ignore_patterns('__pycache__'))
    os.makedirs(os.path.join(tmp, 'dist'))
    shutil.copy(os.path.join(DIST, 'places.json'), os.path.join(tmp, 'dist', 'places.json'))
    res = subprocess.run([sys.executable, 'build.py'], cwd=os.path.join(tmp, 'lore'), capture_output=True, text=True, timeout=180)
    if check(res.returncode == 0, 'lore/build.py runs cleanly', (res.stderr or res.stdout)[-400:]):
        with open(os.path.join(tmp, 'dist', 'lore.json'), encoding='utf-8') as f:
            rebuilt = json.load(f)
        diff = [k for k in set(rebuilt) | set(lore) if rebuilt.get(k) != lore.get(k)]
        check(not diff, 'rebuilding lore.json reproduces the committed file', f'{len(diff)} entries differ: {", ".join(sorted(diff)[:8])}')
finally:
    shutil.rmtree(tmp, ignore_errors=True)

# ---------- app shell, offline pack and cache ----------
with open(os.path.join(DIST, 'index.html'), encoding='utf-8') as f:
    html = f.read()
scripts = re.findall(r'<script src="([^"]+)"', html)
missing_js = [s for s in scripts if not os.path.exists(os.path.join(DIST, s))]
check(not missing_js, 'every script in dist/index.html exists', ', '.join(missing_js))
for need in ('data.js', 'route.js', 'modes.js', 'app.js'):
    check(need in scripts, f'dist/index.html loads {need}')
if 'data.js' in scripts and 'america.js' in scripts:
    check(scripts.index('data.js') < scripts.index('america.js'), 'data.js loads before america.js')
pack_man = load_json('dist/pack.json')
check(isinstance(pack_man, dict) and isinstance(pack_man.get('files'), dict) and pack_man['files'], 'pack.json is a build manifest with file fingerprints (tools/make_pack.py)')
pack = pack_man.get('files', {}) if isinstance(pack_man, dict) else {}
missing_pack = [p for p in pack if p not in ('./', '') and not os.path.exists(os.path.join(DIST, p.split('?')[0]))]
check(not missing_pack, 'every offline pack file exists', ', '.join(missing_pack[:10]))
import hashlib
def _sha(rel):
    with open(os.path.join(DIST, 'index.html' if rel == './' else rel), 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()
stale = [p for p in pack if p not in missing_pack and _sha(p) != pack[p]]
check(not stale, 'pack.json fingerprints match the files (run python3 tools/make_pack.py after changing dist/)', ', '.join(stale[:10]))
check(pack.get('./') and pack.get('./') == pack.get('index.html'), 'pack.json lists both entry paths ("./" and index.html) with the same fingerprint')
unpacked = [s for s in scripts if s not in pack]
if unpacked: warn('scripts not listed in pack.json (not saved for offline)', ', '.join(unpacked))
caches = {}
for fn in ('sw.js', 'field.js'):
    with open(os.path.join(DIST, fn), encoding='utf-8') as f:
        caches[fn] = sorted(set(re.findall(r"loreway-pack-\d+", f.read())))
check(caches['sw.js'] and caches['sw.js'] == caches['field.js'], 'sw.js and field.js use the same cache name', str(caches))
check(isinstance(pack_man, dict) and [pack_man.get('build')] == caches['sw.js'], 'pack.json is for this build (same cache name as sw.js)', f"pack.json {pack_man.get('build') if isinstance(pack_man, dict) else None}, sw.js {caches['sw.js']}")
for entry, target in (('Open Loreway.html', 'dist/index.html'), ('index.html', 'dist/index.html')):
    with open(os.path.join(ROOT, entry), encoding='utf-8') as f:
        check(target in f.read(), f'{entry} redirects to {target}')

# ---------- report ----------
print(f'Loreway data checks: {len(passes)} passed, {len(fails)} failed, {len(warns)} warnings')
for p in passes: print('  PASS', p)
for w_ in warns: print('  WARN', w_)
for f_ in fails: print('  FAIL', f_)
sys.exit(1 if fails else 0)
