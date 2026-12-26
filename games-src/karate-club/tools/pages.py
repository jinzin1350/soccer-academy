# one small page for each game; they all share the engine in karate-club/
import os,sys
O=sys.argv[1]; V=sys.argv[2]; T={'karate-tower':'Tower of 50','karate-city':'City Heroes','karate-clash':'Dojo Clash','karate-combo':'Combo Master','karate-robots':'Robot Rush','karate-team':'Team Battle','karate-giants':'Giants','karate-rules':'First Day at the Dojo','karate-strikes':'Strike School','karate-kicks':'Kick School','karate-blocks':'Block School','karate-kata':'Kata Road','karate-onestep':'Block and Counter','karate-spar':'Point Fighter','karate-cup':'Karate Cup','karate-boards':'Board Breaker','karate-eye':'Sensei’s Eye'}
h=open('/home/claude/karate/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../karate-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../karate-club/"</script><script src="../karate-club/game.js?v={V}">'); assert 'karate-club/game.js' in x and 'karate-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
