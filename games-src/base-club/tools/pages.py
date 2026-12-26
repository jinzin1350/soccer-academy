# one small page for each game; they all share the engine in base-club/
import os,sys
O=sys.argv[1]; V=sys.argv[2]; T={'base-rules':'First Day at the Diamond','base-bat':'Swing School','base-pitch':'Pitching School','base-fly':'Catch School','base-throw':'Strong Arm','base-field':'Golden Glove','base-run':'Base Runner','base-derby':'Home Run Derby','base-cup':'Diamond Cup','base-eye':'Coach’s Eye: Baseball'}
h=open('/home/claude/base/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../base-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../base-club/"</script><script src="../base-club/game.js?v={V}">'); assert 'base-club/game.js' in x and 'base-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
