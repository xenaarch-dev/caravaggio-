#!/usr/bin/env python3
"""Static API check for the Godot port without running Godot: verifies that `obj.member` and `Class.CONST`
references in scripts exist in Godot 4.7.2's class reference (doc XML) or in our own class_name scripts."""
import re, os, sys, glob
import xml.etree.ElementTree as ET
DOC = sys.argv[1]; SRC = sys.argv[2]
native = {}
for f in glob.glob(os.path.join(DOC, '*.xml')):
    try: r = ET.parse(f).getroot()
    except Exception: continue
    name = r.get('name'); inh = r.get('inherits')
    mem = set()
    for tag in ('methods/method', 'members/member', 'constants/constant', 'signals/signal', 'theme_items/theme_item'):
        for e in r.findall(tag): mem.add(e.get('name'))
    for e in r.findall('constants/constant'):
        if e.get('enum'): mem.add(e.get('enum'))
    native[name] = (inh, mem)
own = {}
for f in glob.glob(os.path.join(SRC, '**/*.gd'), recursive=True):
    t = open(f).read()
    m = re.search(r'^class_name\s+(\w+)', t, re.M)
    ext = re.search(r'^extends\s+(\w+)', t, re.M)
    name = m.group(1) if m else None
    mem = set(re.findall(r'^(?:static\s+)?(?:var|const|func|signal|enum)\s+(\w+)', t, re.M))
    mem |= set(re.findall(r'^\s*(?:static\s+)?func\s+(\w+)', t, re.M))
    for en in re.findall(r'^enum\s+\w+\s*\{([^}]*)\}', t, re.M): mem |= set(x.strip() for x in en.split(','))
    for en in re.findall(r'^enum\s*\{([^}]*)\}', t, re.M): mem |= set(x.strip() for x in en.split(','))
    if name: own[name] = (ext.group(1) if ext else 'RefCounted', mem)
def members(cls, seen=None):
    out = set(); c = cls; depth = 0
    while c and depth < 20:
        depth += 1
        if c in own: inh, m = own[c]
        elif c in native: inh, m = native[c]
        else: break
        out |= m; c = inh
    return out
known = set(native) | set(own)
problems = 0
def collect(text):
    ty = {}
    for v, t in re.findall(r'\b(\w+)\s*:\s*([A-Z]\w+)\b', text): ty[v] = t
    for v, t in re.findall(r'var\s+(\w+)\s*:=\s*([A-Z]\w+)\.new\(', text): ty[v] = t
    for v, t in re.findall(r'var\s+(\w+)\s*:=\s*.*?\bas\s+([A-Z]\w+)\s*$', text, re.M): ty[v] = t
    for v, t in re.findall(r'var\s+(\w+)\s*:=\s*([A-Z]\w+)\(', text): ty[v] = t
    return ty
for f in sorted(glob.glob(os.path.join(SRC, '**/*.gd'), recursive=True)):
    lines = open(f).read().split('\n')
    # split into top level + function blocks
    blocks = []; cur = []; start = 0
    for i, line in enumerate(lines):
        if re.match(r'^(static\s+)?func\s', line):
            blocks.append((start, cur)); cur = []; start = i
        cur.append(line)
    blocks.append((start, cur))
    top_text = '\n'.join(l for l in lines if re.match(r'^(var|const|@onready var|static var)\s', l))
    top = collect(top_text)
    for start, blk in blocks:
        types = dict(top)
        types.update(collect('\n'.join(blk)))
        for j, line in enumerate(blk):
            code = line.split('#')[0]
            code = re.sub(r'"[^"]*"', '""', code)
            for a, b in re.findall(r'(?<![\w.])([A-Za-z_]\w*)\.([A-Za-z_]\w*)', code):
                cls = None
                if a in known and a[0].isupper(): cls = a
                elif a in types and types[a] in known: cls = types[a]
                if not cls or b == 'new': continue
                if b not in members(cls):
                    print(f"{os.path.relpath(f, SRC)}:{start+j+1}: {a}.{b}  ({cls} has no '{b}')"); problems += 1
print('problems:', problems)
