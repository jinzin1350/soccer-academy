# Eight original tunes for the Kickademy games. Notes written here, played by FluidR3 (MIT), mixed in numpy.
import mido,subprocess,numpy as np,random,sys,os
from scipy.signal import butter,sosfilt,fftconvolve
import soundfile as sf
SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
MAJ=[0,2,4,5,7,9,11]; MIN=[0,2,3,5,7,8,10]; MIXO=[0,2,4,5,7,9,10]; DOR=[0,2,3,5,7,9,10]
class Song:
    def __init__(s,name,bpm,key,scale,seed=1,swing=0):
        s.name,s.bpm,s.key,s.sc,s.swing=name,bpm,key,scale,swing; s.st={}; s.r=random.Random(seed); s.bars=0
    def deg(s,d,oct=0):              # scale degree 1.. to midi
        d=d-1+7*oct; return s.key+12*(d//7)+s.sc[d%7]
    def n(s,stem,beat,dur,m,v,prog=None,ch=0):
        if s.swing and abs((beat*4)%2-1)<.01: beat+=s.swing/4
        beat+=s.r.gauss(0,.006); s.st.setdefault(stem,[]).append((max(0,beat),dur,int(m),int(max(1,min(127,v+s.r.gauss(0,4)))),prog,ch))
    def mel(s,stem,bar,txt,oct,prog,v=100,gate=.92,harm=None):
        b=bar*4
        for t in txt.replace('|',' ').split():
            p,d=t.split(':'); d=eval(d)
            if p!='r':
                o=p.count("'")-p.count(','); a=p.count('#')-p.count('b'); g=int(p.strip("',#b")); acc=8 if b%2<.01 else 0
                s.n(stem,b,d*gate,s.deg(g,oct+o)+a,v+acc,prog)
                if harm: s.n(stem,b,d*gate,s.deg(g+harm,oct+o),v-16,prog)
            b+=d
        assert abs((b-bar*4)%4)<1e-6,(s.name,stem,bar,txt,(b-bar*4)%4)
    def chord(s,d,oct=0,sev=False): return [s.deg(d,oct),s.deg(d+2,oct),s.deg(d+4,oct)]+([s.deg(d+6,oct)] if sev else [])
    def hit(s,bar,pat,note,v,stem='drums',kit=0):   # 16 steps, x loud, o soft, - none
        pat=pat.replace(' ','')
        for i,c in enumerate(pat):
            if c in 'xoX': s.n(stem,bar*4+i*4/len(pat),.12,note,{'X':118,'x':v,'o':v*.6}[c],kit,9)
    def render(s,mix,out,claps=(),shouts=(),end=True):
        os.makedirs('st',exist_ok=True); T=(s.bars*4+4)*60/s.bpm; N=int(T*SR); tot=np.zeros((N,2)); wet=np.zeros((N,2)); kickenv=np.ones(N)
        if 'drums' in s.st:
            for b,d,m,v,p,c in s.st['drums']:
                if m in(35,36):
                    i=int(b*60/s.bpm*SR);L=int(.16*SR);j=min(N,i+L); kickenv[i:j]=np.minimum(kickenv[i:j],np.linspace(0,1,L)[:j-i]**.7)
        for stem,ev in s.st.items():
            g,pan,rev,hp,lp,duck=mix[stem]; mid=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)))
            ch=ev[0][5]; tr.append(mido.Message('program_change',channel=ch,program=ev[0][4] or 0)); M=[]
            for b,d,m,v,p,c in ev: M.append((int(b*480),1,m,v));M.append((int((b+d)*480),0,m,0))
            M.sort(); t0=0
            for t,on,m,v in M: tr.append(mido.Message('note_on',channel=ch,note=m,velocity=v if on else 0,time=t-t0));t0=t
            f=f'st/{s.name}_{stem}'; mid.save(f+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.6','-R','0','-C','1' if stem in('pad','strings') else '0','-r',str(SR),'-F',f+'.wav',SF,f+'.mid'],check=True,capture_output=True)
            x,_=sf.read(f+'.wav'); os.remove(f+'.wav'); x=x[:N]; x=np.pad(x,((0,N-len(x)),(0,0)))
            if hp: x=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),x,axis=0)
            if lp: x=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),x,axis=0)
            act=np.abs(x).max(1); act=x[act>act.max()*.04]; x=x/(np.sqrt((act**2).mean())+1e-9)*.1*g
            if pan: a=(pan+1)*np.pi/4; m=x.mean(1); x=.35*x+.9*np.stack([m*np.cos(a),m*np.sin(a)],1)
            if duck: x=x*(1-duck+duck*kickenv)[:,None]
            tot+=x; wet+=x*rev
        CL=clap(); 
        for b,g in claps: put(tot,CL*g,b*60/s.bpm); put(wet,CL*g*.5,b*60/s.bpm)
        for b,k,g in shouts:
            y=shout(k)
            if y is not None: put(tot,y*g,b*60/s.bpm); put(wet,y*g*.5,b*60/s.bpm)
        tot+=np.stack([fftconvolve(wet[:,i],IR[:,i])[:N] for i in(0,1)],1)*.5
        x=tot; x=sosfilt(butter(2,32,'hp',fs=SR,output='sos'),x,axis=0)
        x=x+.75*sosfilt(butter(2,4800,'hp',fs=SR,output='sos'),x,axis=0)
        # glue: slow compressor, then a soft clip
        lev=np.sqrt(sosfilt(butter(1,6,fs=SR,output='sos'),(x**2).mean(1)).clip(1e-9)); th=np.percentile(lev,60); gr=np.where(lev>th,(lev/th)**-.4,1); x=x*gr[:,None]
        x=x/np.percentile(np.abs(x),99.7)*.8; x=np.tanh(x*1.15)/np.tanh(1.15)*.93
        n=int((s.bars*4+3.2)*60/s.bpm*SR); x=x[:n]; f=int(1.4*SR); x[-f:]*=np.linspace(1,0,f)[:,None]**1.5
        sf.write(out,x,SR); return x
def put(buf,y,t):
    i=int(t*SR);j=min(len(buf),i+len(y)); 
    if j>i: buf[i:j]+=y[:j-i]
rng=np.random.default_rng(4)
def ir(sec=1.3):
    n=int(sec*SR); e=np.exp(-np.arange(n)/SR*4.6)[:,None]; x=rng.normal(size=(n,2))*e; x=sosfilt(butter(2,[250,6500],'bp',fs=SR,output='sos'),x,axis=0); x[:int(.012*SR)]=0; return x/np.sqrt((x**2).sum(0))
IR=ir()
def clap():
    n=int(.35*SR); o=np.zeros((n,2))
    for k in range(22):
        i=int(abs(rng.normal(0,.011))*SR); m=n-i; y=rng.normal(size=m)*np.exp(-np.arange(m)/SR*rng.uniform(38,60)); y=sosfilt(butter(2,[rng.uniform(700,1100),rng.uniform(2200,3800)],'bp',fs=SR,output='sos'),y); a=rng.uniform(.2,1.3); o[i:,0]+=y*np.cos(a);o[i:,1]+=y*np.sin(a)
    return o/np.abs(o).max()*.55
_S={}
def shout(k):
    if k not in _S:
        f=f'crowd_{k}.wav'
        if not os.path.exists(f): return None
        x,_=sf.read(f); _S[k]=x/np.abs(x).max()*.6
    return _S[k]
# ---- drum helpers. 36 kick 38/40 snare 42 hat 46 open 49 crash 51 ride 39 clap 41/45/48 toms
def rock(s,b,fill=False,crash=False,kit=16,k='x---x---x---x---',h='x-o-x-o-x-o-x-o-',sn='----x-------x---'):
    s.hit(b,k if not fill else k[:12]+'----',36,112,kit=kit); s.hit(b,sn if not fill else sn[:12]+'----',38,112,kit=kit); s.hit(b,h,42,74,kit=kit)
    if crash: s.hit(b,'x---------------',49,105,kit=kit)
    if fill: s.hit(b,'------------xx--',48,108,kit=kit);s.hit(b,'--------------x-',45,112,kit=kit);s.hit(b,'---------------x',41,116,kit=kit)
def pump(s,b,d,prog,v=96,oct=-2,pat='x-x-x-x-x-x-x-x-',alt=False):
    for i,c in enumerate(pat):
        if c!='-': s.n('bass',b*4+i/4,.2 if c=='o' else .42,s.deg(d,oct)+(12 if alt and i%4==2 else 0),v*(1 if c=='x' else .75),prog)
def stab(s,stem,b,d,prog,pat,oct=0,v=84,dur=.3,sev=False,low=True):
    for i,c in enumerate(pat.replace(' ','')):
        if c!='-':
            for m in s.chord(d,oct,sev): s.n(stem,b*4+i/4,dur if c=='x' else 1.6,m,v,prog)
def pad(s,stem,b,d,prog,oct=0,v=66,bars=1,sev=False):
    for m in s.chord(d,oct,sev)+[s.deg(d,oct-1)]: s.n(stem,b*4,4*bars*.97,m,v,prog)
def progr(t): return [int(q) for q in t.split()]
EXEC={}
def song(f): EXEC[f.__name__]=f; return f

@song
def floodlights():   # stadium anthem: brass, guitars, a crowd that claps
    s=Song('floodlights',128,62,MAJ,3); A=progr('1 5 6 4')*2; B=progr('4 5 1 6 4 5 1 1'); s.bars=44; cl=[];sh=[]
    form=[('i',0,4,A),('a',4,8,A),('b',12,8,B),('a2',20,8,A),('k',28,4,[4,4,5,5]),('b',32,8,B),('o',40,4,progr('4 5 1 1'))]
    hook="1:1 3:.5 5:1 5:.5 6:1|5:1.5 3:.5 2:2|1:1 3:.5 5:1 6:.5 1':1|6:1 5:.5 3:.5 5:2|1:1 3:.5 5:1 5:.5 6:1|5:1.5 3:.5 2:1 3:1|4:1 4:.5 3:1 2:.5 1:1|2:1 1:1 1:2"
    ch="6:1 6:.5 1':1.5 1':1|7:1 7:.5 2':1.5 7:1|1':1.5 5:.5 5:1 3':1|3':1 2':.5 1':1.5 r:1|6:1 6:.5 1':1.5 1':1|7:1 7:.5 2':1.5 3':1|1':2 5:1 3':1|1':3 r:1"
    for sec,b0,n,p in form:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            if sec=='i': s.hit(b,'x---x---x---x---',36,110,kit=16); [cl.append((b*4+q,.8)) for q in (1,3)]; stab(s,'gtr',b,d,29,'X---------------',-1,80); 
            elif sec=='k':
                s.hit(b,'x---x---x---x---',36,112,kit=16);[cl.append((b*4+q,1)) for q in (0,1,2,2.5,3)]; sh+= [(b*4,'hey',.9),(b*4+2,'hey',.9)] if i<3 else [(b*4,'oh',.8)]
                if last: s.hit(b,'oooo oooo xxxx XXXX',38,96,kit=16)
            else: rock(s,b,last,i in(0,4)); 
            if sec not in 'ik': pump(s,b,d,34,alt=sec=='b'); stab(s,'gtr',b,d,29,'x-xx--x-x-xx--x-' if sec[0]=='a' else 'X-------X-------',-1,86,.2)
            if sec in('b','o'): pad(s,'strings',b,d,48,1,60); cl.append((b*4+1,.7));cl.append((b*4+3,.7)); s.hit(b,'x-x-x-x-x-x-x-x-',46,56,kit=16)
            if sec=='b' and i in(3,7): sh.append((b*4+3,'hey',.7))
        if sec in('a','a2'): s.mel('brass',b0,hook,0,61,98,harm=None if sec=="a" else -2)
        if sec=='a2': s.mel('lead',b0,hook,1,81,70)
        if sec=='b': s.mel('brass',b0,ch,0,61,106,harm=-2); s.mel('lead',b0,ch,0,56,84)
        if sec=='o': s.mel('brass',b0,"6:1 6:.5 1':1.5 1':1|7:1 7:.5 2':1.5 3':1|1':4|1':.5 r:.5 1':.5 r:2.5",0,61,110,harm=-2)
    s.mel('brass',0,"5:.5 r:.5 5:.5 5:.5 6:1 5:1|r:4|5:.5 r:.5 5:.5 5:.5 6:1 2':1|r:4",0,61,96); sh.append((42*4,'yeah',.8))
    return s,dict(drums=(1.35,0,.12,0,0,0),bass=(1.15,0,0,0,3200,.45),gtr=(.55,-.5,.12,160,5200,.2),brass=(1.0,.1,.35,180,0,.1),lead=(.4,.4,.35,300,0,0),strings=(.42,.2,.5,260,0,.35)),cl,sh

@song
def cage():          # street funk: slap bass, clav, horn stabs
    s=Song('cage',102,64,MIN,5,.16); s.bars=36; A=progr('1 1 4 1'); B=progr('6 7 1 1'); cl=[];sh=[]
    bl={1:"1,:.75 1,:.25 r:.5 1:.5 7,:.5 1,:.5 3,:.5 4,:.5",4:"4,:.75 4,:.25 r:.5 4:.5 3:.5 1:.5 7,:.5 6,:.5",6:"6,:.75 6,:.25 r:.5 6,:.5 6,:.5 3:.5 1:.5 6,:.5",7:"7,:.75 7,:.25 r:.5 7,:.5 7,:.5 4:.5 2:.5 7,:.5"}
    ha="r:.5 5:.25 5:.25 7:.5 1':.5 r:.5 7:.5 5:1|r:1 4:.5 5:.5 3:.5 1:.5 r:1|r:.5 4:.25 4:.25 6:.5 1':.5 r:.5 6:.5 4:1|3:.5 4:.5 3:.5 1:.5 1:1 r:1"
    hb="1':1 1':.5 3':.5 r:.5 1':.5 6:1|2':1 2':.5 4':.5 r:.5 2':.5 7:1|3':.75 2':.25 1':.5 7:.5 1':1 5:1|r:.5 5:.5 7:.5 5:.5 1':1 r:1"
    form=[('i',0,4,A),('a',4,8,A),('b',12,4,B),('b',16,4,B),('a',20,8,A),('b',28,4,B),('b',32,4,B)]
    for sec,b0,n,p in form:
        for i in range(n):
            b=b0+i;d=p[i%4];last=i==n-1
            s.hit(b,'x-----x---x-----' if i%2 else 'x-x----o--x--o--',36,116,kit=8); s.hit(b,'----X--o-o--X---' if not last else '----X--o-oxoXxXx',38,108,kit=8); s.hit(b,'xoxoxoxoxoxoxoxo',42,70,kit=8); s.hit(b,'--x---x---x---x-',46,40,kit=8)
            cl+=[(b*4+1,.55),(b*4+3,.55)]
            if i==0 and b0: s.hit(b,'x---------------',49,96,kit=8)
            s.mel('bass',b,bl[d],-1,36,112,.8)
            stab(s,'clav',b,d,7,'--x-xx--x-x-xx-x' if sec!='b' else '--x--x----x--x--',0,82,.12,True)
            if sec=='b': pad(s,'pad',b,d,4,0,64,sev=True)
            if last: sh.append((b*4+3,'hey',.7))
        if sec=='a': 
            for q in range(0,n,4): s.mel('horns',b0+q,ha,0,61,104,.7,harm=2)
        if sec=='b': s.mel('horns',b0,hb,0,61,106,.8,harm=-2); s.mel('lead',b0,hb,0,65,86)
    s.mel('lead',20,"r:4|r:2 1':.5 7:.5 5:.5 4:.5|r:4|r:2 5:.5 7:.5 1':1|r:4|r:2 1':.5 7:.5 5:.5 4:.5|r:4|r:1 5:.25 7:.25 1':.5 3':1 1':1",0,65,96)
    return s,dict(drums=(1.35,0,.1,0,0,0),bass=(1.2,0,0,0,4200,.3),clav=(.5,-.55,.1,250,0,0),horns=(.85,.25,.25,200,0,0),lead=(.6,-.15,.35,250,0,0),pad=(.5,.35,.3,220,0,.3)),cl,sh

@song
def theblock():      # sunny afro-pop for the city
    s=Song('theblock',110,67,MAJ,7); s.bars=40; P=progr('1 4 6 5'); Q=progr('4 5 3 6 4 5 1 1'); cl=[];sh=[]
    ma="5:.75 3:.75 5:.5 6:.5 5:.5 3:1|4:.75 6:.75 1':.5 6:1 5:1|1':.75 7:.75 6:.5 5:.5 3:.5 5:1|5:.75 4:.75 2:.5 3:1 r:1|5:.75 3:.75 5:.5 6:.5 5:.5 3:1|4:.75 6:.75 1':.5 2':1 1':1|3':.75 2':.75 1':.5 6:.5 5:.5 6:1|7:.75 6:.75 7:.5 1':1 r:1"
    mb="1':1.5 6:.5 1':1 2':1|2':1.5 7:.5 2':1 3':1|7:1.5 5:.5 7:1 1':.5 2':.5|1':2 6:1 5:1|1':1.5 6:.5 1':1 3':1|2':1.5 7:.5 5':1 2':1|3':.75 2':.75 1':.5 1':2|r:1 5:.5 6:.5 1':1 r:1"
    form=[('i',0,4,P),('a',4,8,P),('b',12,8,Q),('a',20,8,P),('b',28,8,Q),('o',36,4,progr('4 5 1 1'))]
    for sec,b0,n,p in form:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            if sec!='i' or i>1: s.hit(b,'x---x---x---x---',36,100,kit=25); s.hit(b,'---x--x----x--x-',39 if sec=='b' else 37,80,kit=0); s.hit(b,'--x---x---x---x-',46,50)
            s.hit(b,'xoxoxoxoxoxoxoxo',82,64); s.hit(b,'x--x--x---x-x---',63,78); s.hit(b,'--o---xx--o---xx',64,74)
            for q,(x,du) in enumerate([(0,.7),(1.5,.4),(2,.4),(3,.4),(3.5,.4)]): s.n('bass',b*4+x,du,s.deg(d+(4 if q==3 else 0),-2),102,33)
            for q,x in enumerate([0,.75,1.5,2,2.75,3.5]): s.n('gtr',b*4+x,.35,s.chord(d,0)[q%3],88,24); s.n('gtr',b*4+x,.35,s.chord(d,0)[(q+1)%3]+12*(q%2),74,24)
            if sec in'bo': pad(s,'pad',b,d,52,0,58)
            if last and b0: s.hit(b,'--------x-xx-x-x',47,92); sh.append((b*4+3,'hey',.5))
        if sec=='a': s.mel('mar',b0,ma,0,12,100); 
        if sec=='a' and b0>10: s.mel('steel',b0,ma,1,114,70)
        if sec=='b': s.mel('steel',b0,mb,0,114,100); s.mel('mar',b0,mb,-0,12,72)
    s.mel('mar',2,"r:2 5:.5 6:.5 7:.5 5:.5|1':.75 5:.75 3:.5 5:1 r:1",0,12,96); s.mel('steel',36,"1':1.5 6:.5 1':1 3':1|2':1.5 7:.5 5':1 2':1|3':.75 2':.75 1':.5 1':2|1':.5 r:3.5",0,114,104)
    return s,dict(drums=(1.25,0,.12,0,0,0),bass=(1.15,0,0,0,2600,.35),gtr=(.6,-.45,.15,200,0,0),mar=(.8,.2,.25,200,0,0),steel=(.62,.35,.3,250,0,0),pad=(.4,0,.5,250,0,.4)),cl,sh

@song
def samba():         # a beach samba for Keep Ball
    s=Song('samba',104,60,MAJ,9); s.bars=36; P=progr('1 6 2 5'); Q=progr('4 5 3 6 2 5 1 1'); sh=[];cl=[]
    ma="3:.5 5:.25 5:.5 6:.25 5:.5 3:1 2:.5 3:.5|1:.5 3:.25 3:.5 5:.25 3:.5 1:1 r:1|2:.5 4:.25 4:.5 6:.25 1':.5 6:1 5:.5 4:.5|5:.5 7:.25 7:.5 6:.25 5:.5 2:1 r:1"
    mb="6:.75 1':.75 6:.5 1':1 3':1|2':.75 7:.75 5:.5 7:2|5:.75 7:.75 2':.5 1':1 7:1|1':.75 6:.75 3:.5 6:2|4:.75 6:.75 1':.5 2':1 1':1|7:.75 6:.75 5:.5 4:1 2:1|3:.75 5:.75 1':.5 1':2|r:4"
    for sec,b0,n,p in [('i',0,4,P),('a',4,8,P),('b',12,8,Q),('a',20,8,P),('b',28,8,Q)]:
        for i in range(n):
            b=b0+i;d=p[i%len(p)]
            s.hit(b,'o-------X-------',41,112); s.hit(b,'----o-------o-o-',45,84); s.hit(b,'xooxxooxxooxxoox',70,72); s.hit(b,'x--x--x---x--x--',75,70)
            s.hit(b,'x-xx-x-xx-x-xx-x' if i%2 else 'xx-x-xx-x-x-xx-x',54,58); s.hit(b,'x-x-oo-x-x-oo-x-',67,58); s.hit(b,'x---x---x---x---',36,84)
            for x,g,du in [(0,0,.7),(.75,0,.2),(1,4,.7),(2,4,.7),(2.75,4,.2),(3,0,.7)]: s.n('bass',b*4+x,du,s.deg(d+g,-2),100,32)
            for x in ([0,.75,1.5,2.25,3,3.5] if i%2 else [.5,1.25,2,2.5,3.25]):
                for m in s.chord(d,0,True): s.n('gtr',b*4+x,.22,m,80,24)
            if sec=='b': pad(s,'pad',b,d,49,0,54,sev=True)
            if i==n-1 and b0: s.hit(b,'xoxoxoxoXoXoXXXX',38,84); sh.append((b*4+3,'hey',.5))
        if sec=='a':
            for q in(0,4): s.mel('flute',b0+q,ma,1,73,98); 
            if b0>10: s.mel('acc',b0,ma,0,21,74); s.mel('acc',b0+4,ma,0,21,74)
        if sec=='b': s.mel('flute',b0,mb,1,73,104); s.mel('acc',b0,mb,0,21,78,harm=-2)
    return s,dict(drums=(1.2,0,.12,0,0,0),bass=(1.05,0,0,0,2200,.2),gtr=(.65,-.4,.15,160,0,0),flute=(.72,.15,.4,250,0,0),acc=(.45,.45,.3,250,0,0),pad=(.35,0,.5,250,0,.2)),cl,sh

@song
def glory():         # the big match: strings, horns, drums
    s=Song('glory',140,60,MIN,11); s.bars=48; P=progr('1 6 3 7'); Q=progr('6 7 1 1 6 7 3 3'); cl=[];sh=[]
    ma="1:3 5:1|6:2 5:1 3:1|5:3 3:1|4:2 2:2|1:3 5:1|1':2 7:1 6:1|7:2 5:2|7:1 6:1 5:1 4:1"
    mb="1':2 6:1 1':1|2':2 7:1 2':1|3':3 2':1|1':3 r:1|1':2 6:1 1':1|2':2 4':1 2':1|3':4|5':2 3':2"
    for sec,b0,n,p in [('i',0,8,P),('a',8,8,P),('b',16,8,Q),('k',24,8,P),('b',32,8,Q),('b2',40,8,Q)]:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            for q in range(8): s.n('ost',b*4+q/2,.3,[s.deg(d,0),s.deg(d+4,0),s.deg(d,1),s.deg(d+4,0)][q%4],86 if q%2==0 else 70,48)
            s.n('low',b*4,3.8,s.deg(d,-2),96,43); s.n('low',b*4,3.8,s.deg(d,-1),84,43)
            if sec!='i' or i>3: s.hit(b,'x-----x-x-------' if i%2 else 'x---------x-x---',41,112,kit=48); s.hit(b,'x-------x-------',36,112,kit=48)
            if sec[0] in'ab': s.hit(b,'--------X-------',38,110,kit=16); s.hit(b,'x-o-x-ooo-oox-oo',38,58,kit=48); s.hit(b,'x---x---x---x---',42,50,kit=16)
            if sec[0]=='b': pad(s,'choir',b,d,52,0,72); s.hit(b,'x-------x-------',49 if i%4==0 else 57,70,kit=16) if i%2==0 else 0
            if last: s.hit(b,'o-o-ooooxxxxXXXX',38,92,kit=48)
        if sec=='a': s.mel('horn',b0,ma,0,60,104)
        if sec=='k': s.mel('strg',b0,ma,1,48,84); 
        if sec[0]=='b': s.mel('horn',b0,mb,0,61,112,harm=-2); s.mel('strg',b0,mb,1,48,90)
    s.mel('strg',4,"r:4|1:1 2:1 3:1 5:1|7:4|1':1 7:1 5:1 7:1",0,48,70); sh+=[(32*4,'oh',.5),(40*4,'oh',.5)]
    return s,dict(drums=(1.25,0,.25,0,0,0),ost=(.75,-.25,.3,140,0,.2),low=(.75,.1,.2,0,2500,.3),horn=(.95,.1,.45,120,0,0),strg=(.6,.3,.5,200,0,0),choir=(.5,0,.6,200,0,.2)),cl,sh

@song
def twelveyards():   # a cool, tense groove for the penalty spot
    s=Song('twelveyards',118,57,MIN,13); s.bars=40; P=progr('1 1 6 7'); Q=progr('6 7 1 3 6 7 1 1'); cl=[];sh=[]
    ma="5:.5 5:.5 r:.5 3:.5 4:.5 3:.5 1:1|r:1 1:.5 3:.5 4:1 5:1|6:.5 6:.5 r:.5 5:.5 6:.5 5:.5 3:1|2:1 3:.5 4:.5 2:2"
    mb="3':1 1':.5 3':.5 r:.5 3':.5 1':1|4':1 2':.5 4':.5 r:.5 4':.5 2':1|5':1.5 3':.5 1':2|7:1 1':.5 2':.5 3':2|3':1 1':.5 3':.5 r:.5 3':.5 1':1|4':1 2':.5 4':.5 r:.5 5':.5 4':1|3':1 2':1 1':2|r:4"
    for sec,b0,n,p in [('i',0,4,P),('a',4,8,P),('b',12,8,Q),('a',20,8,P),('b',28,8,Q),('o',36,4,progr('6 7 1 1'))]:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            s.hit(b,'x---x---x---x---',36,112,kit=24); 
            if sec!='i': s.hit(b,'----x-------x---',40,104,kit=24); s.hit(b,'--x---x---x---x-',46,58,kit=24); s.hit(b,'xoxoxoxoxoxoxoxo',42,52,kit=24)
            if last: s.hit(b,'--------oxoxxxXX',38,96,kit=24)
            pump(s,b,d,38,100,-2,'x-xo-ox-x-xo-oxo')
            stab(s,'gtr',b,d,28,'--x--x----x--x--',0,82,.12); 
            for q in range(16): s.n('arp',b*4+q/4,.18,(s.chord(d,1)+[s.deg(d,2)])[[0,1,2,3,2,1,2,1][q%8]],70 if q%4 else 84,81)
            if sec in'bo': pad(s,'strings',b,d,48,0,66); cl+=[(b*4+1,.6),(b*4+3,.6)]
        if sec=='a': s.mel('lead',b0,ma,1,4,100); s.mel('lead',b0+4,ma,1,4,100)
        if sec=='b': s.mel('lead',b0,mb,0,4,106,harm=-2); s.mel('syn',b0,mb,0,80,82)
    s.mel('lead',36,"3':1 1':.5 3':.5 r:.5 3':.5 1':1|4':1 2':.5 4':.5 r:.5 5':.5 4':1|1':4|1':.5 r:3.5",0,4,106)
    return s,dict(drums=(1.3,0,.1,0,0,0),bass=(1.0,0,0,0,1800,.55),gtr=(.5,-.5,.2,250,0,.2),arp=(.3,.5,.3,400,4500,.5),strings=(.5,0,.5,220,0,.45),lead=(.85,0,.3,180,0,0),syn=(.32,.25,.4,300,5000,0)),cl,sh

@song
def derbyday():      # fast ska: off-beat guitar and trombones
    s=Song('derbyday',164,57,MAJ,17); s.bars=56; P=progr('1 1 4 5'); Q=progr('4 4 1 1 2 2 5 5'); cl=[];sh=[]
    ma="1:.5 1:.5 3:.5 5:1 3:.5 5:1|6:.5 5:.5 3:.5 5:1.5 r:1|4:.5 4:.5 6:.5 1':1 6:.5 1':1|2':.5 1':.5 7:.5 5:1.5 r:1"
    mb="6:1.5 1':1.5 6:1|1':1 2':.5 1':1.5 r:1|5:1.5 1':1.5 5:1|3':1 2':.5 1':1.5 r:1|4:1.5 6:1.5 1':1|2':1 1':.5 6:1.5 r:1|7:1 7:.5 6:.5 5:1 7:1|2':1 r:1 2':.5 2':.5 2':1"
    for sec,b0,n,p in [('i',0,8,P),('a',8,8,P),('b',16,8,Q),('a',24,8,P),('k',32,8,P),('b',40,8,Q),('a',48,8,P)]:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            if sec=='k': s.hit(b,'x-------x-------',36,112,kit=8);cl+=[(b*4+q,.9) for q in(1,3)]; sh+= [(b*4+3,'hey',.8)] if i%2 else []
            else: rock(s,b,last and sec!='i',i==0,8,'x-------x-x-----','x-x-x-x-x-x-x-x-')
            W=[1,3,5,6] if i%2==0 else [8,6,5,3]
            for q in range(4): s.n('bass',b*4+q,.8,s.deg(d-1+W[q],-2),104,33)
            if sec!='k' or i>3:
                for x in(.5,1.5,2.5,3.5):
                    for m in s.chord(d,0): s.n('gtr',b*4+x,.16,m,92,27); s.n('org',b*4+x,.2,m+12,72,16)
        if sec=='a': s.mel('horns',b0,ma,1,61,106,.75,harm=-2); s.mel('horns',b0+4,ma,1,61,106,.75,harm=-2)
        if sec=='b': s.mel('horns',b0,mb,0,61,108,.85,harm=2); s.mel('tpt',b0,mb,0,56,90)
    s.mel('horns',4,"r:4|r:2 5:.5 5:.5 6:1|r:4|5:.5 6:.5 7:.5 1':.5 2':.5 r:1.5",0,61,104)
    return s,dict(drums=(1.25,0,.1,0,0,0),bass=(1.15,0,0,0,3000,.2),gtr=(.6,-.5,.1,280,0,0),org=(.35,.5,.15,280,0,0),horns=(.95,.1,.25,200,0,0),tpt=(.45,.3,.3,250,0,0)),cl,sh

@song
def victorylap():    # disco: strings and octave bass
    s=Song('victorylap',122,65,MAJ,19); s.bars=44; P=progr('6 2 5 1'); Q=progr('4 5 3 6 4 5 1 1'); cl=[];sh=[]
    ma="6:.5 1':.5 r:.5 6:.5 5:1 3:1|4:.5 6:.5 r:.5 4:.5 6:2|5:.5 7:.5 r:.5 5:.5 4:1 2:1|3:.5 5:.5 r:.5 3:.5 5:2"
    mb="1':1 1':.5 6:.5 1':1 3':1|2':1 2':.5 7:.5 2':2|7:1 7:.5 5:.5 7:1 2':1|1':3 r:1|1':1 1':.5 6:.5 1':1 3':1|2':1 3':.5 4':.5 5':2|3':1 2':.5 1':1.5 5:1|1':3 r:1"
    for sec,b0,n,p in [('i',0,4,P),('a',4,8,P),('b',12,8,Q),('a',20,8,P),('k',28,4,P),('b',32,8,Q),('o',40,4,progr('4 5 1 1'))]:
        for i in range(n):
            b=b0+i;d=p[i%len(p)];last=i==n-1
            s.hit(b,'x---x---x---x---',36,114,kit=8); 
            if sec!='k': s.hit(b,'----x-------x---',38,100,kit=8);s.hit(b,'--x---x---x---x-',46,78,kit=8)
            s.hit(b,'xoxoxoxoxoxoxoxo',42,52,kit=8); cl+=[(b*4+1,.6),(b*4+3,.6)]
            if last: s.hit(b,'--------xx-xx-xx',47,96,kit=8)
            for q in range(8): s.n('bass',b*4+q/2,.36,s.deg(d,-2)+(12 if q%2 else 0),104,33)
            stab(s,'pno',b,d,0,'x--x--x---x--x--',0,88,.22,True); 
            if sec!='i': stab(s,'gtr',b,d,27,'--xo--xx--xo--xx'.replace('o','x'),1,68,.09)
            if sec in'bok': pad(s,'strings',b,d,48,1,62)
            if sec=='k': sh+=[(b*4+q,'hey',.6) for q in (0,2)] if i<3 else [(b*4,'oh',.6)]
        if sec=='a': s.mel('strg',b0,ma,1,48,96); s.mel('strg',b0+4,ma,1,48,96)
        if sec=='b': s.mel('strg',b0,mb,1,48,104); s.mel('brass',b0,mb,0,61,92,harm=-2)
    s.mel('brass',40,"1':1 1':.5 6:.5 1':1 3':1|2':1 3':.5 4':.5 5':2|3':4|1':.5 r:3.5",0,61,108,harm=-2); sh.append((42*4,'yeah',.7))
    return s,dict(drums=(1.3,0,.1,0,0,0),bass=(1.1,0,0,0,3200,.35),pno=(.6,-.3,.15,180,0,.15),gtr=(.35,.55,.1,350,0,0),strings=(.4,0,.5,260,0,.4),strg=(.7,.15,.4,240,0,0),brass=(.8,-.1,.3,200,0,0)),cl,sh

if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for k in (sys.argv[1:] or EXEC):
        s,mix,cl,sh=EXEC[k](); mix={q:mix[q] for q in s.st}; x=s.render(mix,f'out/{k}.wav',cl,sh); 
        P=np.abs(np.fft.rfft(x.mean(1)))**2;f=np.fft.rfftfreq(len(x),1/SR);B=[P[(f>=a)&(f<b)].sum() for a,b in((30,120),(120,400),(400,2000),(2000,6000),(6000,16000))];B=10*np.log10(np.array(B)/sum(B))
        print(k,round(len(x)/SR,1),'s rms',round(20*np.log10(np.sqrt((x**2).mean())),1),'bands',B.round(1))
