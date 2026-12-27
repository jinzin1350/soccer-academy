# Pictures for the covers, the app and the site, taken with the real players on the real field
from b import *; import os,math
OUT='/tmp/icart/'; os.makedirs(OUT,exist_ok=True); PI=math.pi
JS="""async([place,list,cam])=>{const G=__g,X=G.X,M=X.M,F=M.F,T=X.T;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);await X.place.ready;await new Promise(r=>setTimeout(r,700));for(const a of X.actors.slice())X.drop(a);G.scene.children.filter(o=>o.flight).forEach(o=>o.visible=false);
 for(const o of list){if(o.puck){const b=X.ball();b.position.set(...o.puck);b.scale.setScalar(o.k||1.15);b.rotation.set(...(o.r||[0,0,0]));continue}if(o.cone){const m=new T.Mesh(new T.ConeGeometry(.17,.42,18).translate(0,.21,0),new T.MeshStandardMaterial({color:'#ff7a1a',roughness:.5}));m.position.set(o.cone[0],0,o.cone[1]);m.castShadow=true;X.thing(m);continue}if(o.plate){const g=new T.Group;[[.24,'#c8102e',0],[.165,'#fff',.01],[.095,'#c8102e',.02]].forEach(([r,c,d])=>{const m=new T.Mesh(new T.CircleGeometry(r,40),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.rotation.y=Math.PI;m.position.z=-d;g.add(m)});g.position.set(...o.plate);X.thing(g);continue}if(o.arrow){o.line=o.arrow}
  if(o.line){const mt=new T.MeshBasicMaterial({color:o.col||'#ffc629',depthWrite:false,side:T.DoubleSide}),w=o.w||.2,p=o.line;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new T.Mesh(new T.PlaneGeometry(w,l+w*.4).rotateX(-Math.PI/2),mt);m.position.set((a[0]+b[0])/2,.04,(a[1]+b[1])/2);m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;X.thing(m)}const a=p[p.length-2],b=p[p.length-1],s=new T.Shape;s.moveTo(-w*2.2,0);s.lineTo(w*2.2,0);s.lineTo(0,w*4);const m=new T.Mesh(new T.ShapeGeometry(s).rotateX(Math.PI/2),mt);m.position.set(b[0],.042,b[1]);m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);m.renderOrder=3;X.thing(m);continue}
  const a=X.actor(G.look(o.who,o.team||'me',o.home!==false,o.o||{}));a.lod(1);a.time=o.tm??1;a.smile=o.smile??.5;a.brow=o.brow??0;a.at(o.x,o.z,o.yaw||0);const v=o.v||0,fn=new Function('M','P','F','a',o.fn);for(let i=0;i<40;i++){a.px=a.x-Math.sin(a.yaw)*v*.05;a.pz=a.z-Math.cos(a.yaw)*v*.05;a.time=o.tm??1;a.step(.05,P=>fn(M,P,F,a))}a.pl.mat.userData.u.blink.value=0;if(o.on){const b=X.ball(),q=a.blade(o.on,.13);b.position.set(q[0],Math.max(0,q[1]-.055),q[2]);b.scale.setScalar(1.15)}}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);const S=G.X.place.sun;S.shadow.mapSize.set(2048,2048);S.shadow.map?.dispose();S.shadow.map=null;const s=S.shadow.camera,k=cam[4]||5;s.left=s.bottom=-k;s.right=s.top=k;s.updateProjectionMatrix();G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();G.draw()}"""
RF=dict(a='#f4f5f7',b='#17191f',band='#17191f',style='stripes',shorts='#17191f',ink='#17191f',outline='#ffffff',socks='#17191f',boots='#17191f',gloves='#17191f',helmet='#17191f',number='R',stick=0)
GO=dict(goalie=1); NS=dict(stick=0)
sk=lambda v=5,ph=.72:f"M.skate(P,1,{v},{ph})"; hd=lambda s=0,r=1,v=4,ph=.7:f"M.handle(P,1,{s},{r},{{skate:[{v},{ph}]}})"; sh=lambda t,f='',h=.4:f"M.sweep(P,{t},{{pow:1,time:1,h:{h},fault:'{f}'}})"; bh=lambda t:f"M.backhand(P,{t},{{pow:1,time:1,h:.4}})"
RD="M.ready(P,1,.7)"; ID="M.idle(P,%d)"; CH="M.cheer(P,%s,0)"; GL_="M.goalie(P,1)"; BF=lambda s=0:f"M.butterfly(P,1,1,{s})"; SV=lambda k,x,y:f"M.save(P,1,'{k}',[{x},{y},.42],1)"; RC=lambda x=-.2:f"M.receive(P,1,{x},1,.2)"; PK="M.poke(P,.03,{time:1,x:-.1})"; ST=lambda d=1:f"M.stop(P,1,.45,{d})"; FO="M.faceoff(P,1,0)"; sg=lambda k:f"M.sign(P,'{k}',1,1)"; BK="M.back(P,1,4,.2)"; XO=lambda d=1:f"M.cross_(P,1,5,.42,{d})"
Z=12; GZ=22
S={
 'ice-rules':(1320,912,'pond',[dict(who='Coach',x=.95,z=Z+.5,yaw=PI*1.02,fn=sg('goal'),o=RF,smile=.5),dict(who='Zoe',x=-.40,z=Z-.35,yaw=PI*.96,fn=ID%1,smile=.9),dict(puck=[-.05,0,Z-1.5])],[[-.1,1.05,Z-4.3],[.30,.98,Z],35]),
 'ice-skate':(1320,912,'night',[dict(who='Maya',x=0,z=Z,yaw=PI+.42,v=5,fn=sk(5,.70),smile=.7)],[[1.35,.80,Z-3.5],[.05,.86,Z],37]),
 'ice-handle':(1320,912,'town',[dict(who='You',x=.25,z=Z,yaw=PI+.1,v=4,fn=hd(-.55,1,4.5,.70),on=1,smile=.5)]+[dict(cone=c) for c in [(-.75,Z-1.1),(1.45,Z-.1),(-1.3,Z+1.7),(1.5,Z+2.6)]],[[-.2,1.0,Z-4.0],[.12,.74,Z],36]),
 'ice-pass':(1320,912,'city',[dict(who='Aisha',x=-.95,z=Z-.6,yaw=1.05,fn=sh(.10,'',.05),smile=.5),dict(who='Leo',x=2.5,z=Z+1.9,yaw=-2.3,fn=RC(-.25),smile=.7),dict(puck=[1.0,0,Z+.55]),dict(line=[[.55,Z+.35],[1.5,Z+.85]],col='#1668b8',w=.07)],[[.35,1.45,Z-4.6],[.55,.66,Z+.2],38]),
 'ice-shot':(1320,912,'arena',[dict(who='You',x=1.0,z=GZ-3.4,yaw=-.28,fn=sh(-.10),on=1,smile=.3),dict(plate=[-.62,.98,GZ+.04]),dict(plate=[.62,.22,GZ+.04])],[[-.35,1.55,GZ-7.4],[.18,.80,GZ-2],37]),
 'ice-deke':(1320,912,'arena',[dict(who='You',x=.9,z=GZ-3.4,yaw=-.10,v=4,fn=hd(.95,-1,4.5,.2),on=-1,smile=.7),dict(who='Jay',team='Icebergs',x=-.35,z=GZ-1.05,yaw=PI-.3,fn=BF(-1),o=GO)],[[.1,1.25,GZ-7.0],[.12,.74,GZ-2],36]),
 'ice-goalie':(1320,912,'city',[dict(who='You',x=0,z=GZ-1.0,yaw=PI,fn=SV('glove',.55,1.18),o=GO,smile=.4),dict(puck=[-.78,1.24,GZ-1.75],r=[.6,0,.5],k=1.4)],[[.62,.72,GZ-4.6],[-.10,.86,GZ-1],37]),
 'ice-defend':(1320,912,'town',[dict(who='You',x=.55,z=Z-.4,yaw=.25,fn=PK,smile=.5),dict(who='Max',team='Owls',x=.35,z=Z+2.6,yaw=PI+.05,v=3,fn=hd(-.2,1,3.5,.2),on=1,smile=.1)],[[-3.6,1.15,Z-.9],[.35,.68,Z+1.0],42]),
 'ice-cup':(1320,912,'arena',[dict(who='You',x=0,z=-1.15,yaw=0,fn=FO,smile=.4),dict(who='Max',team='Comets',x=0,z=1.15,yaw=PI,fn=FO),dict(puck=[0,.55,0],r=[.4,0,.3],k=1.3),dict(who='Maya',x=3.6,z=-1.9,yaw=0,fn=RD),dict(who='Kai',x=-3.6,z=-1.9,yaw=0,fn=RD),dict(who='Tia',team='Comets',x=3.6,z=1.9,yaw=PI,fn=RD),dict(who='Jay',team='Comets',x=-3.6,z=1.9,yaw=PI,fn=RD)],[[-4.6,1.35,-1.1],[0,.70,.1],40,0,7]),
 'ice-eye':(1320,912,'pond',[dict(who='Noah',x=.55,z=Z,yaw=PI-.45,v=3,fn="M.skate(P,1,4,.72,{fault:'eyes'})",smile=.2),dict(who='Coach',home=False,x=-.90,z=Z+.35,yaw=PI*.80,fn=ID%1,smile=.7)],[[0,1.2,Z-4.3],[-.12,.92,Z],35]),
 'app-coach':(1080,528,'town',[dict(who='Coach',x=1.3,z=6.0,yaw=-.6,fn=ID%1,home=False,smile=.8),dict(who='Maya',x=.0,z=6.2,yaw=.6,fn=RD,smile=.6),dict(who='Leo',x=2.7,z=5.7,yaw=-.7,fn=RD,smile=.6)],[[-.6,1.3,10.2],[.62,.88,5.6],30]),
 'app-family':(1080,528,'pond',[dict(who='Zoe',x=1.15,z=6.0,yaw=-.25,fn=CH%.35,smile=1),dict(who='Coach',home=False,x=2.15,z=5.8,yaw=-.45,fn=ID%2,smile=.9)],[[-.4,1.2,9.5],[.25,1.02,5.6],33]),
 'app-join':(1080,528,'city',[dict(who=w,x=-2.1+i*1.05,z=6+(.3 if i%2 else 0),yaw=(-2.1+i*1.05)*-.12,fn=ID%i,smile=.9) for i,w in enumerate(['Leo','Aisha','You','Zoe','Sam'])],[[0,1.2,10.8],[0,.84,6],28]),
 'hero':(1672,941,'arena',[dict(who='You',x=0,z=Z,yaw=PI+.40,v=5,fn=hd(-.45,1,5,.70),on=1,smile=.8),dict(who='Kai',team='Icebergs',x=2.3,z=Z+1.9,yaw=PI+.65,v=5,fn=sk(5,.2),smile=.1),dict(who='Mei',x=-2.4,z=Z+3.6,yaw=PI-.1,v=5,fn=sk(5,.7),smile=.8)],[[-1.35,.85,Z-3.5],[.95,.98,Z],42]),
 'hero-m':(583,941,'arena',[dict(who='You',x=0,z=Z,yaw=PI+.35,v=5,fn=hd(-.45,1,5,.70),on=1,smile=.8),dict(who='Kai',team='Icebergs',x=1.1,z=Z+2.6,yaw=PI+.4,v=5,fn=sk(5,.2),smile=.1)],[[-.9,1.0,Z-3.6],[.02,-.10,Z],58]),
 'closing':(1672,941,'night',[dict(who='Tia',x=1.0,z=Z,yaw=PI*.97,fn=CH%.35,smile=1),dict(who='Noah',x=2.2,z=Z+.7,yaw=PI*1.04,fn=CH%.6,smile=1)],[[2.7,.6,Z-4.2],[2.4,1.12,Z],44]),
 'card-coaches':(768,687,'town',[dict(who='Coach',home=False,x=-.55,z=6,yaw=.4,fn=ID%1,smile=.8),dict(who='Leo',x=.60,z=6.1,yaw=-.35,fn=RD,smile=.6)],[[0,1.25,9.7],[.02,.82,6],33]),
 'card-families':(768,687,'pond',[dict(who='Zoe',x=-.55,z=6,yaw=.15,fn=CH%.35,smile=1),dict(who='Noah',x=.55,z=6.1,yaw=-.15,fn=CH%.6,smile=1)],[[0,1.15,9.9],[.02,1.02,6],34]),
 'card-players':(768,687,'arena',[dict(who='Jay',x=0,z=Z,yaw=PI+.35,v=5,fn=hd(-.5,1,5,.70),on=1,smile=.5)],[[-1.15,.95,Z-3.4],[-.14,.82,Z],38]),
 'field':(1200,900,'night',[dict(puck=[.9,0,10.6],k=1.4)],[[-6.5,1.6,3],[6,1.5,18],56]),
 'og':(1200,630,'arena',[dict(who='You',x=0,z=Z,yaw=PI+.40,v=5,fn=hd(-.45,1,5,.70),on=1,smile=.8),dict(who='Kai',team='Icebergs',x=2.2,z=Z+1.9,yaw=PI+.65,v=5,fn=sk(5,.2),smile=.1)],[[-1.35,.85,Z-3.9],[.8,.86,Z],38]),
}
if __name__=='__main__':
    ks=sys.argv[1:] or list(S)
    serve(8975)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl_,ls,cam=S[k]; G=Game(p,'ice-shot',w,h,8975,False); G.js(JS,[pl_,ls,cam]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    ims=[Image.open(OUT+k+'.png').convert('RGB') for k in ks]; ims=[i.resize((660,int(660*i.height/i.width))) if i.height<i.width else i.resize((280,456)) for i in ims]; H0=max(i.height for i in ims); W=Image.new('RGB',(1980,H0*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*H0))
    W.save('/tmp/icart.jpg',quality=88)
