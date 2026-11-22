#!/bin/bash
# Optimizes MPFB pedestrian GLBs (512px WebP, meshopt) and wraps them as base64 JS for the artifact host.
# usage: tools/pack_peds.sh <dir with pedNN.glb + manifest_*.json>
set -e
SRC=${1:-/mnt/user-data/uploads/caravaggio-pipeline/peds}
OUT=/home/claude/caravaggio/public/assets/peds
GT="npx --prefix /home/claude/gt gltf-transform"
mkdir -p $OUT /tmp/pp
for f in $SRC/ped*.glb; do
  id=$(basename $f .glb)
  $GT resize $f /tmp/pp/$id.r.glb --width 512 --height 512 >/dev/null
  $GT webp /tmp/pp/$id.r.glb /tmp/pp/$id.w.glb --quality 78 >/dev/null
  node /home/claude/gt/mo.mjs /tmp/pp/$id.w.glb /tmp/pp/$id.m.glb >/dev/null 2>&1
  printf 'window.__PED_%s="' $id > $OUT/$id.js; base64 -w0 /tmp/pp/$id.m.glb >> $OUT/$id.js; printf '";' >> $OUT/$id.js
  echo "$id $(stat -c%s /tmp/pp/$id.m.glb)"
done
python3 - "$SRC" "$OUT" <<'PY'
import json, glob, sys, os
src, out = sys.argv[1], sys.argv[2]
L = []
for m in sorted(glob.glob(src + '/manifest_*.json')):
    for e in json.load(open(m)):
        if os.path.exists(f"{out}/ped{e['id']:02d}.js"):
            mac = e['macro']; L.append({'id': f"ped{e['id']:02d}", 'g': 'm' if mac['gender'] > 0.5 else 'f', 'age': round(mac['age'], 2), 'h': round(mac['height'], 2), 'parts': [p.replace('Human.', '') for p in e['parts'] if p != 'Human']})
L.sort(key=lambda x: x['id'])
open(out + '/index.js', 'w').write('window.__PED_LIST=' + json.dumps(L) + ';')
print(len(L), 'peds indexed')
PY
