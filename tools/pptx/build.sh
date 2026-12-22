#!/bin/bash
# يبني ملفات الباوربوينت من العروض التفاعلية نفسها.
#   tools/pptx/build.sh            كل العروض
#   tools/pptx/build.sh lift       عرض واحد
#   tools/pptx/build.sh --check    هل فيه عرض تغيّر بالويب ولم يُحدَّث ملفه؟
# يحتاج: node + playwright + Chrome، ‏python3 (python-pptx, fonttools, Pillow)، ffmpeg.
# مستودع kff-prevention-app لازم يكون بجانب هذا المستودع (للهوية الرقمية).
set -e
T="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$T/../.." && pwd)"; ROOT="$(dirname "$R")"; N="$(basename "$R")"; APP="$ROOT/kff-prevention-app"
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
ALL="identity ikhtabar lift balagh qbank codes cladding archive"
hash(){ if [ "$1" = identity ]; then (cd "$APP" && cat index.html rashid.js instagram/index.html website/index.html; find "$APP/presentation" -type f ! -name '*.pptx' ! -name '*.sha' | sort | xargs cat); else (cd "$R" && cat deck/deck.js deck/deck.css; find "p/$1" -type f | sort | xargs cat); fi | sha256sum | cut -c1-16; }
out(){ [ "$1" = identity ] && echo "$APP/presentation/identity" || echo "$R/pptx/$1"; }
if [ "$1" = --check ]; then bad=0; for d in $ALL; do f="$(out $d)"; [ "$(cat "$f.sha" 2>/dev/null)" = "$(hash $d)" ] && echo "✓ $d" || { echo "✗ $d يحتاج إعادة بناء"; bad=1; }; done; exit $bad; fi
mkdir -p "$R/pptx"
for d in ${@:-$ALL}; do W="$(mktemp -d)"; U="/$N/p/$d/"; [ "$d" = identity ] && U="/kff-prevention-app/presentation/"
  node "$T/extract.js" "$ROOT" "$U" "$W"; python3 "$T/build.py" "$ROOT" "$W" "$(out $d).pptx"; hash $d > "$(out $d).sha"
  [ -n "$KEEP" ] && { rm -rf "$KEEP/$d"; mv "$W" "$KEEP/$d"; cp "$(out $d).pptx" "$KEEP/$d.pptx"; } || rm -rf "$W"; done
