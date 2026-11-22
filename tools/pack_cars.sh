#!/bin/bash
# Optimizes processed vehicle GLBs (WebP textures, float meshopt) and wraps them as base64 JS.
set -e
SRC=${1:-/mnt/user-data/uploads/caravaggio-pipeline/cars_out}
OUT=/home/claude/caravaggio/public/assets/cars
GT="npx --prefix /home/claude/gt gltf-transform"
mkdir -p $OUT /tmp/pc
IDS=$(python3 -c "import json;print(' '.join(m['id'] for m in json.load(open('$SRC/meta.json')) if m['id']!='concept37'))")
for id in $IDS; do
  [ -f $SRC/$id.glb ] || continue
  case $id in hero|goblin|concept1) T=1024;; *) T=512;; esac
  $GT resize $SRC/$id.glb /tmp/pc/$id.r.glb --width $T --height $T >/dev/null
  $GT webp /tmp/pc/$id.r.glb /tmp/pc/$id.w.glb --quality 80 >/dev/null
  node /home/claude/gt/mo.mjs /tmp/pc/$id.w.glb /tmp/pc/$id.m.glb >/dev/null 2>&1
  printf 'window.__CAR_%s="' $id > $OUT/$id.js; base64 -w0 /tmp/pc/$id.m.glb >> $OUT/$id.js; printf '";' >> $OUT/$id.js
  echo "$id $(stat -c%s /tmp/pc/$id.m.glb)"
done
python3 - "$SRC" "$OUT" <<'PY'
import json, sys, os
src, out = sys.argv[1], sys.argv[2]
M = [m for m in json.load(open(src + '/meta.json')) if os.path.exists(f"{out}/{m['id']}.js")]
for m in M: m.pop('materials', None)
open(out + '/index.js', 'w').write('window.__CAR_LIST=' + json.dumps(M) + ';')
print(len(M), 'cars indexed')
PY
