#!/usr/bin/env python3
"""Checks dist/road395.js against a second, independent source: OpenStreetMap highway lines (OSM contributors, ODbL). The second source is only compared here; none of it is stored or shipped.
Usage: python3 tools/road395/verify.py   (needs internet). Exit 1 = too far off, 2 = nothing to compare with."""
import json, math, os, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
road = json.loads(open(os.path.join(HERE, '..', '..', 'dist', 'road395.js')).read().split('window.ROAD395=')[1].rstrip(';\n'))
M = 111195
# Caltrans moved US-395 to a new road between Olancha and Cartago (all traffic on it since June 11, 2025). The 2026 Census file still has
# the old road, so this stretch is reported and expected; the planner says so. Remove it once the Census file has the new road.
KNOWN = (36.22, 36.32)


def ask(url, data=None):
    req = urllib.request.Request(url, data=data and urllib.parse.urlencode(data).encode(), headers={'User-Agent': 'Loreway-road-check'})
    return json.load(urllib.request.urlopen(req, timeout=180))


def osm(url):
    q = ('[out:json][timeout:120];(way["highway"~"^(motorway|trunk|primary|secondary)$"]["ref"~"(I 5|CA 14|US 395|US 101|I 10|CA 110|I 110|CA 2)(;|$)"]'
         '(33.95,-119.0,37.45,-117.5););out geom;')
    return [[(n['lat'], n['lon']) for n in w.get('geometry', [])] for w in ask(url, {'data': q})['elements']]


def xy(p): return p[1] * math.cos(36 * math.pi / 180) * M, p[0] * M


def main():
    lines = None
    for name, get in (('OpenStreetMap', 'https://overpass-api.de/api/interpreter'), ('OpenStreetMap (mirror)', 'https://overpass.private.coffee/api/interpreter')) * 2:
        try:
            lines = osm(get)
            if sum(map(len, lines)) > 1000: print('compared with', name + ',', len(lines), 'lines'); break
            print(name, 'gave too little to compare with'); lines = None
        except Exception as e: print(name, 'did not answer:', type(e).__name__, str(e)[:200])
    if not lines: sys.exit(2)
    segs, grid = [], {}
    for g in lines:
        g = [xy(p) for p in g]
        for a, b in zip(g, g[1:]):
            k = len(segs); segs.append((a, b))
            for i in range(int(min(a[0], b[0]) // 2000) - 1, int(max(a[0], b[0]) // 2000) + 2):
                for j in range(int(min(a[1], b[1]) // 2000) - 1, int(max(a[1], b[1]) // 2000) + 2): grid.setdefault((i, j), []).append(k)
    def off(p):
        best = 1e9
        for k in grid.get((int(p[0] // 2000), int(p[1] // 2000)), []):
            (ax, ay), (bx, by) = segs[k]; dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy
            u = 0 if not L else max(0, min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / L))
            best = min(best, math.hypot(p[0] - ax - u * dx, p[1] - ay - u * dy))
        return best
    pts, found = [xy(p) for p in road['pts']], []
    for a, b in zip(pts, pts[1:]):                   # a sample at least every 100 m, not only at the corners
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) // 100))
        for i in range(n):
            p = (a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)
            found.append((off(p), p[1] / M, p[0] / M / math.cos(36 * math.pi / 180)))
    s = sorted(d for d, _, _ in found); q = lambda f: round(s[int(f * (len(s) - 1))])
    within = 100 * sum(d <= 100 for d in s) / len(s)
    print(f'{len(s)} samples; median {q(.5)} m, 95% {q(.95)} m, 99% {q(.99)} m, worst {q(1)} m; within 100 m: {within:.2f}%')
    run = None                                       # stretches more than 100 m away, in road order
    for d, lat, lon in found + [(0, 0, 0)]:
        if d > 100: run = (run[0], run[1], lat, lon, max(run[4], d), run[5] + 1) if run else (lat, lon, lat, lon, d, 1)
        elif run: print('  over 100 m: from %.4f,%.4f to %.4f,%.4f, worst %.0f m, %d samples' % run); run = None
    rest = sorted(d for d, lat, _ in found if not KNOWN[0] <= lat <= KNOWN[1]); known = [d for d, lat, _ in found if KNOWN[0] <= lat <= KNOWN[1]]
    ok = 100 * sum(d <= 100 for d in rest) / len(rest)
    print(f'outside the known Olancha stretch: {ok:.2f}% within 100 m, worst {rest[-1]:.0f} m; Olancha stretch: worst {max(known):.0f} m')
    sys.exit(0 if ok >= 99 and rest[-1] <= 500 and max(known) <= 2000 else 1)


if __name__ == '__main__': main()
