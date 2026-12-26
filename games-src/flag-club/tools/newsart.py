# One picture for each flag football story: invented children on our field, never the real person
import json,glob; exec(open('/home/claude/flag/tools/art.py').read().split("if __name__=='__main__':")[0])
W0,H0=1200,750
def scene(p):
    w=p['who']; o1='Leo' if w!='Leo' else 'Sam'
    hud=[]
    for i,(n,a) in enumerate(zip([w,'Aisha','Sam','Maya','Kai'],[-2.35,-1.1,.15,1.45,2.7])):
        x,z=.72*math.sin(a),Z+.72*math.cos(a); hud.append(dict(who=n,x=x,z=z,yaw=a+PI,fn="M.idle(P,%d,1);P[F.cpitch]+=.30;P[F.hpitch]=.42"%i,smile=.7))
    A={'pass':([dict(who=w,x=0,z=Z,yaw=.35,fn=ps(-.20),smile=.4)],[[1.2,1.05,Z+3.0],[.1,1.14,Z],38]),
     'hold':([dict(who=w,x=0,z=Z,yaw=PI+.25,fn=HO,smile=.8),dict(who='Zoe',x=1.15,z=Z+.7,yaw=PI+.3,fn=ID%1,smile=.8),dict(who='Noah',x=-1.2,z=Z+.8,yaw=PI-.2,fn=ID%2,smile=.8)],[[.1,1.2,Z-3.9],[0,1.02,Z+.3],38]),
     'run':([dict(who=w,x=0,z=Z,yaw=PI-.4,v=5,fn=ca(5.4,.70),smile=.9),dict(who='Tia',team='Hawks',x=1.5,z=Z+1.9,yaw=PI+.45,v=5,fn=rn(5,.3))],[[1.15,.75,Z-3.5],[.18,.95,Z],40]),
     'duel':([dict(who=w,x=-.55,z=Z,yaw=PI-.3,v=5,fn=ca(5.2,.18),smile=.6),dict(who=w,team='Lynx',home=False,x=.75,z=Z+.15,yaw=PI+.75,fn=pl(0,.80,.7,-.05),smile=.6)],[[-.3,1.0,Z-4.0],[.05,.92,Z],36]),
     'coach':([dict(who=w,x=.45,z=Z,yaw=PI+.2,fn=ID%1,smile=.6),dict(who='Coach',home=False,x=-.75,z=Z+.15,yaw=PI*.75,fn=HO,smile=.8)],[[0,1.25,Z-3.9],[-.1,1.04,Z],36]),
     'read':([dict(who=w,x=0,z=Z-5,yaw=.1,fn=ps(-.62),smile=.3),dict(who='Aisha',x=3.2,z=Z+3.2,yaw=.5,v=5,fn=rn(5,.2)),dict(who='Kai',team='Bears',x=2.2,z=Z+3.4,yaw=.7,v=5,fn=rn(5,.6)),dict(who='Sam',x=-3.0,z=Z+1.0,yaw=PI,fn=gr(1.35)),dict(who='Leo',x=.1,z=Z-.4,fn=RD)],[[-1.5,2.0,Z-8.6],[.1,.95,Z-1.5],36,0,9]),
     'pull':([dict(who='Max',team='Lynx',x=.32,z=Z+.1,yaw=PI+.25,v=4,fn=ca(4.6,.18),smile=.1),dict(who=w,x=-.58,z=Z-.62,yaw=.72,fn=pl(.10,.74,.62),smile=.6)],[[-1.35,.9,Z-3.7],[-.05,.84,Z-.2],38]),
     'huddle':(hud,[[-.5,1.7,Z-3.7],[0,.98,Z],38]),
     'line':([dict(who='Leo',x=0,z=Z-.55,fn=SN),dict(who='Aisha',x=1.9,z=Z-.6,fn=RD),dict(who=w,x=-1.9,z=Z-.6,fn=RD),dict(ball=[0,.12,Z]),dict(who='Kai',team='Hawks',x=1.7,z=Z+1.3,yaw=PI,fn=RD),dict(who='Tia',team='Hawks',x=-1.8,z=Z+1.3,yaw=PI,fn=RD),dict(who='Max',team='Hawks',x=0,z=Z+1.5,yaw=PI,fn=RD)],[[4.6,1.35,Z-2.6],[-.1,.62,Z+.3],40,0,7]),
     'fog':([dict(who=w,x=0,z=Z,yaw=PI*.95,fn=gr(1.78,.02,.34),smile=.4),dict(ball=[.22,2.05,Z-.75],ax=[-.3,-.2,1]),dict(who='Max',team='Hawks',x=1.9,z=Z+2.2,yaw=PI,fn=RL)],[[1.2,.85,Z-3.7],[.35,1.22,Z],42])}
    return p['place'],*A[p['move']]
if __name__=='__main__':
    N='/tmp/faart/'; os.makedirs(N,exist_ok=True); serve(8976); FS=sorted(glob.glob('/home/claude/soccer-academy/news/content/flag-football/*.json'),key=lambda f:json.load(open(f))['order']); ks=sys.argv[1:]; done=[]
    with sync_playwright() as p:
        for f in FS:
            d=json.load(open(f)); done.append(d['slug'])
            if ks and d['slug'] not in ks: continue
            pl_,L,c=scene(d['pic']); G=Game(p,'flag-throw',W0,H0,8976,False); G.js(JS,[pl_,L,c]); G.g.screenshot(path=N+d['slug']+'.png'); print(d['slug'],G.er[:2],flush=True); G.b.close()
            if d['pic']['move']=='fog':
                import numpy as np
                from PIL import ImageFilter
                i=Image.open(N+d['slug']+'.png').convert('RGB'); a=np.asarray(i).astype('float32'); h,w=a.shape[:2]; n=np.random.default_rng(3).random((9,14)).astype('float32'); q=np.asarray(Image.fromarray((n*255).astype('uint8')).resize((w,h),Image.BICUBIC).filter(ImageFilter.GaussianBlur(40))).astype('float32')/255; y=np.linspace(0,1,h)[:,None]; k=np.clip(.95-y*.75+(q-.5)*.7,.12,.93)[...,None]; Image.fromarray((a*(1-k)+np.array([222,226,232],'float32')*k).astype('uint8')).save(N+d['slug']+'.png')
    ims=[Image.open(N+s+'.png').convert('RGB').resize((396,248)) for s in done]; Wd=Image.new('RGB',(1980,248*((len(ims)+4)//5)))
    for i,m in enumerate(ims): Wd.paste(m,((i%5)*396,(i//5)*248))
    Wd.save('/tmp/faart.jpg',quality=88)
