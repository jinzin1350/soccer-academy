set -e
R=/home/claude/soccer-academy; AS=$R/app/src/main/assets; A=$AS/game; S=/home/claude/karate; V=${1:-1}
bash /tmp/bk.sh; mkdir -p $A/karate-club; for f in game.js style.css player.bin fight.bin tower.jpg Fighters-LICENSE.txt lilita.woff2 nunito.woff2 Lilita-LICENSE.txt Nunito-LICENSE.txt Three-LICENSE.txt; do cp $S/public/$f $A/karate-club/; done
mkdir -p $A/karate-club/city; cp $S/public/city/* $A/karate-club/city/; python3 $S/tools/pages.py $A $V
python3 - <<'P'
import json,shutil,os,glob
from PIL import Image
S='/home/claude/karate/';AS='/home/claude/soccer-academy/app/src/main/assets/';A=AS+'game/';M=AS+'media/';K='/tmp/kart/'
for g in glob.glob(A+'karate-*/index.html'):
    g=g.split('/')[-2]; Image.open(K+g+'.png').convert('RGB').resize((1320,912),Image.LANCZOS).save(A+g+'/cover.webp',quality=84,method=6)
def sv(n,o,size=None,crop=None,q=84):
    i=Image.open(K+n+'.png').convert('RGB')
    if crop: i=i.crop(crop)
    if size: i=i.resize(size,Image.LANCZOS)
    i.save(M+o,quality=q,method=6) if o.endswith('webp') else i.save(M+o,quality=88)
sv('app-coach','karate-coach.webp',(1080,528));sv('app-family','karate-family.webp',(1080,528));sv('app-join','karate-join.webp',(1080,528))
sv('hero','karate-hero.webp',(1672,941));sv('hero','karate-hero-m.webp',(583,941),(int(1672*.60),0,int(1672*.60)+583,941));sv('closing','karate-closing.webp',(1672,941));sv('closing','karate-closing-m.webp',(413,459),(820,0,1666,941))
for x in ('coaches','families','players'): sv('card-'+x,f'karate-card-{x}.webp',(512,458))
sv('og','karate-og.jpg',(1200,630))
os.makedirs(M+'karate',exist_ok=True)
for f in glob.glob('/tmp/kaart/*.png'): Image.open(f).convert('RGB').save(M+'karate/'+os.path.basename(f)[:-4]+'.webp',quality=82,method=6)
B=Image.open('/home/claude/hoopart/bolt-karate.png'); B.resize((213,300),Image.LANCZOS).save(M+'bolt-karate-300.webp',quality=90,method=6)
# icons: Bolt on dark grey with a soft light behind him
import numpy as np
def icon(n,mode):
    y,x=np.mgrid[0:n,0:n]/n; d=np.hypot(x-.5,y-.45); k=np.clip(1-d/.75,0,1)[...,None]**1.3; bg=Image.fromarray((np.array([14,15,18])*(1-k)+np.array([96,102,114])*k).astype('uint8')).convert('RGBA')
    if mode=='mask': h=int(n*.80); b=B.resize((int(h*B.width/B.height),h),Image.LANCZOS); bg.alpha_composite(b,((n-b.width)//2,int(n*.10)))
    else: h=int(n*1.33); b=B.resize((int(h*B.width/B.height),h),Image.LANCZOS); bg.alpha_composite(b.crop((0,0,b.width,min(b.height,n-int(n*.05)))),((n-b.width)//2,int(n*.05)))
    return bg.convert('RGB')
icon(192,'').save(AS+'karate-icon-192.png');icon(512,'').save(AS+'karate-icon-512.png');icon(512,'mask').save(AS+'karate-icon-maskable-512.png');icon(180,'').save(AS+'karate-apple-touch-icon.png')
if os.path.exists(S+'voice/voice.json'):
    v=json.load(open(A+'sound/voice.json')); n=len(v); d=json.load(open(S+'voice/voice.json')); v.update(d); json.dump(v,open(A+'sound/voice.json','w'),ensure_ascii=False,separators=(',',':'))
    for f in set(d.values()): shutil.copy(S+'voice/v/'+f+'.mp3',A+'sound/v/')
    print('voice',n,'->',len(v))
P
D=$R/games-src/karate-club; mkdir -p $D/src/games $D/tools $D/bake; cp $S/src/*.js $S/src/*.json $D/src/; rm -f $D/src/view.js; cp $S/src/games/*.js $D/src/games/; mkdir -p $D/src/fight $D/city; cp /home/claude/city/tools/* $D/city/ 2>/dev/null || true; cp $S/src/fight/*.js $D/src/fight/; cp $S/tools/*.py $S/tools/*.sh $S/tools/*.html $S/tools/*.mjs $D/tools/ 2>/dev/null || true; cp $S/bake/body.py $D/bake/; cp $S/voice/lines.json /home/claude/hoopart/bolt_karate.py $D/
cp /home/claude/pitch/migration_karate.sql $R/games-src/karate_games.sql; cp /home/claude/pitch/migration_karate_fights.sql $R/games-src/karate_fights.sql; cp /home/claude/pitch/migration_karate_tower.sql $R/games-src/karate_tower.sql
du -sh $A/karate-club $D
