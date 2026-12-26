set -e
R=/home/claude/soccer-academy; A=$R/app/src/main/assets/game; S=/home/claude/swim; V=${1:-3}
bash /tmp/bs.sh; mkdir -p $A/swim-club; for f in game.js style.css swimmer.bin lilita.woff2 nunito.woff2 Lilita-LICENSE.txt Nunito-LICENSE.txt Three-LICENSE.txt LICENSE.txt; do cp $S/public/$f $A/swim-club/; done
python3 $S/tools/pages.py $A $V
python3 - <<'P'
import json,shutil,os
from PIL import Image
S='/home/claude/swim/';A='/home/claude/soccer-academy/app/src/main/assets/game/'
for g in os.listdir('/tmp/covers'):
    if g.endswith('.png'): Image.open('/tmp/covers/'+g).convert('RGB').save(A+g[:-4]+'/cover.webp',quality=84,method=6)
v=json.load(open(A+'sound/voice.json')); n=len(v); d=json.load(open(S+'voice/voice.json')); v.update(d); json.dump(v,open(A+'sound/voice.json','w'),ensure_ascii=False,separators=(',',':'))
for f in set(d.values()): shutil.copy(S+'voice/v/'+f+'.mp3',A+'sound/v/')
print('voice',n,'->',len(v))
P
D=$R/games-src/swim-club; mkdir -p $D/src $D/tools; cp $S/src/*.js $S/src/*.json $D/src/; for f in bot.py b1.py flow.py covers.py faults.py check.py view.py view.js sim.mjs lines.mjs voice.py pages.py page.html install.sh; do cp $S/tools/$f $D/tools/; done; cp -r $S/bake $D/ 2>/dev/null || true
cp /home/claude/street-3v3/src/sound.js $R/games-src/shared/sound.js
