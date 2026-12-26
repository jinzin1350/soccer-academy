import numpy as np,subprocess,os
from scipy.signal import stft
SR=44100; D='/tmp/mus/CC0-1.0-Music/freepd.com/'; O='/tmp/mus/out/'; os.makedirs(O,exist_ok=True)
FULL={'k-castle':(10,143),'k-pirate':(5,113),'k-ice':(0,56),'k-arena':(5,114),'k-moon':(0,180),'k-boss':(0,165)}
# out name: file, first second, longest length
T={'k-castle':('Honor Bound',10,100),'k-jungle':('Jungle Mission',9,95),'k-pirate':('Land of Pirates',5,100),'k-cave':('Beginning of Conflict',0,88),'k-ice':('Strength of the Titans',0,54),'k-arena':('Behind Enemy Lines',5,100),'k-lava':('Final Step',2,80),'k-moon':('Drop Point',60,105),'k-sky':('Epic Blockbuster 2',30,95),'k-boss':('Epic Boss Battle',0,100),
 'k-ride':('Take the Ride',15,105),'k-night':('Shenzhen Nightlife',0,100),'k-move':('Gotta Keep On Movin',35,100),'k-funk':('Funkeriffic',15,100),'k-rush':('Rush',0,95),'k-brawl':('Bar Brawl',5,110)}
for n,(f,s,L) in T.items():
    if n in FULL:
        a,b=FULL[n]; subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i',D+f+'.mp3','-af',f'afade=t=in:d=0.05,afade=t=out:st={b-a-1.6}:d=1.6,loudnorm=I=-12:TP=-1.5:LRA=11','-ar','44100','-b:a','96k','-map','0:a',O+n+'.mp3'],check=True); print(n,b-a,os.path.getsize(O+n+'.mp3')//1024); continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',D+f+'.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2); m=x.mean(1)
    hop=1024; fr,_,Z=stft(m,SR,nperseg=4096,noverlap=4096-hop); A=np.log1p(100*np.abs(Z[:400])); A=A-A.mean(1,keepdims=True); fps=SR/hop; w=int(5*fps)
    best=(-9,0,0)
    for a in range(int(s*fps),int((s+5)*fps),6):
        q=A[:,a:a+w]; qn=np.linalg.norm(q)
        for e in range(int((s+L*.62)*fps),min(int((s+L)*fps),A.shape[1]-w-1),2):
            c=(q*A[:,e:e+w]).sum()/(qn*np.linalg.norm(A[:,e:e+w])+1e-9)
            if c>best[0]: best=(c,a,e)
    c,a,e=best; a=a*hop; e=e*hop; W=int(.5*SR); q=m[a:a+W]; R=2500; r=[(float((q*m[e+k:e+k+W]).sum()/(np.linalg.norm(m[e+k:e+k+W])+1e-9)),k) for k in range(-R,R,4)]; e+=max(r)[1]
    F=int(.12*SR); g=np.linspace(0,1,F)[:,None]; y=x[a:e].copy(); y[:F]=x[a:a+F]*np.sqrt(g)+x[e:e+F]*np.sqrt(1-g)
    y.astype(np.float32).tofile('/tmp/mus/t.raw'); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/mus/t.raw','-af','loudnorm=I=-12:TP=-1.5:LRA=11','-ar','44100','-b:a','96k',O+n+'.mp3'],check=True)
    print(n,f,f'fit {c:.2f} {a/SR:.1f}-{e/SR:.1f} = {(e-a)/SR:.0f}s',os.path.getsize(O+n+'.mp3')//1024,'KB',flush=True)
