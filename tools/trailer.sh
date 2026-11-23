#!/usr/bin/env bash
# Assemble the CARAVAGGIO trailer and per-clip videos from capture.mjs output.
# Usage: tools/trailer.sh <capture out dir> <dest dir> <score.wav>
set -euo pipefail
IN="$1"; OUT="$2"; SCORE="$3"; mkdir -p "$OUT/clips" "$OUT/seg"
F=/usr/share/fonts/opentype/inter; B="$F/Inter-Black.otf"; M="$F/Inter-SemiBold.otf"
ENC="-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30"

# full clips, no text, for slides
for f in "$IN"/*.mjpeg; do n=$(basename "$f" .mjpeg); ffmpeg -v error -y -f mjpeg -framerate 30 -i "$f" $ENC -movflags +faststart "$OUT/clips/$n.mp4"; done

# trailer segments: name | start s | length s | caption | caption y (bottom|top)
seg() { local n=$1 ss=$2 len=$3 cap=$4 pos=${5:-bottom} i=$6
  local y="h-150"; [ "$pos" = top ] && y="90"
  local fo; fo=$(echo "$len - 0.45" | bc)
  local txt=""
  if [ -n "$cap" ]; then
    printf '%s' "$cap" > "$OUT/seg/cap$i.txt"
    txt=",drawtext=fontfile=$M:textfile=$OUT/seg/cap$i.txt:fontsize=46:fontcolor=white:x=(w-text_w)/2:y=$y:box=1:boxcolor=0x0b0d12@0.55:boxborderw=22:alpha='if(lt(t,0.5),t/0.5,if(gt(t,$len-0.8),($len-t)/0.8,1))'"
  fi
  ffmpeg -v error -y -ss "$ss" -t "$len" -i "$OUT/clips/$n.mp4" -vf "fade=in:st=0:d=0.45,fade=out:st=$fo:d=0.45$txt" $ENC -an "$OUT/seg/s$i.mp4"
}
# title over the aerial
printf 'CARAVAGGIO' > "$OUT/seg/t1.txt"; printf 'Solana City' > "$OUT/seg/t2.txt"
ffmpeg -v error -y -t 8 -i "$OUT/clips/aerial_sunset.mp4" -vf "fade=in:st=0:d=1.2,fade=out:st=7.5:d=0.5,\
drawtext=fontfile=$B:textfile=$OUT/seg/t1.txt:fontsize=150:fontcolor=0xff4f8b:x=(w-text_w)/2:y=(h-text_h)/2-50:shadowcolor=0x000000@0.5:shadowx=0:shadowy=6:alpha='if(lt(t,1.5),0,if(lt(t,2.5),t-1.5,if(gt(t,7),(7.6-t)/0.6,1)))',\
drawtext=fontfile=$M:textfile=$OUT/seg/t2.txt:fontsize=54:fontcolor=white:x=(w-text_w)/2:y=(h)/2+70:alpha='if(lt(t,2.2),0,if(lt(t,3.2),t-2.2,if(gt(t,7),(7.6-t)/0.6,1)))'" $ENC -an "$OUT/seg/s00.mp4"
seg drive_ocean 0 7 "Ocean Drive at golden hour" bottom 01
seg night_ocean_drive 0.5 6 "48-minute days. Neon nights." bottom 02
seg diner_life 0 8.5 "Walk into any of 1,026 buildings" bottom 03
seg talk_to_anyone 0.5 7.5 "Talk to anyone. Make real friends." top 04
seg personalities 0.6 8 "Everyone has a personality" top 05
seg story_cutscene 0.5 9.5 "A story worth finishing" top 06
seg star_cay_fight 0.3 9 "Bring your crew" top 07
seg finale_diner 0.5 9.5 "" bottom 08
# end card
printf 'CARAVAGGIO' > "$OUT/seg/e1.txt"; printf 'Plays in your browser' > "$OUT/seg/e2.txt"
ffmpeg -v error -y -f lavfi -i color=c=0x0b0d12:s=1920x1080:d=4.5:r=30 -vf "drawtext=fontfile=$B:textfile=$OUT/seg/e1.txt:fontsize=130:fontcolor=0xff4f8b:x=(w-text_w)/2:y=(h-text_h)/2-40,\
drawtext=fontfile=$M:textfile=$OUT/seg/e2.txt:fontsize=44:fontcolor=white@0.8:x=(w-text_w)/2:y=h/2+70,fade=in:st=0:d=0.6,fade=out:st=3.8:d=0.7" $ENC "$OUT/seg/s99.mp4"
ls "$OUT"/seg/s*.mp4 | sort | sed "s|^|file '|;s|$|'|" > "$OUT/seg/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$OUT/seg/list.txt" -c copy "$OUT/seg/video.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/seg/video.mp4")
ffmpeg -v error -y -i "$OUT/seg/video.mp4" -i "$SCORE" -filter_complex "[1:a]atrim=0:$D,afade=out:st=$(echo "$D - 3" | bc):d=3[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT/CARAVAGGIO_trailer.mp4"
echo "trailer: $D s"
