cd /home/claude; D=soccer-academy/app/src/main/assets/game/zz-art; mkdir -p $D; ln -sfn ../street/node_modules news-art/node_modules; street/node_modules/.bin/esbuild news-art/scene.js --bundle --format=esm --outfile=$D/game.js --loader:.json=json --log-level=error; echo '<style>@font-face{font-family:"Lilita One";src:url(../street-3v3/lilita.woff2)}</style><canvas id=c></canvas><script type=module src=game.js></script>' > $D/index.html
cat > /tmp/art.py <<'P'
import sys,base64,io; exec(open('/tmp/look.py').read().split("with sync_playwright()")[0]); from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.on('console',lambda m:m.type=='error' and print(m.text[:500]))
    g.goto('http://127.0.0.1:8860/game/zz-art/index.html#test'); g.wait_for_function("window.ready",timeout=90000)
    for n in sys.argv[1:]:
        im=Image.open(io.BytesIO(base64.b64decode(g.evaluate("n=>ART[n]()",n).split(',')[1]))).convert('RGBA'); im.save(f'/home/claude/news-art/{n}.png'); print(n,im.size,im.getbbox())
P
python3 /tmp/art.py "$@"; rm -rf $D
