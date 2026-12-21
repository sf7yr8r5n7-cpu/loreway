#!/usr/bin/env python3
"""Builds the Highway 395 road line (Los Angeles to Bishop) from U.S. Census TIGER/Line roads. Standard library only.

  python3 tools/road395/build.py ZIP            build from the downloaded file and write dist/road395.js
  python3 tools/road395/build.py ZIP --check    build again and fail if dist/road395.js differs

Source: TIGER/Line Shapefiles, Primary and Secondary Roads, California (U.S. Census Bureau, public domain).
The road is found on the source's own lines (I-5, CA-14, US-395); nothing is drawn by hand. Interchange ramps aren't in this
file, so where two highways don't share a point a straight joint is added; each joint is counted and reported.
"""
import hashlib, heapq, json, math, os, struct, sys, zipfile

URL = 'https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_06_prisecroads.zip'
START, END = (34.0522, -118.2437), (37.3635, -118.3951)  # Los Angeles and Bishop, as in Loreway's own tour
BOX = (33.95, 37.45, -119.0, -117.5)
PREFER = {'I- 5': 1.0, 'State Rte 14': 1.0, 'US Hwy 395': 1.0}   # the road CA-14 / US-395 north; others cost more
OTHER, JOINT, JOINT_MAX_M = 3.0, 6.0, 400
TOLERANCE_M = 25                                                  # simplification: never further than this from the source
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist', 'road395.js')


def metres(a, b):
    r = math.pi / 180
    x = math.sin((b[0] - a[0]) * r / 2) ** 2 + math.cos(a[0] * r) * math.cos(b[0] * r) * math.sin((b[1] - a[1]) * r / 2) ** 2
    return 2 * 6371008.8 * math.asin(math.sqrt(x))


def read(path):
    z = zipfile.ZipFile(path)
    stem = [n for n in z.namelist() if n.endswith('.shp')][0][:-4]
    dbf, shp = z.read(stem + '.dbf'), z.read(stem + '.shp')
    count, head, size = struct.unpack('<IHH', dbf[4:12])
    fields, at, off = {}, 32, 1
    while dbf[at] != 0x0D:
        name, width = dbf[at:at + 11].split(b'\0')[0].decode(), dbf[at + 16]
        fields[name] = (off, width); off += width; at += 32
    names, pos, i = [], 100, 0
    for k in range(count):
        o, w = fields['FULLNAME']; row = head + k * size
        names.append(dbf[row + o:row + o + w].decode('utf-8', 'replace').strip())
    while pos < len(shp):
        length = struct.unpack('>i', shp[pos + 4:pos + 8])[0] * 2
        rec = shp[pos + 8:pos + 8 + length]; pos += 8 + length
        name = names[i]; i += 1
        if struct.unpack('<i', rec[:4])[0] != 3: continue
        x0, y0, x1, y1 = struct.unpack('<4d', rec[4:36])
        if y1 < BOX[0] or y0 > BOX[1] or x1 < BOX[2] or x0 > BOX[3]: continue
        parts, points = struct.unpack('<2i', rec[36:44])
        starts = list(struct.unpack('<%di' % parts, rec[44:44 + 4 * parts])) + [points]
        flat = struct.unpack('<%dd' % (2 * points), rec[44 + 4 * parts:44 + 4 * parts + 16 * points])
        pts = [(round(flat[2 * j + 1], 6), round(flat[2 * j], 6)) for j in range(points)]
        for a, b in zip(starts, starts[1:]): yield name, pts[a:b]


def build(path):
    graph, lines = {}, list(read(path))
    def edge(a, b, cost, name):
        graph.setdefault(a, []).append((b, cost, name)); graph.setdefault(b, []).append((a, cost, name))
    for name, pts in lines:
        k = PREFER.get(name, OTHER)
        for a, b in zip(pts, pts[1:]):
            if a != b: edge(a, b, metres(a, b) * k, name)
    # joints: from the ends of each line to nearby points of other lines
    cell = {}
    for p in graph: cell.setdefault((int(p[0] * 200), int(p[1] * 200)), []).append(p)
    for name, pts in lines:
        for e in (pts[0], pts[-1]):
            cy, cx = int(e[0] * 200), int(e[1] * 200)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    for q in cell.get((cy + dy, cx + dx), []):
                        d = metres(e, q)
                        if 0 < d <= JOINT_MAX_M: edge(e, q, d * JOINT + 50, 'joint')
    near = lambda t: min(sorted(graph), key=lambda p: metres(p, t))
    s, t = near(START), near(END)
    dist, prev, heap = {s: 0}, {}, [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if u == t: break
        if d > dist[u]: continue
        for v, c, name in graph[u]:
            if d + c < dist.get(v, 1e18): dist[v] = d + c; prev[v] = (u, name); heapq.heappush(heap, (d + c, v))
    if t not in dist: sys.exit('no road found')
    way, names = [t], []
    while way[-1] != s: u, n = prev[way[-1]]; names.append(n); way.append(u)
    return way[::-1], names[::-1]


def simplify(pts, tol):
    def off(p, a, b):
        k = math.cos(p[0] * math.pi / 180); m = 111195
        ax, ay, bx, by, px, py = a[1] * k * m, a[0] * m, b[1] * k * m, b[0] * m, p[1] * k * m, p[0] * m
        dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy
        u = 0 if not L else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L))
        return math.hypot(px - ax - u * dx, py - ay - u * dy)
    keep, stack = {0, len(pts) - 1}, [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop(); worst, at = 0, None
        for i in range(a + 1, b):
            d = off(pts[i], pts[a], pts[b])
            if d > worst: worst, at = d, i
        if worst > tol: keep.add(at); stack += [(a, at), (at, b)]
    return [pts[i] for i in sorted(keep)]


def main():
    src = sys.argv[1]; sha = hashlib.sha256(open(src, 'rb').read()).hexdigest()
    way, names = build(src)
    total, by = 0, {}
    for a, b, n in zip(way, way[1:], names): d = metres(a, b); total += d; by[n] = by.get(n, 0) + d
    line = [[round(a, 5), round(b, 5)] for a, b in simplify(way, TOLERANCE_M)]
    meta = {'source': URL, 'sha256': sha, 'licence': 'U.S. Census Bureau TIGER/Line, public domain', 'miles': round(total / 1609.344, 1),
            'roads': {n: round(d / 1609.344, 1) for n, d in sorted(by.items(), key=lambda x: -x[1]) if d > 160},
            'joints': sum(n == 'joint' for n in names), 'jointMetres': round(by.get('joint', 0)), 'tolerance_m': TOLERANCE_M}
    text = ('// Generated by tools/road395/build.py. Do not edit. Road line: U.S. Census Bureau TIGER/Line (public domain).\n'
            'window.ROAD395=' + json.dumps({'meta': meta, 'pts': line}, separators=(',', ':')) + ';\n')
    print(json.dumps(meta, indent=1)); print('points', len(way), '->', len(line))
    if '--check' in sys.argv:
        same = os.path.exists(OUT) and open(OUT).read() == text
        print('dist/road395.js is reproduced exactly' if same else 'dist/road395.js DIFFERS from this build')
        if not same:
            open(OUT, 'w').write(text)
            import base64, gzip; print('BEGIN-ROAD\n' + base64.b64encode(gzip.compress(text.encode(), 9, mtime=0)).decode() + '\nEND-ROAD')
        sys.exit(0 if same else 1)
    open(OUT, 'w').write(text)


if __name__ == '__main__': main()
