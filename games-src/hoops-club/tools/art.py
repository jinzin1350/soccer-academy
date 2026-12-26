# Pictures for the covers, the app and the site, taken with the real players on the real court
from b import *; import os
OUT='/tmp/hart/'; os.makedirs(OUT,exist_ok=True)
JS="""([place,list,cam,noball])=>{const G=__g,X=G.X,M=X.M,F=M.F;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);for(const a of X.actors.slice())X.drop(a);G.scene.children.filter(o=>o.flight).forEach(o=>o.visible=false);
 for(const o of list){if(o.ball){const b=X.ball(o.col);b.position.set(...o.ball);b.rotation.set(.5,.3,.2);continue}const a=X.actor(G.look(o.who,o.team||'me',o.home!==false));a.lod(1);a.time=o.tm??1;a.smile=o.smile??.5;a.brow=o.brow??0;a.at(o.x,o.z,o.yaw||0);const fn=new Function('M','P','F','a',o.fn);for(let i=0;i<40;i++){a.px=a.x;a.pz=a.z;a.time=o.tm??1;a.step(.05,P=>fn(M,P,F,a),{mir:o.mir})}a.pl.mat.userData.u.blink.value=0;if(a.b&&!o.nob){const b=X.ball(o.col);b.position.set(...a.ball());b.rotation.set(.6,.4+(o.x||0),.2)}}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);G.X.place.sun.shadow.mapSize.set(2048,2048);G.X.place.sun.shadow.map?.dispose();G.X.place.sun.shadow.map=null;const s=G.X.place.sun.shadow.camera;s.left=s.bottom=-5;s.right=s.top=5;s.updateProjectionMatrix();G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();G.draw()}"""
import math; PI=math.pi
H=lambda t,T=.62,hi=.56,side=-1,want='',deep=.9:f"const H=new M.Handle({{T:{T},hi:{hi},side:{side}}});{'H.want=%r;'%want if want else ''}for(let i=0;i<{int(t*100)};i++)H.step(.01);M.dribbleBody(P,H,a.time,{deep});return H.pose(P)"
RUN=lambda v,ph,t,side=-1,low=0:f"M.moveBody(P,a.time,{v},0,1,{ph},.35);const H=new M.Handle({{T:.5,hi:.72,x:.27,z:.32,side:{side}}});for(let i=0;i<{int(t*100)};i++)H.step(.01);{'P[F.py]-=.1;P[F.cpitch]+=.25;P[F.hpitch]-=.25;' if low else ''}return H.pose(P,{{fwd:.6}})"
SH=lambda t,j=.3:f"const b=M.shoot(P,{t},{{jump:{j},time:a.time}});return {'null' if t>0 else 'b'}"
SL="M.slide(P,a.time,.35,1,1.6)"; CT="M.contest(P,a.time,1,%s)"
S={
 'hoops-dribble':(1320,912,'gym',[dict(who='You',x=0,z=3.4,yaw=.1,fn=H(.52,want='cross'),smile=.8)],[[.55,.80,6.25],[0,.80,3.4],33]),
 'hoops-shot':(1320,912,'gym',[dict(who='Aisha',x=.5,z=3.4,yaw=PI+.15,fn=SH(-.10),smile=.3)],[[3.1,1.55,4.9],[-.15,1.72,2.2],48]),
 'hoops-layup':(1320,912,'street',[dict(who='Leo',x=.62,z=.75,yaw=PI+.55,fn="return M.layup(P,-.05,{time:a.time})",smile=.6)],[[2.6,1.35,2.9],[.25,1.95,.25],50]),
 'hoops-pass':(1320,912,'gym',[dict(who='Maya',x=-1.2,z=3.2,yaw=1.35,fn="M.pass(P,.04,'chest',{time:a.time});return null",smile=.6),dict(who='Noah',x=1.55,z=3.75,yaw=-1.75,fn="M.receive(P,a.time,[0,1.12,.6],0);return null",smile=.7),dict(who='Kai',team='Sharks',x=.35,z=2.45,yaw=.4,fn=CT%0),dict(ball=[.25,1.16,3.52])],[[.2,1.45,7.4],[.18,.95,3.4],34]),
 'hoops-cross':(1320,912,'street',[dict(who='You',x=.1,z=5.2,yaw=.05,fn=RUN(4.2,.12,.30,side=-1,low=1),smile=.7),dict(who='Zoe',team='Bulls',x=-1.05,z=3.9,yaw=.9,fn=SL),dict(who='Jay',team='Wolves',x=1.35,z=3.4,yaw=-.6,fn=SL)],[[.5,.85,8.1],[.1,.88,4.8],42,.05]),
 'hoops-defense':(1320,912,'arena',[dict(who='You',x=0,z=3.6,yaw=.08,fn=SL,smile=.2,brow=1),dict(who='Mei',team='Lynx',x=.75,z=5.0,yaw=PI-.1,fn=RUN(2.2,.3,.1,side=1))],[[-1.25,1.15,6.4],[.2,.86,3.9],42]),
 'hoops-rebound':(1320,912,'sunset',[dict(who='Tia',x=.1,z=1.4,yaw=.35,fn="return M.rebound(P,.04,{time:a.time})",smile=.6),dict(who='Max',team='Foxes',x=-.65,z=1.25,yaw=.6,fn="M.rebound(P,-.10,{time:a.time,miss:true});return null"),dict(who='Sam',team='Foxes',x=.95,z=.95,yaw=-.2,fn="M.boxout(P,a.time);P[F.hpitch]=-.5")],[[.9,.62,4.6],[.1,1.65,1.0],50]),
 'hoops-spots':(1320,912,'arena',[dict(who='You',x=-.6,z=4.6,yaw=PI-.13,fn=SH(.10)),dict(ball=[-.62,2.75,3.0]),dict(ball=[-.42,3.05,1.6],col='#ffc21f'),dict(ball=[.02,2.62,.02])],[[-1.5,1.25,7.3],[-.25,2.05,1.5],46]),
 'hoops-3x3':(1320,912,'street',[dict(who='You',x=.3,z=3.0,yaw=PI-.3,fn=RUN(3.6,.4,.1,side=-1),smile=.6),dict(who='Jay',team='Storm',x=-.25,z=1.9,yaw=.25,fn=SL),dict(who='Maya',x=-2.6,z=2.6,yaw=1.4,fn="M.receive(P,a.time,[0,1.2,.5],0);return null",smile=.8),dict(who='Zoe',team='Storm',x=-1.8,z=1.7,yaw=.5,fn=SL),dict(who='Leo',x=2.7,z=1.7,yaw=-1.0,fn="M.moveBody(P,a.time,3,0,1,.2,.3)"),dict(who='Mei',team='Storm',x=1.8,z=1.2,yaw=.2,fn=CT%0)],[[.9,2.6,7.4],[.1,.85,1.9],42]),
 'hoops-eye':(1320,912,'gym',[dict(who='Sam',x=0,z=3.4,yaw=-.05,fn="return M.shoot(P,-.26,{time:a.time,elbow:1})",smile=.1)],[[-.5,1.30,6.6],[.35,1.05,3.4],36]),
}
T5=lambda n:[dict(who=w,x=-1.8+i*.9,z=3.4+(.25 if i%2 else 0),yaw=(-1.8+i*.9)*-.12,fn='M.idle(P,a.time+%d,%d)'%(i,i),smile=.9) for i,w in enumerate(n)]
S.update({
 'app-coach':(1080,528,'gym',[dict(who='Coach',x=1.25,z=3.6,yaw=-.75,fn="M.idle(P,a.time,1);P[F.AR]=1.35;P[F.AR+1]=.35;P[F.AR+3]=.35",smile=.8,team='me',home=False),dict(who='Maya',x=.1,z=3.9,yaw=.9,fn=H(.52,.62,.58,1),smile=.6),dict(who='Noah',x=2.5,z=2.4,yaw=-.5,fn=H(.2,.62,.58),smile=.6)],[[-.7,1.35,7.2],[.15,1.05,3.2],30]),
 'app-family':(1080,528,'sunset',[dict(who='Aisha',x=1.1,z=3.6,yaw=-.35,fn="M.holdPose(P,a.time,.1);return [-.085,.93,.285]",smile=1),dict(who='Coach',team='me',home=False,x=2.0,z=3.4,yaw=-.45,fn="M.idle(P,a.time,2);P[F.AL]=.2",smile=.9)],[[-.4,1.3,6.9],[.2,1.1,3.2],32]),
 'app-join':(1080,528,'gym',T5(['Leo','Aisha','You','Zoe','Sam']),[[0,1.25,7.6],[0,.98,3.4],27]),
 'hero':(1672,941,'arena',[dict(who='You',x=1.15,z=3.6,yaw=-.35,fn=RUN(4.2,.12,.30,side=-1,low=1),smile=.8),dict(who='Mei',team='Storm',x=.45,z=2.3,yaw=.35,fn=SL),dict(who='Maya',x=3.2,z=2.2,yaw=-.9,fn="M.receive(P,a.time,[0,1.2,.5],0);return null",smile=.8),dict(who='Max',team='Storm',x=2.5,z=1.3,yaw=.1,fn=CT%0)],[[-.35,1.0,7.4],[.05,1.25,2.6],40]),
 'closing':(1672,941,'sunset',[dict(who='Tia',x=1.2,z=2.6,yaw=PI+.45,fn=SH(-.02,.3))],[[-.6,.9,6.2],[-.1,1.95,1.0],50]),
 'card-coaches':(768,687,'gym',[dict(who='Coach',team='me',home=False,x=-.45,z=3.4,yaw=.5,fn="M.idle(P,a.time,1);P[F.AR]=.9;P[F.AR+3]=1.3;P[F.AL]=.3",smile=.8),dict(who='Leo',x=.55,z=3.5,yaw=-.5,fn="M.holdPose(P,a.time,.15);return [-.085,.93,.285]",smile=.6)],[[0,1.35,6.5],[.02,1.05,3.4],33]),
 'card-families':(768,687,'street',[dict(who='Zoe',x=-.4,z=3.4,yaw=.2,fn="M.idle(P,a.time);P[F.AL]=2.7;P[F.AL+1]=.35;P[F.AL+3]=.4",smile=1),dict(who='Noah',x=.45,z=3.5,yaw=-.15,fn="M.holdPose(P,a.time,.1);return [-.085,.93,.285]",smile=1)],[[0,1.25,6.4],[.02,1.0,3.4],33]),
 'card-players':(768,687,'arena',[dict(who='Jay',x=0,z=3.4,yaw=.2,fn=H(.86,want='legs'),smile=.7)],[[.5,.85,6.2],[0,.82,3.4],32]),
 'og':(1200,630,'arena',[dict(who='You',x=1.0,z=3.6,yaw=-.3,fn=RUN(4.2,.12,.30,side=-1,low=1),smile=.8),dict(who='Mei',team='Storm',x=.1,z=2.3,yaw=.35,fn=SL)],[[.1,1.0,7.2],[.25,1.1,2.6],36]),
})
if __name__=='__main__':
    ks=sys.argv[1:] or list(S)
    serve(8975)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl,ls,cam=S[k]; G=Game(p,'hoops-shot',w,h,8975,False); G.js(JS,[pl,ls,cam,0]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    ims=[Image.open(OUT+k+'.png') for k in ks]; ims=[i.resize((660,int(660*i.height/i.width))) for i in ims]; H0=max(i.height for i in ims); W=Image.new('RGB',(1980,H0*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*H0))
    W.save('/tmp/hart.jpg',quality=88)
