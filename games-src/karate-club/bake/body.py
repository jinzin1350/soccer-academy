# The karate student: a gi (jacket, belt, trousers), bare feet with toes and real hands, on the skeleton the basketball players use.
# mitts, foot guards and the helmet for sparring are meshes of their own.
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
BY=.893                                     # height of the belt
def trunk(q,g):                             # the jacket round the body: straight, a little loose, and open below the belt
    d=torso(q,g+.016); t=cone(q,(.0,.93,0),(.018,.66,.002),.100+g,.128+g,1.16); d=su(d,t,.05); y=q[...,1]; return d+.012*np.exp(-((y-BY)/.030)**2)     # drawn in by the belt
def lapel(p,s):                             # distance to one lapel on the front: from the side of the neck down across the body; s=1 starts on his left
    x,y=p[...,0]*s,p[...,1]; A=np.array([.070,1.218]); B=np.array([-.062,.900]); C=np.array([-.080,.62]); 
    def sg(a,b): d=b-a; t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1])/(d@d),0,1); return np.hypot(x-a[0]-t*d[0],y-a[1]-t*d[1])
    return np.minimum(sg(A,B),sg(B,C))
def jacket(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]; z=p[...,2]
    fo=folds(q,.0030,(.5,1,.3),40)*(ss(1.06,.95,y)+.4*ss(.84,.74,y)); d=trunk(q,0.)-fo
    # the sleeve: wide, to the middle of the forearm
    t=(q-SH)@ADIR; sl=cone(q,SH+ADIR*-.02,SH+ADIR*.350,.062,.064)-folds(q,.0036,(1,.8,.5),46)*ss(.03,.12,t); sl=np.maximum(sl,t-.345-.004*np.sin(z*60)); d=su(d,sl,.030)
    d=np.maximum(d,.640+.006*np.sin(a*26)-y)
    # open inside, so that the jacket is cloth and not a block
    d=ssub(d,np.minimum(np.maximum(trunk(q,-.012),y-.86),np.maximum(cone(q,SH+ADIR*.2,SH+ADIR*.40,.052,.054),.262-t)),.003)
    # the opening at the neck: a V between the lapels
    f=z>0; L=lapel(p,1); R=lapel(p,-1); vee=np.where(f,np.maximum(np.abs(p[...,0])-(.056)*np.clip((y-1.060)/.150,0,3),1.06-y),9.); neck=cone(p,(0,1.165,-.002),(0,1.42,.035),.060,.100); d=ssub(d,np.minimum(neck,np.maximum(vee,.02-z)),.004)
    sh=np.abs(trunk(q,.0045))-.0052                                      # a shell just outside the jacket: lapels and collar live in it
    lap=np.maximum(np.minimum(np.where(f&(y>.64),L-.0195,9.),np.where(f&(y>1.03),R-.0195,9.)),sh); lap=np.maximum(lap,-vee-.012*0)
    col=np.maximum(np.abs(neck-.008)-.0085,np.maximum(np.abs(trunk(q,.004))-.013,.02+z*1.)); col=np.maximum(col,1.12-y); return su(su(d,lap,.004),col,.006)
def belt(p):
    q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); y=p[...,1]; d=np.maximum(np.abs(trunk(q,.0085))-.0050,np.abs(y-BY-.05*p[...,2]*.3)-.0185)
    zf=.1035                                                              # front of the jacket at the belt
    k=ell(p,(0,BY-.001,zf+.012),(.027,.0235,.0165))
    for s in (1,-1):
        e=cone(p,(s*.012,BY-.012,zf+.016),(s*.050,BY-.105,zf+.026),.0175,.0190); a=np.abs((p[...,2]-zf-.018-.10*(BY-y)*1.0))-.0046; tail=np.maximum(e,a); k=su(k,tail,.008)
        e=cone(p,(s*.050,BY-.105,zf+.026),(s*.060,BY-.215,zf+.030),.0190,.0190); a=np.abs((p[...,2]-zf-.0285-.02*(BY-.105-y)))-.0046; k=su(k,np.maximum(np.maximum(e,a),BY-.212-y),.004)
    return su(d,k,.004)
def trousers(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]
    def shape(g): return su(cone(q,(-.045,.86,0),(.045,.86,0),.104+g,.104+g,1.16),su(cone(q,V(.074,.78,-.002),V(.090,.42,.002),.091+g,.070+g,1.02),cone(q,V(.090,.42,.002),V(.089,.12,-.010),.070+g,.072+g,1.05),.05),.04)
    o=shape(0.)-folds(q,.0046,(.7,.8,.35),38)*ss(.80,.62,y)-.0026*np.sin(y*85+3*np.sin(q[...,0]*30)+q[...,2]*18)*ss(.30,.20,y)
    d=np.maximum(o,np.maximum(.128+.004*np.sin(q[...,2]*40)-y,y-.89)); d=np.maximum(d,.007*ss(.70,.64,y)-a-.02*ss(.64,.72,y)); return ssub(d,np.maximum(shape(-.0155),y-.36),.004)
def foot(p):                                # heel, arch, ball and five toes
    c=V(.088,0,0); q=p-c; x,y,z=q[...,0]-.008*ss(-.02,.13,q[...,2]),q[...,1],q[...,2]; q=np.stack([x,y,z],-1)
    d=su(cone(p,V(.088,.30,-.014),AN+V(0,.045,0),.043,.0305),cone(p,AN+V(0,.045,0),AN+V(0,.0,-.002),.0305,.0315),.02)
    d=su(d,ell(q,(0,.034,-.046),(.0305,.036,.034)),.022); d=su(d,cone(q,(0,.066,-.012),(.001,.036,.062),.0300,.0235),.026); d=su(d,ell(q,(-.002,.0235,.066),(.0410,.0215,.034)),.026)
    d=su(d,ell(q,(.0,.076,-.012),(.0365,.013,.014)),.012)                 # ankle bones
    for i,(tx,L,r) in enumerate(((-.0265,.129,.0125),(-.0065,.131,.0092),(.0095,.125,.0088),(.0235,.116,.0084),(.0355,.104,.0080))):
        d=su(d,cone(q,(tx*.92,.0215,.072),(tx,.0125+.0015*(i==0),L-r),.0115 if i else .0135,r),.0055)
    d=ssub(d,ell(q,(-.036,.004,.008),(.016,.014,.034)),.012); return np.maximum(d,.0015-p[...,1])
def wjk(p):                                 # the skirt of the jacket goes with the thighs, the sleeve with the arm
    w=wup(p); y=p[:,1]; w[:,[I['hand'+S] for S in 'LR']]*=0; w[:,0]+=1e-6; w/=w.sum(1,keepdims=True); s=ss(.80,.64,y)*.55
    for S,k in (('L',1),('R',-1)): m=np.minimum(s*ss(-.05,.06,p[:,0]*k),w[:,0]); w[:,0]-=m; w[:,I['thigh'+S]]+=m
    return w
def wbelt(p): w=W(len(p)); y=p[:,1]; f=ss(BY-.03,BY-.20,y)*ss(.08,.11,p[:,2])*.62; w[:,0]=1-f; w[:,I['thighL']]=f*ss(-.03,.03,p[:,0]); w[:,I['thighR']]=f-w[:,I['thighL']]; return w
def wfoot(p,S): w=W(len(p)); y=p[:,1]; f=ss(.085,.135,y); t=ss(.055,.085,p[:,2]); w[:,I['shin'+S]]=f; w[:,I['toe'+S]]=(1-f)*t; w[:,I['foot'+S]]=(1-f)*(1-t); return w
def wtr(p):
    w=W(len(p)); y=p[:,1]; a=ss(.70,.84,y); wd=.004+.028*ss(.63,.72,y); l=np.clip(p[:,0]/wd*.5+.5,0,1); l=l*l*(3-2*l); k=ss(.50,.35,y); w[:,0]=a
    for S,m in (('L',l),('R',1-l)): w[:,I['thigh'+S]]=(1-a)*m*(1-k); w[:,I['shin'+S]]=(1-a)*m*k
    return w
def occl(p):
    a=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return np.minimum(np.minimum(np.minimum(jacket(p),trousers(p)),np.minimum(head(p),belt(p))),np.minimum(foot(a),upper(p)))
def body(k,h):
    big=k>.5; chest=mesh(lambda p:np.maximum(np.maximum(upper(p),1.02-p[...,1]),np.abs(p[...,0])-.098),(-.24,1.0,-.17),(.24,1.27,.17),h*(.7 if big else 1),int(3600*k)); f=lambda p:np.maximum(arm(p),.215-(p-SH)@ADIR)
    fo=mesh(f,(.24,.60,-.08),(.52,1.02,.08),h*(.60 if big else .9),int(5200*k)); j=mesh(jacket,(-.46,.62,-.19),(.46,1.27,.19),h*(.66 if big else .95),int(13500*k)); b=mesh(belt,(-.19,.66,-.18),(.19,.94,.20),h*(.55 if big else .8),int(2600*k)); t=mesh(trousers,(-.24,.11,-.17),(.24,.91,.17),h*.9,int(6200*k)); ft=mesh(foot,(.02,-.005,-.12),(.17,.20,.17),h*(.55 if big else .8),int(4200*k))
    P=[(chest,'skin',wup),(j,'jersey',wjk),(t,'shorts',wtr),(b,'sock',wbelt)]
    for S,m in (('L',lambda x:x),('R',mir)): P+=[(m(fo),'skin',wup),(m(ft),'skin',lambda p,S=S:wfoot(p,S))]
    return build(P)
def pad(p):                                 # a sparring mitt: thick over the back of the fingers and the knuckles, the palm and the thumb free
    l=(p-WR)@ADIR; s=(p-WR)@sd; f=(p-WR)@fw; h=hand(p); back=np.maximum(np.maximum(h-.017,-.004-s),np.maximum(l-.166,.012-l)); back=ssub(back,h-.0015,.002); w=np.maximum(np.abs(np.hypot(s*1.12,f)-.030)-.0055,np.abs(l-.006)-.017); return su(back,w,.004)
def mitts(k):
    a=mesh(pad,(.36,.58,-.09),(.55,.86,.10),.0033,1700); return build([(a,'boot',wup),(mir(a),'boot',wup)])
def shoe(p):                                # shin and foot guard: a pad on the shin and one on the instep, straps behind
    y=p[...,1]; q=p-V(.088,0,0); leg_=cone(p,V(.088,.30,-.014),AN+V(0,.03,0),.043,.031); sh=np.maximum(leg_-.018,np.maximum(np.maximum(.115-y,y-.345),-.006-(p[...,2]+.014))); st=np.maximum(np.abs(leg_-.003)-.0035,np.minimum(np.abs(y-.30),np.abs(y-.165))-.012)
    inst=np.maximum(foot(p)-.013,np.maximum(np.maximum(.026-y,y-.135),np.maximum(-.004-q[...,2],q[...,2]-.092))); d=su(sh,inst,.012); return su(ssub(d,np.minimum(leg_,foot(p))-.002,.002),st,.003)
def guards(k):
    a=mesh(shoe,(.02,.01,-.09),(.17,.36,.14),.0040,1700); return build([(a,'boot',lambda p:wfoot(p,'L')),(mir(a),'boot',lambda p:wfoot(p,'R'))])
def hel(p):                                 # an open-face helmet: brow, sides, back and chin strap
    x,y,z=np.abs(p[...,0]),p[...,1],p[...,2]; q=np.stack([x,y,z],-1); o=ell(p,(0,1.452,-.010),(.121,.142,.138)); i=ell(p,(0,1.450,-.010),(.106,.128,.122)); d=ssub(o,i,.004); face=np.maximum(np.maximum(x-.076-.012*ss(1.40,1.46,y),y-1.482),-(z-.0)); d=ssub(d,face,.010); d=np.maximum(d,1.335+.030*ss(-.02,-.10,z)-y)
    for k in range(4): d=ssub(d,cone(q,(.0+.030*(k%2),1.60-.018*(k//2),-.06+.055*k),(.034+.030*(k%2),1.605-.018*(k//2),-.06+.055*k),.0055,.0055),.003)
    return d
def helmet(k):
    a=mesh(hel,(-.14,1.31,-.17),(.14,1.62,.15),.0050,2600); return build([(a,'boot',lambda p:np.eye(len(NAMES),dtype=F)[np.full(len(p),4)])])
def wup(p,g=1.):                     # cloth and skin of the upper body share this, so they move as one
    w=W(len(p)); y=p[:,1]; c=ss(.94,1.08,y); h=ss(.94,.82,y); w[:,2]=c; w[:,0]=(1-c)*h; w[:,1]=(1-c)*(1-h); nk=ss(1.225,1.30,y)*ss(.07,.05,np.abs(p[:,0])); w*=(1-nk)[:,None]; w[:,3]+=nk
    for S,s in (('L',1),('R',-1)):
        q=p*V(s,1,1); x=q[:,0]; t=(q-SH)@ADIR; k=ss(.045,.125,x)*ss(1.06,1.16,y); w*=(1-k*.9)[:,None]; w[:,I['clav'+S]]+=k*.9
        r=np.linalg.norm(q-SH-t[:,None]*ADIR,axis=1); a=ss(-.045,.060,t)*ss(.100,.158,x)*ss(.120,.070,r*(t<.1))*ss(.118,.088,r*(t>=.1))*g*(1 if g==1 else ss(1.06,1.15,y)); e=ss(.205,.265,t); tw=ss(.30,.40,t); hd=ss(.432,.462,t); w*=(1-a)[:,None]
        l=(q-WR)@ADIR; f=(q-WR)@fw; th=ss(.012,.034,l)*ss(.024,.036,f-.30*np.clip(l-.02,0,.06))*(l<.100)*ss(.100,.088,l*(f<.052)); fi=ss(KNL-.010,KNL+.012,l)*(1-th); ti=ss(KN2-.010,KN2+.010,l)*(1-th)
        w[:,I['arm'+S]]+=a*(1-e); w[:,I['fore'+S]]+=a*e*(1-tw)*(1-hd); w[:,I['fore2'+S]]+=a*e*tw*(1-hd); w[:,I['thumb'+S]]+=a*hd*th; w[:,I['fing'+S]]+=a*hd*(1-th)*fi*(1-ti); w[:,I['tip'+S]]+=a*hd*(1-th)*fi*ti; w[:,I['hand'+S]]+=a*hd*(1-th)*(1-fi)
    l=ss(.0,.09,np.abs(p[:,0]))*ss(.82,.74,y)*.45
    for S,s in (('L',1),('R',-1)): m=l*(p[:,0]*s>0); m=np.minimum(m,w[:,0]); w[:,0]-=m; w[:,I['thigh'+S]]+=m
    w=np.clip(w,0,None); return w/w.sum(1,keepdims=True)
out=bytearray(); meta=dict(names=NAMES,bones={k:[round(float(x),5) for x in v] for k,v in BONES.items()},meshes={})
def put(a):
    while len(out)%4: out.append(0)
    o=len(out); out.extend(a.tobytes()); return o
def save(name,b):
    P,N,T,Zn,o,idx,wi=b; assert len(P)<65535; flat=T.reshape(-1); _,first=np.unique(flat,return_index=True); order=flat[np.sort(first)]; mp=np.full(len(P),-1); mp[order]=np.arange(len(order)); P,N,Zn,o,idx,wi=P[order],N[order],Zn[order],o[order],idx[order],wi[order]; T=mp[T]
    meta['meshes'][name]=dict(n=len(P),t=len(T),pos=put(np.round(P*20000).astype(np.int16)),nrm=put(np.pad(np.round(N*127).astype(np.int8),((0,0),(0,1)))),za=put(np.stack([Zn,np.round(o*255)],1).astype(np.uint8)),si=put(idx.astype(np.uint8)),sw=put(wi.astype(np.uint8)),idx=put(T.astype(np.uint16))); print(name,len(P),'verts',len(T),'tris',flush=True)
save('body',body(1.,.0052)); save('mid',body(.24,.0065)); save('low',body(.085,.010))
save('mitts',mitts(1.)); save('guards',guards(1.)); save('helmet',helmet(1.))
# the heads and the hair are the ones we already have: copied over with their places moved
c0=OLD['meshes']['hair_short']['pos']
while len(out)%4: out.append(0)
d=len(out)-c0; out.extend(OB[c0:])
for n,m in OLD['meshes'].items():
    if n.startswith('hair_') or n=='band': meta['meshes'][n]={k:(v+d if k in('pos','nrm','za','si','sw','idx','can') else v) for k,v in m.items()}
h=dict(OLD['heads'])
for k in ('idx','lo','can','za','sw','si','dS','dB','nS'): h[k]+=d
h['pos']={k:v+d for k,v in h['pos'].items()}; h['nrm']={k:v+d for k,v in h['nrm'].items()}; h['mask']=[h['mask'][0]+d,h['mask'][1]]; meta['heads']=h
open('/home/claude/karate/public/player.bin','wb').write(out); json.dump(meta,open('/home/claude/karate/src/player-meta.json','w')); print(len(out)//1024,'KB',list(h.keys()))
