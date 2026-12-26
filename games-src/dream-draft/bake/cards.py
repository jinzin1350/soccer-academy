import sys,os,base64; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *; import subprocess
D='/home/claude/dream-draft'; os.makedirs('/home/claude/crew/site/bake',exist_ok=True); subprocess.run(['npx','esbuild','bake/cards.js','--bundle','--format=iife','--loader:.json=json','--outfile=/home/claude/crew/site/bake/cards.js','--log-level=error'],cwd=D,check=True)
open('/home/claude/crew/site/bake/index.html','w').write('<style>@font-face{font-family:"Lilita One";src:url(../game/street-3v3/lilita.woff2)}</style><body style="font-family:Lilita One">.<script src="cards.js"></script>')
serve(8845); os.makedirs(D+'/public/cards',exist_ok=True); ims=[]; KIT={'r':dict(a='#1557d6',b='#ffd23f',shorts='#0e2f7a',socks='#1557d6',style='stripes'),'s':dict(a='#7b2ff7',b='#ffffff',shorts='#2b1160',socks='#ffffff',style='chev'),'l':dict(a='#16181d',b='#ffd23f',shorts='#16181d',socks='#ffd23f',style='sash'),'c':dict(a='#0fae6a',b='#ffffff',shorts='#0b6b43',socks='#ffffff',style='sash')}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1000,'height':1160}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8845/bake/index.html'); g.wait_for_function('window.ready',timeout=90000); ids=g.evaluate('ids()')
    src=open(D+'/src/people.js').read(); import re; tier=dict(re.findall(r"p\('(\w+)','[^']*','[^']*','\w+','(\w)'",src))
    for i in ids:
        if len(sys.argv)>1 and i not in sys.argv[1:]: continue
        u=g.evaluate("([i,k])=>shot(i,k)",[i,KIT[tier.get(i,'c')]]); raw=base64.b64decode(u.split(',')[1]); open(f'{D}/public/cards/{i}.webp','wb').write(raw); m=Image.open(io.BytesIO(raw)).convert('RGBA'); c={'r':(40,130,230),'s':(170,80,200),'l':(240,170,60),'c':(90,110,150)}[tier.get(i,'c')]; B=Image.new('RGB',m.size,c); B.paste(m,(0,0),m); ims.append(B)
    print(er,len(ims),sum(os.path.getsize(f'{D}/public/cards/{f}') for f in os.listdir(D+'/public/cards'))//1024,'KB'); sheet(ims,10,'/tmp/cards2.jpg')
