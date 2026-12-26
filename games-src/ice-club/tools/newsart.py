# One picture for each hockey story: invented children on our rink, never the real person
import json,glob; exec(open('/home/claude/ice/tools/art.py').read().split("if __name__=='__main__':")[0])
W0,H0=1200,750
def scene(p):
    w=p['who']; o='Leo' if w!='Leo' else 'Sam'
    ring=[]
    for i,(n,a) in enumerate(zip([w,'Aisha','Sam','Maya','Leo'],[-2.2,-1.1,0,1.1,2.2])): ring.append(dict(who=n,x=2.05*math.sin(a*.72),z=Z+.6+.55*math.cos(a),yaw=PI+a*-.12,fn=(CH%(.2*i)) if i in(1,3) else ID%i,smile=1))
    A={'shot':([dict(who=w,x=.9,z=GZ-3.4,yaw=-.22,fn=sh(-.08),on=1,smile=.4),dict(who='Max',team='Icebergs',x=-.1,z=GZ-1,yaw=PI,fn=GL_,o=GO)],[[-.6,1.35,GZ-7.0],[.25,.80,GZ-2],37]),
     'cones':([dict(who=w,x=.25,z=Z,yaw=PI+.1,v=4,fn=hd(-.55,1,4.5,.70),on=1,smile=.6)]+[dict(cone=c) for c in [(-.75,Z-1.1),(1.45,Z-.1),(-1.3,Z+1.7),(1.5,Z+2.6),(.1,Z+4)]],[[-.4,1.1,Z-4.0],[.12,.74,Z],37]),
     'celly':([dict(who=w,x=0,z=Z,yaw=PI*.97,fn=CH%.35,smile=1),dict(who='Zoe',x=1.5,z=Z+1.6,yaw=PI+.5,v=5,fn=sk(5,.7),smile=1),dict(who=o,x=-1.6,z=Z+1.9,yaw=PI-.5,v=5,fn=sk(5,.2),smile=1)],[[.1,.75,Z-4.0],[0,1.08,Z],40]),
     'pass':([dict(who=w,x=-.95,z=Z-.6,yaw=1.05,fn=sh(.10,'',.05),smile=.6),dict(who='Tia',x=2.5,z=Z+1.9,yaw=-2.3,fn=RC(-.25),smile=.7),dict(puck=[1.0,0,Z+.55])],[[-1.4,1.25,Z-4.4],[.45,.72,Z+.2],38]),
     'save':([dict(who=w,x=0,z=GZ-1.0,yaw=PI,fn=SV('glove',.55,1.18),o=GO,smile=.4),dict(puck=[-.78,1.24,GZ-1.75],r=[.6,0,.5],k=1.4)],[[.62,.72,GZ-4.6],[-.10,.86,GZ-1],38]),
     'butterfly':([dict(who=w,x=0,z=GZ-1.0,yaw=PI,fn=BF(1),o=GO,smile=.4),dict(puck=[-.9,.05,GZ-2.0],k=1.4)],[[.9,.70,GZ-4.8],[-.05,.62,GZ-1],38]),
     'mask':([dict(who=w,x=0,z=GZ-1.0,yaw=PI+.1,fn=GL_,o=GO,smile=.3)],[[-.55,1.05,GZ-3.5],[-.02,.98,GZ-1],36]),
     'pond':([dict(who=w,x=0,z=Z,yaw=PI+.3,v=4,fn=hd(-.3,1,4.5,.7),on=1,smile=.8),dict(who='Coach',home=False,x=1.5,z=Z+1.4,yaw=PI+.3,fn=ID%2,smile=.9)],[[-.7,1.15,Z-4.2],[.35,.86,Z],38]),
     'skate':([dict(who=w,x=0,z=Z,yaw=PI+.42,v=5,fn=sk(5,.70),smile=.8)],[[1.35,.85,Z-3.6],[.05,.88,Z],38]),
     'faceoff':([dict(who=w,x=0,z=-1.15,yaw=0,fn=FO,smile=.4),dict(who='Max',team='Loons',x=0,z=1.15,yaw=PI,fn=FO),dict(puck=[0,.55,0],r=[.4,0,.3],k=1.4),dict(who='Mei',x=3.4,z=-1.9,yaw=0,fn=RD),dict(who='Jay',team='Loons',x=3.4,z=1.9,yaw=PI,fn=RD)],[[-4.2,1.15,-.9],[0,.70,.05],38,0,6]),
     'group':(ring,[[0,1.2,Z-4.0],[0,1.02,Z+.6],40]),
     'duel':([dict(who='You',x=.55,z=Z-.4,yaw=.25,fn=PK,smile=.4),dict(who=w,team='Moose',x=.35,z=Z+2.6,yaw=PI+.05,v=3,fn=hd(-.2,1,3.5,.2),on=1,smile=.4)],[[-3.6,1.15,Z-.6],[.35,.72,Z+1.0],40]),
     'ice':([dict(who=w,x=.6,z=3.6,yaw=PI+.2,v=4,fn="M.glide(P,1,3,.2)",smile=.9)],[[-.8,1.5,-.6],[.30,.62,3.8],40])}
    return p['place'],*A[p['move']]
if __name__=='__main__':
    N='/tmp/icnews/'; os.makedirs(N,exist_ok=True); serve(8976); FS=sorted(glob.glob('/home/claude/soccer-academy/news/content/hockey/*.json'),key=lambda f:json.load(open(f))['order']); ks=sys.argv[1:]; done=[]
    with sync_playwright() as p:
        for f in FS:
            d=json.load(open(f)); done.append(d['slug'])
            if ks and d['slug'] not in ks: continue
            pl_,L,c=scene(d['pic']); G=Game(p,'ice-shot',W0,H0,8976,False); G.js(JS,[pl_,L,c]); G.g.screenshot(path=N+d['slug']+'.png'); print(d['slug'],G.er[:2],flush=True); G.b.close()
    ims=[Image.open(N+s+'.png').convert('RGB').resize((396,248)) for s in done]; Wd=Image.new('RGB',(1980,248*((len(ims)+4)//5)))
    for i,m in enumerate(ims): Wd.paste(m,((i%5)*396,(i//5)*248))
    Wd.save('/tmp/icnews.jpg',quality=88)
