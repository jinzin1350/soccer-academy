# One picture for each karate story: invented children in the dojo, never the real person
import json,glob,sys; exec(open('/home/claude/karate/tools/art.py').read().split("if __name__=='__main__':")[0])
W,Ht=1200,750
def scene(p):
    m=p['move']; me=lambda **k:dict(dict(who=p['who'],smile=.4,brow=.3),**({'side':p['side']} if 'side' in p else {'belt':p.get('belt','white')}),**k); foe=lambda **k:dict(dict(who='Max' if p['who']!='Max' else 'Leo',side='blue' if p.get('side')=='red' else 'red'),**k); kid=lambda w,b,**k:dict(who=w,belt=b,smile=.4,**k)
    A={'knife':([me(x=0,yaw=.8,fn=T('knifeblock',.3))],[[.45,1.0,2.9],[.12,.90,0],36]),
     'punch':([me(x=-.1,yaw=1.0,fn=T('reverse',.27))],[[.75,1.1,2.9],[.12,.92,0],36]),
     'kata':([me(x=0,yaw=.45,fn=T('rising',.3))],[[.3,.95,2.9],[.05,.96,0],38]),
     'point':([me(x=-.42,yaw=R,fn=T('jab',.17)),foe(x=.62,yaw=-R,fn="M.hurt(P,'head',.10)"),REF('stop',1,.1)],[[-.3,1.1,3.0],[.08,.95,0],38]),
     'front':([me(x=-.52,yaw=R,fn=T('front',.42)),foe(x=.78,yaw=-R,fn="M.tech(P,'down',.3)")],[[-.2,1.05,3.2],[.12,.90,0],38]),
     'rise':([me(x=0,yaw=.25,fn=T('hammer',.22),smile=.8)],[[.2,.95,2.9],[.05,1.02,0],40]),
     'bow':([me(x=.35,z=0,yaw=-.7,fn="M.bow(P,.5,1)"),kid('Aisha','white',x=-.75,z=.35,yaw=.75,fn="M.bow(P,.5,1)"),kid('Leo','yellow',x=-1.35,z=-.45,yaw=1.0,fn="M.bow(P,.5,1)")],[[.0,1.3,3.7],[-.25,.80,0],38]),
     'teach':([me(x=.75,z=-.35,yaw=-.45,fn="M.ref(P,'point',2,a.time,-1);P[F.hyaw]=-.1",smile=.7),kid('Zoe','white',x=-.35,z=.35,yaw=.35,fn=ST('front')),kid('Noah','yellow',x=-1.3,z=-.3,yaw=.4,fn=ST('front'))],[[.0,1.2,3.6],[-.12,.86,0],38]),
     'outside':([me(x=-.42,yaw=R,fn=T('outside',.3)),kid('Jay','black',x=.55,yaw=-R,fn=T('reverse',.27))],[[-.2,1.15,3.0],[.05,.93,0],37]),
     'trio':([me(x=0,z=.1,yaw=.3,fn=T('down',.3)),kid('Kai','brown',x=-1.1,z=-.9,yaw=.3,fn=T('down',.3)),kid('Tia','brown',x=1.15,z=-.9,yaw=.3,fn=T('down',.3))],[[.3,1.1,3.5],[.0,.84,-.2],38]),
     'ready':([me(x=0,yaw=.15,fn="M.stance(P,'horse',a.time)",smile=.3)],[[.2,.95,3.0],[0,.80,0],37]),
     'belts':([kid(w,b,x=-1.4+i*.56,z=(.15 if i%2 else -.1),yaw=(1.4-i*.56)*.12,fn=ST('ready')) for i,(w,b) in enumerate(zip(['You','Mei','Noah','Tia','Leo','Kai'],['white','yellow','orange','green','brown','black']))],[[0,1.15,3.9],[0,.86,0],35]),
     'duel':([me(x=-.48,yaw=R,fn=T('round',.47)),foe(x=.68,yaw=-R,fn=T('rising',.28)),REF('x',1,.2,-2.1)],[[-.25,1.0,3.2],[.08,1.0,0],40])}
    return p['place'],*A[m]
if __name__=='__main__':
    N='/tmp/kaart/'; os.makedirs(N,exist_ok=True); serve(8976); F=sorted(glob.glob('/home/claude/soccer-academy/news/content/karate/*.json'),key=lambda f:json.load(open(f))['order']); ks=sys.argv[1:]; done=[]
    with sync_playwright() as p:
        for f in F:
            d=json.load(open(f)); done.append(d['slug'])
            if ks and d['slug'] not in ks: continue
            pl,L,c=scene(d['pic']); G=Game(p,'karate-strikes',W,Ht,8976,False); G.js(JS,[pl,L,c]); G.g.screenshot(path=N+d['slug']+'.png'); print(d['slug'],G.er[:2],flush=True); G.b.close()
    ims=[Image.open(N+s+'.png').convert('RGB').resize((396,248)) for s in done]; Wd=Image.new('RGB',(1980,248*((len(ims)+4)//5)))
    for i,m in enumerate(ims): Wd.paste(m,((i%5)*396,(i//5)*248))
    Wd.save('/tmp/kaart.jpg',quality=88)
