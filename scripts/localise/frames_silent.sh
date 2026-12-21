# frames_silent.sh <lesson> <lang>: like frames.sh but before the narration exists (estimated timing,
# the <lesson>-<lang> composition), so the visuals can be checked without using the TTS quota.
cd "$(dirname "$0")/../.."
S=out/localise-check; mkdir -p $S
export REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
L=$1; G=$2; D=$S/s_${L}_$G; rm -rf $D; mkdir -p $D
for f in $(npx tsx scripts/localise/cues_silent.ts $L $G); do npx remotion still $L-$G $D/x$(printf %05d $f).png --frame=$f --scale=0.4 --browser-executable=$REMOTION_BROWSER >/dev/null 2>&1; done
npx remotion still $L-$G-thumbnail $D/thumb.png --scale=0.4 --browser-executable=$REMOTION_BROWSER >/dev/null 2>&1
python3 - "$D" <<'PY'
import sys,glob
from PIL import Image
D=sys.argv[1]; fs=sorted(glob.glob(D+'/x*.png'))+[D+'/thumb.png']
ims=[Image.open(f) for f in fs]; w,h=ims[0].size; cols=(len(ims)+1)//2
m=Image.new('RGB',(w*cols,int(h*0.85)*2))
for i,im in enumerate(ims): m.paste(im.crop((0,0,w,int(h*0.85))),((i%cols)*w,(i//cols)*int(h*0.85)))
m.save(D+'/m.png'); print(D+'/m.png')
PY
