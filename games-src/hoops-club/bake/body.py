# The basketball player: vest, long shorts, high shoes and real open hands, on the skeleton the football players use plus collar bones, forearm twist and fingers.
import sys,re,json,numpy as np
SRC=open('/home/claude/street-3v3/tools/bake.py').read(); SRC=SRC[:SRC.index("L='L'; R='R'\ndef body(k,h):")]; exec(SRC)
OLD=json.load(open('/home/claude/street-3v3/src/player-meta.json')); OB=open('/home/claude/street-3v3/public/player.bin','rb').read()
sd=V(np.cos(A35),np.sin(A35),0); fw=V(0,0,1)
def H(l,f,s=0): return WR+ADIR*l+fw*f+sd*s                     # along the hand, towards the thumb, towards the back of the hand
KNL,KN2=.082,.120; TH0=H(.022,.026,-.004)
BONES.update(clavL=V(.022,1.165,-.006),fore2L=EL+ADIR*.115,fingL=H(KNL,0),tipL=H(KN2,0,-.003),thumbL=TH0)
for k in ['clav','fore2','fing','tip','thumb']: BONES[k+'R']=BONES[k+'L']*M
NAMES+=[a+s for s in 'LR' for a in ('clav','fore2','fing','tip','thumb')]; I={n:i for i,n in enumerate(NAMES)}
def hand(p):
    d=cone(p,H(-.004,0),H(.03,.002),.0215,.022,1); 
    for f0,f1 in ((.0215,.031),(.0075,.0105),(-.0065,-.0105),(-.019,-.029)): d=su(d,cone(p,H(.018,f0*.85,.001),H(KNL,f1,.0005),.0135,.0118),.012)
    d=su(d,ell_h(p,(.040,.022,-.008),(.028,.016,.014)),.012); d=su(d,ell_h(p,(.040,-.020,-.007),(.030,.012,.012)),.010)
    for f,L,a in ((.031,.070,.20),(.0105,.080,.05),(-.0105,.073,-.10),(-.029,.058,-.26)):
        r0=.0102 if abs(f)<.03 else .0096; A=H(KNL-.004,f); B=H(KNL+(L*.50),f+a*L*.50,-.002); C=H(KNL+L,f+a*L,-.0085)
        d=su(d,su(cone(p,A,B,r0,r0*.92),cone(p,B,C,r0*.92,r0*.78),.0035),.0045)
    t=su(cone(p,H(.018,.022,-.004),H(.052,.052,-.010),.0145,.0118),cone(p,H(.052,.052,-.010),H(.086,.070,-.014),.0118,.0092),.005); return su(d,t,.012)
def ell_h(p,c,r):
    q=p-H(*c); k=np.stack([q@ADIR,q@fw,q@sd],-1); return ell(k,(0,0,0),r)
def arm(p):
    d=cone(p,SH+V(-.004,.004,0),SH+ADIR*.07,.047,.042); d=su(d,cone(p,SH+ADIR*.05,EL,.040,.0315),.03); d=su(d,cone(p,SH+ADIR*.08+V(0,0,.014),SH+ADIR*.16+V(0,0,.012),.027,.024),.02); d=su(d,cone(p,SH+ADIR*.07-V(0,0,.014),SH+ADIR*.17-V(0,0,.012),.027,.022),.02)
    d=su(d,cone(p,EL,EL+ADIR*.075,.0305,.0345),.02); d=su(d,cone(p,EL+ADIR*.075,WR,.0345,.0205),.02); return su(d,hand(p),.012)
def upper(p):
    a=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); t=np.maximum(torso(a,-.004),1.00-p[...,1]); return su(t,arm(a),.018)
def trunk(q,g):
    d=torso(q,g+.011)
    for x in (0,.045): d=su(d,cone(q,(x,.93,0),(x,.74,.004),.096+g,.092+g,1.2),.05)
    return d
def vest(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]
    fo=folds(q,.0034,(.35,1,.2),52)*ss(1.02,.86,y); hem=.752+.004*np.sin(a*30+p[...,2]*20); d=np.maximum(trunk(q,0.)-fo,hem-y); d=ssub(d,np.maximum(trunk(q,-.011),y-1.4),.003)
    # arm holes: wide and deep, a strap over the shoulder; then the neck
    h=q-SH; hole=np.minimum(cone(q,SH+V(-.004,-.030,0),SH+V(.2,-.045,0),.080,.094),cone(q,SH+V(.004,.03,0),SH+V(.2,.10,0),.052,.12)); d=ssub(d,hole,.004)
    n=cone(p,(0,1.172,-.004),(0,1.40,.05),.070,.098); d=ssub(d,n,.005)
    sh=np.abs(trunk(q,-.004))-.0062; rim=np.maximum(np.minimum(np.abs(hole-.006)-.0065,np.abs(n-.006)-.0065),sh); rim=np.maximum(rim,1.0-y); return su(d,rim,.004)
def shorts(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]
    def shape(g): return su(cone(q,(-.045,.87,0),(.045,.87,0),.111+g,.111+g,1.18),cone(q,V(.076,.78,-.002),V(.100,.46,.006),.090+g,.108+g,1.02),.04)
    o=shape(0.)-folds(q,.0042,(.8,.5,.35),44)*ss(.84,.62,y)-folds(q,.0022,(1.2,.2,.8),66)*ss(.68,.52,y); d=np.maximum(o,np.maximum(.474-y,y-.905)); d=np.maximum(d,.008*ss(.72,.66,y)-a-.02*ss(.66,.74,y)); return ssub(d,np.minimum(np.maximum(shape(-.013),y-.60),np.maximum(shape(-.010),.885-y)),.004)
def sock(p):
    y=p[...,1]; d=cone(p,V(.088,.29,-.016),AN+V(0,.05,0),.0500,.0365); d=su(d,cone(p,AN+V(0,.05,0),AN+V(0,-.02,.02),.0375,.0375),.03); d=np.maximum(d,y-.205); return ssub(d,np.maximum(leg(p)-.0005,.185-y),.003)+.0010*np.sin(y*300)*ss(.13,.15,y)
def shoe(p):
    c=V(.088,0,0); q=p-c; x,y,z=q[...,0],q[...,1],q[...,2]; q=np.stack([x-.006*ss(.0,.13,z),y,z],-1)
    d=ell(q,(0,.047,-.044),(.0405,.048,.046)); d=su(d,ell(q,(0,.040,.03),(.0425,.039,.078)),.03); d=su(d,ell(q,(.002,.034,.100),(.0465,.032,.054)),.035); d=su(d,cone(q,(0,.075,-.020),(0,.140,-.024),.0415,.0435),.022)
    d=su(d,cone(q,(0,.09,.028),(0,.150,.012),.017,.013),.012); d=ssub(d,np.maximum(cone(q,(0,.10,-.020),(0,.24,-.022),.0355,.0385),.10-q[...,1]),.004); return np.maximum(np.maximum(d,q[...,1]-.142+.10*(q[...,2]+.02)*0),.016-y)
def sole(p):
    q=p-V(.088,0,0); y=q[...,1]; q=np.stack([q[...,0]-.006*ss(0,.13,q[...,2]),y,q[...,2]],-1); f=su(ell(q*V(1,0,1),(0,0,-.040),(.0405,.05,.051)),ell(q*V(1,0,1),(.002,0,.092),(.0485,.05,.066)),.03); f=su(f,ell(q*V(1,0,1),(0,0,.025),(.038,.05,.07)),.03)
    lift=.013*ss(.09,.16,q[...,2]); return np.maximum(f-.0025*ss(.0,.03,y),np.abs(y-.0165-lift)-.0155)-.0018
def laces(p):
    q=p-V(.088,0,0); d=np.full(p.shape[:-1],9,F)
    for i,z in enumerate([.030,.045,.060,.075]):
        yy=.0815-.0098*i-.0004*i*i; s=1 if i%2 else -1; d=np.minimum(d,cone(q,(-.018,yy-.004,z-.003*s),(.020,yy-.004,z+.003*s),.0042,.0042))
    return d
def wvest(p): return wup(p,.30)
def wup(p,g=1.):                     # cloth and skin of the upper body share this, so they move as one
    w=W(len(p)); y=p[:,1]; c=ss(.94,1.08,y); h=ss(.94,.82,y); w[:,2]=c; w[:,0]=(1-c)*h; w[:,1]=(1-c)*(1-h); nk=ss(1.225,1.30,y)*ss(.07,.05,np.abs(p[:,0])); w*=(1-nk)[:,None]; w[:,3]+=nk
    for S,s in (('L',1),('R',-1)):
        q=p*V(s,1,1); x=q[:,0]; t=(q-SH)@ADIR; k=ss(.045,.125,x)*ss(1.06,1.16,y); w*=(1-k*.9)[:,None]; w[:,I['clav'+S]]+=k*.9
        r=np.linalg.norm(q-SH-t[:,None]*ADIR,axis=1); a=ss(-.045,.060,t)*ss(.100,.158,x)*ss(.120,.070,r*(t<.1))*g*(1 if g==1 else ss(1.06,1.15,y)); e=ss(.205,.265,t); tw=ss(.30,.40,t); hd=ss(.432,.462,t); w*=(1-a)[:,None]
        l=(q-WR)@ADIR; f=(q-WR)@fw; th=ss(.012,.034,l)*ss(.024,.036,f-.30*np.clip(l-.02,0,.06))*(l<.100)*ss(.100,.088,l*(f<.052)); fi=ss(KNL-.010,KNL+.012,l)*(1-th); ti=ss(KN2-.010,KN2+.010,l)*(1-th)
        w[:,I['arm'+S]]+=a*(1-e); w[:,I['fore'+S]]+=a*e*(1-tw)*(1-hd); w[:,I['fore2'+S]]+=a*e*tw*(1-hd); w[:,I['thumb'+S]]+=a*hd*th; w[:,I['fing'+S]]+=a*hd*(1-th)*fi*(1-ti); w[:,I['tip'+S]]+=a*hd*(1-th)*fi*ti; w[:,I['hand'+S]]+=a*hd*(1-th)*(1-fi)
    l=ss(.0,.09,np.abs(p[:,0]))*ss(.82,.74,y)*.45
    for S,s in (('L',1),('R',-1)): m=l*(p[:,0]*s>0); m=np.minimum(m,w[:,0]); w[:,0]-=m; w[:,I['thigh'+S]]+=m
    w=np.clip(w,0,None); return w/w.sum(1,keepdims=True)
def wsh(p): w=W(len(p)); y=p[:,1]; a=ss(.70,.84,y); l=ss(-.03,.03,p[:,0]); k=ss(.50,.43,y)*.30; w[:,0]=a; w[:,I['thighL']]=(1-a)*l*(1-k); w[:,I['thighR']]=(1-a)*(1-l)*(1-k); w[:,I['shinL']]=(1-a)*l*k; w[:,I['shinR']]=(1-a)*(1-l)*k; return w
def wshoe(p,S): w=W(len(p)); y=p[:,1]; f=ss(.095,.14,y); t=ss(.045,.085,p[:,2]); w[:,I['shin'+S]]=f; w[:,I['toe'+S]]=(1-f)*t; w[:,I['foot'+S]]=(1-f)*(1-t); return w
def wlg(p,S): w=W(len(p)); y=p[:,1]; a=ss(.72,.83,y); k=ss(.375,.475,y); f=ss(.075,.125,y); w[:,0]=a; w[:,I['thigh'+S]]=(1-a)*k; w[:,I['shin'+S]]=(1-a)*(1-k)*f; w[:,I['foot'+S]]=(1-a)*(1-k)*(1-f); return w
def occl(p):
    a=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return np.minimum(np.minimum(np.minimum(vest(p),shorts(p)),head(p)),np.minimum(np.minimum(leg(a),sock(a)),np.minimum(np.minimum(shoe(a),sole(a)),upper(p))))
def body(k,h):
    u=mesh(lambda p:upper(p),(-.52,.62,-.17),(.52,1.27,.17),h*(.62 if k>.5 else .9),int(12500*k)); j=mesh(vest,(-.24,.72,-.18),(.24,1.27,.18),h*(.62 if k>.5 else .9),int(9000*k)); s=mesh(shorts,(-.30,.44,-.19),(.30,.95,.19),h*.9,int(4400*k))
    lg=mesh(lambda p:np.maximum(leg(p),np.maximum(p[...,1]-.62,.15-p[...,1])),(.0,.13,-.10),(.19,.64,.12),h,int(1700*k)); sk=mesh(lambda p:np.maximum(sock(p),.09-p[...,1]),(.0,.08,-.10),(.17,.23,.10),h*.8,int(900*k)); bt=mesh(shoe,(.02,.0,-.12),(.16,.17,.19),h*.6,int(2400*k)); sl=mesh(sole,(.02,-.01,-.12),(.16,.06,.19),h*.6,int(700*k)); lc=mesh(laces,(.05,.02,.0),(.13,.10,.10),h*.4,int(360*k))
    P=[(u,'skin',wup),(j,'jersey',wvest),(s,'shorts',wsh)]
    for S,m in (('L',lambda x:x),('R',mir)): P+=[(m(lg),'skin',lambda p,S=S:wlg(p,S)),(m(sk),'sock',lambda p,S=S:wlg(p,S)),(m(bt),'boot',lambda p,S=S:wshoe(p,S)),(m(sl),'sole',lambda p,S=S:wshoe(p,S)),(m(lc),'lace',lambda p,S=S:wshoe(p,S))]
    return build(P)
out=bytearray(); meta=dict(names=NAMES,bones={k:[round(float(x),5) for x in v] for k,v in BONES.items()},meshes={})
def put(a):
    while len(out)%4: out.append(0)
    o=len(out); out.extend(a.tobytes()); return o
def save(name,b):
    P,N,T,Zn,o,idx,wi=b; assert len(P)<65535; flat=T.reshape(-1); _,first=np.unique(flat,return_index=True); order=flat[np.sort(first)]; mp=np.full(len(P),-1); mp[order]=np.arange(len(order)); P,N,Zn,o,idx,wi=P[order],N[order],Zn[order],o[order],idx[order],wi[order]; T=mp[T]
    meta['meshes'][name]=dict(n=len(P),t=len(T),pos=put(np.round(P*20000).astype(np.int16)),nrm=put(np.pad(np.round(N*127).astype(np.int8),((0,0),(0,1)))),za=put(np.stack([Zn,np.round(o*255)],1).astype(np.uint8)),si=put(idx.astype(np.uint8)),sw=put(wi.astype(np.uint8)),idx=put(T.astype(np.uint16))); print(name,len(P),'verts',len(T),'tris',flush=True)
save('body',body(1.,.0052)); save('mid',body(.24,.0065)); save('low',body(.085,.010))
# the heads and the hair are the ones we already have: copied over with their places moved
c0=OLD['meshes']['hair_short']['pos']
while len(out)%4: out.append(0)
d=len(out)-c0; out.extend(OB[c0:])
for n,m in OLD['meshes'].items():
    if n.startswith('hair_') or n=='band': meta['meshes'][n]={k:(v+d if k in('pos','nrm','za','si','sw','idx','can') else v) for k,v in m.items()}
h=dict(OLD['heads'])
for k in ('idx','lo','can','za','sw','si','dS','dB','nS'): h[k]+=d
h['pos']={k:v+d for k,v in h['pos'].items()}; h['nrm']={k:v+d for k,v in h['nrm'].items()}; h['mask']=[h['mask'][0]+d,h['mask'][1]]; meta['heads']=h
open('/home/claude/hoops/public/player.bin','wb').write(out); json.dump(meta,open('/home/claude/hoops/src/player-meta.json','w')); print(len(out)//1024,'KB',list(h.keys()))
