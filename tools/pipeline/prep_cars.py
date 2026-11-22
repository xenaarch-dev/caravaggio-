# CARAVAGGIO vehicle prep: Sketchfab/Khronos GLBs -> normalized game GLBs (front = glTF +Z, wheels split & centred)
import bpy, bmesh, os, sys, json, math, re
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'cars_src'); OUT = os.path.join(HERE, 'cars_out')
WHEEL_RE = re.compile(r'wheel|tire|tyre|rim|whee|brake|disc|caliper|suspension', re.I)
DROP_RE = re.compile(r'shadow|^text|logo|khronos|plane\.0*$', re.I)
BODY_TRIS = 60000
JOBS = [  # (out id, src, mode, select, target length m, kind)
  ('compact', 'generic_passenger_car_pack.glb', 'pack', 'Compact Body', 4.0, 'car'),
  ('coupe', 'generic_passenger_car_pack.glb', 'pack', 'Coupe Body', 4.5, 'car'),
  ('hatch', 'generic_passenger_car_pack.glb', 'pack', 'Hatchback Body', 4.1, 'car'),
]
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def tris(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
def wbox(objs):
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    return Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))), Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
def center(o): a, b = wbox([o]); return (a + b) / 2
def import_flat(path):
    reset(); bpy.ops.import_scene.gltf(filepath=path)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    # remember ancestor names (for wheel/body detection), then flatten the hierarchy
    for o in meshes:
        names, p = [o.name], o.parent
        while p: names.append(p.name); p = p.parent
        o['anc'] = '|'.join(names)
    bpy.ops.object.select_all(action='DESELECT')
    for o in meshes: o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    for o in [o for o in bpy.data.objects if o.type != 'MESH']: bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    # make single-user so joins don't break instanced data
    bpy.ops.object.make_single_user(object=True, obdata=True)
    return [o for o in bpy.data.objects if o.type == 'MESH']
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name; o.data.name = name; return o
def set_origin_center(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
def decimate(o, maxt):
    t = tris(o)
    if t <= maxt: return
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = maxt / t; bpy.ops.object.modifier_apply(modifier='d')
def build(job, objs, flip=False):
    cid, _, _, _, L, kind = job[:6]
    objs = [o for o in objs if not DROP_RE.search(o['anc'].split('|')[0]) and not any(DROP_RE.search(n) for n in o['anc'].split('|')[:2]) and not any(DROP_RE.search(s.material.name if s.material else '') for s in o.material_slots)]
    wheels = [o for o in objs if WHEEL_RE.search(o['anc'])]
    body = [o for o in objs if o not in wheels]
    # drop stray far-away bits (glows, labels) before measuring
    cs = [center(o) for o in objs]; mx = sorted(c.x for c in cs)[len(cs) // 2]; my = sorted(c.y for c in cs)[len(cs) // 2]
    a, b = wbox(objs); diag = (b - a).length
    strays = [o for o, c in zip(objs, cs) if math.hypot(c.x - mx, c.y - my) > 0.6 * diag and len(objs) > 4]
    for o in strays: objs.remove(o); wheels = [w for w in wheels if w is not o]; body = [w for w in body if w is not o]; bpy.data.objects.remove(o, do_unlink=True)
    # principal horizontal axis of the body's vertex cloud -> align with Y
    pts = [(o.matrix_world @ v.co) for o in (body or objs) for v in list(o.data.vertices)[::max(1, len(o.data.vertices) // 3000)]]
    n = len(pts); cx = sum(p.x for p in pts) / n; cy = sum(p.y for p in pts) / n
    sxx = sum((p.x - cx) ** 2 for p in pts) / n; syy = sum((p.y - cy) ** 2 for p in pts) / n; sxy = sum((p.x - cx) * (p.y - cy) for p in pts) / n
    ang = 0.5 * math.atan2(2 * sxy, sxx - syy)          # angle of the major axis from +X
    rotz = math.pi / 2 - ang
    if flip: rotz += math.pi
    a, b = wbox(body or objs); c = Vector((cx, cy, 0))
    M = Matrix.Rotation(rotz, 4, 'Z') @ Matrix.Translation(Vector((-c.x, -c.y, -a.z)))
    for o in objs: o.matrix_world = M @ o.matrix_world
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    a2, b2 = wbox(body or objs); cc2 = (a2 + b2) / 2
    for o in objs: o.location -= Vector((cc2.x, cc2.y, 0))
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    a, b = wbox(body or objs); s = L / (b.y - a.y)
    for o in objs: o.scale = (s, s, s)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    # wheels: 4 quadrants (front = -Y in Blender = +Z in glTF, left = +X)
    meta = {'id': cid, 'kind': kind, 'wheels': {}}
    groups = {}
    for o in wheels:
        cc = center(o); key = ('F' if cc.y < 0 else 'R') + ('L' if cc.x > 0 else 'R'); groups.setdefault(key, []).append(o)
    if len(groups) == 4:
        for key, g in groups.items():
            w = join(g, 'wheel_' + key); decimate(w, 6000); set_origin_center(w)
            a2, b2 = wbox([w]); meta['wheels'][key] = {'pos': [round(w.location.x, 3), round(w.location.z, 3), round(-w.location.y, 3)], 'r': round((b2.z - a2.z) / 2, 3)}
    else:
        body += wheels; meta['static_wheels'] = True
    bod = join(body, 'body'); decimate(bod, BODY_TRIS)
    # ground on wheels / lowest point
    a, b = wbox([o for o in bpy.data.objects if o.type == 'MESH'])
    for o in bpy.data.objects:
        if o.type == 'MESH': o.location.z -= a.z
    for k, w in meta['wheels'].items(): w['pos'][1] = round(w['pos'][1] - a.z, 3)
    a, b = wbox([o for o in bpy.data.objects if o.type == 'MESH'])
    meta.update({'L': round(b.y - a.y, 3), 'W': round(b.x - a.x, 3), 'H': round(b.z - a.z, 3), 'tris': sum(tris(o) for o in bpy.data.objects if o.type == 'MESH'),
                 'materials': sorted({s.material.name for o in bpy.data.objects if o.type == 'MESH' for s in o.material_slots if s.material})})
    # mark paint: the material with the most surface on the body
    area = {}
    for p in bod.data.polygons:
        mn = bod.material_slots[p.material_index].material.name if bod.material_slots and bod.material_slots[p.material_index].material else ''
        area[mn] = area.get(mn, 0) + p.area
    meta['paint_guess'] = max(area, key=area.get) if area else ''
    path = os.path.join(OUT, cid + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_image_format='JPEG', export_jpeg_quality=85, export_yup=True, export_apply=True)
    meta['kb'] = os.path.getsize(path) // 1024
    # check render (top + side)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.scene.collection.objects.link(cam)
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(meta['L'], 3) * 1.3
    cam.location = (meta['L'] * 2.5, 0, meta['H'] / 2); cam.rotation_euler = (math.radians(90), 0, math.radians(90))
    sc = bpy.context.scene; sc.camera = cam; sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.color_type = 'MATERIAL'
    sc.render.resolution_x = 640; sc.render.resolution_y = 320; sc.render.filepath = os.path.join(OUT, cid + '_side.png'); bpy.ops.render.render(write_still=True)
    cam.location = (0, 0, 20); cam.rotation_euler = (0, 0, math.radians(90)); sc.render.filepath = os.path.join(OUT, cid + '_top.png'); bpy.ops.render.render(write_still=True)
    return meta
if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    jobs = json.loads(open(os.path.join(HERE, 'car_jobs.json')).read()) if os.path.exists(os.path.join(HERE, 'car_jobs.json')) else JOBS
    only = set(argv) if argv else None
    metas = []
    for job in jobs:
        if only and job[0] not in only: continue
        try:
            objs = import_flat(os.path.join(SRC, job[1]))
            mode, sel = job[2], job[3]
            if mode == 'pack':      # one body group + nearby wheels
                bodyobjs = [o for o in objs if sel in o['anc']]
                a, b = wbox(bodyobjs); a -= Vector((0.3, 0.3, 0.3)); b += Vector((0.3, 0.3, 0.3))
                near = [o for o in objs if o not in bodyobjs and WHEEL_RE.search(o['anc']) and all(a[i] <= center(o)[i] <= b[i] for i in range(3))]
                keep = bodyobjs + near
            elif mode == 'group':   # one named group from a pack
                keep = [o for o in objs if ('|' + sel + '|') in ('|' + o['anc'] + '|')]
            else: keep = objs
            for o in [o for o in objs if o not in keep]: bpy.data.objects.remove(o, do_unlink=True)
            m = build(job, keep, flip=len(job) > 6 and job[6]); metas.append(m); print('CAR_OK', json.dumps({k: m[k] for k in ('id', 'L', 'W', 'tris', 'kb')}), 'wheels', list(m['wheels']), 'paint', m['paint_guess'])
        except Exception as e:
            import traceback; traceback.print_exc(); print('CAR_FAIL', job[0])
    old = {}
    mp = os.path.join(OUT, 'meta.json')
    if os.path.exists(mp): old = {m['id']: m for m in json.load(open(mp))}
    for m in metas: old[m['id']] = m
    json.dump(list(old.values()), open(mp, 'w'), indent=1)
