# frames.sh <lesson> <lang>: one still per cue start (+1.5 s) into a 2-row montage
cd "$(dirname "$0")/../.."
S=out/localise-check; mkdir -p $S
export REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
L=$1; G=$2; D=$S/f_${L}_$G; rm -rf $D; mkdir -p $D
# middle of each scene's last cue
FR=$(npx tsx scripts/localise/cues.ts $L $G 2>/dev/null | awk '$1!="total"{split($1,a,"."); last[a[1]]=int(($2*0.3+$3*0.7)*30)} END{for(k in last) print last[k]}' | sort -n)
for f in $FR; do npx remotion still $L-$G-google $D/x$(printf %05d $f).png --frame=$f --scale=0.4 --browser-executable=$REMOTION_BROWSER >/dev/null 2>&1; done
npx remotion still $L-$G-thumbnail $D/thumb.png --scale=0.4 --browser-executable=$REMOTION_BROWSER >/dev/null 2>&1
python3 - "$D" <<'PY'
import sys,glob
from PIL import Image
D=sys.argv[1]; fs=sorted(glob.glob(D+'/x*.png'))+[D+'/thumb.png']
ims=[Image.open(f) for f in fs]; w,h=ims[0].size; cols=(len(ims)+1)//2
m=Image.new('RGB',(w*cols,int(h*0.85)*2))
for i,im in enumerate(ims): m.paste(im.crop((0,0,w,int(h*0.85))),((i%cols)*w,(i//cols)*int(h*0.85)))
m.save(D+'/m.png'); print(D+'/m.png', len(ims))
PY
