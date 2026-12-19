"""Golden Hour - Penalty Duel instrumental. Regenerate with Python, NumPy and PyAV."""
from pathlib import Path
import numpy as np
import av

sr=44100
beat=.6
N=round(24*4*beat*sr)
mix=np.zeros((2,N),np.float32)
rng=np.random.default_rng(408)
pi=np.pi
def time(s):
    return np.arange(round(sr*s))/sr
def add(pos,x,v,pan=0):
    i=round(pos*beat*sr)%N
    l=min(len(x),N-i)
    a=np.array([[np.sqrt(1-pan)],[np.sqrt(1+pan)]])*v
    mix[:,i:i+l]+=a*x[:l]
    if l<len(x):mix[:,:len(x)-l]+=a*x[l:]
def noise(t,window):
    n=rng.normal(size=len(t)+window-1)
    return np.convolve(n,np.ones(window)/np.sqrt(window),'valid')
def env(t,attack,decay,duration,tail):
    return (1-np.exp(-t/attack))*np.exp(-t/decay-np.maximum(0,t-duration)/tail)*np.clip((t[-1]-t)*100,0,1)
def pitch(n):
    return 440*2**((n-69)/12)
def key(pos,n,d,v,p):
    t=time(d*beat+1)
    w=2*pi*pitch(n)*t
    y=np.sin(w+.43*np.exp(-7*t)*np.sin(2*w))+.32*np.sin(w*1.003)+.15*np.sin(2.001*w)*np.exp(-3*t)
    add(pos,y*env(t,.008,1.14,d*beat,.15),v,p)
def guitar(pos,n,d,v,p):
    t=time(d*beat+.4)
    w=2*pi*pitch(n)*(t+.00008*(1-np.exp(-110*t)))
    y=np.sin(w)+.42*np.sin(w*2.002+.3)*np.exp(-7*t)+.19*np.sin(w*3.012)*np.exp(-12*t)+.09*noise(t,8)*np.exp(-80*t)
    add(pos,y*env(t,.002,.24,d*beat,.06),v,p)
def lead(pos,n,d,v,p):
    t=time(d*beat+.74)
    w=2*pi*pitch(n)*(t+.000027*np.sin(t*31)+.00022*(1-np.exp(-45*t)))
    z=(np.sin(w+.5*np.sin(w)*np.exp(-7*t))+.42*np.sin(w*.997)+.14*np.sin(3.002*w)*np.exp(-9*t))*env(t,.009,.61,d*beat,.105)
    for delay,g,pan in [(0,1,p),(.75,.19,.42),(1.5,.09,-.45)]:
        add(pos+delay,z,v*g,pan)
def bass(pos,n,d,v):
    t=time(d*beat+.25)
    w=2*pi*pitch(n)*(t+.00057*(1-np.exp(-79*t)))
    z=np.sin(w)+.35*np.sin(2*w)*np.exp(-2*t)+.18*np.sin(3*w)*np.exp(-3*t)+.1*np.sin(4*w)*np.exp(-7*t)
    add(pos,np.tanh(z*1.35)*env(t,.006,1.4,d*beat,.038),v)
def kick(pos,v):
    t=time(.43)
    z=np.sin(2*pi*(51*t+3.75*(1-np.exp(-33*t))+.24*(1-np.exp(-220*t))))
    add(pos,(np.tanh(1.65*z)+.21*noise(t,9)*np.exp(-128*t))*env(t,.001,.134,.24,.034),v)
def snap(pos,v):
    t=time(.29)
    z=np.sin(2*pi*(183*t+.62*(1-np.exp(-65*t))))*.54*np.exp(-23*t)
    add(pos,z*env(t,.001,.14,.13,.04),v)
    for i,p in enumerate([-.33,.27,.02]):
        a=noise(t,6)
        a-=np.convolve(a,np.ones(29)/29,'same')
        add(pos+i*.013,a*env(t,.001,.016 if i!=2 else .061,.12,.05),v*.46,p)
def shaker(pos,v,decay,p):
    t=time(.31)
    a=noise(t,3)
    a-=np.convolve(a,np.ones(9)/9,'same')
    add(pos,a*env(t,.004,decay,.18,.031),v,p)
def conga(pos,n,v):
    t=time(.26)
    w=2*pi*(n*t+.41*(1-np.exp(-170*t)))
    add(pos,(np.sin(w)+.4*np.sin(1.62*w)+.2*noise(t,8))*env(t,.001,.053,.16,.03),v,.34)

G=(31,[53,58,62,69])
E=(39,[55,58,62,65])
B=(34,[53,57,60,62])
F=(33,[53,57,60,67])
C=(36,[51,55,58,62])
D=(38,[53,57,60,65])
A=(29,[51,57,60,67])
changes=[G,E,B,F]*3+[C,D,E,A,C,D,E,A]+[G,E,B,F]
# A short call, a rest and an answering phrase on the turnaround.
hook=[
 [(0,74,.56),(.76,72,.18),(1,70,.64),(2.51,69,.32),(3,70,.64)],
 [(.52,67,.78),(1.76,65,.33),(2.51,67,.89)],
 [(0,70,.63),(.77,72,.24),(1,74,.46),(1.77,77,.63),(2.75,74,.33),(3.27,72,.24)],
 [(.02,69,.95),(1.52,65,.54),(3.26,65,.19),(3.53,69,.28)],
 [(0,70,.6),(.76,72,.23),(1,74,.81),(2.53,77,.42),(3.26,74,.33)],
 [(.02,72,.71),(.99,70,.61),(2.52,67,.44),(3.27,65,.33)],
 [(.02,62,.65),(.78,65,.21),(1,70,.39),(1.75,72,.41),(2.51,74,.8)],
 [(.03,72,1.16),(1.78,69,.42),(2.52,67,.47)]
]
bridge=[[(.53,67,.57),(1.52,70,.57),(2.52,72,.94)],[(.5,69,.45),(1.27,65,.91)],[(.52,67,.43),(1.29,70,.41),(2,74,1.21)],[(.54,72,.87),(2.54,69,.68),(3.51,72,.27)]]
for i,(root,notes) in enumerate(changes):
    b=i*4
    soft=12<=i<16
    fill=i in (7,11,15,19,23)
    for offset,d,v in ([(0,2.9,.074)] if soft else [(0,1.17,.065),(1.54,.55,.044),(2.78,.77,.054)]):
        for j,n in enumerate(notes):
            key(b+offset+.012*j,n,d,v,[-.23,.22,-.35,.31][j])
    for off in ([.53,2.53] if soft else ([.53,1.78,2.53] if i%2 else [.53,2.02,3.53])):
        for j,n in enumerate(notes[1:]):
            guitar(b+off+j*.009,n+12,.16,.032 if soft else .041,-.43)
    line=[(0,0,1.24),(1.54,12,.35),(2.29,0,.78),(3.52,7,.32)] if i%2==0 else [(0,0,.87),(1.27,7,.34),(1.78,12,.41),(2.51,0,.69),(3.51,12,.25)]
    if soft:line=[(0,0,2.28),(2.52,7,.84)]
    for off,n,d in line:
        bass(b+off,root+n,d,.225 if n==0 else .16)
    phrase=hook[i%8] if i<8 else hook[i-16] if i>=20 else bridge[i%4] if i>=16 else []
    for off,n,d in phrase:
        lead(b+off,n,d,.104*rng.uniform(.88,1.06),.08)
    if 8<=i<12 or soft:
        for j,off in enumerate([.28,.79,1.54,2.28,2.79,3.54]):
            guitar(b+off,notes[[0,2,3,1,2,3][j]]+(12 if j==2 else 0),.36,.086,.34)
    kicks=[0,2.52] if soft else [[0,1.52,2.28],[0,1.78,2.52,3.53],[0,1.52,2,2.78],[0,1.77,2.52]][i%4]
    for off in kicks:
        kick(b+off,.39 if off==0 else .32)
    for off in [1.018,3.02]:
        if not soft:snap(b+off,.174)
        else:conga(b+off,331,.09)
    for j in range(8):
        if fill and j==7:continue
        off=.5*j+.023*(j%2)+rng.uniform(-.009,.009)
        shaker(b+off,(.045 if j%2 else .017)*(.54 if soft else 1),.078 if j==5 else .033,-.23)
        if 4<=i<12 or i>=16:shaker(b+off+.255,.016,.021,.42)
    if i%2==1:
        conga(b+.78,274,.075)
        conga(b+2.27,211,.102)
    if fill:
        for j,n in enumerate([321,274,195]):conga(b+3.27+.248*j,n,.093+.019*j)
    if i in (0,4,8,16,20):
        t=time(1.8)
        add(b,noise(t,4)*env(t,.04,.4,1.1,.28),.025,-.34)
# Circular room reflections keep the seam continuous.
for d,g in [(.037,.065),(.064,.046),(.113,.035),(.141,.031),(.211,.023)]:
    mix+=g*np.roll(mix[::-1],round(d*sr),axis=1)
mix=np.tanh(mix*1.59)
mix*=.88/np.max(np.abs(mix))
print('seconds',N/sr,'RMS dB',20*np.log10(np.mean(mix**2)**.5))
dest=Path(__file__).with_name('golden-hour.mp3')
with av.open(str(dest),'w',format='mp3') as out:
    out.metadata['title']='Golden Hour'
    stream=out.add_stream('libmp3lame',rate=sr)
    stream.layout='stereo'
    stream.bit_rate=144000
    for i in range(0,N,1152):
        frame=av.AudioFrame.from_ndarray(np.ascontiguousarray(mix[:,i:i+1152]),format='fltp',layout='stereo')
        frame.sample_rate=sr
        for packet in stream.encode(frame):out.mux(packet)
    for packet in stream.encode(None):out.mux(packet)
with av.open(str(dest)) as f:
    buf=np.concatenate([frame.to_ndarray() for frame in f.decode(audio=0)],axis=1)
    print('Decoded',buf.shape,'peak',abs(buf).max(),'seam',abs(buf[:,-1]-buf[:,0]).max())
    assert buf.shape==mix.shape

