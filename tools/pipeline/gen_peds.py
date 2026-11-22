# CARAVAGGIO pedestrian generator: MPFB2 random humans -> game-ready skinned GLB (Mixamo rig)
# Run: blender -b --online-mode --python gen_peds.py -- <start> <count> <outdir>
import bpy, sys, os, random, json, traceback
GENDER = 'male'
from bl_ext.blender_org.mpfb.services import RandomizationService, ObjectService
from bl_ext.blender_org.mpfb.ui.new_human.randomize import characterbuilder as CB

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
START = int(argv[0]) if argv else 0
COUNT = int(argv[1]) if len(argv) > 1 else 1
OUT = argv[2] if len(argv) > 2 else os.path.join(os.path.dirname(__file__), 'peds')
TEX = 512   # max texture size per image
DECIMATE = 0.5

W = {
 'male': {
  'top': ['elvs_crude_t-shirt_male', 'namuhekam_male_polo_shirt', 'toigo_basic_tucked_t-shirt', 'elvs_crude_t-shirt_male', 'namuhekam_male_polo_shirt', 'toigo_fisherman_sweater'],
  'bottom': ['cortu_cargo_pants', 'cortu_jeans_shorts', 'toigo_wool_pants', 'cortu_jeans_shorts'],
  'full': ['male_casualsuit01', 'male_casualsuit02', 'male_casualsuit03', 'male_casualsuit04', 'male_casualsuit05', 'male_casualsuit06', 'male_worksuit01', 'male_elegantsuit01', 'toigo_male_suit_tie_and_jacket', 'toigo_male_suit_3'],
  'shoes': ['shoes01', 'shoes02', 'shoes03', 'shoes04', 'shoes05', 'shoes06', 'toigo_ankle_boots_male', 'toigo_mj_cloth_shoes'],
  'hat': ['fedora01', 'jujube_newsboy_cap', 'fedora_cocked'],
  'glasses': ['kwnet_at_optical_glasses', 'spamrakuen_sagerfrogs_glasses_01', 'spamrakuen_sagerfrogs_glasses_03', 'spamrakuen_tbm_glasses_frames_01', 'frankyaye_glasses_library_male'],
  'hair': ['short01', 'short02', 'short03', 'short04', 'cortu_short_messy_hair', 'afro01', 'short02', 'short04', 'littleright_bobcut_hair', None],
 },
 'female': {
  'top': ['joepal_crude_t-shirt_female', 'toigo_basic_tucked_t-shirt', 'toigo_camisole_top', 'toigo_keyhole_tank_top', 'skalldyrssuppe_tube_top_funky_colors', 'toigo_turtleneck_halter_top', 'toigo_bodice-style_top'],
  'bottom': ['cortu_jeans_shorts', 'cortu_cargo_pants', 'frankyaye_mini_skirt_01', 'frankyaye_mini_skirt_02', 'toigo_tiered_mini_skirt', 'toigo_harem_pants', 'toigo_tiered_skirt', 'toigo_long_full_skirt', 'toigo_skirt_with_lace_ruffle'],
  'full': ['toigo_shift_dress', 'toigo_halter_dress_knee_length', 'toigo_halter_dress_midi', 'toigo_keyhole_neck_dress', 'toigo_cut_out_dress', 'toigo_dress_with_tiered_skirt', 'toigo_strapless_ruffle_top_dress', 'female_casualsuit01', 'female_casualsuit02', 'female_sportsuit01', 'toigo_female_suit'],
  'shoes': ['toigo_ballet_flats', 'toigo_flats', 'toigo_ankle_boots_female', 'toigo_stiletto_booties', 'shoes01', 'shoes03', 'shoes05', 'toigo_mj_cloth_shoes', 'cortu_t-bar'],
  'hat': ['aethelraed_unraed_cloche_hat', 'fedora01'],
  'glasses': ['toigo_round_glasses_leopard', 'spamrakuen_sagerfrogs_glasses_02', 'spamrakuen_sagerfrogs_glasses_04'],
  'hair': ['bob01', 'bob02', 'braid01', 'long01', 'o4saken_long01', 'ponytail01', 'toigo_blunt_bob', 'toigo_curled_under_bob', 'toigo_inverted_bob_with_bangs', 'elvs_french_braid_variation', 'culturalibre_hair_01', 'culturalibre_hair_02', 'afro01', 'cortu_straight_bangs', 'rehmanpolanski_hair_bun_brown', 'sonntag78_blond_with_headband', 'faydaen_hair_1', 'elvs_reverse_french_braid_bun'],
 }}
BUDGET = 21000

def outfit(g, rng):
    w = W[g]; o = []
    full_ch = 0.3 if g == 'male' else 0.4
    if rng.random() < full_ch: o.append(rng.choice(w['full']))
    else: o += [rng.choice(w['top']), rng.choice(w['bottom'])]
    o.append(rng.choice(w['shoes']))
    if rng.random() < 0.18: o.append(rng.choice(w['hat']))
    if rng.random() < 0.22: o.append(rng.choice(w['glasses']))
    return o

def report(level, msg): print('[MPFB]', list(level)[0], msg)

def spec_for(rng):
    global GENDER
    s = RandomizationService.get_default_phenotype_spec()
    A = s['phenotype']['attributes']
    A['gender']['allowed'] = [GENDER]
    A['age']['allowed'] = ['young', 'young', 'middleage', 'old'] if rng.random() < 0.25 else ['young', 'middleage']
    for k in ('muscle', 'weight', 'proportions'): A[k]['deviation'] = 0.5
    A['height']['deviation'] = 0.22
    s['creation'] = {'rig': 'game_engine', 'scale_factor': 'METER', 'mask_helpers': True, 'detailed_helpers': False,
                     'extra_vertex_groups': True, 'add_subdiv_modifier': False, 'subdiv_render_levels': 0,
                     'auto_generate_rigify': False}
    a = s['assets']
    a['asset_material_type'] = 'MAKESKIN'
    a['skin']['skin_type'] = 'GAMEENGINE'
    a['eyes']['mode'] = 'LOWPOLY'
    a['tongue']['enabled'] = False
    a['teeth']['enabled'] = False
    a['eyelashes']['enabled'] = False
    for slot in a['clothes'].values(): slot['enabled'] = False
    a['hair']['enabled'] = False
    a['eyebrows']['include'] = 'eyebrow0'
    a['skin']['exclude'] = 'special_suit,genitals,toon,uniform,tattoo,goth,emo,eyeliner,violet,hairless,viking,aksel,zoey'
    secs = list(CB._parse_detail_sections().keys())
    s['details'] = RandomizationService.get_default_detail_spec(secs)
    for v in s['details']['sections'].values(): v['max'] = min(v['max'], 2); v['deviation'] = 0.35
    return s

def clean_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def tpose(rig):
    """Rotate arm chains horizontal (Mixamo T-pose) and bake it as the rest pose."""
    from mathutils import Vector, Matrix
    from bl_ext.blender_org.mpfb.services import RigService
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = rig; rig.select_set(True)
    bpy.ops.object.mode_set(mode='POSE')
    for side in ('Left', 'Right'):
        for bn in ('Arm', 'ForeArm', 'Hand'):
            pb = rig.pose.bones.get(f'mixamorig:{side}{bn}')
            if not pb: continue
            bpy.context.view_layer.update()
            M = pb.matrix.copy()                      # armature-space pose matrix (fresh)
            head = M.to_translation(); ydir = (M.to_3x3() @ Vector((0, 1, 0))).normalized()  # bone axis = local +Y
            sgn = 1 if head.x > 0 else -1
            R = ydir.rotation_difference(Vector((sgn, 0, 0))).to_matrix()
            M3 = M.to_3x3().normalized()
            X = (M3.inverted() @ R @ M3).to_quaternion()
            pb.rotation_mode = 'QUATERNION'
            pb.rotation_quaternion = pb.rotation_quaternion @ X
    bpy.context.view_layer.update()
    bpy.ops.object.mode_set(mode='OBJECT')
    skinned = [o for o in bpy.data.objects if o.type == 'MESH' and any(m.type == 'ARMATURE' and m.object == rig for m in o.modifiers)]
    for o in skinned:
        bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True)
        if o.data.shape_keys: bpy.ops.object.shape_key_remove(all=True, apply_mix=True)
        mods = [(m.name, m.type, m.show_viewport) for m in o.modifiers]
        w0 = max(v.co.x for v in o.data.vertices) - min(v.co.x for v in o.data.vertices)
        for m in list(o.modifiers):
            if m.type == 'ARMATURE' and m.object == rig:
                bpy.ops.object.modifier_move_to_index(modifier=m.name, index=0)
                bpy.ops.object.modifier_apply(modifier=m.name)
        w1 = max(v.co.x for v in o.data.vertices) - min(v.co.x for v in o.data.vertices)
        print('TP', o.name, mods, 'width', round(w0, 2), '->', round(w1, 2), 'parent', o.parent.name if o.parent else None)
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = rig; rig.select_set(True)
    bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode='OBJECT')
    for o in skinned:
        m = o.modifiers.new('Armature', 'ARMATURE'); m.object = rig
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_move_to_index(modifier=m.name, index=0)
    print('TPOSE skinned', len(skinned))

GE2MX = {'pelvis': 'Hips', 'spine_01': 'Spine', 'spine_02': 'Spine1', 'spine_03': 'Spine2', 'neck_01': 'Neck', 'head': 'Head'}
for sd, S in (('l', 'Left'), ('r', 'Right')):
    GE2MX.update({f'clavicle_{sd}': f'{S}Shoulder', f'upperarm_{sd}': f'{S}Arm', f'lowerarm_{sd}': f'{S}ForeArm', f'hand_{sd}': f'{S}Hand',
                  f'thigh_{sd}': f'{S}UpLeg', f'calf_{sd}': f'{S}Leg', f'foot_{sd}': f'{S}Foot', f'ball_{sd}': f'{S}ToeBase'})
    for f, F in (('thumb', 'Thumb'), ('index', 'Index'), ('middle', 'Middle'), ('ring', 'Ring'), ('pinky', 'Pinky')):
        for k in (1, 2, 3): GE2MX[f'{f}_0{k}_{sd}'] = f'{S}Hand{F}{k}'

def rename_to_mixamo(rig):
    """Game-engine rig is fitted to the A-pose mesh (rest == bind). Rename to Mixamo names so the
    game's Mixamo clips + arm-chain alignment drive it. Blender renames matching vertex groups."""
    n = 0
    for b in rig.data.bones:
        if b.name in GE2MX: b.name = 'mixamorig:' + GE2MX[b.name]; n += 1
    print('RENAMED', n)

def seat_arms(rig, bm):
    """MPFB's mixamo rig rests in a T-pose over the A-pose basemesh. Re-seat the arm bones (and their
    children) along the mesh's real arms so rest pose and bind pose agree. The mesh is not modified."""
    from mathutils import Vector, Matrix
    saved = [(m, m.show_viewport) for m in bm.modifiers]
    for m, _ in saved: m.show_viewport = False
    dg = bpy.context.evaluated_depsgraph_get(); ev = bm.evaluated_get(dg); me = ev.to_mesh()
    toarm = rig.matrix_world.inverted() @ bm.matrix_world
    pos = [toarm @ v.co for v in me.vertices]
    ev.to_mesh_clear()
    for m, sv in saved: m.show_viewport = sv
    gi = {vg.name: vg.index for vg in bm.vertex_groups}
    W = [{g.group: g.weight for g in v.groups} for v in bm.data.vertices]
    def joint(a, b):
        ia, ib = gi.get(a), gi.get(b)
        if ia is None or ib is None: return None
        for th in (0.25, 0.1, 0.03, 0.005):
            pts = [pos[i] for i, w in enumerate(W) if w.get(ia, 0) > th and w.get(ib, 0) > th]
            if len(pts) >= 3: return sum(pts, Vector()) / len(pts)
        # fallback: midpoint between the two groups' dominant regions
        ca, cb = centroid(a, 0.5), centroid(b, 0.5)
        return (ca + cb) / 2 if ca and cb else None
    def centroid(a, th=0.7):
        ia = gi.get(a); pts = [pos[i] for i, w in enumerate(W) if ia is not None and w.get(ia, 0) > th]
        return sum(pts, Vector()) / len(pts) if pts else None
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = rig; rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); E = rig.data.edit_bones
    for side in ('Left', 'Right'):
        P = 'mixamorig:' + side
        elbow = joint(P + 'Arm', P + 'ForeArm'); wrist = joint(P + 'ForeArm', P + 'Hand'); palm = centroid(P + 'Hand')
        for bn, tgt in (('Arm', elbow), ('ForeArm', wrist), ('Hand', palm)):
            eb = E.get(P + bn)
            if eb is None or tgt is None: print('SEAT skip', P + bn); continue
            old = (eb.tail - eb.head).normalized(); new = (tgt - eb.head)
            if new.length < 1e-4: continue
            q = old.rotation_difference(new.normalized())
            M = Matrix.Translation(eb.head) @ q.to_matrix().to_4x4() @ Matrix.Translation(-eb.head)
            for b in [eb] + list(eb.children_recursive): b.transform(M)
    bpy.ops.object.mode_set(mode='OBJECT')
    print('SEAT joints', side, elbow, wrist, palm)
    print('SEAT done', [(n, tuple(round(x, 2) for x in rig.data.bones[n].tail_local)) for n in ('mixamorig:LeftArm', 'mixamorig:LeftForeArm', 'mixamorig:LeftHand') if n in rig.data.bones])

def finalize(basemesh, name):
    rig = ObjectService.find_object_of_type_amongst_nearest_relatives(basemesh, 'Skeleton')
    pass  # native A-pose kept; arm-chain alignment is done at retarget time in the game
    if rig: rename_to_mixamo(rig)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    for o in meshes:
        bpy.context.view_layer.objects.active = o
        for o2 in bpy.context.selected_objects: o2.select_set(False)
        o.select_set(True)
        # bake shape keys (phenotype) into the mesh
        if o.data.shape_keys:
            bpy.ops.object.shape_key_remove(all=True, apply_mix=True)
        # apply mask/proxy modifiers that hide helper geometry; keep armature
        for m in list(o.modifiers):
            if m.type == 'ARMATURE': continue
            try: bpy.ops.object.modifier_apply(modifier=m.name)
            except Exception as e: print('modifier', m.name, e); o.modifiers.remove(m)
        # strip helper vertices if mask modifier was missing
        if o == basemesh and 'body' in o.vertex_groups:
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
            bpy.ops.object.vertex_group_set_active(group='body'); bpy.ops.object.vertex_group_deselect()
            bpy.ops.mesh.delete(type='VERT'); bpy.ops.object.mode_set(mode='OBJECT')
        # decimate (not eyes/teeth/brows/lashes which are tiny)
        low = o.name.lower()
        ratio = 0.06 if 'brow' in low else 1.0
        if ratio < 1 and len(o.data.polygons) > 1500:
            d = o.modifiers.new('dec', 'DECIMATE'); d.ratio = ratio
            bpy.ops.object.modifier_move_to_index(modifier='dec', index=0)
            bpy.ops.object.modifier_apply(modifier='dec')
        # keep the biggest 4 bone weights only (gltf limit)
    # fit the whole character into BUDGET triangles (body keeps more detail than clothes/hair)
    def tri(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
    total = sum(tri(o) for o in meshes)
    if total > BUDGET:
        big = [o for o in meshes if tri(o) > 600 and 'low-poly' not in o.name.lower() and 'brow' not in o.name.lower()]
        fixed = total - sum(tri(o) for o in big)
        r = max(0.15, (BUDGET - fixed) / max(1, sum(tri(o) for o in big)))
        for o in big:
            bpy.context.view_layer.objects.active = o
            for o2 in bpy.context.selected_objects: o2.select_set(False)
            o.select_set(True)
            d = o.modifiers.new('dec2', 'DECIMATE'); d.ratio = r
            bpy.ops.object.modifier_move_to_index(modifier='dec2', index=0)
            bpy.ops.object.modifier_apply(modifier='dec2')
    # drop non-deforming vertex groups to keep the file lean
    deform = set(b.name for b in rig.data.bones) if rig else set()
    for o in meshes:
        for vg in list(o.vertex_groups):
            if vg.name not in deform: o.vertex_groups.remove(vg)
    # downscale textures
    for img in bpy.data.images:
        if img.size[0] > TEX:
            r = TEX / img.size[0]; img.scale(TEX, max(1, int(img.size[1] * r)))
    # stats
    tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in meshes if o.data)
    return rig, tris

def export(path):
    # bake object transforms (MPFB scale/parent inverse) so glTF bind matrices match the mesh
    bpy.ops.object.select_all(action='DESELECT')
    for o in bpy.data.objects:
        if o.type in ('MESH', 'ARMATURE'): o.select_set(True)
    bpy.context.view_layer.objects.active = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.parent:
            mw = o.matrix_world.copy(); o.matrix_parent_inverse.identity(); o.matrix_world = mw
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for rg in [o for o in bpy.data.objects if o.type == 'ARMATURE']:
        print('POSEPOS', rg.data.pose_position, [(pb.name, tuple(round(v, 3) for v in pb.location), tuple(round(v, 3) for v in pb.rotation_quaternion)) for pb in rg.pose.bones if pb.location.length > 1e-4 or abs(pb.rotation_quaternion.w - 1) > 1e-4][:6])
        rg.data.pose_position = 'POSE'
        for pb in rg.pose.bones:
            pb.location = (0, 0, 0); pb.rotation_quaternion = (1, 0, 0, 0); pb.rotation_euler = (0, 0, 0); pb.scale = (1, 1, 1)
    bpy.context.view_layer.update()
    for o in bpy.data.objects:
        if o.type in ('MESH', 'ARMATURE'): print('XF', o.name, tuple(round(v, 3) for v in o.location), tuple(round(v, 3) for v in o.scale), o.parent.name if o.parent else None)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=False,
        export_skins=True, export_animations=False, export_morph=False, export_image_format='JPEG',
        export_jpeg_quality=82, export_yup=True, export_texcoords=True, export_normals=True,
        export_materials='EXPORT', export_extras=False)

os.makedirs(OUT, exist_ok=True)
manifest = []
for i in range(START, START + COUNT):
    try:
        clean_scene()
        seed = 9000 + i * 7919
        rng = random.Random(seed)
        GENDER = 'male' if i % 2 == 0 else 'female'
        spec = spec_for(rng)
        macro = RandomizationService.randomize_macro_info_dict(spec, rng)
        disc = CB.build_discovery_context()
        base = CB.build_character(spec, macro, rng, report, disc)
        from bl_ext.blender_org.mpfb.services import HumanService
        byname = {c['name']: c['path'] for c in disc['clothes_candidates']}
        hairs = {c['name']: c['path'] for c in disc['bodypart_candidates']['hair']}
        picks = outfit(GENDER, rng); hair = rng.choice(W[GENDER]['hair'])
        if GENDER == 'male' and macro.get('age', 0.5) > 0.85 and rng.random() < 0.4: hair = None
        for nm in picks:
            pth = byname.get(nm) or next((v for k, v in byname.items() if nm in k), None)
            if pth: HumanService.add_mhclo_asset(pth, base, asset_type='Clothes', subdiv_levels=0, material_type='MAKESKIN')
            else: print('MISSING clothes', nm)
        if hair:
            pth = hairs.get(hair) or next((v for k, v in hairs.items() if hair in k), None)
            if pth: HumanService.add_mhclo_asset(pth, base, asset_type='hair', subdiv_levels=0, material_type='MAKESKIN')
            else: print('MISSING hair', hair)
        CB._move_feet_to_ground(base)
        rig, tris = finalize(base, f'ped{i:02d}')
        desc = RandomizationService.describe_macro_info_dict(macro, seed)
        p = os.path.join(OUT, f'ped{i:02d}.glb'); export(p)
        parts = [o.name for o in bpy.data.objects if o.type == 'MESH']
        info = {'id': i, 'seed': seed, 'tris': tris, 'kb': os.path.getsize(p) // 1024, 'macro': macro, 'parts': parts, 'desc': desc}
        manifest.append(info); print('PED_OK', json.dumps({k: info[k] for k in ('id', 'tris', 'kb')}), parts)
    except Exception:
        traceback.print_exc(); print('PED_FAIL', i)
with open(os.path.join(OUT, f'manifest_{START}.json'), 'w') as f: json.dump(manifest, f, indent=1)
