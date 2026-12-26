# all clips we use -> public/moves.bin (Int16) and src/clips.json (names, start, frames)
import sys,json,struct; sys.path.insert(0,'/home/claude/base/tools'); from b import serve,ARGS; from playwright.sync_api import sync_playwright; import numpy as np
BAT=['batting_stance','swing']; REST='pitcher_set pitch_overhand_windup throw throw_casual toss_underhand field_ready_infield field_ready_outfield field_grounder field_grounder_backhand catch_fly catch_fly_run catch_stretch catch_line_drive catcher_crouch catch_pitch slide_feet pop_up run run_sprint jog walk idle celebrate tag_glove ump_ready ump_strike ump_strike_swinging ump_ball ump_out ump_safe ump_fair ump_foul ump_time ump_homerun coach_go_loop coach_stop coach_ready'.split()
serve(8972,'/tmp/cbv')
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':64,'height':64}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8972/index.html'); g.wait_for_function('window.ready',timeout=60000); I={}; A=[]; o=0
    for c in BAT+REST: r=np.array(g.evaluate('([c,G])=>BAKE(c,G)',[c,-90 if c in BAT else 0])); I[c]=[o,len(r)]; o+=len(r); A.append(r)
    A=np.concatenate(A); print(er,A.shape,'max',abs(A).max()); q=np.clip(np.round(A*4096),-32767,32767).astype('<i2'); open('/home/claude/base/public/moves.bin','wb').write(q.T.tobytes()); json.dump({'n':A.shape[1],'f':len(A),'c':I},open('/home/claude/base/src/clips.json','w'))
