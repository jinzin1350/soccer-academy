"""The exercises. Each one is a function of time that says where the hips, chest, head, feet and hands are; Blender's IK does the limbs.
What makes them right: the centre of mass stays over the foot, the knee follows the toes, the back keeps its shape, planted feet and hands never slide."""
from rig import *
from math import sin,cos,pi,asin,atan2,hypot,sqrt,degrees,radians
D=pi/180
def ss(a,b,x):
    x=min(1,max(0,(x-a)/(b-a))); return x*x*x*(x*(6*x-15)+10)          # starts and ends without a jerk
mix=lambda a,b,t:a+(b-a)*t
def vm(a,b,t): return tuple(mix(x,y,t) for x,y in zip(a,b))
MASS={'head':.095,'trunk':.49,'arm':.027,'fore':.016,'hand':.006,'thigh':.100,'shin':.046,'foot':.0135}
def com(r):
    p=lambda n:r[n][0]; t=Vector(); w=0
    def add(m,a,b,k): 
        nonlocal t,w; t=t+(p(a)+(p(b)-p(a))*k)*m; w+=m
    add(MASS['head'],'neck','head',1.6); m=MASS['trunk']; t+=(p('hips')*.42+p('chest')*.58+Vector((0,0,0)))*m; w+=m
    for s in 'LR': add(MASS['arm'],'arm'+s,'fore'+s,.44); add(MASS['fore'],'fore'+s,'hand'+s,.43); add(MASS['hand'],'hand'+s,'middle1'+s,.8); add(MASS['thigh'],'thigh'+s,'shin'+s,.43); add(MASS['shin'],'shin'+s,'foot'+s,.43); add(MASS['foot'],'foot'+s,'toe'+s,.5)
    return t/w
def handq(k,fing,palm):
    """turn of a hand from where the fingers and the palm point (k: 1 left, -1 right)"""
    f=Vector(fing).normalized(); p=Vector(palm); p=(p-f*p.dot(f)).normalized(); th=p.cross(f)*k; y=-f; x=y.cross(th).normalized(); z=x.cross(y); M=Matrix((x,y,z)).transposed(); return M.to_quaternion()@Quaternion((0,0,1),-k*35*D)
def pose(B,d):
    """d: hip (place of the hips bone), pel, che, hea (turns), feet L,R: (ankle, turn, toe turn), knee L,R: outward angle or a point, arms L,R: dict"""
    V=Vector; t=B.turn; pel,che=t(d['pel']),t(d['che']); hea=t(d.get('hea',d['che']))
    B.world('hips',pel,V(d['hip'])); B.world('spine',pel.slerp(che,.5)); B.world('chest',che); B.world('neck',che.slerp(hea,.45)); B.world('head',hea)
    for s,k in(('L',1),('R',-1)):
        a,q,toe=d['feet'][s]; B.control('foot'+s,a,q); n=d['knee'][s]
        if not hasattr(n,'__len__'): n=V(a)+V((k*sin(n)*.9,.42,cos(n)*.9))
        B.ctl['knee'+s].location=b_(n)
        B.P['clav'+s].rotation_quaternion=Quaternion((1,0,0,0)); sh=d['arms'][s].get('shrug',0)
        B.world('clav'+s,che@Quaternion((0,0,1),k*sh))
    bpy.context.view_layer.update()
    for s,k in(('L',1),('R',-1)):
        a=d['arms'][s]; S=g_(B.P['arm'+s].matrix.translation); L=(B.R['arm'+s]-B.R['fore'+s]).length+(B.R['fore'+s]-B.R['hand'+s]).length
        if 'at' in a: w=V(a['at'])
        else: u=V(a['to']).normalized(); w=S+u*L*a.get('long',.97)
        v=w-S; 
        if v.length>L*.995: w=S+v*(L*.995/v.length)
        el=S+(w-S)*.5+V(a['elbow'])*.8; B.ctl['elbow'+s].location=b_(el); B.ctl['hand'+s].location=b_(w)
        f=a.get('fingers'); 
        if f is None:                     # the hand goes on in the line of the forearm
            bpy.context.view_layer.update(); e=g_(B.arm.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones['fore'+s].matrix.translation); f=(w-e)
        B.control('hand'+s,w,handq(k,f,a.get('palm',(-k,0,0))))
        c=a.get('curl',.30)
        # the thumb lies flat beside a hand that stands on the floor
        fl=a.get('flat',0); B.P['thumb1'+s].rotation_quaternion=B.THUMB[s](fl)
        for fn in('index','middle','ring','pinky'):
            for j in '123': B.P[fn+j+s].rotation_quaternion=Quaternion((0,0,1),k*c*(.9 if j=='1' else 1.05)) if False else B.CURL[s](fn+j,c)
    bpy.context.view_layer.update()
    for s in 'LR':
        toe=d['feet'][s][2]
        if toe is not None: B.world('toe'+s,toe)
        else: B.P['toe'+s].rotation_quaternion=Quaternion((1,0,0,0))
    bpy.context.view_layer.update(); r=B.read(); B.twist={}
    # a forearm turns about its own line, and only as far as an arm can (palm up to palm down); the skin takes the turn over little by little
    for s,k in(('L',1),('R',-1)):
        F,H=r['fore'+s][1],r['hand'+s][1]; ax=Vector((k*sin(35*D),-cos(35*D),0)); q=F.inverted()@H; t=2*atan2(Vector((q.x,q.y,q.z)).dot(ax),q.w); t=(t+pi)%(2*pi)-pi; lim=100*D; c=max(-lim,min(lim,t)); B.twist[s]=degrees(t)
        if abs(c-t)>1e-4:
            H2=(F@Quaternion(ax,c-t)@q) ; p0,_=r['hand'+s]
            for n in BONES:
                if n[-1]==s and n[:5] in('handL','handR','index','middl','ring1','ring2','ring3','pinky','thumb'): dR=H2@H.inverted(); r[n]=(p0+dR@(r[n][0]-p0),dR@r[n][1])
        r['fore2'+s]=(r['fore2'+s][0],F@Quaternion(ax,c*.6))
    return r
FLAT=-1.0
def setup(B):
    """how the fingers close: each joint turns about the line across the palm"""
    B.CURL={}; B.THUMB={}
    for s,k in(('L',1),('R',-1)):
        def f(n,c,s=s,k=k):
            b=n+s; ax=B.rest[b].transposed()@(C@Vector((0,0,1))); return Quaternion(ax,-k*c*(1 if n[-1]!='3' else .7))
        B.CURL[s]=f
        def th(v,s=s,k=k):
            ax=B.rest['thumb1'+s].transposed()@(C@Vector((k*sin(35*D),-cos(35*D),0))); return Quaternion(ax,FLAT*k*v)
        B.THUMB[s]=th
SIDE={'L':1,'R':-1}
foot=lambda x,z,yaw=0,pitch=0,y=.085,toe=None:((x,y,z),(pitch,yaw,0),toe)
def heel(k,x,z,yaw,up):
    """foot turned on its ball: the ball and the toes stay down while the heel goes up by this angle"""
    r=Vector((-.006*k,.055,-.097)); q=Quaternion((0,1,0),yaw); b=Vector((x,.03,z))+q@Vector((.006*k,0,.097)); a=b+q@(Quaternion((1,0,0),up)@r); return (tuple(a),(up,yaw,0),(0,yaw,0))
hang=lambda k,e=0:dict(to=(k*.16,-1,.06),long=.975,elbow=(k*.25,0,-1),palm=(-k,0,.25))
REACH={}
def balance(B,make,z0,pit=None,aim=.032,n=7):
    """finds how far back the hips go so that the centre of mass is over the middle of the foot"""
    z=z0; 
    for i in range(n):
        r=pose(B,make(z)); e=com(r).z-aim; z-=e*1.05
        if abs(e)<.0008: break
    return r,z
# ------------------------------------------------------------------ squat
def squat(B,T,bad=None,st={}):
    """down 1.3 s, a short stop, up 1.0 s"""
    u=ss(.15,1.45,T)-ss(1.7,2.7,T); X=.158; yaw=.24; h1=.398
    if bad=='shallow': h1=.60
    def make(z):
        h=mix(.791,h1,u); ph=st.get('ph',0); up=0
        if bad=='heels': up=.42*ss(.25,.9,u)
        pel=che=ph
        if bad=='back': pel,che=ph-.30*u,ph+.62*u
        if bad=='lean': pel=che=ph+.38*u
        hea=min(che*.35,.3) if bad not in('back','lean') else che*.8
        kn={s:yaw+.05 for s in 'LR'}
        if bad=='knees': kn={s:mix(yaw,-.44,ss(.15,.8,u)) for s in 'LR'}
        a=u if bad!='arms' else 0; f=a
        arms={s:dict(to=(k*mix(.16,.05,f),mix(-1,.06,f) if f<1 else .06,mix(.06,1,f)),long=.965,elbow=(k*.55,-.55*f,-1+f*.6),palm=(-k,-.35*f,0)) for s,k in SIDE.items()}
        return dict(hip=(0,h,z),pel=(pel,0,0),che=(che,0,0),hea=(hea,0,0),feet={s:heel(k,k*X,-.012,k*yaw,up) for s,k in SIDE.items()},knee={s:kn[s] for s in 'LR'},arms=arms)
    aim={'heels':.075}.get(bad,.032) if bad!='heels' else mix(.032,.085,u)
    for _ in range(5):
        r,z=balance(B,make,st.get('z',0),aim=aim); k,a=r['shinL'][0],r['footL'][0]; tilt=atan2(k.z-a.z,k.y-a.y); new=max(0,tilt*(1.12 if bad!='heels' else .5)); 
        st['z']=z
        if abs(new-st.get('ph',0))<.004: break
        st['ph']=mix(st.get('ph',0),new,.7)
    return r
squat.len=3.0
# ------------------------------------------------------------------ one step back and down: reverse lunge (right leg goes back)
def lunge(B,T,bad=None,st={}):
    go=ss(.1,.95,T)-ss(1.75,2.6,T); dn=ss(.45,1.45,T)-ss(1.65,2.45,T); back=.62 if bad!='short' else .34; w=.10
    air=sin(pi*min(1,max(0,(T-.1)/.85))) if T<1 else sin(pi*min(1,max(0,(T-1.75)/.85)))
    zb=-.012-back*go; up=1.02*ss(.0,.75,go); lo=.415 if bad!='short' else .44
    def make(_):
        h=mix(.787,lo,dn); z=mix(.0,-.012-back*.47+.0,go); tr=.10*dn+(.55*dn if bad=='lean' else 0)
        fb=heel(-1,-w,zb,-.03,up); fb=((fb[0][0],fb[0][1]+.07*air,fb[0][2]),fb[1],(min(.5,.9*air)*.6,0,0) if air>.02 else fb[2])
        kn={'L':.06 if bad!='knee' else mix(.06,-.45,dn),'R':.02}
        hp=ss(0,.6,T)*(1-ss(2.2,2.8,T)); arms={s:dict(at=vm((k*.235,h-.40,z+.06),(k*.165,h+.075,z+.035),hp),elbow=(k*1,0,-1+.6*hp),fingers=vm((k*.1,-1,.1),(-k*.35,-.45,.85),hp),palm=vm((-k,0,.2),(-k,-.1,-.3),hp),curl=.35) for s,k in SIDE.items()}
        return dict(hip=(0,h,z),pel=(tr*.8,0,0),che=(tr,0,0),hea=(tr*.3,0,0),feet={'L':heel(1,w,-.012,.05,.38*dn if bad=='short' else 0),'R':fb},knee=kn,arms=arms)
    return pose(B,make(0))
lunge.len=2.8
# ------------------------------------------------------------------ push-up, and the line of the body
def line(B,alpha,toeZ=-.62,X=.085):
    """feet on the balls, ankles at a right angle, everything from ankle to shoulder in one line at this angle to the floor"""
    th=pi/2-alpha; feet={}; 
    for s,k in SIDE.items():
        a=Vector((k*X,.03,toeZ))+Quaternion((1,0,0),th)@Vector((0,.055,-.097)); feet[s]=(tuple(a),(th,0,0),(.0,0,0))
    a=Vector(feet['L'][0]); d=Vector((0,sin(alpha),cos(alpha))); A=Vector((0,a.y,a.z)); return feet,A,d,th
def pushup(B,T,bad=None,st={}):
    u=ss(.1,1.15,T)-ss(1.3,2.15,T); wr=.040; hx=.225; top,bot=.462,.20
    if bad=="half": bot=.36
    if bad=="pike": bot=.27
    Sy=mix(top,bot,u); al=.25
    for _ in range(12): feet,A,d,th=line(B,al); al=asin(min(1,(Sy-A.y)/1.080))
    feet,A,d,th=line(B,al); S=A+d*1.083; f0=line(B,asin((top-.12)/1.083)); 
    if 'hz' not in st:
        al0=.25
        for _ in range(12): x=line(B,al0); al0=asin((top-x[1].y)/1.080)
        x=line(B,al0); st['hz']=(x[1]+x[2]*1.083).z-.030
    hz=st['hz']; n=Vector((0,cos(al),-sin(al)))              # away from the floor, across the body
    hip=A+d*.715; pel=che=th; hea=th-.06
    b=0
    if bad=="sag": b=-.115*(1-.72*u)
    if bad=='pike': b=.16
    if b:
        hip=hip+n*b; lo=hip-A; up_=S-hip; pel=pi/2-atan2(up_.y,up_.z)-(.25 if b<0 else 0); che=pi/2-atan2(up_.y,up_.z)+(.10 if b<0 else 0); hea=che-.1 if b>0 else che-.35
        # put the shoulder back where it was
    if bad=='head': hea=th+.75
    arms={}
    for s,k in SIDE.items():
        out={'elbows':1.0}.get(bad,.52); x=hx+(.05 if bad=='elbows' else 0)
        arms[s]=dict(at=(k*x,wr,hz+(.05 if bad=='elbows' else 0)),elbow=(k*out*1.3,.15,-(1.05 if bad!='elbows' else .05)),fingers=(-k*.10,-.02,1),palm=(0,-1,0),curl=.04,flat=1)
    def put(h): return pose(B,dict(hip=tuple(h),pel=(pel,0,0),che=(che,0,0),hea=(hea,0,0),feet=feet,knee={s:(k*.10,A.y-.6,A.z+.4) for s,k in SIDE.items()},arms=arms))
    r=put(hip)
    for _ in range(3):
        m=(r['armL'][0]+r['armR'][0])/2; e=S-Vector((0,m.y,m.z)); 
        if e.length<.0006: break
        hip=hip+Vector((0,e.y,e.z)); r=put(hip)
    return r
pushup.len=2.4
def plank(B,T,bad=None,st={}):
    br=.004*sin(T*2*pi/3); Sy=.284+br*.4; al=.12
    for _ in range(12): feet,A,d,th=line(B,al); al=asin((Sy-A.y)/1.083)
    feet,A,d,th=line(B,al); S=A+d*1.083; n=Vector((0,cos(al),-sin(al))); hip=A+d*.715; pel=che=th; hea=th-.06; b={"sag":-.066,"pike":.20}.get(bad,0)+br
    if bad in('sag','pike'): up_=S-(hip+n*b); hip=hip+n*b; che=pel=pi/2-atan2(up_.y,up_.z); pel-=.28 if bad=='sag' else 0; hea=che-.1
    if bad=='head': hea=th+.70
    arms={s:dict(at=(k*.135,.062,S.z+.205),elbow=(k*.16,-1,.02),fingers=(-k*.12,0,1),palm=(-k*.9,-.45,0),curl=.9) for s,k in SIDE.items()}
    def put(h): return pose(B,dict(hip=tuple(h),pel=(pel,0,0),che=(che,0,0),hea=(hea,0,0),feet=feet,knee={s:(k*.10,A.y-.6,A.z+.4) for s,k in SIDE.items()},arms=arms))
    r=put(hip)
    for _ in range(3):
        m=(r['armL'][0]+r['armR'][0])/2; e=S-Vector((0,m.y,m.z)); hip=hip+Vector((0,e.y,e.z)); r=put(hip)
    return r
plank.len=3.0
# ------------------------------------------------------------------ jump up, land softly
G=9.81; HOP=.20; VY=sqrt(2*G*HOP); FL=2*VY/G
def jump(B,T,bad=None,st={}):
    """dip, push, fly (a true free fall), land on the balls, heels down, knees give"""
    t0,t1=.85,.85+FL; X=.135; yaw=.16; top=.790; toe0=.50        # hips at take-off: legs long, heels up
    lift=.097*sin(toe0)+.055*(cos(toe0)-1); deep=.50; give={'stiff':.70}.get(bad,.505); fly=0; up=0
    if T<t0: 
        u=ss(.05,.55,T)*(1-ss(.56,t0,T)); e=ss(.62,t0,T); h=mix(.786,deep,u)+lift*e*.98; up=toe0*e; h+=(.010)*e
    elif T<t1:
        q=(T-t0)/FL; t=T-t0; fly=VY*t-G*t*t/2; h=top+lift; up=mix(toe0,.62,sin(pi*q)); up=mix(up,.42,ss(.6,1,q)); h=mix(top+lift,top+lift-.035,ss(.5,1,q))
    else:
        t=T-t1; d=ss(0,.30,t); b=ss(.55,1.15,t); up=.42*(1-ss(0,.10,t)); h0=top+lift-.035; h=mix(mix(h0,give,sin(pi/2*min(1,t/.30))),.786,b)
    a=ss(.05,.5,T)*(1-ss(.56,.86,T)); r_=ss(.50,1.0,T)*(1-ss(t1-.12,t1+.25,T)); fo=ss(t1-.1,t1+.25,T)*(1-ss(t1+.55,t1+1.1,T)); kn={s:yaw+.04 for s in 'LR'}
    crouch=min(1,max(0,(.786-min(h,.786))/.30))
    if bad=='knees' and T>t1-.1: kn={s:mix(yaw,-.46,ss(0,.22,T-t1)*(1-ss(.6,1.1,T-t1))) for s in 'LR'}
    sw=-.75*a+2.55*r_+1.15*fo
    arms={s:dict(to=(k*(.14+.10*r_),-cos(sw),sin(sw)+.04),long=mix(.97,.86,max(a,fo)),elbow=(k*(.5+.6*r_),-.3*max(r_,fo),-1+.6*max(r_,fo)),palm=(-k,0,.9*r_)) for s,k in SIDE.items()}
    def make(z):
        ph=st.get('ph',0) if fly==0 else .05
        feet={}
        for s,k in SIDE.items():
            f=heel(k,k*X,-.012,k*yaw,up); feet[s]=((f[0][0],f[0][1]+fly,f[0][2]),f[1],f[2] if fly<=.03 else (up*.75,k*yaw,0))
        return dict(hip=(0,h+fly,z),pel=(ph,0,0),che=(ph,0,0),hea=(ph*.35,0,0),feet=feet,knee={s:kn[s] for s in 'LR'},arms=arms)
    if fly>0: return pose(B,make(st.get('z',0)*(1)))
    for _ in range(4):
        r,z=balance(B,make,st.get('z',0),aim=mix(.032,.085,up/toe0)); k,a=r['shinL'][0],r['footL'][0]; new=max(0,atan2(k.z-a.z,k.y-a.y))*1.1*crouch**.3 if crouch>0 else 0; st['z']=z
        if abs(new-st.get('ph',0))<.004: break
        st['ph']=mix(st.get('ph',0),new,.7)
    return r
jump.len=.85+FL+1.3
# ------------------------------------------------------------------ bridge: on the back, hips up
def bridge(B,T,bad=None,st={}):
    u=ss(.1,1.05,T)-ss(1.6,2.6,T); u*=.45 if bad=='low' else 1; Sy=.113; be=mix(-.02,.455,u); S=Vector((0,Sy,-.42)); H=S+Vector((0,sin(be),cos(be)))*.392; hipz=.392-.368
    pit=-(pi/2+be); hip=S+Vector((0,sin(be),cos(be)))*.368; X=.105; fz=-.42+.672
    kn={s:(k*(.12 if bad!='knees' else -.05),1.2,fz+.15) for s,k in SIDE.items()}
    arms={s:dict(at=(k*.27,.040,-.42+.39),elbow=(k*1,.02,0),fingers=(k*.1,0,1),palm=(0,-1,0),curl=.1,flat=1) for s,k in SIDE.items()}
    def put(h): return pose(B,dict(hip=tuple(h),pel=(pit,0,0),che=(mix(-pi/2,pit,.92),0,0),hea=(-pi/2+.10,0,0),feet={s:heel(k,k*X,fz,k*.08,0) for s,k in SIDE.items()},knee=kn,arms=arms))
    r=put(hip)
    for _ in range(3):
        m=(r['armL'][0]+r['armR'][0])/2; e=S-Vector((0,m.y,m.z)); hip=hip+Vector((0,e.y,e.z)); r=put(hip)
    return r
bridge.len=2.9
# ------------------------------------------------------------------ jumping jack
def jack(B,T,bad=None,st={}):
    c=(T/jack.len)%1; u=ss(.03,.45,c)-ss(.53,.95,c); hop=max(0,sin(pi*min(1,max(0,(c-.08)/.32))))+max(0,sin(pi*min(1,max(0,(c-.58)/.32)))); soft=ss(.36,.44,c)*(1-ss(.44,.56,c))+ss(.88,.95,c)*(1-ss(.95,1,c))+ss(.0,.02,c)*(1-ss(.02,.1,c))
    X=mix(.085,.27,u); y=.035*hop; up=.35*min(1,hop*1.6)+.10; leg=sqrt(.680**2-(X-.082)**2); h=.085+leg+.025-.022*soft-.008+y+.02*min(1,hop*1.6)
    ang=mix(.18,2.92,u); arms={s:dict(to=(k*sin(ang),-cos(ang),.10),long=mix(.97,.95,u),elbow=(k*cos(ang)*.4,sin(ang)*.3,-1),palm=(-k*cos(ang),-sin(ang),.5 if u>.5 else .2)) for s,k in SIDE.items()}
    for s in 'LR': arms[s]['shrug']=.30*ss(.35,1,u)
    feet={}
    for s,k in SIDE.items(): f=heel(k,k*X,-.012,k*.12,up); feet[s]=((f[0][0],f[0][1]+y,f[0][2]),f[1],f[2])
    return pose(B,dict(hip=(0,h,-.005),pel=(.02,0,0),che=(.03,0,0),hea=(0,0,0),feet=feet,knee={s:.12 for s in 'LR'},arms=arms))
jack.len=26/24
# ------------------------------------------------------------------ high knees on the spot
def knees(B,T,bad=None,st={}):
    c=(T/knees.len)%1; feet={}; arms={}; rise=0
    for s,k in SIDE.items():
        q=(c+(0 if k>0 else .5))%1; u=sin(pi*min(1,max(0,(q-.03)/.48)))**1.0 if .03<q<.51 else 0; u=ss(0,1,u); 
        stand=.0 if u>0 else 1; up=.12+.28*(ss(.90,1.0,q)+1-ss(0,.06,q))*stand
        f=heel(k,k*.075,-.012,k*.05,up); y=.40*u; z=.215*u; feet[s]=((f[0][0],f[0][1]+y,f[0][2]+z),(mix(up,.18,u),k*.05,0),f[2] if u<.02 else (mix(up,.10,u),k*.05,0)); 
        g=sin(2*pi*(c+(0 if k<0 else .5))-.9)*.5+.5; an=mix(-.55,.75,g); arms[s]=dict(at=None,g=g)
    ph=abs(sin(2*pi*c*1)); h=.792+.012*ph; tw=.10*sin(2*pi*c-.9)
    for s,k in SIDE.items():
        g=arms[s]['g']; arms[s]=dict(to=(k*mix(.22,.05,g),mix(-.85,-.40,g),mix(-.28,.80,g)),long=mix(.74,.66,g),elbow=(k*.35,-.25,-1),palm=(-k,0,0),curl=.9)
    return pose(B,dict(hip=(.012*sin(2*pi*c+pi),h,-.005),pel=(-.03,-tw*.6,0),che=(.06,tw,0),hea=(.0,0,0),feet=feet,knee={s:.05 for s in 'LR'},arms=arms))
knees.len=1.0
# ------------------------------------------------------------------ bird dog: on hands and knees, one arm and the other leg long
def birddog(B,T,bad=None,st={}):
    u=ss(.15,1.15,T)-ss(1.9,2.9,T); ky=.052; H=Vector((0,ky+.350,-.02)); Sy=.474; ln=.392; al=asin((Sy-H.y)/ln); th=pi/2-al; hip=H-Vector((0,sin(al),cos(al)))*-.0; hip=H+Quaternion((1,0,0),th)@Vector((0,.025,0))
    S=H+Vector((0,sin(al),cos(al)))*.393; feet={}; kn={}; arms={}
    for s,k in SIDE.items():
        x=k*.085; base=Vector((x,.056,-.02-.338)); q0=pi/2+1.33
        if s=='R':
            lng=Vector((x,H.y+.02,H.z-.672)); a=Vector((x,mix(base.y,lng.y,u)+.03*sin(pi*u),mix(base.z,lng.z,u))); pq=mix(q0,pi/2+.15,ss(0,.7,u)); feet[s]=(tuple(a),(pq,0,0),None if u>.02 else None)
        else: feet[s]=(tuple(base),(q0,0,0),None)
        kn[s]=(x,-.9,H.z+.25)
        fl=dict(at=(k*.165,.040,S.z+.0),elbow=(k*.5,0,-1),fingers=(0,-.02,1),palm=(0,-1,0),curl=.04,flat=1)
        if s=='L':
            p0=Vector(fl['at']); p1=Vector((k*.15,S.y+.02,S.z+.43)); w=ss(0,1,u); p=p0.lerp(p1,w)+Vector((0,0,0)); mid=Vector((k*.17,.17,S.z+.24)); p=p0*(1-w)**2+mid*2*w*(1-w)+p1*w*w; fl=dict(at=tuple(p),elbow=(k*.6,-.2*w,-1+w*.4),fingers=(0,mix(-.02,.03,w),1),palm=(-k*w,-1+.9*w,0),curl=mix(.04,.12,w),flat=1-w)
        arms[s]=fl
    def put(h): return pose(B,dict(hip=tuple(h),pel=(th,0,0),che=(th,0,0),hea=(th-.10,0,0),feet=feet,knee=kn,arms=arms))
    return put(hip)
birddog.len=3.1
# ------------------------------------------------------------------ reach up tall, then fold: warm-up
def reach(B,T,bad=None,st={}):
    u=ss(.1,1.2,T)-ss(1.9,2.9,T); ang=mix(.16,3.02,u); up=.42*ss(.45,1,u); f=heel(1,.105,-.012,.1,up); h=.785+(f[0][1]-.085)+.006*u
    arms={s:dict(to=(k*sin(ang),-cos(ang),.06+.10*sin(ang)),long=.985,elbow=(k*cos(ang)*.5,0,-1),palm=(-k*cos(ang),-sin(ang),.5),shrug=.34*ss(.4,1,u)) for s,k in SIDE.items()}
    def make(z): return dict(hip=(0,h,z),pel=(0,0,0),che=(-.05*u,0,0),hea=(-.28*ss(.4,1,u),0,0),feet={s:heel(k,k*.105,-.012,k*.1,up) for s,k in SIDE.items()},knee={s:.1 for s in 'LR'},arms=arms)
    r,z=balance(B,make,st.get('z',0),aim=mix(.032,.082,ss(0,1,up/.42))); st['z']=z; return r
reach.len=3.1
ALL=dict(squat=squat,lunge=lunge,pushup=pushup,plank=plank,jump=jump,bridge=bridge,jack=jack,knees=knees,birddog=birddog,reach=reach)
BAD=dict(squat=['heels','knees','back','lean','shallow'],lunge=['knee','lean','short'],pushup=['sag','pike','elbows','head','half'],plank=['sag','pike','head'],jump=['stiff','knees'],bridge=['low'])
