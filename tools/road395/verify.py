#!/usr/bin/env python3
"""Checks dist/road395.js against a second, independent source: Caltrans' State Highway Network lines, or OpenStreetMap
(contributors, ODbL) if Caltrans doesn't answer. The second source is only compared here; none of it is stored or shipped.
Usage: python3 tools/road395/verify.py   (needs internet). Exit 1 = too far off, 2 = nothing to compare with."""
import json, math, os, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
road = json.loads(open(os.path.join(HERE, '..', '..', 'dist', 'road395.js')).read().split('window.ROAD395=')[1].rstrip(';\n'))
M = 111195


def ask(url, data=None):
    req = urllib.request.Request(url, data=data and urllib.parse.urlencode(data).encode(), headers={'User-Agent': 'Loreway-road-check'})
    return json.load(urllib.request.urlopen(req, timeout=180))


def caltrans():
    base, out, at = 'https://caltrans-gis.dot.ca.gov/arcgis/rest/services/CHhighway/SHN_Lines/FeatureServer/0/query', [], 0
    while True:
        j = ask(base, {'where': 'Route IN (5,14,395,101,10,110,2)', 'geometry': '-119.0,33.95,-117.5,37.45', 'geometryType': 'esriGeometryEnvelope', 'inSR': 4326,
                       'outSR': 4326, 'outFields': 'Route', 'returnGeometry': 'true', 'resultOffset': at, 'f': 'json'})
        if 'features' not in j: raise ValueError(str(j)[:200])
        out += [[(y, x) for x, y, *_ in p] for f in j['features'] for p in f['geometry']['paths']]; at += len(j['features'])
        if not j.get('exceededTransferLimit') or not j['features']: return out


def osm():
    q = ('[out:json][timeout:120];(way["highway"~"^(motorway|trunk|primary|secondary)$"]["ref"~"(I 5|CA 14|US 395|US 101|I 10|CA 110|I 110|CA 2)(;|$)"]'
         '(33.95,-119.0,37.45,-117.5););out geom;')
    return [[(n['lat'], n['lon']) for n in w.get('geometry', [])] for w in ask('https://overpass-api.de/api/interpreter', {'data': q})['elements']]


def xy(p): return p[1] * math.cos(36 * math.pi / 180) * M, p[0] * M


def main():
    lines = None
    for name, get in (('Caltrans State Highway Network', caltrans), ('OpenStreetMap', osm)):
        try:
            lines = get()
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
    for d, lat, lon in sorted(found, reverse=True)[:8]: print(f'  {d:7.0f} m at {lat:.4f},{lon:.4f}')
    sys.exit(0 if within >= 98 else 1)


if __name__ == '__main__': main()
