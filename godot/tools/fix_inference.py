#!/usr/bin/env python3
"""Godot 4.7 rejects `var x := <weakly typed value>` at compile time. Rewrite every `:=` declaration to an
explicit type when the right-hand side's type is obvious, otherwise to an untyped `var x = ...`."""
import re, sys, glob
CTORS = ['Vector2i', 'Vector3i', 'Vector2', 'Vector3', 'Vector4', 'Basis', 'Transform3D', 'Transform2D', 'Color', 'Quaternion', 'Rect2', 'AABB',
         'PackedVector2Array', 'PackedVector3Array', 'PackedFloat32Array', 'PackedInt32Array', 'PackedByteArray', 'PackedStringArray', 'PackedColorArray', 'StringName', 'NodePath', 'Plane']
FLOATF = r'(randf_range|randf|sin|cos|tan|sqrt|lerpf|clampf|absf|maxf|minf|smoothstep|float|deg_to_rad|rad_to_deg|fmod|atan2|atan|asin|acos|exp|pow|snappedf|move_toward|lerp_angle|inverse_lerp|remap|log|signf|floorf|ceilf|roundf|linear_to_db|db_to_linear)'
INTF = r'(randi|maxi|mini|clampi|absi|floori|ceili|roundi|int|signi|posmod)'
def typ(rhs):
    r = rhs.strip()
    m = re.match(r'^(%s)\(' % '|'.join(CTORS), r)
    if m and _balanced_call(r): return m.group(1)
    m = re.match(r'^([A-Z]\w*)\.new\(\)$', r)
    if m: return m.group(1)
    m = re.search(r'\bas\s+([A-Z]\w*)$', r)
    if m and ' if ' not in r: return m.group(1)
    if re.fullmatch(r'-?\d+\.\d*(e-?\d+)?', r) or re.fullmatch(r'-?\d*\.\d+', r): return 'float'
    if re.fullmatch(r'-?\d+', r): return 'int'
    if re.fullmatch(r'"[^"]*"', r): return 'String'
    if r in ('true', 'false'): return 'bool'
    m = re.match(r'^%s\(' % FLOATF, r)
    if m and _balanced_call(r): return 'float'
    m = re.match(r'^%s\(' % INTF, r)
    if m and _balanced_call(r): return 'int'
    if re.match(r'^(str|String)\(', r) and _balanced_call(r): return 'String'
    return None
def _balanced_call(r):
    # true if the whole expression is a single call: name(...) with the closing paren at the end
    i = r.index('('); d = 0
    for k in range(i, len(r)):
        if r[k] == '(': d += 1
        elif r[k] == ')':
            d -= 1
            if d == 0: return k == len(r) - 1
    return False
changed = 0
for f in sorted(glob.glob(sys.argv[1] + '/**/*.gd', recursive=True)):
    if '/addons/' in f: continue
    out = []
    for line in open(f).read().split('\n'):
        m = re.match(r'^(\s*)((?:static\s+)?var\s+)(\w+)\s*:=\s*(.*)$', line)
        if m:
            ind, kw, name, rhs = m.groups()
            code, cmt = rhs, ''
            t = typ(code)
            line = f"{ind}{kw}{name}: {t} = {code}" if t else f"{ind}{kw}{name} = {code}"
            changed += 1
        out.append(line)
    open(f, 'w').write('\n'.join(out))
print('rewrote', changed, 'declarations')
