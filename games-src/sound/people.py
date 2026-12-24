import numpy as np,soundfile as sf,glob,os
from scipy.signal import butter,sosfilt,resample,fftconvolve
from songs import clap,SR,IR
R=np.random.default_rng(8); os.makedirs('x',exist_ok=True)
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'bp',fs=SR,output='sos'),x,axis=0)
def load(f,p): x,r=sf.read(f); x=x.mean(1) if x.ndim>1 else x; return resample(x,int(len(x)*SR/r/p))
def wet(x,k): return x+k*np.stack([fftconvolve(x[:,i],IR[:,i])[:len(x)] for i in(0,1)],1)
def pan(o,y,i,g,wrap=False):
    a=R.uniform(.1,1.47); 
    if wrap: k=(np.arange(len(y))+i)%len(o); np.add.at(o,(k,0),y*g*np.cos(a)); np.add.at(o,(k,1),y*g*np.sin(a))
    else: j=min(len(o),i+len(y)); o[i:j,0]+=y[:j-i]*g*np.cos(a); o[i:j,1]+=y[:j-i]*g*np.sin(a)
W=sorted(glob.glob('v/*.wav'))
# the crowd: some three hundred people talking at once, far away, in a loop without a seam
L=int(11*SR); o=np.zeros((L,2)); sr=[load(f,1) for f in W[:90]]
for k in range(330): y=sr[R.integers(len(sr))]; y=resample(y,int(len(y)/R.uniform(.8,1.35))); pan(o,y,int(R.integers(L)),R.uniform(.3,1),True)
n=R.normal(size=(L,2)); n=np.fft.irfft(np.fft.rfft(n,axis=0)*(lambda f:np.where((f>200)&(f<4000),1/np.maximum(f,200)**.8,0))(np.fft.rfftfreq(L,1/SR))[:,None],L,axis=0)
F=np.fft.rfftfreq(L,1/SR); o=np.fft.irfft(np.fft.rfft(o,axis=0)*(1/(1+(F/2300)**4)*(F>130))[:,None],L,axis=0); o=o/o.std()+.55*n/n.std(); o=np.tanh(o/o.std()*.16*1.2)
sf.write('x/crowd.wav',o,SR)
def many(keys,sec,n,spread,start=0):
    o=np.zeros((int(sec*SR),2))
    for k in range(n): y=load(f'crowd_{keys[R.integers(len(keys))]}.wav',R.uniform(.82,1.2)); pan(o,y,int((start+abs(R.normal(0,spread)))*SR),R.uniform(.3,1))
    return o
r=many(['goal','yeah','yeah','hey'],4.2,70,1.05); N=len(r); t=np.arange(N)/SR; nz=bp(R.normal(size=(N,2)),350,3800)*(np.minimum(t/.12,1)*np.exp(-np.maximum(t-1.1,0)*.95))[:,None]
r=r/np.abs(r).max()+nz/nz.std()*.16; r=wet(r,.4); r=np.tanh(r/np.percentile(np.abs(r),99)*1.3)*.8; f=int(1.6*SR); r[-f:]*=np.linspace(1,0,f)[:,None]**1.4; sf.write('x/roar.wav',r,SR)
q=many(['ooh','oh','ooh'],2.0,26,.12); q=wet(q,.4); q=q/np.abs(q).max()*.75; f=int(.7*SR); q[-f:]*=np.linspace(1,0,f)[:,None]; sf.write('x/ooh.wav',q,SR)
h=many(['hey'],1.0,14,.02); h=wet(h,.35); h=h/np.abs(h).max()*.75; f=int(.3*SR); h[-f:]*=np.linspace(1,0,f)[:,None]; sf.write('x/hey.wav',h,SR)
c=np.zeros((int(.7*SR),2))
for k in range(5): y=clap(); i=int(abs(R.normal(0,.012))*SR); c[i:i+len(y)]+=y[:len(c)-i]
c=wet(c,.35); sf.write('x/claps.wav',c/np.abs(c).max()*.7,SR)
for f in sorted(glob.glob('x/*.wav')): x,_=sf.read(f); print(f,round(len(x)/SR,2),round(20*np.log10(x.std()),1))
