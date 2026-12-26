# One picture for each basketball story: invented children who try the move, never the real player
import json,glob,sys; sys.argv=[sys.argv[0]]+sys.argv[1:]; exec(open('/home/claude/hoops/tools/art.py').read().split("if __name__=='__main__':")[0])
SL2=SL; W,Ht=1200,750
def scene(p,no):
    m,who,pl,tm=p['move'],p['who'],p['place'],p['team']; me=lambda **k:dict(dict(who=who,no=no,smile=.7),**k); d=lambda x,z,yaw,fn,w='Max':dict(who='Noah' if who==w else w,team=tm,x=x,z=z,yaw=yaw,fn=fn)
    A={'run':([me(x=.1,z=4.4,yaw=.12,fn=RUN(4.2,.12,.30,side=-1,low=1)),d(-1.0,3.0,.5,SL)],[[.55,.95,7.2],[-.25,.92,3.9],38]),
     'shot':([me(x=.6,z=3.3,yaw=PI+.25,fn=SH(-.10),smile=.3)],[[2.9,1.35,5.2],[-.1,1.6,2.0],46]),
     'far':([me(x=.9,z=6.4,yaw=PI+.15,fn=SH(-.04),smile=.3),d(-.55,4.6,.4,CT%0)],[[3.1,1.35,8.8],[-.2,1.65,4.0],44]),
     'pass':([me(x=-.95,z=3.5,yaw=1.2,fn="M.pass(P,.04,'chest',{time:a.time});return null"),dict(who='Sam' if who!='Sam' else 'Leo',x=1.75,z=3.9,yaw=-1.75,fn="M.receive(P,a.time,[0,1.12,.6],0);return null",smile=.8),d(.55,2.5,.2,CT%0),dict(ball=[.35,1.18,3.72])],[[.15,1.35,7.4],[.25,.98,3.5],35]),
     'overhead':([me(x=-.4,z=3.5,yaw=.75,fn="M.pass(P,.03,'over',{time:a.time});return null",smile=.8),dict(who='Mei',x=1.75,z=3.3,yaw=-1.2,fn="M.receive(P,a.time,[0,1.5,.4],0);return null",smile=.8),dict(ball=[.45,1.86,3.9])],[[.2,1.35,7.2],[.35,1.08,3.3],34]),
     'layup':([me(x=.62,z=.75,yaw=PI+.55,fn="return M.layup(P,-.05,{time:a.time})")],[[2.7,1.2,3.1],[.15,1.85,.2],52]),
     'hold':([me(x=.1,z=3.9,yaw=.15,fn="M.holdPose(P,a.time,.1);return [-.085,.93,.285]",smile=1),d(-1.15,2.6,.4,SL)],[[.45,1.1,6.7],[-.25,.98,3.5],36]),
     'fake':([me(x=.2,z=3.5,yaw=PI-1.9,fn=SH(-.42)),d(1.25,3.1,-1.3,"M.contest(P,a.time,1,.30)")],[[.4,1.05,7.2],[.45,1.12,3.2],36]),
     'contest':([me(x=-.25,z=3.2,yaw=.55,fn="M.contest(P,a.time,1,.28)",smile=.4),d(.75,4.0,PI+.55,SH(-.16))],[[-1.5,1.05,6.9],[.2,1.32,3.4],38]),
     'reach':([me(x=.15,z=.55,yaw=PI+.35,fn="const b=M.layup(P,-.02,{time:a.time});P[F.py]+=.32;return b")],[[2.3,.75,3.6],[.05,2.0,.1],54]),
     'rebound':([me(x=.1,z=1.4,yaw=.35,fn="return M.rebound(P,.04,{time:a.time})"),d(-.75,1.2,.5,"M.rebound(P,-.10,{time:a.time,miss:true});return null"),d(1.0,.95,-.2,"M.boxout(P,a.time);P[F.hpitch]=-.5",'Kai')],[[.9,.62,4.6],[.1,1.65,1.0],50]),
     'hook':([me(x=.55,z=1.5,yaw=-1.75,mir=0,fn="const b=M.layup(P,-.08,{time:a.time});P[F.py]-=.12;return b"),d(1.15,2.4,PI+.6,CT%0)],[[-.2,1.1,5.6],[.45,1.55,1.0],48]),
     'basket':([me(x=-.7,z=3.4,yaw=1.0,fn="M.receive(P,a.time,[.0,1.5,.35],0);P[F.hpitch]=-.35;return null",smile=.9),dict(who='Tia',x=.95,z=3.3,yaw=-.8,fn="M.idle(P,a.time,2);P[F.hpitch]=-.3",smile=.9),dict(ball=[.05,2.0,3.3])],[[.1,1.1,7.4],[.1,1.3,3.0],36]),
     'jumpball':([me(x=-.38,z=3.4,yaw=PI/2-.1,fn="M.rebound(P,-.05,{time:a.time,miss:true});return null"),d(.42,3.4,-PI/2+.1,"M.rebound(P,-.06,{time:a.time,miss:true});return null"),dict(ball=[.02,2.35,3.4])],[[.05,.75,7.6],[.02,1.35,3.4],40]),
     'trio':([dict(o) for o in S['hoops-3x3'][3]],S['hoops-3x3'][4])}
    L,c=A[m]; 
    if m=='trio': L[0]['no']=no
    return pl,L,c
if __name__=='__main__':
    JS=JS.replace("G.look(o.who,o.team||'me',o.home!==false)","G.look(o.who,o.team||'me',o.home!==false,o.no===undefined?{}:{number:o.no})")
    N='/tmp/bbart/'; os.makedirs(N,exist_ok=True); serve(8976); F=sorted(glob.glob('/home/claude/soccer-academy/news/content/basketball/*.json')); ks=sys.argv[1:]
    with sync_playwright() as p:
        G=None
        for f in F:
            d=json.load(open(f))
            if ks and d['slug'] not in ks: continue
            no=d['number'] if d['number']<100 else 7; pl,L,c=scene(d['pic'],no); G=Game(p,'hoops-shot',W,Ht,8976,False); G.js(JS,[pl,L,c,0]); G.g.screenshot(path=N+d['slug']+'.png'); print(d['slug'],G.er[:2],flush=True); G.b.close()
    ims=[Image.open(N+json.load(open(f))['slug']+'.png').resize((396,248)) for f in F if os.path.exists(N+json.load(open(f))['slug']+'.png')]; Wd=Image.new('RGB',(1980,248*((len(ims)+4)//5)))
    for i,m in enumerate(ims): Wd.paste(m,((i%5)*396,(i//5)*248))
    Wd.save('/tmp/bbart.jpg',quality=86)
