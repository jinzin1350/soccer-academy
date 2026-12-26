# Covers of the fighting games: the real fighters in the middle of a move
from b import *; import os,math
OUT='/tmp/kart/'; os.makedirs(OUT,exist_ok=True)
JS="""([place,list,cam,fx])=>{const G=__g,X=G.X,M=X.M,F=M.F,W=G.FT;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);for(const a of X.actors.slice())X.drop(a);
 for(const o of list){const a=X.actor(o.bot?{robot:o.bot,scale:o.sc||1}:o.foe!==undefined?{...G.FOES[o.foe].look,...(o.look||{}),scale:o.sc||G.FOES[o.foe].k}:{...W.wear(o.who),...(o.look||{}),scale:o.sc||1});a.lod(1);a.time=o.tm??1;a.smile=o.smile??.3;a.brow=o.brow??0;const f=o.f||1,b={st:'atk',f:0,y:0,vy:0,dur:30,...o.b};if(b.id)b.m=W.MV[b.id];const v={...o.v};a.at(o.x,o.z||0,f*Math.PI/2+(o.dy||0));for(let i=0;i<34;i++){a.px=a.x;a.pz=a.z;a.time=o.tm??1;a.step(.05,P=>{if(b.st==='guard'){M.guard(P,a.time)}else if(b.st==='fn'){new Function('M','P','F','a',o.fn)(M,P,F,a)}else W.write(P,b,{...v,fallT:a.time-(v.ft||0),airT:-9},a.time);if(o.fn2)new Function('M','P','F','a',o.fn2)(M,P,F,a);if(o.up)P[F.ry]+=o.up;return null},{mir:f<0})}a.pl.mat.userData.u.blink.value=0;a.pl.face(0,.001)}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);G.X.place.sun.shadow.mapSize.set(2048,2048);G.X.place.sun.shadow.map?.dispose();G.X.place.sun.shadow.map=null;G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);
 const Q=new W.Fx(G.scene);for(const [x,y,z,col,s,k] of fx){if(k==='ring')Q.ring(x,z,col,s,.6);else if(k==='dust')Q.dust(x,z,16,s);else Q.spark(x,y,z,col,s,22,0)}Q.step(.085,innerHeight*1.5);G.draw()}"""
A=lambda who,x,f,id,fr,**k:dict(who=who,x=x,f=f,b=dict(id=id,f=fr,**k.pop('b',{})),**k)
S={
 'karate-clash':(1320,912,'roof',[A('You',-.42,1,'dragon',30,up=.12,brow=.8),dict(who='Kai',x=.55,f=-1,b=dict(st='lift',y=.95,vy=1),v={})],[[-.35,1.0,3.9],[.08,2.08,0],46,.06],[[.22,2.12,.3,'#ff8a3b',1.6,0]]),
 'karate-combo':(1320,912,'garden',[A('Maya',-.62,1,'spin',22,brow=.6),dict(who='Sam',x=.62,f=-1,b=dict(st='hit',f=9,dur=30),v=dict(clip='Hit_Head'))],[[-.1,1.2,3.3],[.02,1.02,0],40,-.03],[[.40,1.32,.28,'#ffd23f',1.35,0]]),
 'karate-robots':(1320,912,'dojo',[A('You',-.28,1,'jk',12,b=dict(y=.62),brow=.8),dict(bot='tin',x=1.02,z=0,f=-1,b=dict(st='hit',f=8,dur=30),v=dict(clip='Hit_Stomach')),dict(bot='spring',x=-1.75,z=-.7,f=1,b=dict(st='guard'),brow=.6),dict(bot='guard',x=1.75,z=-1.25,f=-1,b=dict(st='guard'),brow=.6),dict(bot='wood',x=-.55,z=-1.7,f=1,dy=-1.1,b=dict(st='guard'),brow=.6)],[[-.35,1.05,4.1],[.05,1.05,0],42,.03],[[.72,1.18,.3,'#ffd23f',1.5,0]]),
 'karate-team':(1320,912,'snow',[A('You',-.55,1,'lunge',15,brow=.7),dict(who='Aisha',x=-1.45,z=-.75,f=1,b=dict(st='guard'),smile=.5),dict(who='Leo',x=-1.75,z=.45,f=1,b=dict(st='guard'),smile=.5),dict(who='Noah',x=.62,f=-1,b=dict(st='block'),brow=.6),dict(who='Zoe',x=1.45,z=-.75,f=-1,b=dict(st='guard')),dict(who='Mei',x=1.75,z=.45,f=-1,b=dict(st='guard'))],[[0,1.45,4.9],[0,.98,0],40],[[.20,1.12,.3,'#9be7ff',1.1,0]]),
 'karate-giants':(1320,912,'snow',[dict(bot='lava',x=.95,sc=1.85,f=-1,b=dict(id='slam',f=34),brow=.6),dict(who='You',x=-1.15,z=.35,f=1,b=dict(st='block'),brow=.8)],[[-1.55,.62,4.3],[.02,1.55,0],47,-.05],[]),
 'karate-tower':(1320,912,'final',[A('You',-.62,1,'rev',10,brow=.7,z=.35),dict(foe=49,x=.72,z=.05,f=-1,dy=.35,b=dict(st='guard'),brow=.5),dict(foe=45,x=1.75,z=-.95,f=-1,dy=.55,b=dict(st='guard'),brow=.5),dict(foe=13,x=-1.75,z=-.95,f=1,dy=-.35,b=dict(st='guard'),brow=.5),dict(foe=24,x=.62,z=-2.1,f=-1,dy=.9,b=dict(st='guard'),brow=.5),dict(foe=21,x=-.85,z=-1.45,f=1,dy=-.7,b=dict(st='guard'),brow=.5)],[[-.25,.80,3.55],[.08,1.20,0],44,-.03],[[.12,1.20,.3,'#ffd23f',.6,0]]),
 'karate-city':(1320,912,'city:24',[A('You',41.55,1,'jk',12,b=dict(y=.60),brow=.8,z=.2),dict(foe=2,look=dict(a='#2a2d38',b='#d3202c',shorts='#1b1c22',boots='#d3202c',acc=['cap|#d3202c|#ffffff','mask|#d3202c']),x=42.82,z=.15,f=-1,b=dict(st='hit',f=8,dur=30),v=dict(clip='Hit_Head')),dict(foe=6,look=dict(a='#2a2d38',b='#2f7fe0',shorts='#1b1c22',boots='#2f7fe0',acc=['beanie|#2f7fe0|#ffffff']),x=43.85,z=-.7,f=-1,b=dict(st='guard'),brow=.6),dict(foe=22,look=dict(a='#1f4a34',b='#38e07a'),x=40.75,z=-.95,f=1,sc=1.2,b=dict(st='guard'),brow=.6)],[[42.25,.85,3.75],[42.50,1.38,0],46,-.04],[[42.62,1.50,.3,'#ffd23f',.85,0]]),
}
if __name__=='__main__':
    ks=sys.argv[1:] or list(S); serve(8976)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl,ls,cam,fx=S[k]; G=Game(p,'karate-clash',w,h,8976,False); G.js(JS,[pl,ls,cam,fx]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    ims=[Image.open(OUT+k+'.png').convert('RGB').resize((660,456)) for k in ks]; W=Image.new('RGB',(1980,456*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*456))
    W.save('/tmp/kart2.jpg',quality=88)
