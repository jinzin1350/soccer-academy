import sys,json,hashlib,os,re; sys.path.insert(0,'/home/claude/soccer-academy/scripts')
from kokoro_onnx import Kokoro; import news_speak as N
O='/home/claude/karate/voice/'; os.makedirs(O+'v',exist_ok=True); T=json.load(open(O+'lines.json')); k=Kokoro('/tmp/kk/kokoro-v1.0.onnx','/tmp/kk/voices-v1.0.bin'); d={}
W=[('Heian Shodan','Hay-ahn Show-dahn'),('Hajime','Hah-jee-may'),('Yame','Yah-may'),('Yuko','You-koh'),('yuko','you-koh'),('Waza-ari','Wah-zah-ah-ree'),('waza-ari','wah-zah-ah-ree'),('Ippon','Ip-pon'),('ippon','ip-pon'),('Kiai','Kee-eye'),('kiai','kee-eye'),('kata','kah-tah'),('Kata','Kah-tah'),('senshu','sen-shoo'),('Sensei','Sen-say'),('NOT','not')]
for i,t in enumerate(T):
    f='k'+hashlib.md5(('m'+t).encode()).hexdigest()[:8]; d['t.maya.'+t]=f
    if not os.path.exists(O+'v/'+f+'.mp3'):
        s=t
        for a,b in W: s=s.replace(a,b)
        a,sr=k.create(s,voice='af_heart',speed=1.04,lang='en-us'); N.to_mp3(a,sr,O+'v/'+f+'.mp3')
    if i%40==0: print(i,flush=True)
json.dump(d,open(O+'voice.json','w'),ensure_ascii=False); print(len(d),sum(os.path.getsize(O+'v/'+x+'.mp3') for x in d.values()))
