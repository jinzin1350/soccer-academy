# One picture for each baseball story: invented children on our field, never the real person
import json,glob; exec(open('/home/claude/base/tools/art.py').read().split("if __name__=='__main__':")[0])
W0,H0=1200,750
def scene(p):
    w=p['who']; oth='Sam' if w!='Sam' else 'Leo'; oc=dict(team='Falcons',home=False)
    A={'pitch':([dict(who=w,x=0,z=14.02,yaw=PI,fn=pi(-.03),o=GL,smile=.3)],[[1.9,.95,10.0],[-.10,.94,13.1],36]),
     'windup':([dict(who=w,x=0,z=14.02,yaw=PI,fn=pi(-.86),o=GL,smile=.3)],[[-2.0,.95,10.6],[.0,.98,14.0],36]),
     'fly':([dict(who=w,x=4,z=36,yaw=2.9,fn=fl(1,0,1.6,.05),o=GL,smile=.6),dict(ball=[4.1,2.0,35.3])],[[5.9,.5,33.2],[4.0,1.25,35.9],42]),
     'homer':([bat(w,.03,.8,smile=.8),dict(ball=[-.75,1.35,1.25])],[[-2.9,.7,1.2],[.15,1.08,.35],41]),
     'slide':([dict(who=w,x=-1.25,z=24.75,yaw=.80,fn=sl(.55),o=HM,smile=.8),dict(who='Aisha',team='Geese',x=.45,z=26.5,yaw=-2.3,fn=st(1),o=GL),dict(ball=[-.7,1.35,24.6])],[[2.5,.8,22.7],[-.30,.72,25.75],38]),
     'catcher':([dict(who=w,x=0,z=-1.0,yaw=0,fn=SQ,o=GL,smile=.4),bat('Kai',-.62,x=.95,z=.1,**{'team':'Falcons','home':False})],[[-1.3,.95,2.5],[.22,.74,-.6],38]),
     'run':([dict(who=w,x=-6,z=7.6,yaw=-.80,fn=rn(6,.32),o=HM,smile=.6)],[[-9.0,.75,8.6],[-6.1,.92,7.5],36]),
     'throw':([dict(who=w,x=6,z=24,yaw=-2.1,fn=to(-.05),o=GL,smile=.3)],[[2.3,.9,23.1],[5.6,.98,23.7],39]),
     'ground':([dict(who=w,x=5.2,z=22,yaw=3.0,fn=gr(1),o=GL),dict(ball=[5.15,.06,20.6])],[[3.9,.5,19.2],[5.2,.68,21.9],38]),
     'trio':([bat(w,-.35,x=.9,z=0,smile=.4),dict(who='Mei',team='Robins',x=0,z=-1.2,yaw=0,fn=SQ,o=GL),dict(who='Leo',x=2.7,z=-.9,yaw=-.5,fn=ID%2,o={},smile=.7)],[[-1.7,1.15,3.6],[.75,.84,-.3],38]),
     'cheer':([dict(who=w,x=-6.4,z=8,yaw=-.2,fn=CH%.35,o=HM,smile=1),dict(who='Maya',x=-7.6,z=8.5,yaw=.2,fn=CH%.6,smile=1),dict(who='Noah',x=-5.2,z=8.5,yaw=-.4,fn=CH%.1,smile=1)],[[-6.2,1.1,12.2],[-6.4,1.12,8.2],38]),
     'cheer3':([dict(who=w,x=-6.4,z=8,yaw=0,fn=CH%.35,smile=1),dict(who='Sam',x=-7.5,z=8.3,yaw=.3,fn=CH%.55,smile=1),dict(who='Tia',x=-5.3,z=8.3,yaw=-.3,fn=CH%.15,smile=1),dict(who='Kai',x=-8.5,z=7.6,yaw=.3,fn=CH%.3,smile=1),dict(who='Max',x=-4.3,z=7.6,yaw=-.3,fn=CH%.45,smile=1)],[[-6.4,1.2,12.8],[-6.4,1.12,8.3],40]),
     'trophy':([dict(who=w,x=-6.4,z=8,yaw=.1,fn=CH%.35,smile=1),dict(who='Coach',home=False,x=-7.5,z=8.4,yaw=.3,fn=ID%1,smile=.9),dict(who='Leo',x=-5.3,z=8.3,yaw=-.3,fn=ID%2,smile=.9,o=GL)],[[-6.4,1.15,12.0],[-6.4,1.06,8.2],38])}
    return p['place'],*A[p['move']]
if __name__=='__main__':
    N='/tmp/baart/'; os.makedirs(N,exist_ok=True); serve(8976); F=sorted(glob.glob('/home/claude/soccer-academy/news/content/baseball/*.json'),key=lambda f:json.load(open(f))['order']); ks=sys.argv[1:]; done=[]
    with sync_playwright() as p:
        for f in F:
            d=json.load(open(f)); done.append(d['slug'])
            if ks and d['slug'] not in ks: continue
            pl,L,c=scene(d['pic']); G=Game(p,'base-bat',W0,H0,8976,False); G.js(JS,[pl,L,c,0]); G.g.screenshot(path=N+d['slug']+'.png'); print(d['slug'],G.er[:2],flush=True); G.b.close()
    ims=[Image.open(N+s+'.png').convert('RGB').resize((396,248)) for s in done]; Wd=Image.new('RGB',(1980,248*((len(ims)+4)//5)))
    for i,m in enumerate(ims): Wd.paste(m,((i%5)*396,(i//5)*248))
    Wd.save('/tmp/baart.jpg',quality=88)
