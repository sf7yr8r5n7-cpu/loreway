#!/usr/bin/env python3
"""Generates the 1C-0 mockups: each frame as a Design canvas artboard (.dc.html) and as a plain local page
for review screenshots. Same markup in both. Design only: simulated positions, placeholder pictures."""
import json, os, html

OUT = '/home/claude/scratch/1c/canvas'
LOCAL = '/home/claude/scratch/1c/local'
os.makedirs(OUT + '/project', exist_ok=True); os.makedirs(LOCAL, exist_ok=True)
E = html.escape

INK, MUTED, LINE, ACC, PAPER, BLUE, GOLD = '#153344', '#516975', '#dce6e6', '#126d80', '#f4f7f8', '#e0f1f3', '#9a5d16'
FONT = 'Inter,-apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,sans-serif'
CSS = ("body{margin:0}"
 ".lw{font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#153344;-webkit-font-smoothing:antialiased}"
 ".lw *{box-sizing:border-box}"
 ".lw button{font:inherit;color:inherit}"
 ".btn{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #dce6e6;background:#fff;font-weight:700;font-size:15px;color:#153344}"
 ".btn.pri{background:#126d80;border-color:#126d80;color:#fff}"
 ".ib{width:44px;height:44px;border-radius:999px;border:1px solid #dce6e6;background:#fff;display:inline-flex;align-items:center;justify-content:center;padding:0}"
 ".ib[disabled]{opacity:.45}"
 ".chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 11px;border-radius:999px;font-weight:700;font-size:13px;background:#eef3f4;color:#153344}"
 ".cap{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#516975}"
 ".note{font-size:13px;line-height:1.45;color:#516975}"
 ".card{background:#fff;border:1px solid #dce6e6;border-radius:20px}"
 ".seg{display:inline-flex;padding:3px;border-radius:999px;background:#e6eeef;gap:2px}"
 ".seg button{min-height:38px;min-width:64px;padding:0 14px;border:0;border-radius:999px;background:transparent;font-weight:700;font-size:14px;color:#3d5866}"
 ".seg button[aria-pressed=true]{background:#fff;color:#153344;box-shadow:0 1px 3px #15334426}"
 "a{color:#126d80}a:hover{color:#0d5260}")

# ---------- icons (inline stroke SVG, aria-hidden) ----------
def ico(name, s=22, c=INK, w=2.2):
    p = {'prev': '<path d="M6 5v14M19 5l-9 7 9 7z" fill="' + c + '" stroke="none"/><path d="M6 5v14"/>',
         'next': '<path d="M18 5v14M5 5l9 7-9 7z" fill="' + c + '" stroke="none"/><path d="M18 5v14"/>',
         'play': '<path d="M8 5l11 7-11 7z" fill="' + c + '" stroke="none"/>',
         'pause': '<path d="M8 5v14M16 5v14"/>',
         'left': '<path d="M15 5l-7 7 7 7"/>', 'right': '<path d="M9 5l7 7-7 7"/>',
         'chev': '<path d="M9 6l6 6-6 6"/>', 'down': '<path d="M6 9l6 6 6-6"/>',
         'back': '<path d="M14 6l-6 6 6 6"/>', 'eye': '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
         'eyeoff': '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.8 0 3.4-.5 4.8-1.3"/>',
         'retry': '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', 'pic': '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
         'lock': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
         'wave': '<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h0"/>', 'mute': '<path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>'}[name]
    return (f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>')

# ---------- the simulated 1B map (no background, grid, straight corridor) ----------
STOPS = {3: (118, 366), 4: (132, 318), 5: (150, 268), 6: (168, 218), 7: (188, 168), 8: (236, 126), 9: (204, 84), 10: (214, 36), 11: (222, -10), 12: (230, -58)}
def jmap_svg(w, h, marker='live', reached=7, nxt=8, mini=False, label='Simulated map'):
    sx, sy = w / 358.0, h / 280.0
    def P(k): x, y = STOPS[k]; return (x * sx, y * sy)
    g = ''.join(f'<path d="M{x} 0V{h}" stroke="#e8eff0" stroke-width="1"/>' for x in range(0, int(w) + 1, int(40 * sx) or 40))
    g += ''.join(f'<path d="M0 {y}H{w}" stroke="#e8eff0" stroke-width="1"/>' for y in range(0, int(h) + 1, int(40 * sy) or 40))
    order = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    done = [k for k in order if k <= reached]; ahead = [k for k in order if k >= reached]
    pts = lambda ks: ' '.join(f'{P(k)[0]:.1f},{P(k)[1]:.1f}' for k in ks)
    lw = 3 if mini else 4
    out = g + f'<polyline points="{pts(done)}" fill="none" stroke="{ACC}" stroke-width="{lw}" stroke-linejoin="round"/>'
    out += f'<polyline points="{pts(ahead)}" fill="none" stroke="{ACC}" stroke-width="{lw}" stroke-dasharray="{2 if mini else 3} {6 if mini else 8}" stroke-linecap="round"/>'
    r = 7 if mini else 11
    for k in [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]:
        x, y = P(k)
        if k == nxt and marker not in ('stale', 'unknown'):
            out += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r + 4}" fill="none" stroke="{GOLD}" stroke-width="2.5"/>'
        filled = k <= reached
        out += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{ACC if filled else "#fff"}" stroke="{"#fff" if filled else ACC}" stroke-width="2"/>'
        if not mini:
            out += f'<text x="{x:.1f}" y="{y + 4:.1f}" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui,sans-serif" fill="{"#fff" if filled else ACC}">{k}</text>'
    a, b2 = STOPS[reached], STOPS.get(reached + 1, STOPS[reached])
    mx, my = ((a[0] + b2[0]) / 2 + 10) * sx, ((a[1] + b2[1]) / 2) * sy
    if marker == 'live':
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{14 if mini else 22}" fill="{ACC}" fill-opacity=".14"/>'
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{5 if mini else 7}" fill="#1b62d6" stroke="#fff" stroke-width="2.5"/>'
    elif marker in ('stale', 'unknown'):
        out += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{5 if mini else 7}" fill="#8a9aa2" stroke="#fff" stroke-width="2.5"/>'
    elif marker == 'sim':
        out += f'<rect x="{mx - (13 if mini else 17):.1f}" y="{my - (8 if mini else 10):.1f}" width="{26 if mini else 34}" height="{16 if mini else 20}" rx="{8 if mini else 10}" fill="{INK}" stroke="#fff" stroke-width="2"/>'
        out += f'<text x="{mx:.1f}" y="{my + (3 if mini else 4):.1f}" text-anchor="middle" font-size="{8 if mini else 10}" font-weight="800" font-family="system-ui,sans-serif" fill="#fff">SIM</text>'
    gl = out[:len(g)]; rest = out[len(g):]
    dy = (h / 2 - my) if mini else 0
    return (f'<svg width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="{E(label)}" '
            f'style="display:block;background:#fff">{gl}<g transform="translate(0 {dy:.1f})">{rest}</g></svg>')

CHIPS = {
    'live': ('● Live GPS · ±12 m', 'background:#e3f4ea;color:#14532d'),
    'sim': ('Simulated drive · not your location', f'background:{INK};color:#fff'),
    'stale': ('Last known position · 2 min ago', 'background:#eceff1;color:#3d4b52'),
}
NEXT = {
    'live': 'Next story · 8 Silver from the mountains · about 14 mi straight-line',
    'sim': 'Next story · 8 Silver from the mountains',
    'stale': 'Next story unknown until GPS is clear.',
}

# ---------- story content (from dist/stories.js; parts as the player splits them) ----------
OWENS = dict(n=7, place='Owens Lake', title='A lake transformed',
  hook='Water diversion into the LA Aqueduct accelerated the drying of Owens Lake, transforming the basin and creating dust problems.',
  parts=['As we enter the southern Owens Valley, imagine a great body of water in the open basin.',
   'Owens Lake once received the river flowing through this valley.',
   'Local irrigation and drought had already affected its size, but the Los Angeles Aqueduct, completed in 1913, accelerated the loss of inflow.',
   'By the late nineteen twenties, much of the lake had become a dry bed.',
   'Exposed minerals and salt left behind by the receding water contributed to windblown dust.',
   'This story links the growth of Los Angeles to major changes in the landscape and communities of the Eastern Sierra.',
   'The aqueduct is an engineering milestone, yet its legacy is inseparable from the struggle over who controls water.',
   'Look at the basin and remember that a dry lakebed can be a landscape of human history as well as natural history.'],
  source='City of Los Angeles · Conservation Element', pics=4,
  qa=[('Why did the lake dry?', 'The city planning record describes drought and local diversion before the aqueduct, which then diverted much of the remaining river inflow.'),
      ('What environmental problem followed?', 'Exposed salty sediment created dust that winds could carry into the air.')])
INDIAN = dict(n=5, place='Indian Wells', title='The old stage and freight road',
  hook='Indian Wells was an important desert water stop and, by the 1860s, served stage and freight traffic between Los Angeles and regional mines.',
  parts=['Water determined the path of travel through the desert.'] * 6, source='California Office of Historic Preservation', pics=1, theme='Mining routes', next='Next story · 6 When lava met a river · about 9 mi straight-line')
MANZ = dict(n=10, place='Manzanar National Historic Site', title='Remembering Manzanar',
  hook='During World War II, the U.S. government forcibly confined over 10,000 Japanese Americans at Manzanar.',
  parts=['The landscape near Manzanar holds a painful chapter of American history.',
   'During World War Two, the United States government forcibly removed Japanese Americans from their homes and incarcerated more than ten thousand people at Manzanar between 1942 and 1945.',
   'Families tried to preserve community and daily life amid confinement and loss.',
   'Today the national historic site preserves that history.',
   'It is a place for reflection, remembrance and learning.'],
  source='National Park Service', pics=1, next='Next story · 11 Orchards that survived · about 2 mi straight-line',
  qa=[('What happened at Manzanar?', 'The U.S. government forcibly removed and confined Japanese Americans there during World War II.'),
      ('Why is the site preserved?', 'It records the history of forced incarceration and helps visitors reflect on civil rights, community and the experiences of those who lived there.')])

# ---------- building blocks ----------
def topbar(view, w):
    pad = 8 if w < 360 else 16
    small = w < 360
    bstyle = 'min-width:52px;padding:0 10px' if small else ''
    seg = (f'<div class="seg" role="group" aria-label="Journey view"><button type="button" aria-pressed="{"true" if view == "map" else "false"}" style="{bstyle}">Map</button>'
           f'<button type="button" aria-pressed="{"true" if view == "story" else "false"}" style="{bstyle}">Story</button></div>')
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px {pad}px;height:60px;background:{PAPER}">'
            f'<a href="#" style="display:inline-flex;align-items:center;min-height:44px;font-weight:700;font-size:{14 if small else 15}px;color:{INK};text-decoration:none;white-space:nowrap">{ico("back", 18)}Journey</a>'
            f'{seg}<button type="button" class="btn" style="padding:0 {4 if small else 12}px;border:0;background:transparent;white-space:nowrap;font-size:{14 if small else 15}px">End tour</button></div>')

def header(w):
    return (f'<div style="padding:16px 20px 0;background:{PAPER}"><div style="display:flex;align-items:center;justify-content:space-between;height:48px">'
            f'<div style="font-weight:800;font-size:24px;letter-spacing:-.02em;color:{INK}">✳ loreway<span style="color:{ACC}">.</span></div>'
            f'<div style="display:flex;gap:10px;align-items:center"><span style="width:34px;height:34px;border-radius:50%;background:#e3f4ea;display:inline-flex;align-items:center;justify-content:center" aria-label="Online"><span style="width:10px;height:10px;border-radius:50%;background:#1f7a3d"></span></span>'
            f'<span class="ib" style="width:40px;height:40px" aria-label="Settings">⚙</span></div></div>'
            f'<div style="display:flex;justify-content:space-between;border-top:1px solid {LINE};margin-top:10px;padding:0 4px">'
            + ''.join(f'<span style="display:inline-flex;align-items:center;min-height:44px;font-weight:700;font-size:14px;color:{MUTED}">{t}</span>' for t in ['Explore', 'My journeys', 'Passport'])
            + '</div></div>')

def strip(gps, w, h=96, reached=7, nxt_text=None):
    chip, cs = CHIPS[gps]; marker = {'live': 'live', 'sim': 'sim', 'stale': 'stale'}[gps]
    nt = NEXT[gps] if (nxt_text is None or gps == 'stale') else nxt_text
    mw = 108 if w < 360 else 124
    return (f'<div class="card" style="display:flex;gap:12px;padding:8px;align-items:stretch;border-radius:16px" aria-label="Journey map, compact">'
            f'<div style="flex:0 0 {mw}px;border-radius:10px;overflow:hidden;border:1px solid {LINE}">{jmap_svg(mw, h - 18, marker=marker, reached=reached, nxt=reached + 1, mini=True, label=f"Moving map, compact: your position between stops {reached} and {reached + 1}")}</div>'
            f'<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:6px">'
            f'<span class="chip" style="{cs};align-self:flex-start;font-size:12px;min-height:26px;padding:0 9px">{chip}</span>'
            f'<div style="font-size:{13 if w < 360 else 14}px;font-weight:700;line-height:1.3">{nt}</div>'
            f'<div class="note" style="font-size:12px">{"Approximate · not navigation" if w < 360 else "Approximate route · not navigation · tap Map to expand"}</div></div></div>')

def placeholder(ratio='3 / 2', label='Placeholder · a cleared picture of this place goes here', tone=BLUE, icon='pic', sub='Only pictures on the owner-approved list appear in Story view.'):
    return (f'<div style="width:100%;aspect-ratio:{ratio};border-radius:16px;background:{tone};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;text-align:center;border:1px dashed #9fc3c9">'
            f'{ico(icon, 34, "#4b7f8a", 1.8)}<div style="font-weight:700;font-size:14px;color:#2d5560">{label}</div>'
            f'<div class="note" style="font-size:12px;max-width:260px">{sub}</div></div>')

def credit_lines():
    return (f'<div style="display:flex;flex-direction:column;gap:2px;margin-top:8px">'
            f'<div style="font-size:14px;font-weight:700">[Caption from the source record]</div>'
            f'<div class="note" style="font-size:12.5px">[Creator] · [Licence] · <a href="#">Source ↗</a> · from the approved list</div></div>')

def picnav(mode, n=2, total=4, w=390):
    # mode: follow | manual | still | disabled | none
    pill = {'follow': f'<span class="chip" style="background:{BLUE};color:#0f4f5c;white-space:nowrap">{ico("wave", 16, "#0f4f5c")}{"Following" if CUR_W < 360 else "Following the narration"}</span>',
            'manual': f'<button type="button" class="btn" style="min-height:40px;font-size:14px">Resume following</button>',
            'still': f'<span class="chip">Browse by hand</span>',
            'disabled': f'<span class="chip" style="background:#eceff1;color:#3d4b52;white-space:nowrap">{ico("lock", 14, "#3d4b52")}{"Not following" if CUR_W < 360 else "Following unavailable"}</span>'}.get(mode, '')
    if mode == 'none':
        return ''
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">'
            f'<button type="button" class="ib" aria-label="Previous picture"{" disabled" if total < 2 else ""}>{ico("left", 20)}</button>'
            f'<div style="display:flex;align-items:center;gap:8px;min-width:0">{pill}<span class="note" style="font-weight:700;white-space:nowrap">{n} / {total}</span></div>'
            f'<button type="button" class="ib" aria-label="Next picture"{" disabled" if total < 2 else ""}>{ico("right", 20)}</button></div>')

def follow_switch(on, disabled=False, reason=''):
    knob = 'right:3px' if on else 'left:3px'
    bg = ACC if on else '#c7d3d6'
    return (f'<label style="display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:6px 0">'
            f'<span style="display:flex;flex-direction:column"><span style="font-weight:700;font-size:15px">Follow narration</span>'
            f'<span class="note" style="font-size:12.5px">{reason}</span></span>'
            f'<span role="switch" aria-checked="{"true" if on else "false"}"{" aria-disabled=\"true\"" if disabled else ""} style="position:relative;flex:0 0 48px;height:28px;border-radius:999px;background:{bg};{"opacity:.5" if disabled else ""}">'
            f'<span style="position:absolute;top:3px;{knob};width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0003"></span></span></label>')

def transcript_row(open_=False, story=None, cur=None):
    if not open_:
        return (f'<button type="button" class="card" aria-expanded="false" style="width:100%;display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:0 16px;margin-top:12px;border-radius:14px;font-weight:700;font-size:15px;background:#fff">'
                f'<span>Read the full story &amp; sources</span>{ico("chev", 18)}</button>')
    ps = ''.join(f'<p style="margin:0 0 10px;font-size:15.5px;line-height:1.55;{"background:#fff6dc;border-radius:6px;padding:2px 4px;margin-left:-4px;margin-right:-4px" if i == cur else ""}">{E(t)}</p>' for i, t in enumerate(story['parts']))
    return (f'<div class="card" style="margin-top:12px;border-radius:14px;padding:4px 16px 14px">'
            f'<button type="button" aria-expanded="true" style="width:100%;display:flex;align-items:center;justify-content:space-between;min-height:48px;border:0;background:none;padding:0;font-weight:700;font-size:15px">'
            f'<span>Full story &amp; sources</span>{ico("down", 18)}</button>{ps}'
            f'<div class="note" style="border-top:1px solid {LINE};padding-top:10px">Source: <a href="#">{E(story["source"])} ↗</a></div></div>')

def player_bar(state_text, playing=True, w=390, sub='', progress=None):
    pad = 12 if w < 360 else 16
    prog = ''
    if progress is not None:
        prog = (f'<div style="height:4px;border-radius:999px;background:#e3ebec;margin-top:6px" aria-hidden="true">'
                f'<div style="height:4px;width:{progress}%;border-radius:999px;background:{ACC}"></div></div>')
    return (f'<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid {LINE};padding:10px {pad}px 14px;display:flex;align-items:center;gap:{6 if w < 360 else 10}px;box-shadow:0 -4px 16px #1533440f">'
            f'<div style="flex:1;min-width:0"><div style="font-size:{13 if w < 360 else 14}px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{state_text}</div>'
            f'<div class="note" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{sub}</div>{prog}</div>'
            f'<button type="button" class="ib" aria-label="Previous story">{ico("prev", 18)}</button>'
            f'<button type="button" class="ib" aria-label="{"Pause" if playing else "Play"}" style="width:56px;height:56px;background:{ACC};border-color:{ACC}">{ico("pause" if playing else "play", 24, "#fff", 3)}</button>'
            f'<button type="button" class="ib" aria-label="Next story">{ico("next", 18)}</button></div>')

def chapter_head(s, total=14):
    return (f'<div class="cap">Chapter {s["n"]} of {total} · {E(s["place"])}</div>'
            f'<h1 style="margin:4px 0 6px;font-size:26px;line-height:1.15;letter-spacing:-.01em">{E(s["title"])}</h1>'
            f'<p style="margin:0;font-size:15px;line-height:1.45;color:#2f4c5a">{E(s["hook"])}</p>')

def banner(text, tone='info', action=''):
    bg, fg = {'info': ('#e8f2f4', '#0f4f5c'), 'warn': ('#fdf1d5', '#6b4600'), 'grey': ('#eceff1', '#33434b')}[tone]
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:{bg};color:{fg};font-size:13.5px;font-weight:600;line-height:1.4;margin-top:10px" role="status">'
            f'<span>{text}</span>{action}</div>')

# ---------- screens ----------
CUR_W = 390
def story_screen(w, h, f):
    global CUR_W
    CUR_W = w
    s = f.get('story', OWENS); gps = f.get('gps', 'live'); pad = 12 if w < 360 else 16
    f = dict(f); f.setdefault('next', s.get('next'))
    two = w >= 700
    pic = f.get('pic', 'follow')
    # picture block
    if pic == 'hidden':
        picblock = (f'<div class="card" style="padding:14px 16px;border-radius:16px;margin-top:12px">'
                    f'<div style="display:flex;align-items:center;gap:8px;font-weight:700">{ico("eyeoff", 18, MUTED)}Pictures hidden</div>'
                    f'<div class="note" style="margin-top:4px">Hidden in Map and Story views, including the old slideshow. Saved on this phone.</div>'
                    f'<button type="button" class="btn" style="margin-top:10px">{""}Show pictures</button></div>')
    elif pic == 'uncleared':
        picblock = placeholder(label='Picture not cleared for this view', tone='#f1f3f4', icon='lock',
                               sub='No picture of this stop is on the owner-approved list yet, so none is shown. Nothing else is put in its place.') + picnav('none')
    elif pic == 'single':
        picblock = (placeholder(label='Placeholder · the one cleared picture of Indian Wells', sub='This stop has one picture, so it stays for the whole chapter.')
                    + credit_lines()
                    + f'<div class="card" style="margin-top:10px;padding:12px 14px;border-radius:14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
                      f'<div><div class="cap" style="font-size:11px">Place</div><div style="font-weight:700;font-size:14px">Indian Wells</div></div>'
                      f'<div><div class="cap" style="font-size:11px">Theme</div><div style="font-weight:700;font-size:14px">Mining routes</div></div>'
                      f'<div style="grid-column:1 / -1" class="note">Stop 5 of 14 on the map. No year is shown because the story data gives none.</div></div>')
    else:
        lab = {'manz': 'Placeholder · a cleared, captioned photograph from the site record',
               'recording': 'Placeholder · one cleared picture holds while the recording plays'}.get(f.get('plabel'), 'Placeholder · a cleared picture of this place goes here')
        nav = {'follow': picnav('follow', f.get('pn', 2), s['pics']), 'paused': picnav('follow', f.get('pn', 2), s['pics']),
               'manual': picnav('manual', 3, s['pics']), 'still': picnav('still', 1, s['pics']), 'rm-on': picnav('follow', 3, s['pics']),
               'disabled': picnav('disabled', 1, s['pics']), 'manz': picnav('none')}[f.get('nav', pic if pic in ('follow', 'paused', 'manual', 'still', 'rm-on', 'disabled', 'manz') else 'follow')]
        picblock = placeholder(label=lab) + credit_lines() + nav
    extra = f.get('extra', '')
    text_col = chapter_head(s) + extra + transcript_row(f.get('transcript', False), s, f.get('cur'))
    after = f.get('after', '')
    if two:
        body = (f'<div style="display:flex;gap:16px;align-items:flex-start;padding:0 {pad}px">'
                f'<div style="flex:0 0 52%;min-width:0">{picblock}</div>'
                f'<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:10px">{strip(gps, w // 2, reached=s["n"], nxt_text=f.get("next"))}<div>{text_col}{after}</div></div></div>')
    else:
        body = (f'<div style="padding:0 {pad}px;display:flex;flex-direction:column;gap:12px">{strip(gps, w, reached=s["n"], nxt_text=f.get("next"))}'
                f'<div>{chapter_head(s)}</div><div>{picblock}</div><div>{extra}{transcript_row(f.get("transcript", False), s, f.get("cur"))}{after}</div></div>')
    bar = player_bar(f['state'], f.get('playing', True), w, f.get('sub', ''), f.get('progress'))
    return (f'<div class="lw" style="width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{PAPER}">'
            f'{topbar("story", w)}<div style="height:{h - 60}px;overflow:hidden;padding-bottom:96px">{body}</div>{bar}</div>')

def map_screen(w, h, f):
    gps = f.get('gps', 'live'); chip, cs = CHIPS[gps]; pad = 12 if w < 360 else 16
    two = w >= 700
    mh = 280 if w < 700 else (200 if h < 500 else 360)
    mw = (w - 2 * pad - 2) if not two else int((w - 3 * pad) * 0.58)
    mapcard = (f'<div class="card" style="overflow:hidden">'
               f'<div style="padding:10px 12px"><span class="chip" style="{cs}">{chip}</span></div>'
               f'{jmap_svg(mw, mh, marker=gps if gps != "stale" else "stale", label="Moving map: your position between stops 7 and 8, next stop 8 highlighted")}'
               f'<div style="padding:8px 12px 0;display:flex;flex-wrap:wrap;gap:2px 14px;font-size:12.5px;color:{MUTED}"><span>Approximate route · not navigation</span><span>Northbound: Los Angeles → Bishop</span><span>Route view · map background not enabled</span></div>'
               f'<p style="margin:0;padding:6px 12px 12px;font-size:17px;font-weight:700;line-height:1.35">{NEXT[gps]}</p></div>')
    now = (f'<div class="card" style="padding:14px 16px">'
           f'<div class="cap">Now playing · chapter 7 of 14</div>'
           f'<div style="font-size:20px;font-weight:800;margin:4px 0 2px">A lake transformed</div>'
           f'<div class="note">Owens Lake · Playing · part 3 of 8 · device voice</div>'
           f'<div style="display:flex;align-items:center;gap:10px;margin-top:12px">'
           f'<button type="button" class="ib" aria-label="Previous story">{ico("prev", 18)}</button>'
           f'<button type="button" class="ib" aria-label="Pause" style="width:56px;height:56px;background:{ACC};border-color:{ACC}">{ico("pause", 24, "#fff", 3)}</button>'
           f'<button type="button" class="ib" aria-label="Next story">{ico("next", 18)}</button>'
           f'<a href="#" class="btn" style="margin-left:auto;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap;padding:0 {10 if w < 360 else 16}px">Story view{ico("chev", 16)}</a></div>'
           f'<div class="note" style="margin-top:10px">Pictures, the full story and trivia are in Story view. The map, GPS and narration keep running when you switch.</div></div>')
    if two:
        body = f'<div style="display:flex;gap:{pad}px;padding:0 {pad}px;align-items:flex-start"><div style="flex:0 0 58%">{mapcard}</div><div style="flex:1;min-width:0">{now}</div></div>'
    else:
        body = f'<div style="padding:0 {pad}px;display:flex;flex-direction:column;gap:12px">{mapcard}{now}</div>'
    hdr = header(w) if not (two and h < 500) else ''
    return (f'<div class="lw" style="width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{PAPER}">'
            f'{hdr}{topbar("map", w)}{body}</div>')

# ---------- frames ----------
DV = 'Playing'
FR = [
 ('Main', 'Map view · live GPS, with the Map/Story switch', 'map', {}),
 ('Story_Playing', 'Story view · device voice, pictures follow the narration', 'story', dict(state=DV + ' · part 3 of 8', sub='Device voice · pictures follow the narration')),
 ('Story_Paused', 'Story view · paused (picture holds), simulated drive', 'story', dict(gps='sim', state='Paused · part 3 of 8', sub='Device voice · the picture holds', playing=False, pic='paused')),
 ('Story_Manual', 'Story view · browsing by hand, then Resume following', 'story', dict(pic='manual', state=DV + ' · part 5 of 8', sub='Device voice · you picked picture 3')),
 ('Story_Transcript', 'Story view · full story open (collapsed by default)', 'story', dict(transcript=True, cur=2, state=DV + ' · part 3 of 8', sub='Device voice · the part being read is marked')),
 ('Story_Complete', 'Story view · chapter complete, optional trivia', 'story', dict(pic='still', state='Chapter complete', sub='Next story starts by location', playing=False,
     after=None)),
 ('Story_Recording', 'Story view · recording playing (A1): one held picture, browse by hand', 'story', dict(pic='disabled', plabel='recording', state='Playing recording', sub='Full story · recorded narration', progress=38,
     extra=None)),
 ('Story_Fallback', 'Story view · device voice didn’t start, recording took over', 'story', dict(pic='disabled', plabel='recording', state='Playing recording', sub='Switched from the device voice', progress=4,
     extra=None)),
 ('Story_AudioUnavailable', 'Story view · audio unavailable', 'story', dict(pic='still', state='Audio unavailable', sub='Pictures hold; nothing is timed', playing=False, extra=None)),
 ('Story_OnePicture', 'Story view · a stop with one picture (Indian Wells)', 'story', dict(story=INDIAN, pic='single', state=DV + ' · part 2 of 6', sub='Device voice · Indian Wells')),
 ('Story_NotCleared', 'Story view · picture not cleared for this view', 'story', dict(pic='uncleared', state=DV + ' · part 3 of 8', sub='Device voice · Owens Lake')),
 ('Story_ReduceMotion', 'Story view · Reduce Motion on: pictures still (default)', 'story', dict(pic='still', state=DV + ' · part 5 of 8', sub='Device voice · Owens Lake', extra=None)),
 ('Story_ReduceMotionFollow', 'Story view · Reduce Motion, Follow narration turned on', 'story', dict(pic='rm-on', state=DV + ' · part 5 of 8', sub='Device voice · instant changes', extra=None)),
 ('Story_HidePictures', 'Story view · Hide pictures', 'story', dict(pic='hidden', state=DV + ' · part 3 of 8', sub='Device voice · Owens Lake')),
 ('Story_StaleGPS', 'Story view · last known position (stale GPS)', 'story', dict(gps='stale', state=DV + ' · part 6 of 8', sub='Device voice · next story waits for GPS')),
 ('Story_Manzanar', 'Story view · Manzanar, chapter complete (neutral, unscored)', 'story', dict(story=MANZ, pic='manz', plabel='manz', state='Chapter complete', sub='Remembering Manzanar', playing=False)),
]
def fill_extras(name, f):
    if name == 'Story_Complete':
        qs = ''.join(f'<details style="border-top:1px solid {LINE};padding:10px 0"><summary style="font-weight:700;font-size:15px;min-height:28px">{E(q)}</summary><div class="note" style="margin-top:6px;font-size:14px">{E(a)}</div></details>' for q, a in OWENS['qa'])
        f['after'] = (banner('Chapter complete. The next story starts by itself when you reach it.', 'info')
                      + f'<div class="card" style="margin-top:10px;padding:12px 16px;border-radius:14px"><div style="font-weight:800;font-size:16px">Trivia · optional</div>'
                        f'<div class="note">Two questions about Owens Lake. No timer, no score to keep. If the next story starts, it plays first and the questions wait here.</div>{qs}</div>')
    if name == 'Story_Recording':
        f['extra'] = follow_switch(False, True, 'Pictures follow the narration only with a device voice. This recording has no timing marks, so browse the pictures yourself.')
    if name == 'Story_Fallback':
        f['extra'] = (banner('The device voice didn’t start, so the recording is playing instead. Pictures stopped following and hold where they were.', 'warn')
                      + follow_switch(False, True, 'Following works with a device voice only.'))
    if name == 'Story_AudioUnavailable':
        f['extra'] = banner('Audio unavailable. The recording couldn’t load (it isn’t in the saved offline pack).', 'warn',
                            f'<button type="button" class="btn" style="min-height:40px;flex:0 0 auto">{ico("retry", 16)} Retry</button>')
    if name == 'Story_ReduceMotion':
        f['extra'] = follow_switch(False, False, 'Reduce Motion is on, so pictures stay still. Turn this on to change them with the narration, instantly and without animation.')
    if name == 'Story_ReduceMotionFollow':
        f['extra'] = follow_switch(True, False, 'On: pictures change with the narration, instantly, with no transition, zoom or parallax.')
    if name == 'Story_Manzanar':
        qs = ''.join(f'<details style="border-top:1px solid {LINE};padding:10px 0"><summary style="font-weight:700;font-size:15px;min-height:28px">{E(q)}</summary><div class="note" style="margin-top:6px;font-size:14px">{E(a)}</div></details>' for q, a in MANZ['qa'])
        f['after'] = (banner('Chapter complete. The next story starts by itself when you reach it.', 'info') + f'<div class="card" style="margin-top:10px;padding:12px 16px;border-radius:14px"><div style="font-weight:800;font-size:16px">Learn more · optional</div>'
                      f'<div class="note">Questions to read and reflect on. Not scored, no celebration.</div>{qs}</div>')
    return f

SIZES = [(320, 700), (375, 667), (768, 1024), (844, 390)]
TALL = {'Story_Transcript': 1240, 'Story_Complete': 1180, 'Story_Manzanar': 1060, 'Story_OnePicture': 1000, 'Story_Recording': 960, 'Story_Fallback': 1000,
        'Story_ReduceMotion': 960, 'Story_ReduceMotionFollow': 940, 'Story_AudioUnavailable': 960, 'Story_Playing': 860, 'Story_Manual': 860}

def page_local(markup, title):
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}</style></head><body>{markup}</body></html>'

def page_dc(markup, title, w, h):
    props = json.dumps({"$preview": {"width": w, "height": h}})
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>' + E(title) + '</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>\n'
            + CSS.replace('}', '}\n') + '</style>\n</helmet>\n' + markup + '\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'' + props + '\'>\n'
            'class Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}\n</script>\n</body>\n</html>\n')

def build(name, title, kind, f, w, h):
    f = fill_extras(name, dict(f))
    for k in ('extra', 'after'):
        if f.get(k) is None: f[k] = ''
    markup = (map_screen if kind == 'map' else story_screen)(w, h, f)
    return markup

if __name__ == '__main__':
    import sys
    boards, order, notes = {}, [], {}
    x = 0
    files = []
    # row 1: all frames at 390
    for i, (name, title, kind, f) in enumerate(FR):
        h = TALL.get(name, 844)
        m = build(name, title, kind, f, 390, h)
        open(f'{OUT}/project/{name}.dc.html', 'w').write(page_dc(m, title, 390, h))
        open(f'{LOCAL}/{name}-390.html', 'w').write(page_local(m, title))
        boards[f'{name}.dc.html'] = {"x": (i % 8) * 470, "y": (i // 8) * 1480, "w": 390, "h": h, "title": f'{i + 1:02d} · {title}'}
        order.append(f'{name}.dc.html'); files.append(f'{name}.dc.html')
        for (sw, sh) in SIZES:  # every frame at every size, locally (review images)
            mm = build(name, title, kind, f, sw, max(sh, h if sw < 700 else sh))
            open(f'{LOCAL}/{name}-{sw}.html', 'w').write(page_local(mm, title))
    # row 3: Map view and Story playing at the other sizes, on the canvas
    y = 2 * 1480 + 260; xx = 0
    for name, title, kind, f in [FR[0], FR[1]]:
        for (sw, sh) in SIZES:
            nm = f'{name}_{sw}x{sh}'
            m = build(name, title, kind, f, sw, sh)
            open(f'{OUT}/project/{nm}.dc.html', 'w').write(page_dc(m, f'{title} · {sw}×{sh}', sw, sh))
            boards[f'{nm}.dc.html'] = {"x": xx, "y": y, "w": sw, "h": sh, "title": f'{title} · {sw}×{sh}'}
            order.append(f'{nm}.dc.html'); files.append(f'{nm}.dc.html'); xx += sw + 80
        xx += 160
    notes['t1'] = {"x": 0, "y": -300, "kind": "title1", "text": "1C-0 · Passenger story view (design only)", "maxW": 3700}
    notes['n1'] = {"x": 0, "y": -170, "w": 900, "size": "m", "fill": "teal",
                   "text": "Design only, not the app. Highway 395 tour, Passenger role. Every map position is simulated. Pictures are labelled placeholders: none is on the owner-approved list yet (limited G8). Story text is the app's own (dist/stories.js), split as the player splits it. Driver and Cycling see none of this."}
    notes['t2'] = {"x": 0, "y": 2 * 1480 + 0, "kind": "title1", "text": "Other sizes: 320, 375, 768 and 844×390", "maxW": 3700}
    canvas = {"v": 3, "createdOnFiles": {"v": 1, "at": "2026-12-20T21:50:00Z"}, "title": "Loreway 1C-0 passenger story view mockups",
              "launch": {"view": "canvas"}, "pages": [], "boards": boards, "order": order, "notes": notes, "designSystems": []}
    open(f'{OUT}/project/canvas.json', 'w').write(json.dumps(canvas, indent=1, ensure_ascii=False))
    print(len(files), 'artboards;', 'max dc size', max(os.path.getsize(f'{OUT}/project/{f}') for f in files))
