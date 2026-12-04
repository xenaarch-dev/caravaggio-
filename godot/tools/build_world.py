#!/usr/bin/env python3
"""Builds the South Beach (Miami Beach) world for the Godot port from OpenStreetMap data.

Input : godot/data/south_beach_osm.json   (Overpass extract, local metres: x east, z south)
Output: godot/assets/world/south_beach.glb  (chunked meshes: terrain, roads, sidewalks, curbs,
                                             markings, plazas, buildings, piers, pools, bridges)
        godot/assets/world/ground_mask.png  (R grass, G sand, B concrete, A asphalt; 1 px = 2 m)
        godot/data/world.json               (buildings, POIs with invented names, road graph,
                                             trees, lamps, signals, spawn points, bounds)
Map data (c) OpenStreetMap contributors, ODbL 1.0. Business names are replaced with invented ones.
"""
import json, math, random, struct, sys, os, hashlib
from collections import defaultdict
import numpy as np
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, MultiLineString, box
from shapely.ops import unary_union, linemerge
from shapely import affinity
from shapely.validation import make_valid
import mapbox_earcut as earcut
from scipy import ndimage
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'data', 'south_beach_osm.json')
OUT_GLB = os.path.join(ROOT, 'assets', 'world', 'south_beach.glb')
OUT_MASK = os.path.join(ROOT, 'assets', 'world', 'ground_mask.png')
OUT_JSON = os.path.join(ROOT, 'data', 'world.json')
random.seed(7)

WATER_Y = -0.6        # sea level
ROAD_Y = 0.03
WALK_Y = 0.16         # sidewalk / plaza top
CHUNK = 250.0
RES = 2.0             # mask / height raster resolution (m per px)

D = json.load(open(SRC))

def dec(a):
    pts, x, z = [], 0, 0
    for i in range(0, len(a), 2):
        x += a[i]; z += a[i + 1]; pts.append((float(x), float(z)))
    return pts

def fixpoly(g):
    if g.is_empty: return g
    if not g.is_valid: g = make_valid(g)
    if g.geom_type == 'GeometryCollection':
        g = unary_union([p for p in g.geoms if p.geom_type in ('Polygon', 'MultiPolygon')])
    return g

def polys(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    if g.geom_type in ('MultiPolygon', 'GeometryCollection'): return [p for p in g.geoms if p.geom_type == 'Polygon']
    return []

# ---------------------------------------------------------------- roads
ROAD_W = {'trunk': 13.0, 'trunk_link': 7.0, 'primary': 12.0, 'primary_link': 7.0, 'secondary': 11.0, 'secondary_link': 7,
          'tertiary': 10.0, 'residential': 8.5, 'unclassified': 8.0, 'living_street': 6.5, 'service': 5.0, 'pedestrian': 8.0}
TRAFFIC = {'trunk', 'trunk_link', 'primary', 'primary_link', 'secondary', 'secondary_link', 'tertiary', 'residential', 'unclassified', 'living_street'}
roads = []
for pts, m in D['r']:
    p = dec(pts)
    if len(p) < 2: continue
    h = m['h']
    if h not in ROAD_W: continue
    w = ROAD_W[h]
    if m.get('l'):
        lanes = m['l']; w = max(5.0, lanes * 3.3 + (1.0 if m.get('o') else 1.6))
    roads.append({'line': LineString(p), 'w': w, 'h': h, 'name': m.get('n', ''), 'oneway': bool(m.get('o')), 'bridge': bool(m.get('b')),
                  'lanes': m.get('l', 0)})
print('roads', len(roads))

bridge_roads = [r for r in roads if r['bridge']]
ground_roads = [r for r in roads if not r['bridge']]
car_roads = [r for r in ground_roads if r['h'] != 'pedestrian']
ped_streets = [r for r in ground_roads if r['h'] == 'pedestrian']
road_area = fixpoly(unary_union([r['line'].buffer(r['w'] / 2, cap_style=2, join_style=1, resolution=4) for r in car_roads]))
# round off the flat caps at junctions by also adding small discs at all endpoints
ends = []
for r in car_roads:
    c = list(r['line'].coords)
    for e in (c[0], c[-1]): ends.append(Point(e).buffer(r['w'] / 2, resolution=6))
road_area = fixpoly(unary_union([road_area] + ends)).simplify(0.15)
plaza_area = fixpoly(unary_union([r['line'].buffer(r['w'] / 2, cap_style=2, join_style=1) for r in ped_streets])) if ped_streets else Polygon()
plaza_area = fixpoly(plaza_area.difference(road_area))
print('road area m2', int(road_area.area))

# ---------------------------------------------------------------- buildings
bpolys = []
for pts, m in D['b']:
    p = dec(pts)
    if len(p) < 3: continue
    try:
        g = fixpoly(Polygon(p))
    except Exception:
        continue
    for q in polys(g):
        if q.area < 14: continue
        bpolys.append((q, m))
print('buildings', len(bpolys))

# drop building parts fully inside a larger building with the same height signature (duplicates)
bpolys.sort(key=lambda t: -t[0].area)

# ---------------------------------------------------------------- areas
areas = []
for pts, m in D['a']:
    p = dec(pts)
    closed = m.get('c', 0) and len(p) >= 3
    areas.append((p, m, closed))

def area_kind(m):
    n, l, lu, a, mm = m.get('natural'), m.get('leisure'), m.get('lu'), m.get('amenity'), m.get('man_made')
    if n in ('water',): return 'water'
    if n == 'coastline': return 'coast'
    if n in ('beach', 'sand'): return 'sand'
    if l == 'swimming_pool': return 'pool'
    if mm == 'pier': return 'pier'
    if a == 'parking': return 'asphalt'
    if l in ('park', 'garden', 'dog_park', 'golf_course') or lu in ('grass', 'recreation_ground', 'village_green') or n in ('heath', 'scrub', 'grassland', 'wood', 'tree_row'): return 'grass'
    if l == 'pitch': return 'pitch'
    if l in ('playground', 'fitness_station'): return 'sand'
    if l in ('court_area', 'sports_centre', 'marina'): return 'concrete'
    if lu in ('residential', 'commercial', 'retail', 'military', 'religious', 'construction') or a in ('school',): return 'land'
    return 'land'

kinds = defaultdict(list)
for p, m, closed in areas:
    k = area_kind(m)
    if closed:
        try:
            g = fixpoly(Polygon(p))
        except Exception:
            continue
        kinds[k].append(g)
    elif k == 'pier' and len(p) >= 2:
        kinds['pier'].append(LineString(p).buffer(1.6, cap_style=2))
    elif k == 'coast':
        kinds['coastline'].append(LineString(p))

# ---------------------------------------------------------------- rasters: land mask, heights, ground mask
xs = [c[0] for r in roads for c in r['line'].coords] + [c[0] for q, _ in bpolys for c in q.exterior.coords]
zs = [c[1] for r in roads for c in r['line'].coords] + [c[1] for q, _ in bpolys for c in q.exterior.coords]
MINX, MAXX = math.floor(min(xs) / 50) * 50 - 250, math.ceil(max(xs) / 50) * 50 + 450
MINZ, MAXZ = math.floor(min(zs) / 50) * 50 - 200, math.ceil(max(zs) / 50) * 50 + 200
W = int((MAXX - MINX) / RES); H = int((MAXZ - MINZ) / RES)
print('bounds', MINX, MAXX, MINZ, MAXZ, 'raster', W, H)

def to_px(pts):
    return [((x - MINX) / RES, (z - MINZ) / RES) for x, z in pts]

def raster(geoms, fill=1):
    im = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(im)
    for g in geoms:
        for q in polys(g):
            dr.polygon(to_px(q.exterior.coords), fill=fill)
            for hole in q.interiors: dr.polygon(to_px(hole.coords), fill=0)
    return np.array(im) > 0

land_src = kinds['land'] + kinds['grass'] + kinds['sand'] + kinds['pitch'] + kinds['concrete'] + kinds['asphalt'] + [q for q, _ in bpolys] + [road_area, plaza_area]
land = raster(land_src)
land = ndimage.binary_closing(land, structure=np.ones((5, 5)), iterations=3)
land = ndimage.binary_fill_holes(land)
# remove water bodies explicitly mapped inside land
water_in = raster([g for g in kinds['water'] if g.area > 400])
land &= ~water_in
# keep only the big landmass + islands bigger than 2000 m2
lab, n = ndimage.label(land)
sizes = ndimage.sum(land, lab, range(1, n + 1))
keep = np.zeros(n + 1, bool); keep[1:] = sizes * RES * RES > 2000
land = keep[lab]
dist_water = ndimage.distance_transform_edt(land) * RES          # metres from shore (on land)
dist_land = ndimage.distance_transform_edt(~land) * RES          # metres from shore (in water)
sand = raster(kinds['sand'])
# beach: sand polygons plus the strip of land nearest the Atlantic east of Ocean Drive
height = np.zeros((H, W), np.float32)
beachish = sand | ((dist_water < 18) & land)
height[land] = 0.0
bh = np.clip(dist_water / 70.0, 0, 1) * 0.65 - 0.55             # beach slopes into the sea
height[land & beachish] = np.minimum(0.0, bh[land & beachish])
height[~land] = np.maximum(-7.0, WATER_Y - 0.35 - dist_land[~land] * 0.07)
height = ndimage.gaussian_filter(height, 1.2)
height[land & ~beachish] = 0.0

grass = raster(kinds['grass'] + kinds['pitch'])
concrete = raster(kinds['concrete'] + [plaza_area])
asphalt = raster(kinds['asphalt'])
mask = np.zeros((H, W, 4), np.uint8)
lots = land & ~beachish
mask[..., 0] = np.where(grass, 255, np.where(lots, 150, 0))
mask[..., 1] = np.where(beachish | sand, 255, 0)
mask[..., 2] = np.where(concrete, 255, 0)
mask[..., 3] = np.where(asphalt, 255, 0)
for c in range(4): mask[..., c] = ndimage.uniform_filter(mask[..., c], 3)
os.makedirs(os.path.dirname(OUT_MASK), exist_ok=True)
Image.fromarray(mask, 'RGBA').save(OUT_MASK, optimize=True)

def height_at(x, z):
    fx = (x - MINX) / RES; fz = (z - MINZ) / RES
    ix = min(max(int(fx), 0), W - 2); iz = min(max(int(fz), 0), H - 2)
    tx = min(max(fx - ix, 0), 1); tz = min(max(fz - iz, 0), 1)
    a = height[iz, ix] * (1 - tx) + height[iz, ix + 1] * tx
    b = height[iz + 1, ix] * (1 - tx) + height[iz + 1, ix + 1] * tx
    return float(a * (1 - tz) + b * tz)

def is_land(x, z):
    ix = int((x - MINX) / RES); iz = int((z - MINZ) / RES)
    return 0 <= ix < W and 0 <= iz < H and bool(land[iz, ix])

# ---------------------------------------------------------------- mesh builder
class Mesh:
    def __init__(s, mat):
        s.mat = mat; s.p = []; s.n = []; s.uv = []; s.uv2 = []; s.col = []; s.idx = []
    def vert(s, p, n, uv, uv2=(0, 0), col=(255, 255, 255, 255)):
        s.p.append(p); s.n.append(n); s.uv.append(uv); s.uv2.append(uv2); s.col.append(col); return len(s.p) - 1
    def tri(s, a, b, c): s.idx += [a, b, c]
    def empty(s): return not s.idx

chunks = defaultdict(dict)   # (cx, cz) -> mat -> Mesh

def chunk_of(x, z): return (int(math.floor((x - MINX) / CHUNK)), int(math.floor((z - MINZ) / CHUNK)))

def M(key, mat):
    d = chunks[key]
    if mat not in d: d[mat] = Mesh(mat)
    return d[mat]

def add_flat_polygon(poly, y, mat, uvscale=1.0, up=True, col=(255, 255, 255, 255), uv2=(0, 0), yfun=None):
    """Triangulate a shapely polygon (with holes) and add it facing up at height y (or yfun(x,z))."""
    for q in polys(poly):
        if q.area < 0.05: continue
        q = q.buffer(0)
        for qq in polys(q):
            rings = [list(qq.exterior.coords)[:-1]] + [list(h.coords)[:-1] for h in qq.interiors]
            rings = [r for r in rings if len(r) >= 3]
            if not rings: continue
            verts = np.array([pt for r in rings for pt in r], np.float64)
            ends = np.cumsum([len(r) for r in rings]).astype(np.uint32)
            try:
                tris = earcut.triangulate_float64(verts, ends)
            except Exception:
                continue
            if len(tris) == 0: continue
            cx, cz = qq.representative_point().coords[0]
            mesh = M(chunk_of(cx, cz), mat)
            base = len(mesh.p)
            for (x, z) in verts:
                yy = yfun(x, z) if yfun else y
                mesh.vert((x, yy, z), (0, 1, 0), (x * uvscale, z * uvscale), uv2, col)
            for i in range(0, len(tris), 3):
                a, b, c = int(tris[i]) + base, int(tris[i + 1]) + base, int(tris[i + 2]) + base
                # glTF CCW front faces: (b-a)x(c-a) has y = -cross2d, so cross2d < 0 faces up
                ax, az = mesh.p[a][0], mesh.p[a][2]; bx, bz = mesh.p[b][0], mesh.p[b][2]; cx2, cz2 = mesh.p[c][0], mesh.p[c][2]
                cross = (bx - ax) * (cz2 - az) - (bz - az) * (cx2 - ax)
                if (cross < 0) == up: mesh.tri(a, b, c)
                else: mesh.tri(a, c, b)

def add_wall_ring(coords, y0, y1, mat, outward=True, col=(255, 255, 255, 255), uv2=(0, 0), key=None, ufac=1.0):
    """Vertical faces along a closed ring. outward=True: normals point to the ring's outside."""
    c = list(coords)
    if c[0] != c[-1]: c.append(c[0])
    ring = LineString(c)
    # orientation: shapely signed area via LinearRing
    from shapely.geometry import LinearRing
    ccw = LinearRing(c).is_ccw   # ccw in x/z plane with z south == clockwise seen from above
    if key is None:
        cx, cz = Polygon(c).representative_point().coords[0] if len(c) > 3 else c[0]
        key = chunk_of(cx, cz)
    mesh = M(key, mat)
    u = 0.0
    for i in range(len(c) - 1):
        (x0, z0), (x1, z1) = c[i], c[i + 1]
        L = math.hypot(x1 - x0, z1 - z0)
        if L < 1e-4: continue
        dx, dz = (x1 - x0) / L, (z1 - z0) / L
        # right-hand normal (dz, -dx); for a ccw ring (in x,z) the outside is on the right? compute explicitly
        nx, nz = dz, -dx
        if not ccw: nx, nz = -nx, -nz
        if not outward: nx, nz = -nx, -nz
        yb0 = y0(x0, z0) if callable(y0) else y0
        yb1 = y0(x1, z1) if callable(y0) else y0
        a = mesh.vert((x0, yb0, z0), (nx, 0, nz), (u * ufac, yb0), uv2, col)
        b = mesh.vert((x1, yb1, z1), (nx, 0, nz), ((u + L) * ufac, yb1), uv2, col)
        yt0 = y1(x0, z0) if callable(y1) else y1
        yt1 = y1(x1, z1) if callable(y1) else y1
        cc = mesh.vert((x1, yt1, z1), (nx, 0, nz), ((u + L) * ufac, yt1), uv2, col)
        d = mesh.vert((x0, yt0, z0), (nx, 0, nz), (u * ufac, yt0), uv2, col)
        # glTF front faces are counter-clockwise: tri (a,b,c) has normal (b-a)x(c-a) = left of the edge (-ez, 0, ex)
        if (-dz) * nx + dx * nz > 0:
            mesh.tri(a, b, cc); mesh.tri(a, cc, d)
        else:
            mesh.tri(a, cc, b); mesh.tri(a, d, cc)
        u += L

# ---------------------------------------------------------------- terrain grid
TS = 8.0
gx = np.arange(MINX, MAXX + 0.1, TS); gz = np.arange(MINZ, MAXZ + 0.1, TS)
GXX, GZZ = np.meshgrid((gx - MINX) / RES, (gz - MINZ) / RES)
HY = ndimage.map_coordinates(height, [GZZ, GXX], order=1, mode='nearest').astype(np.float32)
for j in range(len(gz) - 1):
    for i in range(len(gx) - 1):
        h4 = (HY[j, i], HY[j, i + 1], HY[j + 1, i + 1], HY[j + 1, i])
        if max(h4) < -3.5: continue   # deep water: the ocean plane covers it
        key = chunk_of(gx[i] + TS / 2, gz[j] + TS / 2)
        mesh = M(key, 'terrain')
        vs = []
        for (xx, zz, yy) in ((gx[i], gz[j], h4[0]), (gx[i + 1], gz[j], h4[1]), (gx[i + 1], gz[j + 1], h4[2]), (gx[i], gz[j + 1], h4[3])):
            # normal from height gradient
            ii = min(int(round((xx - MINX) / TS)), len(gx) - 2); jj = min(int(round((zz - MINZ) / TS)), len(gz) - 2)
            dhx = (HY[jj, min(ii + 1, len(gx) - 1)] - HY[jj, max(ii - 1, 0)]) / (2 * TS)
            dhz = (HY[min(jj + 1, len(gz) - 1), ii] - HY[max(jj - 1, 0), ii]) / (2 * TS)
            nl = math.sqrt(dhx * dhx + 1 + dhz * dhz)
            vs.append(mesh.vert((float(xx), float(yy), float(zz)), (-dhx / nl, 1 / nl, -dhz / nl), (float(xx), float(zz))))
        a, b, c, d = vs
        # quad a(x0,z0) b(x1,z0) c(x1,z1) d(x0,z1); glTF CCW front faces pointing +y
        mesh.tri(a, c, b); mesh.tri(a, d, c)
print('terrain done')

# ---------------------------------------------------------------- roads, sidewalks, curbs, plazas
SIDEWALK = 3.2
add_flat_polygon(road_area, ROAD_Y, 'road', uvscale=1.0)
blds_union = unary_union([q for q, _ in bpolys])
walk_area = fixpoly(road_area.buffer(SIDEWALK, join_style=2).difference(road_area).difference(blds_union))
walk_area = fixpoly(unary_union([walk_area, plaza_area]))
# keep sidewalks on land only
landpoly = unary_union([g for g in land_src if g.area > 0]).buffer(4)
walk_area = fixpoly(walk_area.intersection(landpoly)).simplify(0.1)
add_flat_polygon(walk_area, WALK_Y, 'sidewalk', uvscale=1.0)
for q in polys(walk_area):
    for ring in [q.exterior] + list(q.interiors):
        add_wall_ring(ring.coords, -0.2, WALK_Y, 'curb', outward=(ring is q.exterior))
print('road/sidewalk area', int(road_area.area), int(walk_area.area))

# ---------------------------------------------------------------- road graph + intersections + markings
def snap(p): return (round(p[0] * 2) / 2, round(p[1] * 2) / 2)
noded = unary_union([r['line'] for r in car_roads])
segs = list(noded.geoms) if noded.geom_type == 'MultiLineString' else [noded]
# attribute each noded segment back to its source road via the midpoint
from shapely.strtree import STRtree
src_lines = [r['line'] for r in car_roads]
tree = STRtree(src_lines)
deg = defaultdict(int)
for s in segs:
    c = list(s.coords); deg[snap(c[0])] += 1; deg[snap(c[-1])] += 1
inters = [p for p, d in deg.items() if d >= 3]
nodes = {}
def nid(p):
    p = snap(p)
    if p not in nodes: nodes[p] = len(nodes)
    return nodes[p]
edges = []
for s in segs:
    mid = s.interpolate(0.5, normalized=True)
    cand = tree.query(mid.buffer(0.6))
    best = min(cand, key=lambda i: src_lines[i].distance(mid)) if len(cand) else None
    r = car_roads[best] if best is not None else None
    if r is None: continue
    c = [snap(p) for p in s.coords]
    # keep orientation of oneway roads: project ends onto source line
    if r['oneway']:
        if r['line'].project(Point(c[0])) > r['line'].project(Point(c[-1])): c = c[::-1]
    edges.append({'a': nid(c[0]), 'b': nid(c[-1]), 'pts': [[round(x, 1), round(z, 1)] for x, z in c], 'w': round(r['w'], 1),
                  'h': r['h'], 'n': r['name'], 'o': 1 if r['oneway'] else 0, 'l': r['lanes'] or (2 if r['oneway'] else 2),
                  'tr': 1 if r['h'] in TRAFFIC else 0})
node_list = [[x, z] for (x, z), i in sorted(nodes.items(), key=lambda t: t[1])]
print('graph nodes', len(node_list), 'edges', len(edges), 'intersections', len(inters))

# intersection zones: radius from the widest road meeting there
iz_r = {}
for e in edges:
    for k in ('a', 'b'):
        p = tuple(node_list[e[k]])
        if deg.get(p, 0) >= 3: iz_r[p] = max(iz_r.get(p, 0), e['w'] / 2 + 1.0)
izones = unary_union([Point(p).buffer(r) for p, r in iz_r.items()]) if iz_r else Polygon()

def strip(line, width, y, mat, dash=None, offset=0.0):
    if offset:
        try: line = line.parallel_offset(abs(offset), 'left' if offset > 0 else 'right', join_style=2)
        except Exception: return
        if line.is_empty: return
    pieces = [line]
    if dash:
        on, off = dash; L = line.length; pieces = []; t = 0.0
        while t < L:
            a = line.interpolate(t); b = line.interpolate(min(L, t + on))
            seg = LineString([a, b]) if a.distance(b) > 0.05 else None
            if seg: pieces.append(seg)
            t += on + off
    for pc in pieces:
        g = pc.buffer(width / 2, cap_style=2, join_style=2)
        add_flat_polygon(g, y, mat, uvscale=1.0)

MARK_Y = ROAD_Y + 0.012
crosswalks = []
for r in car_roads:
    if r['h'] not in TRAFFIC: continue
    ln = r['line'].difference(izones.buffer(2.2)) if not izones.is_empty else r['line']
    lines = [ln] if ln.geom_type == 'LineString' else list(getattr(ln, 'geoms', []))
    for l in lines:
        if l.length < 4: continue
        if r['oneway']:
            nl = max(1, int(r['lanes'] or round((r['w'] - 1) / 3.3)))
            lw = (r['w'] - 1.0) / nl
            for k in range(1, nl):
                strip(l, 0.13, MARK_Y, 'mark_white', dash=(3.0, 6.0), offset=-r['w'] / 2 + 0.5 + lw * k)
        else:
            if r['h'] in ('trunk', 'primary', 'secondary'):
                strip(l, 0.11, MARK_Y, 'mark_yellow', offset=0.14); strip(l, 0.11, MARK_Y, 'mark_yellow', offset=-0.14)
            elif r['h'] in ('tertiary', 'residential', 'unclassified'):
                strip(l, 0.12, MARK_Y, 'mark_yellow', dash=(3.0, 6.0))
        if r['h'] in ('trunk', 'primary', 'secondary', 'tertiary'):
            strip(l, 0.12, MARK_Y, 'mark_white', offset=r['w'] / 2 - 0.45); strip(l, 0.12, MARK_Y, 'mark_white', offset=-r['w'] / 2 + 0.45)
# crosswalks + stop lines where each traffic edge leaves an intersection zone
signals = []
for p, rad in iz_r.items():
    legs = [e for e in edges if (tuple(node_list[e['a']]) == p or tuple(node_list[e['b']]) == p) and e['tr']]
    major = sum(1 for e in legs if e['h'] in ('trunk', 'primary', 'secondary', 'tertiary'))
    if major >= 2: signals.append([round(p[0], 1), round(p[1], 1)])
    for e in legs:
        pts = e['pts'] if tuple(node_list[e['a']]) == p else e['pts'][::-1]
        ln = LineString(pts)
        d = rad + 1.8
        if ln.length < d + 2: continue
        c = ln.interpolate(d); c2 = ln.interpolate(d + 0.5)
        dx, dz = c2.x - c.x, c2.y - c.y; L = math.hypot(dx, dz) or 1
        dx, dz = dx / L, dz / L; px, pz = -dz, dx
        half = e['w'] / 2 - 0.3
        # zebra: stripes 0.5 wide every 1.1 m, 3 m long along the road
        k = -half
        while k < half:
            a = (c.x + px * k, c.y + pz * k); b = (c.x + px * (k + 0.5), c.y + pz * (k + 0.5))
            q = Polygon([(a[0] - dx * 1.5, a[1] - dz * 1.5), (b[0] - dx * 1.5, b[1] - dz * 1.5), (b[0] + dx * 1.5, b[1] + dz * 1.5), (a[0] + dx * 1.5, a[1] + dz * 1.5)])
            add_flat_polygon(q, MARK_Y + 0.002, 'mark_white')
            k += 1.1
        crosswalks.append([round(c.x, 1), round(c.y, 1), round(math.atan2(dx, dz), 3), round(e['w'], 1)])
print('crosswalks', len(crosswalks), 'signals', len(signals))

# ---------------------------------------------------------------- bridges (MacArthur Causeway approach)
bridge_info = []
for r in bridge_roads:
    ln = r['line']; L = ln.length
    if L < 5: continue
    def by(x, z, ln=ln, L=L):
        t = ln.project(Point(x, z)) / L
        return ROAD_Y + 5.5 * math.sin(math.pi * min(max(t, 0), 1)) ** 0.6
    deck = ln.buffer(r['w'] / 2 + 0.6, cap_style=2)
    add_flat_polygon(deck, 0, 'road', yfun=by)
    for q in polys(deck):
        add_wall_ring(q.exterior.coords, lambda x, z, by=by: by(x, z) - 1.4, lambda x, z, by=by: by(x, z) + 0.9, 'concrete_side')
    bridge_info.append({'pts': [[round(x, 1), round(z, 1)] for x, z in ln.coords], 'w': r['w']})

# ---------------------------------------------------------------- piers, pools
for g in kinds['pier']:
    for q in polys(fixpoly(g)):
        add_flat_polygon(q, 0.9, 'pier', uvscale=1.0)
        add_wall_ring(q.exterior.coords, WATER_Y - 1.0, 0.9, 'pier_side', outward=True)
for g in kinds['pool']:
    for q in polys(fixpoly(g)):
        if q.area > 4000: continue
        inner = q.buffer(-0.5)
        add_flat_polygon(q.difference(inner) if not inner.is_empty else q, 0.08, 'pool_deck')
        if not inner.is_empty: add_flat_polygon(inner, 0.02, 'pool_water')

# ---------------------------------------------------------------- invented names
HOTEL_A = ['Coral', 'Marisol', 'Palmetto', 'Seaglass', 'Belvedere', 'Flamingo', 'Tropicana', 'Starlight', 'Moonfish', 'Azure', 'Pelican', 'Breakers', 'Mango', 'Hibiscus', 'Lido', 'Riviera', 'Casablanca', 'Neptune', 'Solana', 'Vesper', 'Cabana', 'Sunray', 'Dorado', 'Ondine', 'Paloma', 'Gardenia', 'Delmar', 'Bayview', 'Crescent', 'Monarch']
HOTEL_B = ['Hotel', 'House', 'Arms', 'Suites', 'Inn', 'Royale', 'Grand', 'Club', 'Towers', 'Court', 'Plaza', 'Lodge']
FOOD_A = ['Abuela', 'Little Havana', 'Salt & Lime', 'Tres Palmas', 'Blue Marlin', 'La Brisa', 'Sol y Sombra', 'Café Neon', 'Mojo', 'Guava Tree', 'Ocean Grill', 'Papi', 'Coquito', 'El Faro', 'Marea', 'Yuca', 'Sobremesa', 'Calle 8', 'Pastelito', 'Malecón', 'Picadillo', 'Cortadito', 'Cielo', 'Bahía', 'Plátano']
SHOP_A = ['Palm & Pearl', 'Deco Threads', 'Sunset Supply', 'Lincoln Lane', 'Salt Wear', 'Biscayne Boutique', 'Neon Jungle', 'Tide Shop', 'Pastel Market', 'Coastline Co.', 'Sandbar Goods', 'Atlantic Outfitters', 'Ritmo', 'Flamenco', 'Bodega 305']
BANKS = ['Solana National Bank', 'Coral Trust', 'Biscayne Savings', 'Atlantic Federal', 'Palmetto Credit Union', 'Bayfront Bank']
def h_int(s): return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)
used = set()
def invent(kind, seed):
    rnd = random.Random(h_int(seed))
    for _ in range(20):
        if kind == 'hotel': n = f"{rnd.choice(HOTEL_A)} {rnd.choice(HOTEL_B)}" if rnd.random() < 0.6 else f"The {rnd.choice(HOTEL_A)}"
        elif kind in ('restaurant', 'cafe', 'fast_food', 'bar', 'ice_cream', 'bakery', 'pub', 'nightclub'): n = rnd.choice(FOOD_A) + {'cafe': ' Café', 'bar': ' Bar', 'ice_cream': ' Helados', 'bakery': ' Panadería', 'fast_food': ' Express', 'nightclub': ' Club'}.get(kind, '')
        elif kind == 'bank': n = rnd.choice(BANKS)
        else: n = rnd.choice(SHOP_A)
        if n not in used or kind == 'bank': used.add(n); return n
    return n

# ---------------------------------------------------------------- POIs
pois = []
for x, z, name, kind, cuisine in D['p']:
    if kind in ('waste_basket', 'bicycle_parking', 'recycling', 'vending_machine', 'parking_entrance', 'bench', 'drinking_water', 'charging_station', 'atm', 'telephone', 'post_box'):
        if kind == 'bench': pois.append({'x': x, 'z': z, 'k': 'bench', 'n': ''})
        continue
    real = name or ''
    n = invent('hotel' if kind == 'hotel' else kind, real + kind + str(x)) if real else ''
    pois.append({'x': x, 'z': z, 'k': kind, 'n': n, 'cu': cuisine})
print('pois', len(pois))

# ---------------------------------------------------------------- buildings: meshes + metadata
# Miami Beach architecture. Styles (index packed into UV2 for the facade shader):
#   0 Art Deco apartment   1 Art Deco hotel (fin + neon)   2 glass condo tower   3 parking garage
#   4 commercial storefront 5 Mediterranean house (hip tile roof)   6 Streamline Moderne (rounded corners)
#   7 Mediterranean Revival apartment/shops   8 MiMo slab with balcony bands   9 church
COMMERCIAL_STREETS = ('Washington Avenue', 'Lincoln Road', 'Collins Avenue', 'Ocean Drive', 'Española Way', '5th Street', 'Alton Road', 'Lenox Avenue', 'Espanola Way')
DECO_STREETS = ('Ocean Drive', 'Collins Avenue', 'Washington Avenue')
street_lines = [r for r in roads if r['name'] in COMMERCIAL_STREETS]
st_tree = STRtree([r['line'] for r in street_lines]) if street_lines else None
poi_pts = [(Point(p['x'], p['z']), p) for p in pois if p['k'] not in ('bench',)]
poi_tree = STRtree([pp for pp, _ in poi_pts])
all_road_tree = STRtree([r['line'] for r in roads])
road_near = road_area.buffer(SIDEWALK + 2.5)
DECO_PAL = list(range(0, 16)); MED_PAL = list(range(16, 22)); MODERN_PAL = [6, 14, 15, 22, 23, 4]
buildings = []
GEO_STATS = defaultdict(int)

def quad(mesh, p0, p1, p2, p3, n, uv2, uvs=None):
    """Add a quad p0-p1-p2-p3 whose front face points along normal n (glTF CCW)."""
    uvs = uvs or [(0, 0), (1, 0), (1, 1), (0, 1)]
    ids = [mesh.vert(tuple(p), tuple(n), uvs[k], uv2) for k, p in enumerate((p0, p1, p2, p3))]
    e1 = np.subtract(p1, p0); e2 = np.subtract(p2, p0)
    if np.dot(np.cross(e1, e2), n) >= 0: mesh.tri(ids[0], ids[1], ids[2]); mesh.tri(ids[0], ids[2], ids[3])
    else: mesh.tri(ids[0], ids[2], ids[1]); mesh.tri(ids[0], ids[3], ids[2])

def box(mesh, center, half, yaw, uv2, top=True, bottom=True):
    """Oriented box: center (x,y,z), half extents (hx along edge, hy up, hz out), rotated by yaw around Y."""
    cx, cy, cz = center; hx, hy, hz = half
    ux = (math.cos(yaw), 0, -math.sin(yaw)); uz = (math.sin(yaw), 0, math.cos(yaw))
    def P(sx, sy, sz):
        return (cx + ux[0] * sx * hx + uz[0] * sz * hz, cy + sy * hy, cz + ux[2] * sx * hx + uz[2] * sz * hz)
    faces = [((1, 0, 0), [(1, -1, -1), (1, -1, 1), (1, 1, 1), (1, 1, -1)]), ((-1, 0, 0), [(-1, -1, 1), (-1, -1, -1), (-1, 1, -1), (-1, 1, 1)]),
             ((0, 0, 1), [(1, -1, 1), (-1, -1, 1), (-1, 1, 1), (1, 1, 1)]), ((0, 0, -1), [(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1)])]
    if top: faces.append(((0, 1, 0), [(-1, 1, -1), (1, 1, -1), (1, 1, 1), (-1, 1, 1)]))
    if bottom: faces.append(((0, -1, 0), [(-1, -1, 1), (1, -1, 1), (1, -1, -1), (-1, -1, -1)]))
    for (nx, ny, nz), cs in faces:
        n = (ux[0] * nx + uz[0] * nz, ny, ux[2] * nx + uz[2] * nz)
        pts = [P(*c) for c in cs]
        w = 2 * (hx if nx == 0 else hz); hgt = 2 * (hy if ny == 0 else hz)
        quad(mesh, *pts, n, uv2, [(0, 0), (w, 0), (w, hgt), (0, hgt)])

def street_edges(q):
    """Exterior edges whose outside faces a street: [(a, b, length, outward normal (nx,nz), yaw)]."""
    out = []
    ring = list(q.exterior.coords)
    from shapely.geometry import LinearRing
    ccw = LinearRing(ring).is_ccw
    for i in range(len(ring) - 1):
        (x0, z0), (x1, z1) = ring[i], ring[i + 1]
        L = math.hypot(x1 - x0, z1 - z0)
        if L < 3.0: continue
        dx, dz = (x1 - x0) / L, (z1 - z0) / L
        nx, nz = (dz, -dx) if ccw else (-dz, dx)
        mx, mz = (x0 + x1) / 2 + nx * 3.0, (z0 + z1) / 2 + nz * 3.0
        if road_near.contains(Point(mx, mz)):
            out.append(((x0, z0), (x1, z1), L, (nx, nz), math.atan2(dx, dz) - math.pi / 2))
    return out

def hip_roof(mesh, rect, eave, rise_ang, uv2, overhang=0.45):
    """Hip roof over a rectangle (shapely polygon with 4 corners). Ridge runs along the long side."""
    c = list(rect.exterior.coords)[:4]
    e0 = math.dist(c[0], c[1]); e1 = math.dist(c[1], c[2])
    if e0 < e1: c = c[1:] + c[:1]; e0, e1 = e1, e0
    # c0->c1 is a long side; expand by overhang
    cx = sum(p[0] for p in c) / 4; cz = sum(p[1] for p in c) / 4
    ux = ((c[1][0] - c[0][0]) / e0, (c[1][1] - c[0][1]) / e0); uz = ((c[2][0] - c[1][0]) / e1, (c[2][1] - c[1][1]) / e1)
    hl = e0 / 2 + overhang; hs = e1 / 2 + overhang
    rise = hs * math.tan(math.radians(rise_ang))
    def W(a, b, y): return (cx + ux[0] * a + uz[0] * b, y, cz + ux[1] * a + uz[1] * b)
    y0 = eave - 0.05; y1 = eave + rise
    r = max(0.0, hl - hs)      # half ridge length (0 = pyramid)
    A, B, C, D = W(-hl, -hs, y0), W(hl, -hs, y0), W(hl, hs, y0), W(-hl, hs, y0)
    R0, R1 = W(-r, 0, y1), W(r, 0, y1)
    def facen(p, q, s):
        n = np.cross(np.subtract(q, p), np.subtract(s, p)); n = n / (np.linalg.norm(n) or 1)
        return tuple(n if n[1] >= 0 else -n)
    quad(mesh, A, B, R1, R0, facen(A, B, R1), uv2, [(0, 0), (2 * hl, 0), (hl + r, hs * 1.2), (hl - r, hs * 1.2)])
    quad(mesh, C, D, R0, R1, facen(C, D, R0), uv2, [(0, 0), (2 * hl, 0), (hl + r, hs * 1.2), (hl - r, hs * 1.2)])
    for P1, P2, Rr in ((B, C, R1), (D, A, R0)):
        n = facen(P1, P2, Rr)
        ids = [mesh.vert(P1, n, (0, 0), uv2), mesh.vert(P2, n, (2 * hs, 0), uv2), mesh.vert(Rr, n, (hs, hs * 1.2), uv2)]
        e1v = np.subtract(P2, P1); e2v = np.subtract(Rr, P1)
        if np.dot(np.cross(e1v, e2v), n) >= 0: mesh.tri(ids[0], ids[1], ids[2])
        else: mesh.tri(ids[0], ids[2], ids[1])
    # soffit (underside of the overhang) so eaves are not see-through
    quad(mesh, D, C, B, A, (0, -1, 0), uv2)
    return y1

def pick_style(rnd, h, a, is_hotel, is_garage, commercial, street_names, church, q):
    on = lambda names: any(n in street_names for n in names)
    if church: return 9
    if is_garage: return 3
    if h > 42: return 2
    if on(('Española Way', 'Espanola Way')): return 7
    if is_hotel:
        if h > 22: return 8 if rnd.random() < 0.7 else 2
        return 1
    if h > 22: return 8 if rnd.random() < 0.6 else 2
    if h < 8.2 and a < 320: return 5 if rnd.random() < 0.7 else (6 if rnd.random() < 0.5 else 0)
    if commercial and on(('Lincoln Road', 'Washington Avenue', '5th Street', 'Alton Road')):
        return [4, 4, 0, 6, 7][rnd.randrange(5)]
    if on(DECO_STREETS): return [0, 0, 6, 1][rnd.randrange(4)]
    return [0, 0, 0, 6, 6, 7, 7, 8][rnd.randrange(8)]

for bi, (q, m) in enumerate(bpolys):
    c = q.representative_point()
    tag_h = m.get('h')
    a = q.area
    near = poi_tree.query(q.buffer(3))
    near_pois = [poi_pts[i][1] for i in near]
    kinds_near = [p['k'] for p in near_pois]
    street_names = set()
    if st_tree is not None:
        for i in st_tree.query(q.buffer(14)): street_names.add(street_lines[i]['name'])
    on_comm = bool(street_names)
    nm = (m.get('n') or '')
    is_hotel = 'hotel' in kinds_near or m.get('k') == 'hotel' or any(w in nm for w in ('Hotel', 'Inn', 'Suites', 'Resort'))
    is_garage = 'Garage' in nm or 'Parking' in nm or m.get('t') == 'parking' or m.get('k') == 'parking'
    is_bank = 'bank' in kinds_near or 'Bank' in nm
    church = 'place_of_worship' in kinds_near or m.get('t') in ('church', 'chapel') or m.get('k') == 'place_of_worship'
    commercial = on_comm or any(k in ('restaurant', 'cafe', 'clothes', 'shoes', 'bar', 'fast_food', 'convenience', 'supermarket', 'ice_cream', 'bank', 'beauty', 'gift') for k in kinds_near) or m.get('t') in ('retail', 'commercial')
    rnd = random.Random(bi * 7919 + 13)
    if tag_h: h = max(3.5, float(tag_h))
    else:
        if a < 120: h = 6.8
        elif a < 450: h = 10.2
        elif a < 1500: h = 13.5 if (is_hotel or commercial) else 10.5
        elif a < 5000: h = 16.0
        else: h = 19.0
        h *= 0.92 + 0.16 * rnd.random()
    mh = float(m.get('mh', 0) or 0)
    style = pick_style(rnd, h, a, is_hotel, is_garage, commercial, street_names, church, q)
    # Streamline Moderne: round the convex corners of the footprint
    if style == 6 and a > 80:
        rq = q.buffer(-1.6, join_style=2).buffer(1.6, join_style=1, resolution=4)
        if not rq.is_empty and rq.geom_type == 'Polygon' and rq.area > 0.88 * a:
            q = rq
    if style in (5, 7, 9): pal = MED_PAL[rnd.randrange(len(MED_PAL))]
    elif style in (2, 8): pal = MODERN_PAL[rnd.randrange(len(MODERN_PAL))]
    elif style == 3: pal = 15
    else: pal = DECO_PAL[rnd.randrange(len(DECO_PAL))]
    variant = rnd.randrange(8)
    seed = rnd.randrange(256)
    is_comm = 1 if (commercial or is_hotel or style in (4, 7)) else 0
    # UV2 = (height, flags) with flags = commercial + 2*style + 32*palette + 1024*variant + 8192*seed (exact in a float)
    uv2 = (h, float(is_comm + 2 * style + 32 * pal + 1024 * variant + 8192 * seed))
    key = chunk_of(c.x, c.y)
    add_wall_ring(q.exterior.coords, mh, h, 'facade', outward=True, uv2=uv2, key=key)
    for hole in q.interiors:
        add_wall_ring(hole.coords, mh, h, 'facade', outward=False, uv2=uv2, key=key)
    # ---- roof
    roof_top = h
    rect = q.minimum_rotated_rectangle
    hip_ok = style in (5, 7, 9) and h < 16 and rect.geom_type == 'Polygon' and a / max(rect.area, 1) > 0.8 and min(
        math.dist(*list(rect.exterior.coords)[0:2]), math.dist(*list(rect.exterior.coords)[1:3])) < 24
    inner = q.buffer(-0.32, join_style=2)
    if hip_ok:
        add_flat_polygon(q, h - 0.02, 'roof', uv2=uv2)      # attic floor (walkable under the eaves)
        roof_top = hip_roof(M(key, 'roof_tile'), rect, h, 24 if style == 5 else 20, uv2)
        GEO_STATS['hip_roofs'] += 1
    elif not inner.is_empty and inner.area > 4:
        par = 0.95 if style != 2 else 1.2
        add_flat_polygon(inner, h, 'roof', uv2=uv2)
        cap = fixpoly(q.difference(inner))
        add_flat_polygon(cap, h + par, 'roof_tile' if style in (7, 9) else 'parapet', uv2=uv2)
        add_wall_ring(q.exterior.coords, h, h + par, 'facade', outward=True, uv2=uv2, key=key)
        for hole in q.interiors: add_wall_ring(hole.coords, h, h + par, 'facade', outward=False, uv2=uv2, key=key)
        for qi in polys(inner):
            add_wall_ring(qi.exterior.coords, h, h + par, 'parapet', outward=False, uv2=uv2, key=key)
            for hole in qi.interiors: add_wall_ring(hole.coords, h, h + par, 'parapet', outward=True, uv2=uv2, key=key)
        roof_top = h + par
        # Deco stepped crown / glass tower setback: a smaller block on top
        if style in (0, 1, 2, 8) and a > 220 and h > 9:
            step = q.buffer(-(2.8 if style != 2 else 1.6), join_style=2)
            if not step.is_empty and step.geom_type == 'Polygon' and step.area > 30:
                sh = {0: 1.8, 1: 2.4, 2: 5.0, 8: 3.0}[style]
                add_wall_ring(step.exterior.coords, h, h + sh, 'facade', outward=True, uv2=(h + sh, uv2[1]), key=key)
                add_flat_polygon(step, h + sh, 'parapet' if style != 2 else 'roof', uv2=uv2)
                roof_top = h + sh
                GEO_STATS['crowns'] += 1
    else:
        add_flat_polygon(q, h, 'roof', uv2=uv2)
    # ---- facade details on street-facing walls (real geometry: they cast shadows)
    sedges = street_edges(q) if style not in (3,) else []
    trim = M(key, 'trim')
    # storey layout: must match shaders/facade.gdshader exactly so ledges and balconies line up with windows
    floor_h = 3.5 if style == 2 else (3.0 if style == 8 else 3.25 + 0.2 * (variant & 1))
    ground_h = 4.2 if (is_comm or style == 4) else floor_h
    upper = max(h - ground_h - 0.9, 1.0)
    storeys = max(1, int(math.floor(upper / floor_h + 0.4)))
    floor_h = upper / storeys
    sign = None
    if sedges and a > 40:
        longest = max(sedges, key=lambda e: e[2])
        for (p0, p1, L, (nx, nz), yaw) in sedges:
            if L > 70: continue
            ex, ez = (p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L
            mid = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
            if style in (0, 1, 6, 7) and h < 30:
                # eyebrow ledges over each row of windows (Art Deco / Streamline signature)
                proj = 0.55 if style != 7 else 0.35
                for k in range(storeys):
                    y = ground_h + floor_h * (k + 0.85)
                    cx_, cz_ = mid[0] + nx * proj * 0.5, mid[1] + nz * proj * 0.5
                    box(trim, (cx_, y, cz_), (L / 2 - 0.25, 0.06, proj / 2), -math.atan2(ez, ex), uv2)
                    GEO_STATS['eyebrows'] += 1
            if style == 6 and h < 25:
                # streamline speed bands: three thin horizontal ribs near a corner
                for k in range(3):
                    box(trim, (mid[0] + nx * 0.08, ground_h + 0.6 + k * 0.35, mid[1] + nz * 0.08), (L / 2, 0.04, 0.08), -math.atan2(ez, ex), uv2)
            if style in (8, 2) and h > 9:
                # balcony slabs with glass rails on every floor
                depth = 1.4 if style == 8 else 1.1
                for k in range(storeys):
                    y = ground_h + floor_h * k + 0.02
                    cx_, cz_ = mid[0] + nx * depth * 0.5, mid[1] + nz * depth * 0.5
                    box(trim, (cx_, y, cz_), (L / 2 - 0.3, 0.09, depth / 2), -math.atan2(ez, ex), uv2)
                    box(M(key, 'rail'), (mid[0] + nx * (depth - 0.03), y + 0.55, mid[1] + nz * (depth - 0.03)), (L / 2 - 0.3, 0.46, 0.02), -math.atan2(ez, ex), uv2, top=True, bottom=False)
                    GEO_STATS['balconies'] += 1
            if is_comm and style in (1, 4, 6, 7, 0) and L > 4:
                # storefront awning: sloped canopy over the ground floor
                aw = M(key, 'awning')
                out = 1.5
                w = L / 2 - 0.4
                b0 = (mid[0] - ex * w, 3.45, mid[1] - ez * w); b1 = (mid[0] + ex * w, 3.45, mid[1] + ez * w)
                f1 = (b1[0] + nx * out, 2.85, b1[2] + nz * out); f0 = (b0[0] + nx * out, 2.85, b0[2] + nz * out)
                n_up = (nx * 0.37, 0.93, nz * 0.37)
                quad(aw, b0, b1, f1, f0, n_up, uv2, [(0, 0), (2 * w, 0), (2 * w, out), (0, out)])
                quad(aw, f0, f1, b1, b0, (-n_up[0], -n_up[1], -n_up[2]), uv2, [(0, 0), (2 * w, 0), (2 * w, out), (0, out)])
                # valance (front skirt)
                quad(aw, f0, f1, (f1[0], 2.55, f1[2]), (f0[0], 2.55, f0[2]), (nx, 0, nz), uv2, [(0, 0), (2 * w, 0), (2 * w, 0.3), (0, 0.3)])
                GEO_STATS['awnings'] += 1
        # Art Deco hotels: a vertical fin (pylon) rising above the roof in the middle of the main facade
        p0, p1, L, (nx, nz), yaw = longest
        if style == 1 or (style == 0 and h > 9.5 and rnd.random() < 0.45):
            ex, ez = (p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L
            mid = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
            top = roof_top + (3.8 if style == 1 else 2.2)
            fy0 = ground_h + 0.3
            box(trim, (mid[0] + nx * 0.45, (fy0 + top) / 2, mid[1] + nz * 0.45), (0.32, (top - fy0) / 2, 0.45), -math.atan2(ez, ex), uv2)
            # spire / finial
            box(trim, (mid[0] + nx * 0.45, top + 0.6, mid[1] + nz * 0.45), (0.12, 0.6, 0.18), -math.atan2(ez, ex), uv2)
            GEO_STATS['fins'] += 1
            sign = {'x': round(mid[0] + nx * 0.95, 2), 'y': round((fy0 + top) / 2 + 0.6, 2), 'z': round(mid[1] + nz * 0.95, 2),
                    'yaw': round(math.atan2(nx, nz), 3), 'vertical': True, 'len': round(top - fy0, 1)}
        elif is_comm and style in (4, 7, 6) and h > 6:
            mid = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
            sign = {'x': round(mid[0] + nx * 0.12, 2), 'y': round(min(h - 0.9, ground_h + 0.55), 2), 'z': round(mid[1] + nz * 0.12, 2),
                    'yaw': round(math.atan2(nx, nz), 3), 'vertical': False, 'len': round(min(L * 0.7, 12.0), 1)}
    if style == 9:
        # church bell tower at the corner nearest the street
        cc = list(q.exterior.coords)[0]
        box(M(key, 'facade'), (cc[0], (h + 9) / 2, cc[1]), (1.7, (h + 9) / 2, 1.7), 0.0, (h + 9, uv2[1]))
        GEO_STATS['bell_towers'] += 1
    GEO_STATS['style_%d' % style] += 1
    # ---- frontage / door
    door = None
    best = None
    for i in all_road_tree.query(q.buffer(25)):
        r = roads[i]
        d = r['line'].distance(c)
        if best is None or d < best[0]: best = (d, r)
    if best:
        r = best[1]
        pr = r['line'].interpolate(r['line'].project(c))
        bp = q.exterior.interpolate(q.exterior.project(pr))
        dx, dz = pr.x - bp.x, pr.y - bp.y; L = math.hypot(dx, dz) or 1
        door = [round(bp.x, 2), round(bp.y, 2), round(math.atan2(dx / L, dz / L), 3), r['name']]
    name = ''
    kind = 'bank' if is_bank else 'hotel' if is_hotel else 'garage' if is_garage else ('church' if church else ('shop' if commercial else 'home'))
    shop_kind = next((k for k in kinds_near if k not in ('bench',)), '')
    if nm or near_pois or style == 1:
        base_kind = 'hotel' if (is_hotel or style == 1) else 'bank' if is_bank else (shop_kind or 'clothes')
        name = invent(base_kind, nm + str(bi))
    minx, minz, maxx, maxz = q.bounds
    entry = {'i': bi, 'c': [round(c.x, 1), round(c.y, 1)], 'h': round(h, 1), 'top': round(roof_top, 1), 'a': int(a), 's': style, 'p': pal, 'k': kind, 'sk': shop_kind,
             'n': name, 'door': door, 'bb': [round(minx, 1), round(minz, 1), round(maxx, 1), round(maxz, 1)],
             'fp': [[round(x, 1), round(z, 1)] for x, z in list(q.exterior.coords)[:-1]] if a < 4000 else None}
    if sign and name: entry['sign'] = sign; entry['neon'] = seed % 6
    buildings.append(entry)
print('building styles', dict(sorted(GEO_STATS.items())))
print('building meshes done')

# ---------------------------------------------------------------- trees, palms, lamps
trees = []
occupied = unary_union([blds_union.buffer(1.2), road_area.buffer(0.4)])
occ_tree = STRtree(polys(occupied)) if not occupied.is_empty else None
def free(x, z):
    pt = Point(x, z)
    if occ_tree is None: return True
    return not any(polys(occupied)[i].contains(pt) for i in occ_tree.query(pt))
lummus = [g for g in kinds['grass'] if g.area > 20000]
for i in range(0, len(D['t']), 2):
    x, z = D['t'][i], D['t'][i + 1]
    if not is_land(x, z): continue
    near_beach = height_at(x, z) < -0.05 or any(g.distance(Point(x, z)) < 30 for g in kinds['sand'])
    t = 'coco' if near_beach or random.random() < 0.45 else ('royal' if random.random() < 0.5 else 'oak')
    trees.append([round(x, 1), round(z, 1), t, round(random.uniform(0.85, 1.25), 2)])
osm_tree_pts = STRtree([Point(t[0], t[1]) for t in trees]) if trees else None
def near_tree(x, z, r):
    if osm_tree_pts is None: return False
    return len(osm_tree_pts.query(Point(x, z).buffer(r))) > 0
lamps = []
for r in car_roads:
    if r['h'] not in TRAFFIC: continue
    ln = r['line']; L = ln.length
    side_off = r['w'] / 2 + SIDEWALK - 0.7
    t = 7.0
    k = 0
    while t < L - 7:
        p = ln.interpolate(t); p2 = ln.interpolate(min(L, t + 1))
        dx, dz = p2.x - p.x, p2.y - p.y; LL = math.hypot(dx, dz) or 1
        nx, nz = -dz / LL, dx / LL
        for side in (1, -1):
            x, z = p.x + nx * side_off * side, p.y + nz * side_off * side
            if not izones.is_empty and izones.buffer(3).contains(Point(x, z)): continue
            if not free(x, z) or not is_land(x, z): continue
            if k % 2 == 0 and (side == 1) == ((k // 2) % 2 == 0):
                lamps.append([round(x, 1), round(z, 1), round(math.atan2(-nx * side, -nz * side), 2)])
            elif r['h'] in ('residential', 'tertiary', 'secondary', 'primary', 'trunk') and random.random() < 0.55 and not near_tree(x, z, 6):
                big = r['name'] in ('Ocean Drive', 'Collins Avenue', 'Washington Avenue', 'Alton Road', '5th Street') or r['h'] in ('trunk', 'primary')
                trees.append([round(x, 1), round(z, 1), 'royal' if big else ('coco' if random.random() < 0.4 else 'oak'), round(random.uniform(0.8, 1.2), 2)])
        t += 15.0; k += 1
# Lummus Park and other big parks: scatter palms
for g in lummus:
    minx, minz, maxx, maxz = g.bounds
    n = int(g.area / 260)
    for _ in range(n):
        x, z = random.uniform(minx, maxx), random.uniform(minz, maxz)
        if g.contains(Point(x, z)) and free(x, z) and not near_tree(x, z, 5):
            trees.append([round(x, 1), round(z, 1), 'coco' if random.random() < 0.75 else 'oak', round(random.uniform(0.8, 1.3), 2)])
print('trees', len(trees), 'lamps', len(lamps))

# ---------------------------------------------------------------- spawn points and landmarks
def nearest_building(x, z, pred=lambda b: True):
    best = None
    for b in buildings:
        if not pred(b): continue
        d = (b['c'][0] - x) ** 2 + (b['c'][1] - z) ** 2
        if best is None or d < best[0]: best = (d, b)
    return best[1] if best else None
def road_point(name, frac=0.5):
    rs = [r for r in car_roads if r['name'] == name]
    if not rs: return None
    ln = linemerge(MultiLineString([r['line'] for r in rs]))
    if ln.geom_type != 'LineString': ln = max(ln.geoms, key=lambda l: l.length)
    p = ln.interpolate(frac, normalized=True); return [round(p.x, 1), round(p.y, 1)]
spawns = {
    'ocean_drive': road_point('Ocean Drive', 0.45), 'collins': road_point('Collins Avenue', 0.4), 'washington': road_point('Washington Avenue', 0.5),
    'alton': road_point('Alton Road', 0.5), 'fifth': road_point('5th Street', 0.5), 'meridian': road_point('Meridian Avenue', 0.5),
}
lincoln = [r for r in ped_streets if 'Lincoln' in r['name']]
if lincoln:
    p = lincoln[0]['line'].interpolate(0.5, normalized=True); spawns['lincoln_mall'] = [round(p.x, 1), round(p.y, 1)]
parks = []
for p, m, closed in areas:
    if closed and (m.get('leisure') == 'park' or (m.get('lu') == 'grass')) and len(p) >= 3:
        try:
            g = Polygon(p)
            if g.area > 3000:
                c = g.representative_point(); parks.append({'n': m.get('name', ''), 'c': [round(c.x, 1), round(c.y, 1)], 'a': int(g.area)})
        except Exception:
            pass

# ---------------------------------------------------------------- GLB writer
def write_glb(path, chunks):
    nodes, meshes, accessors, views, mats = [], [], [], [], []
    matidx = {}
    blob = bytearray()
    def add_view(data, target=None):
        while len(blob) % 4: blob.append(0)
        off = len(blob); blob.extend(data)
        v = {'buffer': 0, 'byteOffset': off, 'byteLength': len(data)}
        if target: v['target'] = target
        views.append(v); return len(views) - 1
    def acc(arr, comp, typ, target=None, normalized=False, minmax=False):
        a = {'bufferView': add_view(arr.tobytes(), target), 'componentType': comp, 'count': int(arr.shape[0]), 'type': typ}
        if normalized: a['normalized'] = True
        if minmax:
            a['min'] = [float(v) for v in arr.min(axis=0)]; a['max'] = [float(v) for v in arr.max(axis=0)]
        accessors.append(a); return len(accessors) - 1
    for (cx, cz), d in sorted(chunks.items()):
        for mat, mesh in sorted(d.items()):
            if mesh.empty(): continue
            if mat not in matidx:
                matidx[mat] = len(mats)
                mats.append({'name': mat, 'pbrMetallicRoughness': {'baseColorFactor': [0.8, 0.8, 0.8, 1], 'metallicFactor': 0, 'roughnessFactor': 0.9}})
            P = np.array(mesh.p, np.float32); N = np.array(mesh.n, np.float32)
            N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6)
            UV = np.array(mesh.uv, np.float32); UV2 = np.array(mesh.uv2, np.float32); C = np.array(mesh.col, np.uint8)
            I = np.array(mesh.idx, np.uint32)
            attrs = {'POSITION': acc(P, 5126, 'VEC3', 34962, minmax=True), 'NORMAL': acc(N, 5126, 'VEC3', 34962), 'TEXCOORD_0': acc(UV, 5126, 'VEC2', 34962)}
            if mat in ('facade', 'roof', 'roof_tile', 'parapet', 'trim', 'awning', 'rail'):
                attrs['TEXCOORD_1'] = acc(UV2, 5126, 'VEC2', 34962)
            prim = {'attributes': attrs, 'indices': acc(I, 5125, 'SCALAR', 34963), 'material': matidx[mat]}
            meshes.append({'name': f'{mat}_{cx}_{cz}', 'primitives': [prim]})
            nodes.append({'name': f'{mat}_{cx}_{cz}', 'mesh': len(meshes) - 1})
    while len(blob) % 4: blob.append(0)
    gltf = {'asset': {'version': '2.0', 'generator': 'caravaggio build_world.py', 'copyright': 'Map data (c) OpenStreetMap contributors, ODbL'},
            'scene': 0, 'scenes': [{'nodes': list(range(len(nodes)))}], 'nodes': nodes, 'meshes': meshes, 'materials': mats,
            'accessors': accessors, 'bufferViews': views, 'buffers': [{'byteLength': len(blob)}]}
    js = json.dumps(gltf, separators=(',', ':')).encode()
    while len(js) % 4: js += b' '
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)))
        f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
        f.write(struct.pack('<II', len(blob), 0x004E4942)); f.write(blob)
    return len(nodes)

# ---------------------------------------------------------------- map image (1 px = 1 m) for minimap / pause map
MS = 1.0
MW, MH = int((MAXX - MINX) / MS), int((MAXZ - MINZ) / MS)
mim = Image.new('RGB', (MW, MH), (38, 92, 128)); md = ImageDraw.Draw(mim)
def mp(pts): return [((x - MINX) / MS, (z - MINZ) / MS) for x, z in pts]
landimg = Image.fromarray((land * 255).astype(np.uint8)).resize((MW, MH), Image.BILINEAR)
mim.paste((54, 58, 62), mask=landimg.point(lambda v: 255 if v > 127 else 0))
for g in kinds['sand']:
    for qq in polys(g): md.polygon(mp(qq.exterior.coords), fill=(214, 196, 140))
for g in kinds['grass'] + kinds['pitch']:
    for qq in polys(g): md.polygon(mp(qq.exterior.coords), fill=(64, 104, 64))
for qq in polys(walk_area): md.polygon(mp(qq.exterior.coords), fill=(86, 88, 92))
for q2, _ in bpolys: md.polygon(mp(q2.exterior.coords), fill=(78, 80, 86), outline=(96, 98, 104))
for r in car_roads:
    wpx = max(2, int(r['w'] / MS * 0.9)); md.line(mp(r['line'].coords), fill=(150, 152, 158) if r['h'] in ('trunk', 'primary', 'secondary') else (124, 126, 132), width=wpx, joint='curve')
for r in ped_streets: md.line(mp(r['line'].coords), fill=(170, 160, 130), width=int(r['w']), joint='curve')
for g in kinds['pier']:
    for qq in polys(fixpoly(g)): md.polygon(mp(qq.exterior.coords), fill=(120, 96, 70))
mim.save(os.path.join(os.path.dirname(OUT_GLB), 'map.png'), optimize=True)
print('map.png', MW, MH)

os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
nn = write_glb(OUT_GLB, chunks)
stats = defaultdict(int)
for d in chunks.values():
    for mat, mesh in d.items(): stats[mat] += len(mesh.idx) // 3
print('glb nodes', nn, 'size MB', round(os.path.getsize(OUT_GLB) / 1e6, 1), dict(stats))

world = {'credit': 'Map data (c) OpenStreetMap contributors, ODbL 1.0', 'origin_latlon': D['o'], 'water_y': WATER_Y, 'road_y': ROAD_Y, 'walk_y': WALK_Y,
         'bounds': [MINX, MINZ, MAXX, MAXZ], 'mask_res': RES, 'chunk': CHUNK,
         'buildings': buildings, 'pois': pois, 'nodes': node_list, 'edges': edges, 'crosswalks': crosswalks, 'signals': signals,
         'trees': trees, 'lamps': lamps, 'spawns': spawns, 'parks': parks, 'bridges': bridge_info,
         'height': {'res': TS, 'minx': float(gx[0]), 'minz': float(gz[0]), 'w': len(gx), 'h': len(gz),
                    'data': [round(float(v), 2) for v in HY.flatten()]}}
json.dump(world, open(OUT_JSON, 'w'), separators=(',', ':'))
# ground cover (sea oats, sea grape, bougainvillea, mangroves, palmettos) is placed from the mask
import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_shrubs.py')], check=False)
print('world.json MB', round(os.path.getsize(OUT_JSON) / 1e6, 2))
