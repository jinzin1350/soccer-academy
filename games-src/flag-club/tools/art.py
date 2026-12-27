# Pictures for the covers, the app and the site, taken with the real players on the real field
from b import *; import os,math
OUT='/tmp/fart/'; os.makedirs(OUT,exist_ok=True); PI=math.pi
JS="""async([place,list,cam])=>{const G=__g,X=G.X,M=X.M,F=M.F,T=X.T;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);await X.place.ready;await new Promise(r=>setTimeout(r,700));for(const a of X.actors.slice())X.drop(a);G.scene.children.filter(o=>o.flight).forEach(o=>o.visible=false);const aim=(b,v)=>b.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...v).normalize());
 for(const o of list){if(o.ball){const b=X.ball();b.position.set(...o.ball);aim(b,o.ax||[0,.1,1]);continue}
  if(o.line){const mt=new T.MeshBasicMaterial({color:o.col||'#ffc629',depthWrite:false,side:T.DoubleSide}),w=o.w||.2,p=o.line;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new T.Mesh(new T.PlaneGeometry(w,l+w*.4).rotateX(-Math.PI/2),mt);m.position.set((a[0]+b[0])/2,.04,(a[1]+b[1])/2);m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;X.thing(m)}const a=p[p.length-2],b=p[p.length-1],s=new T.Shape;s.moveTo(-w*2.2,0);s.lineTo(w*2.2,0);s.lineTo(0,w*4);const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(Math.PI/2),mt);m.position.set(b[0],.042,b[1]);m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;X.thing(m);continue}
  const a=X.actor(G.look(o.who,o.team||'me',o.home!==false,o.o||{}));a.lod(1);a.time=o.tm??1;a.smile=o.smile??.5;a.brow=o.brow??0;a.at(o.x,o.z,o.yaw||0);if(o.fl)a.fl=o.fl;if(o.hf)a.hf=o.hf;const v=o.v||0,fn=new Function('M','P','F','a',o.fn);for(let i=0;i<40;i++){a.px=a.x-Math.sin(a.yaw)*v*.05;a.pz=a.z-Math.cos(a.yaw)*v*.05;a.time=o.tm??1;a.step(.05,P=>fn(M,P,F,a))}a.pl.mat.userData.u.blink.value=0;if(a.b&&!o.nob){const b=X.ball();b.position.set(...a.ball());aim(b,a.axis())}}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);const S=G.X.place.sun;S.shadow.mapSize.set(2048,2048);S.shadow.map?.dispose();S.shadow.map=null;const s=S.shadow.camera,k=cam[4]||5;s.left=s.bottom=-k;s.right=s.top=k;s.updateProjectionMatrix();G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();G.draw()}"""
UM=dict(a='#f4f5f7',b='#1b1f29',style='stripes',shorts='#1b1f29',ink='#1b1f29',outline='#ffffff',socks='#1b1f29',boots='#1b1f29',number='R',hat='cap',brim='#1b1f29',capInk='#fff',flagC=None)
ps=lambda t,f='':f"M.pass(P,{t},{{time:1,fault:'{f}'}})"
gr=lambda y=1.6,x=0,z=.42,g=0,run='null':f"M.grab(P,1,[{x},{y},{z}],1,{g},{{run:{run}}})"
pl=lambda x,y,z,t=0:f"M.pull(P,{t},[{x},{y},{z}],{{time:1}})"
ca=lambda v,ph:f"M.carry(P,1,{v},{ph},{{}})"; cut=lambda v,ph,d,u:f"M.carry(P,1,{v},{ph},{{}});M.cut(P,{d},{u})"
rn=lambda v,ph:f"M.runner(P,1,{v},{ph})"; sg=lambda k:f"M.sign(P,'{k}',1,1)"; ID="M.idle(P,1,%d)"; RD="M.ready(P,1,.9)"; RL="M.ready(P,1,.5)"; CH="M.cheer(P,%s)"; ST="M.stand(P,1,{})"; HO="M.hold(P,1,{})"; SN="M.snap(P,-.3,1)"
Z=23
line=lambda z,t='Hawks':[dict(who='Leo',x=0,z=z-.55,fn=SN),dict(who='Aisha',x=6.4,z=z-.5,fn=RD),dict(who='Sam',x=-6.4,z=z-.5,fn=RD),dict(who='Mei',x=3.4,z=z-1.0,fn=RD),dict(ball=[0,.12,z])]
de=lambda z,t='Hawks':[dict(who='Kai',team=t,x=6.0,z=z+3.8,yaw=PI,fn=RD),dict(who='Tia',team=t,x=-6.0,z=z+3.8,yaw=PI,fn=RD),dict(who='Max',team=t,x=3.0,z=z+3.4,yaw=PI,fn=RD),dict(who='Zoe',team=t,x=0,z=z+9,yaw=PI,fn=RD),dict(who='Noah',team=t,x=-1.6,z=z+6.4,yaw=PI,fn=RD)]
S={
 'flag-rules':(1320,912,'park',[dict(who='Coach',x=.95,z=20.4,yaw=PI*1.02,fn=sg('touchdown'),o=UM,smile=.4),dict(who='Zoe',x=-.35,z=19.4,yaw=PI*.96,fn=ST,smile=.9)],[[-.1,1.05,15.9],[.40,1.12,20],33]),
 'flag-throw':(1320,912,'stadium',[dict(who='You',x=0,z=Z,yaw=.35,fn=ps(-.22),smile=.3)],[[1.15,1.05,Z+3.0],[.1,1.12,Z],35]),
 'flag-catch':(1320,912,'sunset',[dict(who='Leo',x=0,z=Z,yaw=PI*.92,fn=gr(1.78,.02,.36),smile=.7),dict(ball=[.20,2.02,Z-.72],ax=[-.35,-.1,1])],[[1.6,.72,Z-3.2],[.12,1.30,Z-.2],41]),
 'flag-routes':(1320,912,'school',[dict(who='Maya',x=.9,z=Z,yaw=PI+.75,v=5,fn=rn(5.4,.22),smile=.5),dict(line=[[3.6,Z+5.5],[3.4,Z+1.8],[-1.7,Z-2.0]],w=.15)],[[-1.6,1.35,Z-3.3],[.72,.84,Z-.1],36]),
 'flag-pull':(1320,912,'park',[dict(who='Max',team='Lynx',x=.32,z=Z+.1,yaw=PI+.25,v=4,fn=ca(4.6,.18),fl=[1,1],smile=.1),dict(who='Aisha',x=-.58,z=Z-.62,yaw=.72,fn=pl(.10,.74,.62),smile=.6)],[[-1.35,.85,Z-3.9],[-.05,.78,Z-.2],36]),
 'flag-run':(1320,912,'night',[dict(who='You',x=0,z=Z,yaw=PI-.45,v=5,fn=ca(5.4,.70),smile=.8),dict(who='Kai',team='Comets',x=-1.55,z=Z+.55,yaw=1.9,fn=pl(.05,.80,.75,-.05),smile=.1),dict(who='Tia',team='Comets',x=1.75,z=Z+2.1,yaw=PI+.5,v=5,fn=rn(5,.3))],[[1.2,.72,Z-3.8],[-.18,.88,Z],41]),
 'flag-read':(1320,912,'school',[dict(who='You',x=0,z=Z-5,yaw=.1,fn=ps(-.62),smile=.3),dict(who='Aisha',x=3.2,z=Z+3.2,yaw=.5,v=5,fn=rn(5,.2)),dict(who='Kai',team='Bears',x=2.2,z=Z+3.4,yaw=.7,v=5,fn=rn(5,.6)),dict(who='Sam',x=-3.0,z=Z+1.0,yaw=PI,fn=gr(1.35)),dict(who='Leo',x=.1,z=Z-.4,fn=RD),dict(who='Tia',team='Bears',x=-5.6,z=Z+5,yaw=2.5,v=4,fn=rn(4,.3))],[[-1.5,2.1,Z-9.0],[.1,.85,Z-1.5],38,0,9]),
 'flag-plays':(1320,912,'park',line(Z)+[dict(who='You',x=0,z=Z-5,fn=HO)]+[dict(line=[[6.4,Z+.2],[6.4,Z+3.4],[.6,Z+8]],w=.42),dict(line=[[-6.4,Z+.2],[-6.4,Z+4.4],[-10.4,Z+4.5]],col='#5be0ff',w=.42),dict(line=[[3.4,Z-.2],[3.4,Z+10.5]],col='#ff8fb3',w=.42)],[[0,10.5,Z-12.0],[-.4,0,Z+1.4],44,0,14]),
 'flag-cup':(1320,912,'stadium',line(Z)+de(Z,'Thunder')+[dict(who='You',x=0,z=Z-4.2,fn=RL)],[[2.6,1.55,Z-8.2],[-.35,.80,Z],38,0,12]),
 'flag-eye':(1320,912,'sunset',[dict(who='Noah',x=.5,z=Z,yaw=PI-.55,fn=ps(-.32,'elbow'),smile=.2),dict(who='Coach',home=False,x=-.85,z=Z+.35,yaw=PI*.78,fn=ID%1,smile=.7)],[[0,1.25,Z-4.2],[-.12,.98,Z],33]),
 'app-coach':(1080,528,'park',[dict(who='Coach',x=1.3,z=6.0,yaw=-.6,fn=ID%1,home=False,smile=.8),dict(who='Maya',x=.1,z=6.2,yaw=.6,fn=ST,smile=.6),dict(who='Leo',x=2.6,z=5.7,yaw=-.7,fn=RL,smile=.6)],[[-.7,1.35,9.6],[.3,.98,5.6],29]),
 'app-family':(1080,528,'sunset',[dict(who='Zoe',x=1.15,z=6.0,yaw=-.25,fn=CH%.35,smile=1),dict(who='Coach',home=False,x=2.0,z=5.8,yaw=-.45,fn=ID%2,smile=.9)],[[-.4,1.3,9.3],[.25,1.10,5.6],32]),
 'app-join':(1080,528,'park',[dict(who=w,x=-1.9+i*.95,z=6+(.3 if i%2 else 0),yaw=(-1.9+i*.95)*-.12,fn=(ST if i==2 else ID%i),smile=.9) for i,w in enumerate(['Leo','Aisha','You','Zoe','Sam'])],[[0,1.25,10.4],[0,.92,6],27]),
 'hero':(1672,941,'stadium',[dict(who='You',x=0,z=Z,yaw=PI+.35,v=5,fn=ca(5.4,.70),smile=.8),dict(who='Kai',team='Hawks',x=1.75,z=Z+1.0,yaw=PI+.95,fn=pl(0,.82,.75,-.05),smile=.1),dict(who='Tia',team='Hawks',x=-1.9,z=Z+3.0,yaw=PI-.5,v=5,fn=rn(5,.3)),dict(who='Mei',x=3.4,z=Z+4.4,yaw=PI+.1,v=5,fn=rn(5,.6),smile=.8)],[[-1.15,.85,Z-3.0],[.82,1.12,Z],42]),
 'hero-m':(583,941,'stadium',[dict(who='You',x=0,z=Z,yaw=PI+.35,v=5,fn=ca(5.4,.70),smile=.8),dict(who='Kai',team='Hawks',x=.9,z=Z+2.0,yaw=PI+.6,v=5,fn=rn(5,.3),smile=.1)],[[-.85,1.05,Z-3.0],[.12,-.12,Z],60]),
 'closing':(1672,941,'sunset',[dict(who='Tia',x=1.2,z=Z,yaw=PI*.96,fn=gr(1.80,.02,.34),smile=.8),dict(ball=[1.35,2.22,Z-1.0],ax=[-.3,-.1,1])],[[2.7,.5,Z-3.6],[2.2,1.35,Z],46]),
 'card-coaches':(768,687,'park',[dict(who='Coach',home=False,x=-.45,z=6,yaw=.4,fn=ID%1,smile=.8),dict(who='Leo',x=.55,z=6.1,yaw=-.35,fn=ST,smile=.6)],[[0,1.3,9.4],[.02,.92,6],31]),
 'card-families':(768,687,'sunset',[dict(who='Zoe',x=-.45,z=6,yaw=.15,fn=CH%.35,smile=1),dict(who='Noah',x=.5,z=6.1,yaw=-.15,fn=CH%.6,smile=1)],[[0,1.2,9.6],[.02,1.08,6],33]),
 'card-players':(768,687,'stadium',[dict(who='Jay',x=0,z=Z,yaw=PI+.4,fn=ps(-.24),smile=.4)],[[-.95,1.0,Z-2.9],[-.08,1.08,Z],35]),
 'field':(1200,900,'sunset',[dict(ball=[.6,.16,24],ax=[1,.1,.5])],[[-7,1.5,18],[9,1.6,32],56]),
 'og':(1200,630,'stadium',[dict(who='You',x=0,z=Z,yaw=PI+.35,v=5,fn=ca(5.4,.70),smile=.8),dict(who='Kai',team='Hawks',x=1.65,z=Z+1.0,yaw=PI+.95,fn=pl(0,.82,.75,-.05),smile=.1)],[[-1.2,.80,Z-3.9],[.75,.95,Z],36]),
}
if __name__=='__main__':
    ks=sys.argv[1:] or list(S)
    serve(8975)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl_,ls,cam=S[k]; G=Game(p,'flag-throw',w,h,8975,False); G.js(JS,[pl_,ls,cam]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    ims=[Image.open(OUT+k+'.png').convert('RGB') for k in ks]; ims=[i.resize((660,int(660*i.height/i.width))) if i.height<i.width else i.resize((280,456)) for i in ims]; H0=max(i.height for i in ims); W=Image.new('RGB',(1980,H0*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*H0))
    W.save('/tmp/fart.jpg',quality=88)
