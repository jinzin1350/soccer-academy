from bot import *
import os
serve(9060,'/tmp/site'); X=-3.45; OUT='/tmp/covers/'; os.makedirs(OUT,exist_ok=True)
HIDE="()=>{document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden')}"
def solo(style,ph,cam,x=9,extra='',who='me'): return f"""()=>{{const G=__g;G.menu();const s=G.solo('{style}',G.LOOKS.{who},{{x:{x}-2.2}});s.ph={ph};{extra};for(let i=0;i<400&&!(s.x>{x}&&Math.abs(((s.ph-({ph})+1.5)%1)-.5)<.02);i++)G.tick(1/60);G.C.free={cam};G.tick(1/240)}}"""
S={
 'swim-free':('swim-free',solo('free',.27,f"[[{X}-1.5,.42,10.75],[{X}+.05,.0,9.55],44]",extra='s.cy=1')),
 'swim-back':('swim-back',solo('back',.80,f"[[{X}-1.7,.75,10.9],[{X}+.0,.22,9.3],46]")),
 'swim-breast':('swim-breast',solo('breast',.30,f"[[{X}-1.15,.40,11.1],[{X}+.0,.12,9.5],44]")),
 'swim-fly':('swim-fly',solo('fly',.70,f"[[{X}-1.5,.65,13.2],[{X}+.05,.10,10.2],42]")),
 'coach-eye':('swim-free',solo('free',.45,f"[[{X}-2.5,-.45,9.5],[{X}+.0,-.20,8.95],42]",extra="s.fault='knees'")),
 'swim-coach':('swim-free',solo('free',.30,f"[[{X}-2.0,.60,10.2],[{X}+.2,.10,9.2],44]",who='Coral')),
 'swim-race':('swim-race',"""()=>{const G=__g;G.play(6);for(let i=0;i<4000&&G.race.me.total<14;i++)auto(1,1/60);const z=G.race.me.z;G.C.free=[[-6.2,1.35,z+3.9],[-1.6,-.1,z-.8],44];G.tick(1/240)}"""),
 'swim-relay':('swim-relay',"""()=>{const G=__g;G.play(0,{order:['Finn','You','Coral','Skipper']});let i=0;for(;i<6000&&!(G.RL.teams[0].i===1&&G.race.me.st==='flight'&&G.race.me.t>.36);i++)auto(1,1/60);const z=G.race.me.z;G.C.free=[[-3.45-3.4,.85,z-3.0],[-3.45+.1,1.05,z+.15],52];G.tick(1/240)}"""),
 'swim-turns':('swim-turns',"""()=>{const G=__g;G.play(2);for(let i=0;i<6000&&!(G.race.me.st==='turn'&&G.race.me.t>.63);i++)auto(1,1/60);G.C.free=[[-3.45-2.1,-.62,22.7],[-3.45,-.42,24.0],46];G.tick(1/240)}"""),
 'swim-medley':('swim-medley',"""()=>{const G=__g;G.menu();G.solo('fly',G.LOOKS.me,{x:7});const R=G.race;const P=[['fly',.70],['back',.80],['breast',.30],['free',.30]],L=['me','Coral','Marina','Skipper'];for(let i=1;i<4;i++){const s=Object.assign(Object.create(Object.getPrototypeOf(R.me)),R.me,{lane:1+i,ev:[],me:false});R.all.push(s);G.actors.push(G.mk(G.LOOKS[L[i]],s,true))}R.all.forEach((s,i)=>{s.style=P[i][0];s.x=9-i*.35;s.ph=P[i][1]-.06;s.cy=0});for(let i=0;i<6;i++){R.all.forEach((s,i)=>{G.puppet(s,1/60)});G.tick(1/600)}R.all.forEach((s,i)=>{s.ph=P[i][1]});G.C.free=[[-5.7,2.0,13.2],[-1.5,-.1,8.6],40];G.tick(1/600)}""")}
with sync_playwright() as p:
    for k in (sys.argv[1:] or S):
        g,js=S[k]; b=B(p,g,1320,912,9060); b.g.evaluate(HIDE); b.g.evaluate(js); b.snap(); b.ims[0].save(OUT+k+'.png'); print(k,b.er[:2],flush=True); b.b.close()
from PIL import ImageDraw,ImageFont,ImageFilter
F='/home/claude/swim/public/lilita.woff2'
def font(z):
    from fontTools.ttLib import TTFont
    if not os.path.exists('/tmp/lil.ttf'): f=TTFont(F);f.flavor=None;f.save('/tmp/lil.ttf')
    return ImageFont.truetype('/tmp/lil.ttf',z)
def big(f,W,H,g):
    k=3; m=Image.new('RGBA',(W*k,H*k)); g(ImageDraw.Draw(m),k); return m.resize((W,H),Image.LANCZOS)
if os.path.exists(OUT+'coach-eye.png') and not os.path.exists(OUT+'_e'):
    a=Image.open(OUT+'coach-eye.png').convert('RGBA'); cx,cy,R=560,475,205; z=1.45; q=int(R/z); L=a.crop((cx-q,cy-q,cx+q,cy+q)).resize((2*R,2*R),Image.LANCZOS); mk=big(0,2*R,2*R,lambda d,k:d.ellipse((0,0,2*R*k,2*R*k),fill=(255,255,255,255))).split()[3]; a.paste(L,(cx-R,cy-R),mk)
    def g(d,k):
        import math; c=math.cos(2.35); s_=math.sin(2.35); d.line([(cx+c*R)*k,(cy+s_*R)*k,(cx+c*(R+190))*k,(cy+s_*(R+190))*k],fill='#06283f',width=52*k); d.ellipse([(cx-R)*k,(cy-R)*k,(cx+R)*k,(cy+R)*k],outline='#ffd23f',width=24*k); d.ellipse([(cx-R-5)*k,(cy-R-5)*k,(cx+R+5)*k,(cy+R+5)*k],outline='#06283f',width=6*k)
    a.alpha_composite(big(0,*a.size,g)); a.convert('RGB').save(OUT+'coach-eye.png'); open(OUT+'_e','w')
if os.path.exists(OUT+'swim-coach.png') and not os.path.exists(OUT+'_c'):
    a=Image.open(OUT+'swim-coach.png').convert('RGBA')
    def g(d,k):
        x0,y0,x1,y1=745,215,1190,405; d.polygon([(x0+70)*k,(y1-8)*k,(x0+170)*k,(y1-8)*k,(x0+20)*k,(y1+80)*k],fill='#ffd23f'); d.rounded_rectangle([x0*k,y0*k,x1*k,y1*k],52*k,fill='#ffd23f'); d.text(((x0+x1)/2*k,(y0+y1)/2*k),'LONG ARMS!',font=font(78*k),fill='#06283f',anchor='mm')
    a.alpha_composite(big(0,*a.size,g)); a.convert('RGB').save(OUT+'swim-coach.png'); open(OUT+'_c','w')
ims=[Image.open(OUT+k+'.png').resize((660,456)) for k in S if os.path.exists(OUT+k+'.png')]; W=Image.new('RGB',(660*3,456*((len(ims)+2)//3)))
for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*456))
W.save('/tmp/covers.jpg',quality=88)
