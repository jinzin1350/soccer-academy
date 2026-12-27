# Pictures for the covers, the app and the site, taken with the real players on the real field
from b import *; import os
OUT='/tmp/bart/'; os.makedirs(OUT,exist_ok=True)
JS="""async([place,list,cam,noball])=>{const G=__g,X=G.X,M=X.M,F=M.F;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);await X.place.ready;await new Promise(r=>setTimeout(r,700));for(const a of X.actors.slice())X.drop(a);G.scene.children.filter(o=>o.flight).forEach(o=>o.visible=false);
 for(const o of list){if(o.ball){const b=X.ball(o.col);b.position.set(...o.ball);b.rotation.set(.5,.3,.2);continue}const a=X.actor(G.look(o.who,o.team||'me',o.home!==false,o.o||{}));a.lod(1);a.time=o.tm??1;a.smile=o.smile??.5;a.brow=o.brow??0;a.at(o.x,o.z,o.yaw||0);const fn=new Function('M','P','F','a',o.fn);for(let i=0;i<40;i++){a.px=a.x;a.pz=a.z;a.time=o.tm??1;a.step(.05,P=>fn(M,P,F,a),{mir:o.mir})}if(o.op)o.op;a.pl.mat.userData.u.blink.value=0;if(a.b&&!o.nob){const b=X.ball(o.col);b.position.set(...a.ball());b.rotation.set(.6,.4+(o.x||0),.2)}}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);G.X.place.sun.shadow.mapSize.set(2048,2048);G.X.place.sun.shadow.map?.dispose();G.X.place.sun.shadow.map=null;const s=G.X.place.sun.shadow.camera;s.left=s.bottom=-(cam[4]||5);s.right=s.top=(cam[4]||5);s.updateProjectionMatrix();G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();G.draw()}"""
import math; PI=math.pi
HM=dict(hat='helmet'); GL=dict(mitt=1); UM=dict(a='#24344f',shorts='#8d939c',b='#141a26',ink='#24344f',outline='#24344f',brim='#141a26',number=0)
sw=lambda t,y=.8:f"M.swing(P,{t},{{time:1,y:{y}}});return null"
pi=lambda t:f"M.pitch(P,{t},{{}});return P.ball"
to=lambda t:f"M.toss(P,{t},{{}});return P.ball"
gr=lambda u,g=0,x=0:f"M.grounder(P,1,[{x},.09,.5],{u},{g});return P.ball"
fl=lambda u,g=0,y=1.55,x=.1:f"M.fly(P,1,[{x},{y},.4],{u},{g});return P.ball"
st=lambda u,g=0:f"M.stretch(P,1,[0,1.1,.6],{u},{g});return P.ball"
rn=lambda v,ph:f"M.runner(P,1,{v},{ph})"; sl=lambda t:f"M.slide(P,{t})"; sg=lambda k:f"M.sign(P,'{k}',1,1)"; ID="M.idle(P,1,%d)"; RD="M.ready(P,1,1)"; SQ="M.squat(P,1,[0,.62,.5])"; CH="M.cheer(P,%s)"; HOLD="M.idle(P,1,1);P[F.HL]=0;return null"
B1=(-12.93,12.93); 
bat=lambda who,t,y=.8,team='me',home=True,**k:dict(dict(who=who,team=team,home=home,x=.91,z=0,yaw=0,fn=sw(t,y),o=HM),**k)
S={
 'base-rules':(1320,912,'park',[dict(who='Zoe',x=-12.6,z=12.3,yaw=-.8,fn=sl(.62),o=HM,smile=.9),dict(who='Coach',x=-14.6,z=14.9,yaw=2.2,fn=sg('safe'),o=UM,smile=.3),dict(who='Kai',team='Geese',x=-13.0,z=13.9,yaw=2.5,fn=st(.9,.5),o=GL)],[[-9.6,1.0,9.9],[-13.2,.80,13.6],36]),
 'base-bat':(1320,912,'park',[bat('You',.0),dict(ball=[-.10,.82,.55])],[[-2.0,1.05,2.35],[.42,.80,.1],36]),
 'base-pitch':(1320,912,'school',[dict(who='Maya',x=0,z=14.02,yaw=3.1416,fn=pi(-.03),o=GL,smile=.3)],[[1.9,.95,10.0],[-.15,.92,13.1],33]),
 'base-fly':(1320,912,'park',[dict(who='Leo',x=4,z=36,yaw=2.9,fn=fl(1,0,1.6,.05),o=GL,smile=.6),dict(ball=[4.1,2.0,35.3])],[[5.9,.45,33.4],[4.0,1.22,35.9],41]),
 'base-throw':(1320,912,'sunset',[dict(who='Jay',x=6,z=24,yaw=-2.1,fn=to(-.05),o=GL,smile=.3)],[[2.3,.9,23.1],[5.6,.95,23.7],38]),
 'base-field':(1320,912,'school',[dict(who='Aisha',x=5.2,z=22,yaw=3.0,fn=gr(1),o=GL),dict(ball=[5.15,.06,20.6]),dict(who='Max',team='Geese',home=False,x=7.5,z=18.0,yaw=.6,fn=rn(5.5,.2),o=HM)],[[4.1,.45,18.9],[5.35,.62,22],36]),
 'base-run':(1320,912,'sunset',[dict(who='You',x=-1.25,z=24.75,yaw=.80,fn=sl(.55),o=HM,smile=.8),dict(who='Mei',team='Robins',x=.45,z=26.5,yaw=-2.3,fn=st(1),o=GL),dict(ball=[-.7,1.35,24.6])],[[2.35,.75,22.9],[-.30,.66,25.75],37]),
 'base-derby':(1320,912,'night',[bat('Tia',.02,.8,smile=.8),dict(ball=[-.75,1.35,1.25])],[[-2.9,.62,.9],[.15,1.10,.35],40]),
 'base-cup':(1320,912,'stadium',[bat('Sam',-.45,team='Falcons',home=False),dict(who='Maya',x=0,z=-1.2,yaw=0,fn=SQ,o=GL),dict(who='Coach',x=.15,z=-2.7,yaw=0,fn=sg('strike'),o=UM)],[[-1.6,1.25,4.2],[.45,.83,-.6],33]),
 'base-eye':(1320,912,'school',[bat('Noah',-.3,x=.4,z=6),dict(who='Coach',x=-1.05,z=5.3,yaw=.75,fn=ID%1,home=False,smile=.7)],[[-2.4,1.25,9.4],[-.25,.88,5.8],33]),
 'app-coach':(1080,528,'park',[dict(who='Coach',x=1.35,z=6.0,yaw=-.75,fn=ID%1,home=False,smile=.8),dict(who='Maya',x=.1,z=6.2,yaw=.9,fn=RD,o=GL,smile=.6),bat('Leo',-1.0,x=2.7,z=5.1,smile=.6)],[[-.7,1.35,9.6],[.3,.98,5.6],29]),
 'app-family':(1080,528,'sunset',[dict(who='Zoe',x=1.15,z=6.0,yaw=-.25,fn=CH%.35,o={},smile=1),dict(who='Coach',home=False,x=2.0,z=5.8,yaw=-.45,fn=ID%2,smile=.9)],[[-.4,1.3,9.3],[.25,1.10,5.6],32]),
 'app-join':(1080,528,'park',[dict(who=w,x=-1.9+i*.95,z=6+(.3 if i%2 else 0),yaw=(-1.9+i*.95)*-.12,fn=ID%i,smile=.9,o=[GL,HM,GL,HM,{}][i]) for i,w in enumerate(['Leo','Aisha','You','Zoe','Sam'])],[[0,1.25,10.4],[0,.92,6],27]),
 'hero':(1672,941,'stadium',[bat('You',-.012,smile=.5),dict(ball=[-.42,.95,.95]),dict(who='Mei',team='Robins',x=0,z=-1.25,yaw=0,fn=SQ,o=GL),dict(who='Coach',x=.1,z=-2.8,yaw=0,fn=ID%1,o=UM)],[[-2.5,1.0,3.0],[-.10,1.02,-.2],41]),
 'hero-m':(583,941,'stadium',[bat('You',-.012,smile=.5),dict(ball=[-.42,.95,.95])],[[-1.9,1.25,3.0],[.25,-.30,-.1],60]),
 'closing':(1672,941,'sunset',[dict(who='Tia',x=1.2,z=33,yaw=2.95,fn=fl(1,0,1.6,.05),o=GL,smile=.6),dict(ball=[1.05,2.05,32.3])],[[2.6,.42,29.6],[2.25,1.45,33],46]),
 'card-coaches':(768,687,'park',[dict(who='Coach',home=False,x=-.45,z=6,yaw=.5,fn=ID%1,smile=.8),dict(who='Leo',x=.55,z=6.1,yaw=-.4,fn=RD,o=GL,smile=.6)],[[0,1.3,9.4],[.02,.92,6],31]),
 'card-families':(768,687,'sunset',[dict(who='Zoe',x=-.45,z=6,yaw=.15,fn=CH%.35,smile=1),dict(who='Noah',x=.5,z=6.1,yaw=-.15,fn=CH%.6,smile=1)],[[0,1.2,9.6],[.02,1.08,6],33]),
 'card-players':(768,687,'stadium',[dict(who='Jay',x=0,z=14.02,yaw=3.1416,fn=pi(-.10),o=GL,smile=.4)],[[1.5,.85,10.7],[-.05,.86,13.4],32]),
 'field':(1200,900,'sunset',[],[[0,3.6,-2.6],[0,.6,12],58]),
 'og':(1200,630,'stadium',[bat('You',-.012,smile=.5),dict(ball=[-.42,.95,.95]),dict(who='Mei',team='Robins',x=0,z=-1.25,yaw=0,fn=SQ,o=GL)],[[-2.3,1.0,2.8],[.15,.95,-.1],38]),
}
if __name__=='__main__':
    ks=sys.argv[1:] or list(S)
    serve(8975)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl,ls,cam=S[k]; G=Game(p,'base-bat',w,h,8975,False); G.js(JS,[pl,ls,cam,0]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    ims=[Image.open(OUT+k+'.png') for k in ks]; ims=[i.resize((660,int(660*i.height/i.width))) for i in ims]; H0=max(i.height for i in ims); W=Image.new('RGB',(1980,H0*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*H0))
    W.save('/tmp/bart.jpg',quality=88)
