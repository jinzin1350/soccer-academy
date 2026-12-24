import sys,base64,io,os,time; exec(open('/tmp/look.py').read().split("with sync_playwright()")[0]); from PIL import Image,ImageEnhance
import numpy as np
O='/home/claude/soccer-academy/app/src/main/assets/media/cups/'; os.makedirs(O,exist_ok=True)
def grade(im,y):
    if y<1954:   # an old print
        g=np.asarray(im.convert('L'),np.float32)/255; g=np.clip((g-.04)*1.08,0,1); a=np.stack([g**.86*250+4,g**.98*226+4,g**1.16*186+4],-1); c=np.asarray(im,np.float32); a=a*.82+c*.18
    elif y<1972: # early colour
        im=ImageEnhance.Color(im).enhance(.72); a=np.asarray(im,np.float32)*[1.05,1.0,.88]+[10,5,0]
    else: return im
    h,w=a.shape[:2]; yy,xx=np.mgrid[0:h,0:w]; v=1-.30*np.clip(((xx/w-.5)**2+(yy/h-.5)**2)*2.2,0,1); a=a*v[...,None]+np.random.default_rng(y).normal(0,5 if y<1954 else 3,(h,w,1)); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
Y=[a for a in sys.argv[1:] if a.isdigit()]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.on('console',lambda m:m.type=='error' and print(m.text[:500]))
    g.goto('http://127.0.0.1:8860/game/zz-art/index.html#test'); g.wait_for_function("window.ready",timeout=90000)
    for y in Y or g.evaluate("YEARS"):
        t=time.time()
        for n in range(10):
            im=Image.open(io.BytesIO(base64.b64decode(g.evaluate("([y,n])=>render(y,n)",[y,n]).split(',')[1]))).convert('RGB'); grade(im,int(y)).save(f'{O}{y}-{n+1}.webp',quality=78,method=5)
        print(y,round(time.time()-t),flush=True)
