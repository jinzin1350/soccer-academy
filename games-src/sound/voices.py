import json,os,subprocess,glob,hashlib,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
D='/home/claude/soccer-academy/app/src/main/assets/game/sound'; J=json.load(open('muse_files.json')); M=json.load(open('muse_map.json')); os.makedirs('mv',exist_ok=True); rng=np.random.default_rng(3)
def room(r,sec): n=int(sec*r); h=rng.normal(size=n)*np.exp(-np.arange(n)/r*(6.5/sec)); h=sosfilt(butter(2,[300,5500],'bp',fs=r,output='sos'),h); h[:int(.006*r)]=0; return h/np.sqrt((h**2).sum())
H={48000:(room(48000,.34),room(48000,.2))}; ids={}
for k,(w,m,t) in J['want'].items():
    x,r=sf.read(J['F'][k]); f=int(.018*r); x[-f:]*=np.cos(np.linspace(0,np.pi/2,f))**2; x[:200]*=np.linspace(0,1,200)
    booth=w in('KIT','JAZZ'); h=H[r][0 if booth else 1]; x=np.concatenate([np.zeros(int(.01*r)),x,np.zeros(int(.3*r))]); y=x+fftconvolve(x,h)[:len(x)]*(.13 if booth else .07)
    if booth: y=sosfilt(butter(2,110,'hp',fs=r,output='sos'),y)
    a=y[np.abs(y)>.02]; y=y/np.sqrt((a**2).mean())*(.2 if booth else .18); p=np.abs(y).max(); y=np.where(np.abs(y)>.85,np.sign(y)*(.85+.13*np.tanh((np.abs(y)-.85)/.13)),y); y[-int(.05*r):]*=np.linspace(1,0,int(.05*r))
    sf.write(f'mv/{k}.wav',y,r); i='m'+hashlib.sha1(open(f'mv/{k}.wav','rb').read()).hexdigest()[:8]; ids[k]=i; d=f'{D}/v/{i}.mp3'
    if not os.path.exists(d): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'mv/{k}.wav','-ac','1','-ar','44100','-c:a','libmp3lame','-b:a','72k','-map_metadata','-1','-write_xing','0',d],check=True)
v=json.load(open(D+'/voice.json')); n={k:h for k,h in v.items() if k.startswith('x.') and not k.startswith('x.pal')}
n.update({k:ids[f] for k,f in M.items()}); n.update({f'x.pal{i}':ids[f'pal_{i}'] for i in range(8)}); json.dump(n,open(D+'/voice.json','w'),ensure_ascii=False,separators=(',',':'))
use=set(n.values()); [os.remove(f) for f in glob.glob(D+'/v/*.mp3') if os.path.basename(f)[:-4] not in use]
print(len(n),subprocess.run(['du','-sh',D,D+'/v'],capture_output=True,text=True).stdout)
