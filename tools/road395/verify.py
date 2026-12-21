#!/usr/bin/env python3
"""Checks dist/road395.js against a second, independent source: OpenStreetMap highway lines (I 5, CA 14, US 395; OSM contributors,
ODbL). OSM data is only compared here; none of it is stored or shipped. Usage: verify.py osm.json"""
import json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
road = json.loads(open(os.path.join(HERE, '..', '..', 'dist', 'road395.js')).read().split('window.ROAD395=')[1].rstrip(';\n'))
M, segs, grid = 111195, [], {}
def xy(p): return p[1] * math.cos(36 * math.pi / 180) * M, p[0] * M
for w in json.load(open(sys.argv[1]))['elements']:
    g = [xy((n['lat'], n['lon'])) for n in w.get('geometry', [])]
    for a, b in zip(g, g[1:]):
        k = len(segs); segs.append((a, b))
        for i in range(int(min(a[0], b[0]) // 2000) - 1, int(max(a[0], b[0]) // 2000) + 2):
            for j in range(int(min(a[1], b[1]) // 2000) - 1, int(max(a[1], b[1]) // 2000) + 2): grid.setdefault((i, j), []).append(k)
if len(segs) < 1000: sys.exit('OpenStreetMap answer is too small to compare with')
def off(p):
    best = 1e9
    for k in grid.get((int(p[0] // 2000), int(p[1] // 2000)), []):
        (ax, ay), (bx, by) = segs[k]; dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy
        u = 0 if not L else max(0, min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / L))
        best = min(best, math.hypot(p[0] - ax - u * dx, p[1] - ay - u * dy))
    return best
pts, out, worst = [xy(p) for p in road['pts']], [], []
for a, b in zip(pts, pts[1:]):                       # a sample at least every 100 m, not only at the corners
    n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) // 100))
    for i in range(n):
        p = (a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); out.append(off(p)); worst.append((out[-1], p[1] / M, p[0] / M / math.cos(36 * math.pi / 180)))
s = sorted(out); q = lambda f: round(s[int(f * (len(s) - 1))])
within = 100 * sum(d <= 100 for d in s) / len(s)
print(f'{len(s)} samples; median {q(.5)} m, 95% {q(.95)} m, 99% {q(.99)} m, worst {q(1)} m; within 100 m: {within:.2f}%')
for d, lat, lon in sorted(worst, reverse=True)[:8]: print(f'  {d:7.0f} m at {lat:.4f},{lon:.4f}')
sys.exit(0 if within >= 98 else 1)
