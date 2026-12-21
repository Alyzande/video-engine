# ship.sh <lesson> <lang> <N> <name>: render, package to deliverables/N/lang, audit
cd "$(dirname "$0")/../.."
S=out/localise-check; mkdir -p $S
export REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
L=$1; G=$2; N=$3; NAME=$4; D=deliverables/$N/$G; mkdir -p $D
npx remotion still $L-$G-thumbnail out/thumbnails/$L-$G.png --browser-executable=$REMOTION_BROWSER >/dev/null 2>&1
timeout 900 npx remotion render $L-$G-google out/$L-$G-google.mp4 --crf 20 --audio-bitrate 192k --browser-executable=$REMOTION_BROWSER > $S/render_${L}_$G.log 2>&1 || { echo "RENDER FAILED $L $G"; tail -5 $S/render_${L}_$G.log; exit 1; }
npx tsx scripts/export-srt.ts $L $G google >/dev/null
ffmpeg -y -loglevel error -i out/$L-$G-google.mp4 -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 192k $D/$NAME-$G.mp4
cp out/thumbnails/$L-$G.png $D/$NAME-$G-thumbnail.png
cp out/subtitles/$L-$G-google.srt $D/$NAME-$G.srt
python3 -c "import json;d=json.load(open('i18n/$G/$L.json'));open('$D/linkedin-post.md','w').write(d['linkedin.post'].rstrip()+'\n')"
echo "$L $G: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/$NAME-$G.mp4)s $(ffmpeg -nostats -i $D/$NAME-$G.mp4 -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1)"
timeout 500 python3 audio/audit_deliverables.py --only $N --lang $G 2>&1 | tail -1
