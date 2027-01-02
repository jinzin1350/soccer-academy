"""The coach's voice for the strong games. Kokoro (Apache 2.0) voices; adds new lines to the shared sound folder."""
import sys,json,hashlib,os,subprocess; R=os.path.abspath(os.path.dirname(__file__)+'/../../..'); sys.path.insert(0,R+'/scripts')
from kokoro_onnx import Kokoro; import news_speak as N
T=json.load(open('/tmp/strong_lines.json')); O=R+'/app/src/main/assets/game/sound/'; k=Kokoro('/tmp/kk/kokoro-v1.0.onnx','/tmp/kk/voices-v1.0.bin'); v=json.load(open(O+'voice.json')); n=len(v)
for t in T:
    K='t.maya.'+t
    if K in v: continue
    f='h'+hashlib.md5(('m'+t).encode()).hexdigest()[:8]; s=t
    for a in('KNEES OUT','CHEST UP','LONG BACK','HOLD'): s=s.replace(a,a.lower())
    a,sr=k.create(s,voice='af_heart',speed=1.04,lang='en-us'); N.to_mp3(a,sr,O+'v/'+f+'.mp3'); v[K]=f
json.dump(v,open(O+'voice.json','w'),ensure_ascii=False,separators=(',',':')); print(n,'->',len(v))
