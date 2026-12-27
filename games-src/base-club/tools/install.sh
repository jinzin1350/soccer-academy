set -e
R=/home/claude/soccer-academy; AS=$R/app/src/main/assets; A=$AS/game; S=/home/claude/base; V=${1:-1}
bash /tmp/bb.sh; mkdir -p $A/base-club; for f in game.js style.css player.bin moves.bin lilita.woff2 nunito.woff2 Lilita-LICENSE.txt Nunito-LICENSE.txt Three-LICENSE.txt; do cp $S/public/$f $A/base-club/; done
mkdir -p $A/base-club/t; cp $S/public/t/* $A/base-club/t/; mkdir -p $R/games-src/shared/tools; cp /home/claude/shared/*.js $R/games-src/shared/; cp /home/claude/shared/tools/*.py $R/games-src/shared/tools/
python3 $S/tools/pages.py $A $V
python3 - <<'P'
import json,shutil,os,glob
from PIL import Image
S='/home/claude/base/';AS='/home/claude/soccer-academy/app/src/main/assets/';A=AS+'game/';M=AS+'media/';K='/tmp/bart/'
for g in glob.glob(A+'base-*/index.html'):
    g=g.split('/')[-2]; Image.open(K+g+'.png').convert('RGB').resize((1320,912),Image.LANCZOS).save(A+g+'/cover.webp',quality=84,method=6)
def sv(n,o,size=None,crop=None,q=84):
    i=Image.open(K+n+'.png').convert('RGB')
    if crop: i=i.crop(crop)
    if size: i=i.resize(size,Image.LANCZOS)
    i.save(M+o,quality=q,method=6) if o.endswith('webp') else i.save(M+o,quality=88)
sv('app-coach','baseball-coach.webp',(1080,528));sv('app-family','baseball-family.webp',(1080,528));sv('app-join','baseball-join.webp',(1080,528))
sv('hero','baseball-hero.webp',(1672,941));sv('hero-m','baseball-hero-m.webp',(583,941));sv('closing','baseball-closing.webp',(1672,941));sv('closing','baseball-closing-m.webp',(413,459),(767,0,1613,941))
for x in ('coaches','families','players'): sv('card-'+x,f'baseball-card-{x}.webp',(512,458))
sv('field','baseball-field.webp',(900,675))
sv('og','baseball-og.jpg',(1200,630))
os.makedirs(M+'baseball',exist_ok=True)
for f in glob.glob('/tmp/baart/*.png'): Image.open(f).convert('RGB').save(M+'baseball/'+os.path.basename(f)[:-4]+'.webp',quality=82,method=6)
B=Image.open('/home/claude/hoopart/bolt-baseball.png'); B.resize((213,300),Image.LANCZOS).save(M+'bolt-baseball-300.webp',quality=90,method=6)
# icons: Bolt on dark grey with a soft light behind him
import numpy as np
def icon(n,mode):
    y,x=np.mgrid[0:n,0:n]/n; d=np.hypot(x-.5,y-.45); k=np.clip(1-d/.75,0,1)[...,None]**1.3; bg=Image.fromarray((np.array([74,20,16])*(1-k)+np.array([226,120,72])*k).astype('uint8')).convert('RGBA')
    if mode=='mask': h=int(n*.80); b=B.resize((int(h*B.width/B.height),h),Image.LANCZOS); bg.alpha_composite(b,((n-b.width)//2,int(n*.10)))
    else: h=int(n*1.33); b=B.resize((int(h*B.width/B.height),h),Image.LANCZOS); bg.alpha_composite(b.crop((0,0,b.width,min(b.height,n-int(n*.05)))),((n-b.width)//2,int(n*.05)))
    return bg.convert('RGB')
icon(192,'').save(AS+'baseball-icon-192.png');icon(512,'').save(AS+'baseball-icon-512.png');icon(512,'mask').save(AS+'baseball-icon-maskable-512.png');icon(180,'').save(AS+'baseball-apple-touch-icon.png')
if os.path.exists(S+'voice/voice.json'):
    v=json.load(open(A+'sound/voice.json')); n=len(v); d=json.load(open(S+'voice/voice.json')); v.update(d); json.dump(v,open(A+'sound/voice.json','w'),ensure_ascii=False,separators=(',',':'))
    for f in set(d.values()): shutil.copy(S+'voice/v/'+f+'.mp3',A+'sound/v/')
    print('voice',n,'->',len(v))
P
D=$R/games-src/base-club; mkdir -p $D/src/games $D/tools $D/bake; cp $S/src/*.js $S/src/*.json $D/src/; rm -f $D/src/view.js; cp $S/src/games/*.js $D/src/games/; cp $S/tools/*.py $S/tools/*.sh $S/tools/*.html $S/tools/*.mjs $D/tools/ 2>/dev/null || true; cp /home/claude/hero/kit.py /home/claude/hero/pack.py $D/bake/; mkdir -p $A/base-club/licenses; cp $S/public/licenses/* $A/base-club/licenses/; cp $S/voice/lines.json /home/claude/hoopart/bolt_baseball.py $D/
cp /home/claude/pitch/migration_baseball.sql $R/games-src/base_games.sql
du -sh $A/base-club $D
