# one small page for each game; they all share the engine in hoops-club/
import os,sys
O=sys.argv[1]; V=sys.argv[2]; T={'hoops-dribble':'Dribble School','hoops-shot':'Shooting School','hoops-layup':'Lay-up Lane','hoops-pass':'Pass Master','hoops-cross':'Crossover Run','hoops-defense':'Lockdown','hoops-rebound':'Rebound King','hoops-spots':'Hot Spots','hoops-3x3':'Court Kings 3x3','hoops-eye':'Coach’s Eye: Hoops'}
h=open('/home/claude/hoops/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../hoops-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../hoops-club/"</script><script src="../hoops-club/game.js?v={V}">'); assert 'hoops-club/game.js' in x and 'hoops-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
