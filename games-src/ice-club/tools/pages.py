# one small page for each game; they all share the engine in ice-club/
import os,sys
O=sys.argv[1]; V=sys.argv[2]; T={'ice-rules':'First Day on the Ice','ice-skate':'Skating School','ice-handle':'Puck Control','ice-pass':'Tape to Tape','ice-shot':'Shooting School','ice-deke':'Breakaway','ice-goalie':'The Goalie','ice-defend':'Poke Check','ice-cup':'Ice Cup','ice-eye':'Coach’s Eye: Hockey'}
h=open('/home/claude/ice/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../ice-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../ice-club/"</script><script src="../ice-club/game.js?v={V}">'); assert 'ice-club/game.js' in x and 'ice-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
