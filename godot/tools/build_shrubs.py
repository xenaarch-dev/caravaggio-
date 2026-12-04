#!/usr/bin/env python3
"""South Florida ground cover for CARAVAGGIO, placed from the OSM-derived ground mask.

Reads  godot/assets/world/ground_mask.png  (R grass, G sand, B concrete, A asphalt; 1 px = mask_res m)
       godot/data/world.json               (bounds, buildings with style + footprint, height grid)
Writes world.json["shrubs"] = [[x, z, kind, scale, yaw], ...] where kind is
  0 sea oats (dune grass on the beach, thickest along the dune line)
  1 sea grape (round-leaf shrubs where the sand meets the boardwalk / park)
  2 bougainvillea (magenta flowering hedges around Mediterranean houses and Espanola Way)
  3 red mangrove (Biscayne Bay shoreline)
  4 saw palmetto (low fan palms in parks and planters)
Run after build_world.py:  python3 tools/build_shrubs.py
"""
import json, math, os, random
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WJ = os.path.join(ROOT, 'data', 'world.json')
MASK = os.path.join(ROOT, 'assets', 'world', 'ground_mask.png')

w = json.load(open(WJ))
minx, minz, maxx, maxz = w['bounds']
res = float(w.get('mask_res', 2.0))
m = np.asarray(Image.open(MASK).convert('RGBA')).astype(np.float32) / 255.0
H, W = m.shape[:2]
grass, sand, conc, asph = m[..., 0] > 0.9, m[..., 1] > 0.5, m[..., 2] > 0.5, m[..., 3] > 0.4
hg = w['height']
harr = np.array(hg['data'], np.float32).reshape(hg['h'], hg['w'])

def height(x, z):
    fx = (x - hg['minx']) / hg['res']; fz = (z - hg['minz']) / hg['res']
    ix = min(max(int(fx), 0), hg['w'] - 2); iz = min(max(int(fz), 0), hg['h'] - 2)
    tx = min(max(fx - ix, 0), 1); tz = min(max(fz - iz, 0), 1)
    a = harr[iz, ix] * (1 - tx) + harr[iz, ix + 1] * tx
    b = harr[iz + 1, ix] * (1 - tx) + harr[iz + 1, ix + 1] * tx
    return a * (1 - tz) + b * tz

water_y = w['water_y']
land_px = grass | sand | conc | asph | (m[..., 0] > 0.3)
water_px = ~land_px
hard = conc | asph
other_land = (grass | hard) & ~sand
dist_other = ndimage.distance_transform_edt(~other_land) * res     # metres from the nearest non-sand land
dist_water = ndimage.distance_transform_edt(~water_px) * res
rng = random.Random(305)
out = []

def px_to_world(ix, iz):
    return minx + (ix + rng.random()) * res, minz + (iz + rng.random()) * res

# sea oats + sea grape on the beach
iz_s, ix_s = np.nonzero(sand)
for iz, ix in zip(iz_s, ix_s):
    d = dist_other[iz, ix]
    x, z = px_to_world(ix, iz)
    if height(x, z) < water_y + 0.35:
        continue
    if d < 5.0 and rng.random() < 0.07:
        out.append([round(x, 1), round(z, 1), 1, round(rng.uniform(0.7, 1.3), 2), round(rng.uniform(0, 6.28), 2)])
    elif 2.0 < d < 26.0:
        p = 0.16 * math.exp(-max(0.0, d - 6.0) / 9.0)
        if rng.random() < p:
            out.append([round(x, 1), round(z, 1), 0, round(rng.uniform(0.75, 1.35), 2), round(rng.uniform(0, 6.28), 2)])

# mangroves on the bay side (west of the island), on soft ground right at the waterline
iz_l, ix_l = np.nonzero(land_px & ~hard)
for iz, ix in zip(iz_l, ix_l):
    if dist_water[iz, ix] > 7.0:
        continue
    x, z = px_to_world(ix, iz)
    if x > 150.0:
        continue
    if rng.random() < 0.22:
        out.append([round(x, 1), round(z, 1), 3, round(rng.uniform(0.8, 1.5), 2), round(rng.uniform(0, 6.28), 2)])

# bougainvillea around Mediterranean houses / Espanola Way, palmettos in planters by deco buildings
def free_ground(x, z):
    ix = int((x - minx) / res); iz = int((z - minz) / res)
    if ix < 0 or iz < 0 or ix >= W or iz >= H:
        return False
    return land_px[iz, ix] and not asph[iz, ix]

for b in w['buildings']:
    fp = b.get('fp')
    if not fp or len(fp) < 3:
        continue
    s = b.get('s', 0)
    if s not in (5, 7, 0, 6):
        continue
    kind = 2 if s in (5, 7) else 4
    chance = 0.3 if kind == 2 else 0.06
    ring = fp + [fp[0]]
    area = 0.0
    for i in range(len(fp)):
        area += fp[i][0] * ring[i + 1][1] - ring[i + 1][0] * fp[i][1]
    ccw = area > 0
    for i in range(len(fp)):
        (x0, z0), (x1, z1) = ring[i], ring[i + 1]
        L = math.hypot(x1 - x0, z1 - z0)
        if L < 2.5:
            continue
        nx, nz = ((z1 - z0) / L, -(x1 - x0) / L) if ccw else (-(z1 - z0) / L, (x1 - x0) / L)
        t = rng.uniform(0.5, 2.5)
        while t < L - 0.5:
            if rng.random() < chance:
                x = x0 + (x1 - x0) * t / L + nx * 0.9
                z = z0 + (z1 - z0) * t / L + nz * 0.9
                if free_ground(x, z):
                    out.append([round(x, 1), round(z, 1), kind, round(rng.uniform(0.7, 1.25), 2), round(math.atan2(nx, nz), 2)])
            t += rng.uniform(2.2, 4.0)

# palmettos scattered in parks
iz_g, ix_g = np.nonzero(grass & ~sand)
for iz, ix in zip(iz_g, ix_g):
    if rng.random() < 0.0035:
        x, z = px_to_world(ix, iz)
        out.append([round(x, 1), round(z, 1), 4, round(rng.uniform(0.7, 1.3), 2), round(rng.uniform(0, 6.28), 2)])

w['shrubs'] = out
counts = [sum(1 for o in out if o[2] == k) for k in range(5)]
print('shrubs: sea oats %d, sea grape %d, bougainvillea %d, mangrove %d, palmetto %d' % tuple(counts))
json.dump(w, open(WJ, 'w'), separators=(',', ':'))
