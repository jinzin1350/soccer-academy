# Neon Dome: a pitch in a city of the future, wet dark floor, screens of light, gardens on the towers and a train in the air.
import stadlib; from stadlib import *
SUN=[-.45,.85,.25];SUNC=[0,0,0];SKY=[.10,.07,.24];HOR=[.30,.13,.38];AMB=[.16,.13,.22];GND=[.06,.08,.10];LIGHTS=lights
CY=(.12,.85,1.);PK=(1.,.16,.62);PU=(.62,.22,1.);WA=(1.,.62,.28);ml=marks.setdefault('lights',[])
W_=5.
def lit(x,y,z,c,p=2.2,R=11.,w=1.):
    lights.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,R));w and ml.append([round(x,2),round(y,2),round(z,2)]+[round(v*w*W_,3) for v in c])
def glowq(a,b,c,d,ca,cb,cc,cd,mat='lamp',n=14):   # a sheet of light that runs from colour to colour
    a,b,c,d=[np.array(q,float) for q in(a,b,c,d)];ca,cb,cc,cd=[np.array(q,float) for q in(ca,cb,cc,cd)];u,v=np.meshgrid(np.linspace(0,1,n+1),np.linspace(0,1,n+1));u=u.ravel()[:,None];v=v.ravel()[:,None];P=(a*(1-u)+b*u)*(1-v)+(d*(1-u)+c*u)*v;C_=(ca*(1-u)+cb*u)*(1-v)+(cd*(1-u)+cc*u)*v;nn=np.cross(b-a,d-a);nn/=np.linalg.norm(nn);i=(np.arange(n)[:,None]*(n+1)+np.arange(n)).ravel();g.add(mat,P,np.repeat(nn[None],len(P),0),np.concatenate([u,v],1),np.concatenate([np.stack([i,i+1,i+n+2],1),np.stack([i,i+n+2,i+n+1],1)]),C_)
def screen(x,y,z,ry,w,h,A,B_,p=3.2):
    with g.push(x,y,z,ry):
        bx('metal',0,-h/2-.25,-.32,w+.6,h+.5,.5,'#1c2030',sub=3);A,B_=np.array(A)*.42,np.array(B_)*.42;glowq((-w/2,-h/2,.0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0),A,(A+B_)/2,B_,(A+B_)/2)
    q=frame(x,z,ry);o=q(0,0,3.);m=(np.array(A)+np.array(B_))/.42/2/2;c=tuple(np.array(m)/max(m)*1.);lit(o[0],y-1,o[2],c,p*2.4,24,3.2)
# the floor: big dark plates, always wet
xs=52.
lawn(-xs,xs,-66,66,'#4a4e66',2.0,'slabs')
g.quad('plain',(-420,-.3,420),(420,-.3,420),(420,-.3,-420),(-420,-.3,-420),'#0c0e1c',sub=99)
for s in(-1,1): bx('lamp',s*20.9,-.02,0,.10,.05,61.8,'#0f7c8c',sub=3);bx('lamp',0,-.02,s*30.6,41.9,.05,.10,'#0f7c8c',sub=3)
for z in np.arange(-28,29,8.): [lit(s*20.9,.05,z,CY,.6,4.5,0) for s in(-1,1)]
def boll(x,z,c=WA): g.lathe('metal',x,0,z,[(.16,0),(.16,.75),(.001,.76)],10,'#1a1d28');g.lathe('lamp',x,.76,z,[(.13,0),(.13,.34),(.001,.35)],10,'#ffb060' if c is WA else '#ff50b0');g.lathe('metal',x,1.1,z,[(.18,0),(.18,.07),(.001,.08)],10,'#1a1d28');lit(x,.95,z,c,1.3,7.,.9)
for z in np.arange(-26,27,8.7): boll(23.4,z);boll(-23.4,z,WA)
for x in np.arange(-16,17,8.): boll(x,33.4);boll(x,-33.4)
# round towers with arches of light at their feet and gardens on every ring
GR=['#ffffff']
def tower(x,z,R,H_,k,face,seed):   # face: the side with the arches looks there
    q=random.Random(seed);n=30
    with g.push(x,0,z,face):
        # the foot: arches of warm wood in front of glass
        g.lathe('lwin',0,0,0,[(R-1.2,0),(R-1.2,5.4)],n,'#ffe0b8',uvs=14);g.lathe('conc',0,5.4,0,[(R-1.2,0),(R+1.5,.25),(R+1.7,.5),(R+1.7,1.4),(R+.2,1.4)],n,'#6a6e84');g.lathe('lamp',0,5.78,0,[(R+1.74,0),(R+1.74,.12)],n,'#0c94b0')
        for i in range(11):
            a=pi/2+(i-5)*2*pi/22*1.02;bs=lambda r_,y,da=0:(cos(a+da)*r_,y,sin(a+da)*r_)
            for s in(-1,1):
                P=[bs(R+.9,0,0),bs(R+.9,2.2,0),bs(R+1.0,3.8,s*.05),bs(R+1.2,4.9,s*.105),bs(R+1.4,5.5,s*.145)];[g.bar('wood',u,v,.24,.34,'#f0b070') for u,v in zip(P,P[1:])]
            p=bs(R+.4,.9);g.lathe('lamp',p[0],0.02,p[2],[(.16,0),(.16,.06),(.001,.07)],8,'#ffb060')
        bh=random.Random(seed+1)
        for i in range(44): a=2*pi*i/44;bush(g,cos(a)*(R+1.2),7.0,sin(a)*(R+1.2),.8,.42,.8,bh.choice([[2,3],[2,3],[4,14],[2]]),9,r,(.6,.95));(i%6==0) and lights.append((*frame(0,0,0)(cos(a)*(R+2),7.8,sin(a)*(R+2)),1.2,.8,.4,5)) if 0 else None
        # floors of glass, rings of balconies
        y=6.8;j=0
        while y<H_:
            h=q.choice([9,12,15]);rr=R*(1-.07*j)
            g.lathe('nwing',0,y,0,[(rr,0),(rr,h)],n,'#cfe0ff',uvs=1) if 0 else [g.quad('nwing',(cos(a0)*rr,y,sin(a0)*rr),(cos(a1)*rr,y,sin(a1)*rr),(cos(a1)*rr,y+h,sin(a1)*rr),(cos(a0)*rr,y+h,sin(a0)*rr),'#dfe6ff',uv=(i_/8,j*.25,(i_+1)/8,j*.25+round(h/3.2)/4),sub=99) for i_ in range(24) for a1,a0 in [(2*pi*i_/24,2*pi*(i_+1)/24)]]
            y+=h;g.lathe('conc',0,y,0,[(rr,0),(rr+1.6,.2),(rr+1.7,.9),(rr*.9,.9)],n,'#5a5e78');g.lathe('lamp',0,y+.3,0,[(rr+1.72,0),(rr+1.72,.16)],n,['#0c94b0','#b01c78','#6a2ad0'][(j+seed)%3])
            for i in range(26): a=2*pi*i/26;bush(g,cos(a)*(rr+.9),y+1.2,sin(a)*(rr+.9),.9,.5,.9,bh.choice([[2,3],[2],[4]]),5,r,(.9,1.4))
            y+=.9;j+=1
        g.lathe('metal',0,y,0,[(R*.5,0),(R*.45,3),(.3,3.2),(.18,14),(.001,14.1)],14,'#2a3048');g.lathe('lamp',0,y+14,0,[(.001,0),(.35,.3),(.001,.7)],8,'#ff4060')
tower(47,-25,11.,52,1,-pi/2-.35,1);tower(50,24,12.,40,1,-pi/2+.4,2);tower(-47,18,11,46,1,pi/2,3);tower(-46,-24,10.5,38,1,pi/2,5);tower(20,56,11.5,44,1,pi+.2,4);tower(-20,57,11,56,1,pi-.2,7);tower(21,-58,11,40,1,-.2,8);tower(-19,-57,11.5,50,1,.2,9)
C1,M1,P1=(.02,.75,1.),(1.,.10,.62),(.45,.18,1.)
screen(33.2,14.4,-20.6,-pi/2-.35,11,8,C1,(.04,.25,1.));screen(35.2,14.4,18.6,-pi/2+.4,14,8.6,M1,C1);screen(36.8,11.5,-1.5,-pi/2,9,11,(1.,.35,.45),(.75,.15,1.));screen(16.6,14.4,41.6,pi+.2,12,8,P1,M1);screen(-16.4,14.2,42.6,pi-.2,11,8,C1,P1);screen(-33.4,14,17,pi/2,12,8,M1,P1);screen(19,14.2,-43.6,0,11,8,C1,M1);screen(-17,14.2,-42.2,0,11,8,P1,C1)
bx('conc',38.6,0,-1.5,3.4,6.1,11,'#3c4458',sub=2);[bx('lamp',36.86,.6+j*1.3,-1.5,.05,.07,10.6,['#0c94b0','#6a2ad0'][j%2],sub=2) for j in range(4)];[bx('steel',38.,6,-1.5+s*4,.5,2,.5,'#3a4060',sub=2) for s in(-1,1)]
# a bridge of light between the towers
for y,a,b in((9.4,(38,-16),(40,14)),(9.4,(10,46),(-11,47))):
    P=[(a[0]+(b[0]-a[0])*t+(3*math.sin(t*pi) if a[1]<0 else 0),y+1.1*math.sin(t*pi),a[1]+(b[1]-a[1])*t-(0 if a[1]<0 else 2*math.sin(t*pi))) for t in np.linspace(0,1,15)]
    for p,q in zip(P,P[1:]): g.bar('conc',p,q,3.,.5,'#6a6e88');[g.bar('lamp',np.array(p)+o,np.array(q)+o,.08,.12,'#0c94b0') for o in(np.array([-1.55 if a[1]<0 else 0,.1,0 if a[1]<0 else -1.55]),)];m=(np.array(p)+q)/2;bush(g,m[0],m[1]+.6,m[2],.9,.35,.9,[2,3] if r.random()<.7 else [4],9,r,(.6,.9))
# flower beds along the floor
for x,z,w,d in((27.5,-15,2,9),(27.5,4.5,2,7),(28.2,15.5,2,6),(-27.5,0,2,12),(-27,-14,2,7),(-6,38,9,2),(8,38,8,2),(5,-38,9,2),(-8,-38,8,2)):
    bx('conc',x,0,z,w,.75,d,'#565a72',sub=1.2);[bx('lamp',x+(-w/2-.02 if x>0 else w/2+.02),.08,z,.04,.06,d,'#c07030',sub=2)] if w<d else [bx('lamp',x,.08,z+(-d/2-.02 if z>0 else d/2+.02),w,.06,.04,'#c07030',sub=2)]
    for i in range(int(w*d*1.4)): bush(g,x+r.uniform(-.42,.42)*w,1.0,z+r.uniform(-.42,.42)*d,.7,.55,.7,r.choice([[14,14],[4,14],[2,3],[4]]),15,r,(.45,.8))
    lit(x+(-1.5 if x>0 else 1.5) if w<d else x,1.5,z if w<d else z+(-1.5 if z>0 else 1.5),PK,1.2,6,0)
# rows of kids on steps of light
def steps_(x,z,ry,L,n=4):
    W=frame(x,z,ry)
    with g.push(x,0,z,ry):
        for i in range(n):
            y=.45*(i+1);bx('conc',0,0,-.45-i*.9,L,y,.9,'#50546c',skip='ub',sub=1.3);bx('lamp',0,y-.09,.012-i*.9,L-.1,.05,.03,['#0c94b0','#b01c78'][i%2],sub=2)
            for a in np.arange(-L/2+.5,L/2-.3,.6): r.random()<.6 and seat(W,a,y+.0,-.5-i*.9,ry)
        lit(*W(0,2.6,1.5),(.7,.75,1.),2.4,10,0)
steps_(31,-8.6,-pi/2,8);steps_(32,10.6,-pi/2,7);steps_(-31,-7,pi/2,8);steps_(-9,42,pi,8);steps_(9.5,-42,0,8)
# towers of the city all around
rs=random.Random(8);used=[(47,-25),(50,24),(-47,18),(-46,-24),(20,56),(-20,57),(21,-58),(-19,-57)];k=0
for i in range(900):
    a=rs.uniform(0,2*pi);D=rs.uniform(84,330);x,z=cos(a)*D,sin(a)*D;w=rs.uniform(10,18)
    if any(math.hypot(x-p,z-q)<w*1.3+5 for p,q in used): continue
    used.append((x,z));h=rs.uniform(26,70)+max(0,D-120)*.16*rs.random()*2;c=rs.choice(['#dfe8ff','#ffd8f0','#c8e8ff','#e0d0ff']);k+=1
    with g.push(x,-1,z,rs.uniform(0,pi/2)):
        for t in(0,1):
            w2=w*(1-.3*t);y0=h*.72*t;h2=h*.72 if t==0 else h*.5
            for j in range(4):
                with g.push(0,0,0,j*pi/2): g.quad('nwing',(-w2/2,y0,w2/2),(w2/2,y0,w2/2),(w2/2,y0+h2,w2/2),(-w2/2,y0+h2,w2/2),c,uv=(j*.25,t*.5,j*.25+round(w2/2.6)/4,t*.5+round(h2/3)/4),sub=99)
            g.quad('plain',(-w2/2,y0+h2,w2/2),(w2/2,y0+h2,w2/2),(w2/2,y0+h2,-w2/2),(-w2/2,y0+h2,-w2/2),'#1c2038',sub=99)
        cc=rs.choice(['#0c94b0','#b01c78','#6a2ad0','#c07030']);[bx('lamp',s*w/2,0,q*w/2,.4,h*.72,.4,cc,sub=99) for s in(-1,1) for q in(-1,1)] if rs.random()<.5 else bx('lamp',0,h*.72-.6,0,w+.5,.6,w+.5,cc,sub=99);rs.random()<.4 and g.lathe('metal',0,h*1.22,0,[(.5,0),(.12,16),(.001,16.1)],6,'#2a3048')
# the rail in the air
P=[(62,30,-120),(58,29,-60),(56,28,0),(60,29,60),(70,31,130)];Pz=np.linspace(-120,130,60);Px=np.interp(Pz,[p[2] for p in P],[p[0] for p in P]);Py=np.interp(Pz,[p[2] for p in P],[p[1] for p in P])
[g.bar('lamp',(Px[i],Py[i],Pz[i]),(Px[i+1],Py[i+1],Pz[i+1]),.3,.3,'#0c94b0') for i in range(59)];marks['rail']=[[round(float(a),2),round(float(b),2),round(float(c),2)] for a,b,c in zip(Px,Py,Pz)]
marks.update(seats=seats,farat=80,cell=34)
SUNRECT=(-22.,22.,-32.,32.,2)
def top(x,z): return np.zeros_like(x)+90
