# encode.sh <out folder>: the frames in filmc/ become small loops and stills
cd /home/claude/work; out=$1; mkdir -p "$out"
for s in filmc/*-still.png; do id=$(basename $s -still.png); [ -f "$out/$id.mp4" ] && [ "$out/$id.mp4" -nt "$s" ] && continue
  fps=20; case $id in doodle-boil|paper-cut) fps=24;; esac
  f="null"
  ffmpeg -loglevel error -y -framerate $fps -i filmc/$id/%04d.png -vf "$f,format=yuv420p" -c:v libx264 -preset veryslow -crf 20 -movflags +faststart -an "$out/$id.mp4"
  ffmpeg -loglevel error -y -framerate $fps -i filmc/$id/%04d.png -vf "$f,format=yuv420p" -c:v libvpx-vp9 -crf 28 -b:v 0 -row-mt 1 -cpu-used 1 -g 200 -an "$out/$id.webm" 2>/dev/null
  python3 -I -c "from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=80,method=6)" $s "$out/$id.webp"; echo $id $(stat -c %s $out/$id.mp4 $out/$id.webm $out/$id.webp); done
