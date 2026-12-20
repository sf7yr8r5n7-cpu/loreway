#!/usr/bin/env python3
"""1C-0 mockups, revision 2 (after Mike's review of bbc50bf). Each frame is written as a Design canvas artboard (.dc.html)
and as a plain local page for screenshots and measurements. Same markup in both. Design only: simulated positions,
placeholder pictures, illustrative (not live evidence).

Layout: a pinned top bar (Story) or a sticky one (Map, under the site header), one scrollable content area, and the same
player bar pinned at the bottom of both views (safe-area padding reserved)."""
import json, os, html

OUT = '/home/claude/scratch/1c/canvas'
LOCAL = '/home/claude/scratch/1c/local'
os.makedirs(OUT + '/project', exist_ok=True); os.makedirs(LOCAL, exist_ok=True)
E = html.escape
INK, MUTED, LINE, ACC, PAPER, BLUE, GOLD, FOCUS = '#153344', '#516975', '#dce6e6', '#126d80', '#f4f7f8', '#e0f1f3', '#9a5d16', '#1b62d6'

CSS = ("body{margin:0}"
 ".lw{font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#153344;-webkit-font-smoothing:antialiased}"
 ".lw *{box-sizing:border-box}"
 ".lw button{font:inherit;color:inherit;cursor:pointer}"
 ".btn{min-height:44px;min-width:44px;padding:0 16px;border-radius:999px;border:1px solid #dce6e6;background:#fff;font-weight:700;font-size:15px;color:#153344;display:inline-flex;align-items:center;justify-content:center;gap:6px}"
 ".ghost{border-color:transparent;background:transparent}"
 ".ib{width:44px;height:44px;border-radius:999px;border:1px solid #dce6e6;background:#fff;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:0 0 auto}"
 ".ib[disabled]{opacity:.45}"
 ".chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 11px;border-radius:999px;font-weight:700;font-size:13px;background:#eef3f4;color:#153344}"
 ".cap{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#516975}"
 ".note{font-size:13px;line-height:1.45;color:#516975}"
 ".card{background:#fff;border:1px solid #dce6e6;border-radius:20px}"
 ".seg{display:inline-flex;padding:3px;border-radius:999px;background:#e6eeef;gap:2px}"
 ".seg button{min-height:44px;min-width:60px;padding:0 14px;border:0;border-radius:999px;background:transparent;font-weight:700;font-size:14px;color:#3d5866}"
 ".seg button[aria-pressed=true]{background:#fff;color:#153344;box-shadow:0 1px 3px #15334426}"
 ".hit{display:inline-flex;align-items:center;min-height:44px;min-width:44px}"
 ".sc{position:absolute;left:0;right:0;overflow-y:auto;overscroll-behavior:contain}"
 "summary{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}"
 ".lw :focus-visible,.lw .focus{outline:3px solid #1b62d6;outline-offset:2px}"
 "a{color:#126d80}a:hover{color:#0d5260}")

def ico(name, s=22, c=INK, w=2.2):
    p = {'prev': f'<path d="M19 5l-9 7 9 7z" fill="{c}" stroke="none"/><path d="M6 5v14"/>',
         'next': f'<path d="M5 5l9 7-9 7z" fill="{c}" stroke="none"/><path d="M18 5v14"/>',
         'play': f'<path d="M8 5l11 7-11 7z" fill="{c}" stroke="none"/>', 'pause': '<path d="M8 5v14M16 5v14"/>',
         'left': '<path d="M15 5l-7 7 7 7"/>', 'right': '<path d="M9 5l7 7-7 7"/>', 'chev': '<path d="M9 6l6 6-6 6"/>',
         'down': '<path d="M6 9l6 6 6-6"/>', 'back': '<path d="M14 6l-6 6 6 6"/>',
         'eye': '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
         'eyeoff': '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.8 0 3.4-.5 4.8-1.3"/>',
         'retry': '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', 'pic': '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
         'nopic': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 18L20 6"/>', 'lock': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
         'wave': '<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h0"/>'}[name]
    return (f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>')

# ---------- simulated 1B map (no background) ----------
STOPS = {3: (118, 366), 4: (132, 318), 5: (150, 268), 6: (168, 218), 7: (188, 168), 8: (236, 126), 9: (204, 84), 10: (214, 36), 11: (222, -10), 12: (230, -58)}
def jmap_svg(w, h, marker='live', reached=7, mini=False, label='Simulated map'):
    sx, sy = w / 358.0, h / 280.0
    step = max(int(40 * sx), 16)
    g = ''.join(f'<path d="M{x} 0V{h}" stroke="#e8eff0" stroke-width="1"/>' for x in range(0, int(w) + 1, step))
    g += ''.join(f'<path d="M0 {y}H{w}" stroke="#e8eff0" stroke-width="1"/>' for y in range(0, int(h) + 1, max(int(40 * sy), 16)))
    P = lambda k: (STOPS[k][0] * sx, STOPS[k][1] * sy)
    order = list(range(3, 13)); done = [k for k in order if k <= reached]; ahead = [k for k in order if k >= reached]
    pts = lambda ks: ' '.join(f'{P(k)[0]:.1f},{P(k)[1]:.1f}' for k in ks)
    lw = 3 if mini else 4
    out = f'<polyline points="{pts(done)}" fill="none" stroke="{ACC}" stroke-width="{lw}" stroke-linejoin="round"/>'
    out += f'<polyline points="{pts(ahead)}" fill="none" stroke="{ACC}" stroke-width="{lw}" stroke-dasharray="{2 if mini else 3} {6 if mini else 8}" stroke-linecap="round"/>'
    r = 7 if mini else 11
    highlight = marker in ('live', 'sim')       # next-stop highlight only on a valid state
    for k in order:
        x, y = P(k)
        if k == reached + 1 and highlight:
            out += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r + 4}" fill="none" stroke="{GOLD}" stroke-width="2.5"/>'
        f_ = k <= reached
        out += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{ACC if f_ else "#fff"}" stroke="{"#fff" if f_ else ACC}" stroke-width="2"/>'
        if not mini:
            out += f'<text x="{x:.1f}" y="{y + 4:.1f}" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui,sans-serif" fill="{"#fff" if f_ else ACC}">{k}</text>'
    a, b = STOPS[reached], STOPS.get(reached + 1, STOPS[reached])
    mx, my = ((a[0] + b[0]) / 2 + 10) * sx, ((a[1] + b[1]) / 2) * sy
    cy0 = my
    if marker == 'off':
        mx += 70 * sx
    if marker in ('live', 'off'):
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{14 if mini else 22}" fill="{ACC}" fill-opacity=".14"/>'
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{5 if mini else 7}" fill="#1b62d6" stroke="#fff" stroke-width="2.5"/>'
    elif marker in ('stale', 'weak', 'lost'):
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{5 if mini else 7}" fill="#8a9aa2" stroke="#fff" stroke-width="2.5"/>'
    elif marker == 'sim':
        out += f'<rect x="{mx - (13 if mini else 17):.1f}" y="{my - (8 if mini else 10):.1f}" width="{26 if mini else 34}" height="{16 if mini else 20}" rx="{8 if mini else 10}" fill="{INK}" stroke="#fff" stroke-width="2"/>'
        out += f'<text x="{mx:.1f}" y="{my + (3 if mini else 4):.1f}" text-anchor="middle" font-size="{8 if mini else 10}" font-weight="800" font-family="system-ui,sans-serif" fill="#fff">SIM</text>'
    dy = (h / 2 - cy0) if mini else 0
    return (f'<svg width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="{E(label)}" style="display:block;background:#fff">'
            f'{g}<g transform="translate(0 {dy:.1f})">{out}</g></svg>')

# GPS states: chip and next-story wording as the merged 1B map writes them (dist/journey.js render()).
NX = 'Next story · 8 Silver from the mountains'
GPS = {
 'live':    ('● Live GPS · ±12 m', 'background:#e3f4ea;color:#14532d', NX + ' · 14.2 mi straight-line'),
 'sim':     ('Simulated drive · not your location', f'background:{INK};color:#fff', NX),
 'waiting': ('Waiting for GPS…', 'background:#eceff1;color:#33434b', 'The next story appears once GPS finds your position.'),
 'weak':    ('Weak GPS signal · last known position shown', 'background:#fdf1d5;color:#6b4600', NX + ' · distance unknown until GPS is clear'),
 'lost':    ('Searching for GPS signal… · last known position shown', 'background:#fdf1d5;color:#6b4600', NX + ' · distance unknown until GPS is clear'),
 'stale':   ('Last known position · 2 min ago', 'background:#eceff1;color:#33434b', NX + ' · distance unknown until GPS is clear'),
 'off':     ('Outside the planned corridor · GPS ±15 m', 'background:#fde8e4;color:#7d2a1d', 'Next story unavailable until you’re back on the planned corridor.'),
 'denied':  ('Location off', 'background:#eceff1;color:#33434b', 'Stories won’t start on their own. Allow location for this site in your browser settings, or play the stories in order.'),
}
MARK = {'live': 'live', 'sim': 'sim', 'waiting': 'none', 'weak': 'weak', 'lost': 'lost', 'stale': 'stale', 'off': 'off', 'denied': 'none'}

# ---------- story content (dist/stories.js; parts as sentenceParts splits them) ----------
OWENS = dict(n=7, place='Owens Lake', title='A lake transformed', nparts=8, pics=4,
  hook='Water diversion into the LA Aqueduct accelerated the drying of Owens Lake, transforming the basin and creating dust problems.',
  parts=['As we enter the southern Owens Valley, imagine a great body of water in the open basin.',
   'Owens Lake once received the river flowing through this valley.',
   'Local irrigation and drought had already affected its size, but the Los Angeles Aqueduct, completed in 1913, accelerated the loss of inflow.',
   'By the late nineteen twenties, much of the lake had become a dry bed.',
   'Exposed minerals and salt left behind by the receding water contributed to windblown dust.',
   'This story links the growth of Los Angeles to major changes in the landscape and communities of the Eastern Sierra.',
   'The aqueduct is an engineering milestone, yet its legacy is inseparable from the struggle over who controls water.',
   'Look at the basin and remember that a dry lakebed can be a landscape of human history as well as natural history.'],
  source='City of Los Angeles · Conservation Element',
  qa=[('Why did the lake dry?', 'The city planning record describes drought and local diversion before the aqueduct, which then diverted much of the remaining river inflow.'),
      ('What environmental problem followed?', 'Exposed salty sediment created dust that winds could carry into the air.')])
INDIAN = dict(n=5, place='Indian Wells', title='The old stage and freight road', nparts=6, pics=1, theme='Mining routes',
  hook='Indian Wells was an important desert water stop and, by the 1860s, served stage and freight traffic between Los Angeles and regional mines.',
  parts=[], source='California Office of Historic Preservation', next='Next story · 6 When lava met a river · 9.3 mi straight-line')
MANZ = dict(n=10, place='Manzanar National Historic Site', title='Remembering Manzanar', nparts=5, pics=1,
  hook='During World War II, the U.S. government forcibly confined over 10,000 Japanese Americans at Manzanar.',
  parts=[], source='National Park Service', next='Next story · 11 Orchards that survived · 1.8 mi straight-line',
  qa=[('What happened at Manzanar?', 'The U.S. government forcibly removed and confined Japanese Americans there during World War II.'),
      ('Why is the site preserved?', 'It records the history of forced incarceration and helps visitors reflect on civil rights, community and the experiences of those who lived there.')])

# ---------- components ----------
def topbar(view, w, focus=None):
    small = w < 360; pad = 8 if small else 16
    bs = 'min-width:56px;padding:0 10px' if small else ''
    fm = lambda k: ' class="focus"' if focus == k else ''
    seg = (f'<div class="seg" role="group" aria-label="Journey view">'
           f'<button type="button" aria-pressed="{"true" if view == "map" else "false"}" style="{bs}"{fm("map")}>Map</button>'
           f'<button type="button" aria-pressed="{"true" if view == "story" else "false"}" style="{bs}"{fm("story")}>Story</button></div>')
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px max({pad}px, env(safe-area-inset-right)) 6px max({pad}px, env(safe-area-inset-left));height:62px;background:{PAPER};border-bottom:1px solid {LINE}">'
            f'<a href="#" class="hit" aria-label="Chapters (the journey keeps playing)" style="gap:2px;font-weight:700;font-size:{14 if small else 15}px;color:{INK};text-decoration:none;white-space:nowrap;padding-right:4px">{ico("back", 18)}Chapters</a>'
            f'{seg}<button type="button" class="btn ghost" style="padding:0 {6 if small else 12}px;white-space:nowrap;font-size:{14 if small else 15}px">End tour</button></div>')

def site_header(w):
    return (f'<div style="padding:12px 20px 0;background:{PAPER}"><div style="display:flex;align-items:center;justify-content:space-between;height:48px">'
            f'<div style="font-weight:800;font-size:24px;letter-spacing:-.02em;color:{INK}">✳ loreway<span style="color:{ACC}">.</span></div>'
            f'<div style="display:flex;gap:8px;align-items:center"><span style="width:34px;height:34px;border-radius:50%;background:#e3f4ea;display:inline-flex;align-items:center;justify-content:center" role="img" aria-label="Online"><span style="width:10px;height:10px;border-radius:50%;background:#1f7a3d"></span></span>'
            f'<button type="button" class="ib" aria-label="Settings">⚙</button></div></div>'
            f'<nav aria-label="Main" style="display:flex;justify-content:space-between;border-top:1px solid {LINE};margin-top:8px">'
            + ''.join(f'<a href="#" class="hit" style="font-weight:700;font-size:14px;color:{MUTED};text-decoration:none;padding:0 4px">{t}</a>' for t in ['Explore', 'My journeys', 'Passport'])
            + '</nav></div>')

def strip(gps, w, reached=7, nxt=None, h=100):
    chip, cs, nt = GPS[gps]
    if nxt and gps == 'live':
        nt = nxt
    elif nxt and gps in ('weak', 'lost', 'stale'):
        nt = ' · '.join(nxt.split(' · ')[:2]) + ' · distance unknown until GPS is clear'
    mw = 104 if w < 360 else 120
    small = w < 360
    return (f'<div class="card" style="display:flex;gap:10px;padding:8px;align-items:stretch;border-radius:16px">'
            f'<div style="flex:0 0 {mw}px;border-radius:10px;overflow:hidden;border:1px solid {LINE}">{jmap_svg(mw, h - 18, MARK[gps], reached, True, f"Compact moving map, {chip}")}</div>'
            f'<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px">'
            f'<span class="chip" style="{cs};align-self:flex-start;font-size:12px;min-height:26px;padding:3px 9px;line-height:1.3">{chip}</span>'
            f'<div style="font-size:{13 if small else 14}px;font-weight:700;line-height:1.3">{nt}</div>'
            f'<div class="note" style="font-size:12px">Northbound · approximate route · not navigation</div></div></div>')

def placeholder(label, sub, tone=BLUE, icon='pic', ratio='3 / 2'):
    return (f'<div style="width:100%;aspect-ratio:{ratio};border-radius:16px;background:{tone};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;text-align:center;border:1px dashed #9fc3c9">'
            f'{ico(icon, 34, "#4b7f8a", 1.8)}<div style="font-weight:700;font-size:14px;color:#2d5560">{label}</div><div class="note" style="font-size:12px;max-width:280px">{sub}</div></div>')

def credit():
    return (f'<div style="margin-top:8px"><div style="font-size:14px;font-weight:700">[Caption from the item’s source record]</div>'
            f'<div class="note" style="font-size:12.5px;display:flex;flex-wrap:wrap;align-items:center;column-gap:6px">[Creator] · [Licence or rights statement] ·'
            f'<a href="#" class="hit" style="font-weight:700">Source ↗</a></div></div>')

def picnav(mode, n, total, w, focus=None):
    small = w < 360
    pills = {'follow': f'<span class="chip" style="background:{BLUE};color:#0f4f5c;white-space:nowrap">{ico("wave", 16, "#0f4f5c")}{"Following" if small else "Following the narration"}</span>',
             'manual': f'<button type="button" class="btn{" focus" if focus == "resume" else ""}" style="font-size:14px;padding:0 14px">Resume following</button>',
             'still': '<span class="chip">Browse by hand</span>',
             'disabled': f'<span class="chip" style="background:#eceff1;color:#3d4b52;white-space:nowrap">{ico("lock", 14, "#3d4b52")}{"Not following" if small else "Not following the recording"}</span>'}
    dis = ' disabled' if total < 2 else ''
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px">'
            f'<button type="button" class="ib" aria-label="Previous picture"{dis}>{ico("left", 20)}</button>'
            f'<div style="display:flex;align-items:center;gap:8px;min-width:0">{pills.get(mode, "")}<span class="note" style="font-weight:700;white-space:nowrap" aria-label="Picture {n} of {total}">{n} / {total}</span></div>'
            f'<button type="button" class="ib" aria-label="Next picture"{dis}>{ico("right", 20)}</button></div>')

def hide_btn(focus=False):
    # A header row above the picture: easy to find, and visible without scrolling on a phone.
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;margin:-6px 0 2px"><span class="cap">Pictures</span>'
            f'<button type="button" class="btn ghost{" focus" if focus else ""}" style="padding:0 8px;font-size:14px;color:{MUTED}" aria-pressed="false">'
            f'{ico("eyeoff", 18, MUTED)}Hide pictures</button></div>')

def switch_row(on, disabled, title, reason):
    knob = 'right:3px' if on else 'left:3px'
    return (f'<button type="button" role="switch" aria-checked="{"true" if on else "false"}"{" aria-disabled=\"true\"" if disabled else ""} '
            f'style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:8px 0;border:0;background:none;text-align:left">'
            f'<span style="display:flex;flex-direction:column"><span style="font-weight:700;font-size:15px">{title}</span><span class="note" style="font-size:12.5px">{reason}</span></span>'
            f'<span aria-hidden="true" style="position:relative;flex:0 0 48px;height:28px;border-radius:999px;background:{ACC if on else "#c7d3d6"};{"opacity:.5" if disabled else ""}">'
            f'<span style="position:absolute;top:3px;{knob};width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0003"></span></span></button>')

def transcript(open_, s, cur=None):
    if not open_:
        return (f'<button type="button" class="card" aria-expanded="false" style="width:100%;display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:0 16px;margin-top:12px;border-radius:14px;font-weight:700;font-size:15px;background:#fff">'
                f'<span>Read the full story &amp; sources</span>{ico("chev", 18)}</button>')
    ps = ''.join(f'<p style="margin:0 0 10px;font-size:15.5px;line-height:1.55;{"background:#fff6dc;border-radius:6px;padding:2px 4px;margin-inline:-4px" if i == cur else ""}">{E(t)}</p>' for i, t in enumerate(s['parts']))
    return (f'<div class="card" style="margin-top:12px;border-radius:14px;padding:4px 16px 8px">'
            f'<button type="button" aria-expanded="true" style="width:100%;display:flex;align-items:center;justify-content:space-between;min-height:48px;border:0;background:none;padding:0;font-weight:700;font-size:15px">'
            f'<span>Full story &amp; sources</span>{ico("down", 18)}</button>{ps}'
            f'<div class="note" style="border-top:1px solid {LINE};padding-top:2px">Source: <a href="#" class="hit" style="font-weight:700">{E(s["source"])} ↗</a></div></div>')

def banner(text, tone='info', action=''):
    bg, fg = {'info': ('#e8f2f4', '#0f4f5c'), 'warn': ('#fdf1d5', '#6b4600'), 'grey': ('#eceff1', '#33434b')}[tone]
    return (f'<div role="status" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 10px;padding:10px 12px;border-radius:12px;background:{bg};color:{fg};font-size:13.5px;font-weight:600;line-height:1.4;margin-top:10px">'
            f'<span style="flex:1 1 180px">{text}</span>{action}</div>')

def qa_card(title, sub, qa):
    qs = ''.join(f'<details style="border-top:1px solid {LINE}"><summary style="font-weight:700;font-size:15px">{ico("chev", 16)}{E(q)}</summary>'
                 f'<div class="note" style="margin:0 0 10px;font-size:14px">{E(a)}</div></details>' for q, a in qa)
    return (f'<div class="card" style="margin-top:10px;padding:12px 16px 4px;border-radius:14px"><div style="font-weight:800;font-size:16px">{title}</div>'
            f'<div class="note" style="margin-bottom:6px">{sub}</div>{qs}</div>')

def bar_h(w):
    return 144 if w < 360 else 92

def player(w, title, state, playing=True, progress=None, focus=None):
    small = w < 360; pad = 12 if small else 16
    prog = ''
    if progress is not None:
        prog = (f'<div role="progressbar" aria-label="Recording position" aria-valuenow="{progress}" aria-valuemin="0" aria-valuemax="100" '
                f'style="height:4px;border-radius:999px;background:#e3ebec;margin-top:6px"><div style="height:4px;width:{progress}%;border-radius:999px;background:{ACC}"></div></div>')
    txt = (f'<div style="flex:1 1 {"100%" if small else "0"};min-width:0">'
           f'<div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{E(title)}</div>'
           f'<div role="status" style="font-size:13px;line-height:1.35;color:#2f4c5a">{state}</div>{prog}</div>')
    fm = lambda k: ' focus' if focus == k else ''
    ctr = (f'<div style="display:flex;align-items:center;gap:10px;{"margin:0 auto" if small else ""}">'
           f'<button type="button" class="ib{fm("prev")}" aria-label="Previous story">{ico("prev", 18)}</button>'
           f'<button type="button" class="ib{fm("play")}" aria-label="{"Pause" if playing else "Play"}" style="width:56px;height:56px;background:{ACC};border-color:{ACC}">{ico("pause" if playing else "play", 24, "#fff", 3)}</button>'
           f'<button type="button" class="ib{fm("next")}" aria-label="Next story">{ico("next", 18)}</button></div>')
    return (f'<div aria-label="Player" style="position:absolute;left:0;right:0;bottom:0;height:{bar_h(w)}px;background:#fff;border-top:1px solid {LINE};'
            f'padding:10px max({pad}px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max({pad}px, env(safe-area-inset-left));display:flex;flex-wrap:{"wrap" if small else "nowrap"};align-items:center;align-content:center;gap:8px 12px;box-shadow:0 -4px 16px #1533440f">'
            f'{txt}{ctr}</div>')

# ---------- screens ----------
def story(w, h, f):
    s = f.get('story', OWENS); gps = f.get('gps', 'live'); small = w < 360; pad = 12 if small else 16; two = w >= 700
    nxt = s.get('next')
    pic = f.get('pic', 'follow'); focus = f.get('focus')
    if pic == 'hidden':
        pb = (f'<div class="card" style="padding:14px 16px;border-radius:16px">'
              f'<div style="display:flex;align-items:center;gap:8px;font-weight:700">{ico("eyeoff", 18, MUTED)}Pictures hidden</div>'
              f'<div class="note" style="margin-top:4px">Hidden in Map and Story. Saved on this phone. Narration, the map and GPS carry on.</div>'
              f'<button type="button" class="btn" aria-pressed="true" style="margin-top:10px">{ico("eye", 18)}Show pictures</button></div>')
    elif pic == 'noimage':
        pb = placeholder('No verified image available', 'The story and narration carry on.', tone='#f1f3f4', icon='nopic')
    elif pic == 'single':
        pb = (hide_btn() + placeholder('Design placeholder · the one eligible picture of this stop', 'One picture: it stays for the whole chapter.') + credit()
              + f'<div class="card" style="margin-top:10px;padding:12px 14px;border-radius:14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
                f'<div><div class="cap" style="font-size:11px">Place</div><div style="font-weight:700;font-size:14px">Indian Wells</div></div>'
                f'<div><div class="cap" style="font-size:11px">Theme</div><div style="font-weight:700;font-size:14px">Mining routes</div></div></div>')
    else:
        lab = f.get('plabel', 'Design placeholder · an eligible picture of this place')
        mode = {'follow': 'follow', 'paused': 'follow', 'manual': 'manual', 'still': 'still', 'rmon': 'follow', 'rec': 'disabled', 'manz': None}.get(pic, 'follow')
        nav = picnav(mode, f.get('pn', 2), s['pics'], w, focus) if mode else ''
        pb = hide_btn(focus == 'hide') + placeholder(lab, 'Placeholder for the design review only. In the app, only owner-approved eligible pictures appear.') + credit() + nav
    head = (f'<div class="cap">Chapter {s["n"]} of 14 · {E(s["place"])}</div>'
            f'<h1 style="margin:4px 0 6px;font-size:{24 if small else 26}px;line-height:1.15;letter-spacing:-.01em">{E(s["title"])}</h1>'
            f'<p style="margin:0;font-size:15px;line-height:1.45;color:#2f4c5a">{E(s["hook"])}</p>')
    rest = f.get('extra', '') + transcript(f.get('transcript', False), s, f.get('cur')) + f.get('after', '')
    st = strip(gps, w if not two else w // 2, s['n'], nxt)
    if two:
        body = (f'<div style="display:flex;gap:16px;align-items:flex-start;padding:12px max({pad}px, env(safe-area-inset-right)) 20px max({pad}px, env(safe-area-inset-left))">'
                f'<div style="flex:0 0 50%;min-width:0">{pb}</div>'
                f'<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:12px">{st}<div>{head}</div><div>{rest}</div></div></div>')
    else:
        body = (f'<div style="padding:12px {pad}px 20px;display:flex;flex-direction:column;gap:12px">{st}<div>{head}</div><div>{pb}</div><div>{rest}</div></div>')
    top = 62; bh = bar_h(w)
    return (f'<div class="lw" style="width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{PAPER}">'
            f'<div style="position:absolute;top:0;left:0;right:0;z-index:2">{topbar("story", w, focus)}</div>'
            f'<div class="sc" data-scroll style="top:{top}px;bottom:{bh}px;scroll-padding-top:12px;scroll-padding-bottom:16px">{body}</div>'
            f'{player(w, str(s["n"]) + " · " + s["title"], f["state"], f.get("playing", True), f.get("progress"), focus)}</div>')

def mapv(w, h, f):
    gps = f.get('gps', 'live'); chip, cs, nt = GPS[gps]; small = w < 360; pad = 12 if small else 16; two = w >= 700
    short = h < 500
    mh = 170 if short else (220 if h < 720 else (300 if two else 260))
    mw = (w - 2 * pad - 2) if not two else int((w - 3 * pad) * 0.6)
    mapcard = (f'<div class="card" style="overflow:hidden">'
               f'<div style="padding:10px 12px"><span class="chip" style="{cs}">{chip}</span></div>'
               f'{jmap_svg(mw, mh, MARK[gps], 7, False, "Moving map: your position between stops 7 and 8")}'
               f'<div style="padding:8px 12px 0;display:flex;flex-wrap:wrap;gap:2px 14px;font-size:12.5px;color:{MUTED}"><span>Approximate route · not navigation</span><span>Northbound: Los Angeles → Bishop</span><span>Route view · map background not enabled</span></div>'
               f'<p style="margin:0;padding:6px 12px 12px;font-size:17px;font-weight:700;line-height:1.35">{nt}</p></div>')
    if f.get('hidden'):
        info = (f'<div class="card" style="padding:12px 16px"><div style="display:flex;align-items:center;gap:8px;font-weight:700">{ico("eyeoff", 18, MUTED)}Pictures hidden</div>'
                f'<div class="note" style="margin-top:2px">Your choice applies in Map and Story, and the old slideshow stays off.</div>'
                f'<button type="button" class="btn" aria-pressed="true" style="margin-top:8px">{ico("eye", 18)}Show pictures</button></div>')
    else:
        info = (f'<div class="card" style="padding:12px 16px"><div style="font-weight:700">Pictures, the full story and trivia are in Story.</div>'
                f'<div class="note">Switching between Map and Story keeps the same journey: the map, GPS and narration keep running.</div></div>')
    if two:
        content = f'<div style="display:flex;gap:{pad}px;padding:12px max({pad}px, env(safe-area-inset-right)) 20px max({pad}px, env(safe-area-inset-left));align-items:flex-start"><div style="flex:0 0 60%">{mapcard}</div><div style="flex:1;min-width:0">{info}</div></div>'
    else:
        content = f'<div style="padding:12px {pad}px 20px;display:flex;flex-direction:column;gap:12px">{mapcard}{info}</div>'
    hdr = '' if short else site_header(w)
    bh = bar_h(w)
    return (f'<div class="lw" style="width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{PAPER}">'
            f'<div class="sc" data-scroll style="top:0;bottom:{bh}px;scroll-padding-top:74px;scroll-padding-bottom:16px">{hdr}'
            f'<div style="position:sticky;top:0;z-index:2">{topbar("map", w, f.get("focus"))}</div>{content}</div>'
            f'{player(w, "7 · A lake transformed", "Playing · part 3 of 8 · device voice", True, focus=f.get("focus"))}</div>')

def states_board(w, h):
    rows = ''.join(f'<div><div class="cap" style="margin:0 0 6px">{k}</div>{strip(g, w)}</div>'
                   for k, g in [('Live', 'live'), ('Simulated drive', 'sim'), ('Ready · waiting for first fix', 'waiting'), ('Weak fix', 'weak'),
                                ('Signal lost', 'lost'), ('Stale · no fix for 45 s', 'stale'), ('Outside the planned corridor', 'off'), ('Location off (denied)', 'denied')])
    deny = (f'<div class="card" style="padding:12px 14px;border-radius:14px"><div style="font-weight:700">Location off (Passenger)</div>'
            f'<div class="note">As in 1B: the passenger gets “Play in order instead”, which switches the same tour to a labelled simulated drive.</div>'
            f'<button type="button" class="btn" style="margin-top:8px">Play in order instead</button></div>')
    return (f'<div class="lw" style="box-sizing:border-box;width:{w}px;height:{h}px;background:{PAPER};padding:20px 16px;display:flex;flex-direction:column;gap:14px;overflow:hidden">'
            f'<div><h1 style="margin:0;font-size:22px">Compact map strip · every GPS state</h1>'
            f'<p class="note" style="margin:4px 0 0">Same single source as the 1B map (wording from journey.js). The next-stop ring and a distance appear only when live; invalid states show a grey last-known dot or no marker, and no distance. Illustrative, simulated.</p></div>'
            f'{rows}{deny}</div>')

# ---------- frames ----------
FR = [
 ('Main', 'Map view · live GPS (start screen)', 'map', {}),
 ('Story_Playing', 'Story · device voice, pictures follow the narration', 'story', dict(state='Playing · part 3 of 8 · device voice')),
 ('Story_Paused', 'Story · paused, simulated drive (picture holds)', 'story', dict(gps='sim', state='Paused · part 3 of 8 · device voice', playing=False, pic='paused')),
 ('Story_Manual', 'Story · browsing by hand, Resume following', 'story', dict(pic='manual', pn=3, state='Playing · part 5 of 8 · device voice')),
 ('Story_Transcript', 'Story · full story open', 'story', dict(transcript=True, cur=2, state='Playing · part 3 of 8 · device voice')),
 ('Story_Complete', 'Story · chapter complete (GPS), optional trivia', 'story', dict(pic='still', pn=4, state='Chapter complete', playing=False)),
 ('Story_CompleteSim', 'Story · chapter complete (simulated drive)', 'story', dict(gps='sim', pic='still', pn=4, state='Chapter complete · next in order', playing=False)),
 ('Story_Recording', 'Story · recording from the start (A1)', 'story', dict(pic='rec', pn=1, plabel='Design placeholder · one eligible picture holds while the recording plays', state='Playing recording · full story', progress=38)),
 ('Story_Fallback', 'Story · device voice failed mid-chapter, recording took over (A1)', 'story', dict(pic='rec', pn=2, plabel='Design placeholder · picture 2 holds where following stopped', state='Playing recording · switched from the device voice', progress=46)),
 ('Story_AudioUnavailable', 'Story · audio couldn’t play', 'story', dict(pic='still', pn=2, state='Audio unavailable', playing=False)),
 ('Story_OnePicture', 'Story · a stop with one picture (Indian Wells)', 'story', dict(story=INDIAN, pic='single', state='Playing · part 2 of 6 · device voice')),
 ('Story_NoImage', 'Story · no verified image available', 'story', dict(pic='noimage', state='Playing · part 3 of 8 · device voice')),
 ('Story_ReduceMotion', 'Story · Reduce Motion on, pictures still', 'story', dict(pic='still', pn=2, state='Playing · part 5 of 8 · device voice')),
 ('Story_ReduceMotionFollow', 'Story · Reduce Motion, Follow narration on', 'story', dict(pic='rmon', pn=3, state='Playing · part 5 of 8 · device voice')),
 ('Story_HideControl', 'Story · turning Hide pictures on (keyboard focus)', 'story', dict(focus='hide', state='Playing · part 3 of 8 · device voice')),
 ('Story_HidePictures', 'Story · pictures hidden, Show pictures', 'story', dict(pic='hidden', state='Playing · part 4 of 8 · device voice')),
 ('Map_HidePictures', 'Map view · pictures hidden', 'map', dict(hidden=True)),
 ('Story_StaleGPS', 'Story · stale GPS (last known position)', 'story', dict(gps='stale', state='Playing · part 6 of 8 · device voice')),
 ('Story_Manzanar', 'Story · Manzanar, chapter complete (neutral, unscored)', 'story', dict(story=MANZ, pic='manz', plabel='Design placeholder · an eligible, captioned photograph from the site record', state='Chapter complete', playing=False)),
]
def extras(name, f):
    f = dict(f)
    if name == 'Story_Complete':
        f['after'] = (banner('Chapter complete. The next story plays by itself when you reach it.')
                      + qa_card('Trivia · optional', 'Two questions about Owens Lake. No timer, no score. If the next story starts, it plays first; these wait here.', OWENS['qa']))
    if name == 'Story_CompleteSim':
        f['after'] = (banner('Chapter complete. Simulated drive: the next story in order is 8 · Silver from the mountains.')
                      + qa_card('Trivia · optional', 'Two questions about Owens Lake. No timer, no score.', OWENS['qa']))
    if name == 'Story_Recording':
        f['extra'] = switch_row(False, True, 'Follow narration', 'Pictures follow the narration only with a device voice. The recording has no timing marks, so browse the pictures yourself.')
    if name == 'Story_Fallback':
        f['extra'] = (banner('The device voice stopped, so the recording took over. Pictures stopped following and stay on picture 2.', 'warn')
                      + switch_row(False, True, 'Follow narration', 'Works with a device voice only.'))
    if name == 'Story_AudioUnavailable':
        f['extra'] = banner('The narration couldn’t play.', 'warn', f'<button type="button" class="btn" style="flex:0 0 auto">{ico("retry", 16)}Retry</button>')
    if name == 'Story_ReduceMotion':
        f['extra'] = switch_row(False, False, 'Follow narration', 'Reduce Motion is on, so pictures stay still. Turn on to change them with the narration, instantly and without animation.')
    if name == 'Story_ReduceMotionFollow':
        f['extra'] = switch_row(True, False, 'Follow narration', 'On: pictures change with the narration instantly, with no transition, zoom or parallax.')
    if name == 'Story_Manzanar':
        f['after'] = (banner('Chapter complete. The next story plays by itself when you reach it.')
                      + qa_card('Learn more · optional', 'Questions to read and reflect on. Not scored.', MANZ['qa']))
    for k in ('extra', 'after'):
        f.setdefault(k, '')
    return f

def build(name, kind, f, w, h):
    f = extras(name, f)
    return (mapv if kind == 'map' else story)(w, h, f)

VIEWPORTS = [(320, 700), (375, 667), (390, 844), (768, 1024), (844, 390)]

def page_local(markup, title):
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}</style></head><body>{markup}</body></html>'

def page_dc(markup, title, w, h):
    props = json.dumps({"$preview": {"width": w, "height": h}})
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>' + E(title) + '</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>\n'
            + CSS.replace('}', '}\n') + '</style>\n</helmet>\n' + markup + '\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'' + props + '\'>\n'
            'class Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}\n</script>\n</body>\n</html>\n')

if __name__ == '__main__':
    boards, order = {}, []
    for i, (name, title, kind, f) in enumerate(FR):
        for (vw, vh) in VIEWPORTS:   # every frame at every true viewport size (local evidence)
            open(f'{LOCAL}/{name}-{vw}x{vh}.html', 'w').write(page_local(build(name, kind, f, vw, vh), title))
        m = build(name, kind, f, 390, 844)
        open(f'{OUT}/project/{name}.dc.html', 'w').write(page_dc(m, title, 390, 844))
        boards[f'{name}.dc.html'] = {"x": (i % 10) * 470, "y": (i // 10) * 1150, "w": 390, "h": 844, "title": f'{i + 1:02d} · {title}'}
        order.append(f'{name}.dc.html')
    y = 2 * 1150 + 240; x = 0
    extra = [('Main', 'Map view', 'map', {}, None, 'Main'), ('Story_Playing', 'Story · device voice', 'story', FR[1][3], None, 'Story_Playing'),
             ('Focus_resume', 'Keyboard focus · Resume following', 'story', dict(FR[3][3], focus='resume'), (320, 700), 'Story_Manual'),
             ('Focus_pause', 'Keyboard focus · Pause', 'story', dict(FR[1][3], focus='play'), (844, 390), 'Story_Playing')]
    for nm0, title, kind, f, only, src in extra:
        for (vw, vh) in ([only] if only else [v for v in VIEWPORTS if v != (390, 844)]):
            nm = f'{nm0}_{vw}x{vh}'
            mk = build(src, kind, f, vw, vh)
            open(f'{OUT}/project/{nm}.dc.html', 'w').write(page_dc(mk, f'{title} · {vw}×{vh}', vw, vh))
            open(f'{LOCAL}/{nm}.html', 'w').write(page_local(mk, title))
            boards[f'{nm}.dc.html'] = {"x": x, "y": y, "w": vw, "h": vh, "title": f'{title} · {vw}×{vh}'}
            order.append(f'{nm}.dc.html'); x += vw + 80
    sb = states_board(390, 1800)
    open(f'{OUT}/project/States_Strip.dc.html', 'w').write(page_dc(sb, "Compact map strip · every GPS state", 390, 1800))
    open(f'{LOCAL}/States_Strip.html', 'w').write(page_local(sb, 'States'))
    boards['States_Strip.dc.html'] = {"x": x + 80, "y": y, "w": 390, "h": 1800, "title": "Compact map strip · every GPS state"}
    order.append('States_Strip.dc.html')
    notes = {
      't1': {"x": 0, "y": -300, "kind": "title1", "text": "1C-0 · Passenger story view (design only, revision 2)", "maxW": 4600},
      'n1': {"x": 0, "y": -170, "w": 1100, "size": "m", "fill": "teal",
             "text": "Illustrative mockups, not the app and not live evidence. Highway 395 tour, Passenger role. Map positions are simulated; pictures are design placeholders (no item is approved yet). Each artboard is a true phone viewport: the middle scrolls between the pinned top bar and the player bar. Driver and Cycling see none of this."},
      't2': {"x": 0, "y": 2 * 1150 - 20, "kind": "title1", "text": "Other true viewports, keyboard focus, and every GPS state", "maxW": 4600}}
    canvas = {"v": 3, "createdOnFiles": {"v": 1, "at": "2026-12-20T21:50:00Z"}, "title": "Loreway 1C-0 passenger story view mockups",
              "launch": {"view": "canvas"}, "pages": [], "boards": boards, "order": order, "notes": notes, "designSystems": []}
    open(f'{OUT}/project/canvas.json', 'w').write(json.dumps(canvas, indent=1, ensure_ascii=False))
    print(len(order), 'artboards')
