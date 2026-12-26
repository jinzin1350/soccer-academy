set -e
R=/home/claude/soccer-academy; A=$R/app/src/main/assets/game; S=/home/claude/hoops; V=${1:-1}
bash /tmp/bh.sh; mkdir -p $A/hoops-club; for f in game.js style.css player.bin lilita.woff2 nunito.woff2 Lilita-LICENSE.txt Nunito-LICENSE.txt Three-LICENSE.txt; do cp $S/public/$f $A/hoops-club/; done
python3 $S/tools/pages.py $A $V
python3 - <<'P'
import json,shutil,os,glob
from PIL import Image
S='/home/claude/hoops/';A='/home/claude/soccer-academy/app/src/main/assets/game/'
for g in glob.glob(A+'hoops-*/index.html'):
    g=g.split('/')[-2]; Image.open('/tmp/hart/'+g+'.png').convert('RGB').resize((1320,912),Image.LANCZOS).save(A+g+'/cover.webp',quality=84,method=6)
v=json.load(open(A+'sound/voice.json')); n=len(v); d=json.load(open(S+'voice/voice.json')); v.update(d); json.dump(v,open(A+'sound/voice.json','w'),ensure_ascii=False,separators=(',',':'))
for f in set(d.values()): shutil.copy(S+'voice/v/'+f+'.mp3',A+'sound/v/')
print('voice',n,'->',len(v))
P
D=$R/games-src/hoops-club; mkdir -p $D/src/games $D/tools $D/bake; cp $S/src/*.js $S/src/*.json $D/src/; cp $S/src/games/*.js $D/src/games/; cp $S/tools/*.py $S/tools/*.sh $S/tools/*.html $S/tools/*.mjs $D/tools/ 2>/dev/null || true; cp $S/bake/body.py $D/bake/; cp $S/voice/lines.json $D/
cp /home/claude/pitch/migration_basketball.sql $R/games-src/hoops_games.sql
du -sh $A/hoops-club $A/hoops-shot $D
