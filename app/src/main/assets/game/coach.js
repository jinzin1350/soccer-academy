// Before a football game the coach of the child's own academy gives one tip for exactly that game.
// The app adds ?c=<academy> when the academy has given a picture of its coach; wide.js loads this file only then.
(() => {
  const W = window; let who = ""; try { who = sessionStorage.getItem("kc.coach") || ""; } catch { /* private window */ }
  who = new URLSearchParams(location.search).get("c") || who; if (!/^[a-z0-9][a-z0-9-]{1,80}$/.test(who)) return;
  const PIC = "/game/coach/" + who + ".webp";
  // [the tip, how to do it]
  const TIPS = {
    "stadium-league": [["Look before the ball comes", "Turn your head early. Then you already know where your pass goes."], ["Pass, then move", "After every pass, run to a free space so your friend can find you again."], ["Spread out", "When your team has the ball, make the field big. Don't all run to the ball."], ["Lose it? Win it back", "The first seconds count. Go to the ball at once, all together."], ["Keep the ball", "No way forward? Turn back and pass to a free friend. That is smart, too."]],
    "street-3v3": [["Keep the ball close", "Small touches. When the ball is near your foot, nobody can take it."], ["Pass and go", "Play the ball, run past your defender, and ask for it again."], ["Use your body", "Put your body between the defender and the ball."], ["Shoot when you see the goal", "In a small cage you have little time. Look up, aim, shoot."], ["Help your friend", "Always give the player with the ball two places to pass to."]],
    "pitch-crew": [["Look up first", "See the field, then choose: dribble, pass or shoot."], ["Aim for the corners", "The keeper stands in the middle. Low and into the corner is hard to save."], ["Train one thing at a time", "Do it slowly and well. Then do it fast."], ["Change your speed", "Go slowly to the defender, then run past with one quick touch."], ["Try again", "Missed it? Every good player misses. Think about why, and take the next one."]],
    "keep-ball": [["Soft first touch", "Move your foot back a little when the ball arrives. It stays with you."], ["Find the free friend", "Don't pass to the nearest player. Pass to the one nobody is marking."], ["Open your body", "Stand half turned, so you see the ball and the field."], ["Pass to the far foot", "Then your friend can go forward with the first touch."], ["Be calm", "You have more time than you think. Look, choose, pass."]],
    "penalty-duel": [["Choose your corner early", "Pick it before you run, and don't change your mind."], ["Side of the foot", "For a safe penalty, use the inside of your foot and aim low."], ["Breathe first", "One deep breath, then start your run."], ["Watch the ball", "Keep your eyes on the ball when you kick it. Keep your head down."], ["As the keeper, wait", "Stay on your feet as long as you can, then dive."]],
    "draw-the-play": [["Pass into the space", "Draw your pass in front of your friend, not behind."], ["Run first, pass second", "A run opens the door. Then the pass goes through it."], ["Use the whole field", "If one side is full, play to the other side."], ["Think two passes ahead", "Ask yourself: where does the ball go after this?"], ["Short is safe", "Two short passes are often better than one long one."]],
    "dream-draft": [["Every player has a job", "Put fast players where there is space and good passers in the middle."], ["Stay between ball and goal", "A defender stands there first. Then wins the ball."], ["Choose the right moment", "Wait until your friend is free. Then pass."], ["Team before star", "Eleven who help each other beat one star."], ["Look at the other team", "Find the place they leave open, and play there."]],
    "skill-runner": [["Ball close to the foot", "Many small touches, not one big kick."], ["Eyes up", "Look at the road in front of you, not only at the ball."], ["Trick early", "Do your trick two steps before the defender, not when you are already there."], ["Use both feet", "Left and right. Then nobody knows where you go."], ["Be ready", "Bend your knees a little. You can turn much faster."]],
    "road-to-glory": [["Plan your kick", "Look at the wall and the keeper. Then choose over, around or low."], ["Inside of the foot bends it", "Hit the ball on the side, and it curls around the wall."], ["Lean over the ball", "Lean back and it flies over the goal. Chest over the ball keeps it down."], ["Same steps every time", "Put the ball down, walk back, breathe, kick."], ["Aim for the corners", "Choose the corner that is far from the keeper."]],
    "city": [["Talk to your team", "Call for the ball and say where you are."], ["Spread out", "Give your friends space. Don't all run to the ball."], ["Look, then pass", "Find the free friend before the ball reaches you."], ["Play fair", "Respect the other team and the referee. Then football is fun for everyone."], ["Keep the ball", "Put your body between the defender and the ball."]]
  };
  const id = (location.pathname.match(/\/game\/([a-z0-9-]+)\//) || [])[1] || "";
  const css = `#ct,#ct *{box-sizing:border-box}#ct{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:stretch;justify-content:center;overflow:hidden;background:linear-gradient(115deg,#0a1746,#1f5ad8);color:#fff;font:600 17px/1.35 Nunito,system-ui,sans-serif;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#ct::before{content:"";position:absolute;inset:0;background:linear-gradient(118deg,transparent 30%,#3f9bff 30% 36%,transparent 36% 37.5%,#fff 37.5% 39%,transparent 39% 40.5%,#e0283c 40.5% 44%,transparent 44%);opacity:.9}
#ct .ctpic{position:relative;flex:0 0 46%;display:flex;align-items:flex-end;justify-content:center}#ct img{display:block;height:94%;max-width:118%;object-fit:contain;object-position:bottom;filter:drop-shadow(0 6px 18px #0009);animation:ctp .5s cubic-bezier(.2,1.1,.4,1)}
#ct .ctsay{position:relative;flex:0 1 430px;align-self:center;background:#fff;color:#14203c;border-radius:24px;padding:18px 22px 20px;margin:12px calc(18px + env(safe-area-inset-right)) 12px 0;box-shadow:0 10px 30px #0007;animation:ctp .5s .12s cubic-bezier(.2,1.1,.4,1) both}
#ct .ctsay::before{content:"";position:absolute;left:-17px;top:42%;border:10px solid transparent;border-right-color:#fff;border-left:0;border-right-width:18px}
#ct small{display:block;letter-spacing:0;text-transform:none;font:800 15px/1.2 Nunito,system-ui,sans-serif;color:#c01f33}#ct h2{margin:3px 0 6px;font:400 30px/1.08 "Lilita One",Lilita,Nunito,system-ui,sans-serif;color:#0a1746;letter-spacing:0;text-transform:none}#ct p{letter-spacing:0;text-align:left;font-weight:600;margin:0 0 14px;font-size:18px;color:#2a3554}
#ct:focus{outline:0}#ct button{display:block;width:100%;min-height:54px;border:0;border-radius:16px;background:#ffd23f;color:#3a2a00;box-shadow:0 5px #c99310;font:400 23px/1 "Lilita One",Lilita,Nunito,system-ui,sans-serif;cursor:pointer}#ct button:active{transform:translateY(3px);box-shadow:0 2px #c99310}#ct button:focus-visible{outline:4px solid #0a1746;outline-offset:3px}
@keyframes ctp{from{transform:translateY(26px);opacity:0}}@media(max-height:340px){#ct h2{font-size:25px}#ct p{font-size:16px;margin-bottom:10px}#ct .ctsay{padding:12px 18px 15px}#ct:focus{outline:0}#ct button{min-height:48px}}@media(prefers-reduced-motion:reduce){#ct *{animation:none!important}}`;
  const show = (game) => new Promise((done) => {
    const list = TIPS[game]; if (!list || document.getElementById("ct")) return done();
    const im = new Image(); im.alt = "Your coach"; let over = false; const end = () => { if (!over) { over = true; done(); } };
    im.onerror = end; const slow = setTimeout(end, 4000);   // no picture, no card: the game goes on
    im.onload = () => {
      if (over) return; clearTimeout(slow);
      let n = 0; try { const k = "kc.tip." + game; n = (Number(localStorage.getItem(k)) || 0) % list.length; localStorage.setItem(k, String(n + 1)); } catch { n = Math.floor(Math.random() * list.length); }
      const st = document.createElement("style"); st.textContent = css; const d = document.createElement("div"); d.id = "ct"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "A tip from your coach");
      const pic = document.createElement("div"), say = document.createElement("div"), s = document.createElement("small"), h = document.createElement("h2"), p = document.createElement("p"), b = document.createElement("button");
      pic.className = "ctpic"; say.className = "ctsay"; s.textContent = "Coach's tip"; h.textContent = list[n][0]; p.textContent = list[n][1]; b.type = "button"; b.textContent = "Got it, let's play!";
      pic.append(im); say.append(s, h, p, b); d.append(st, pic, say);
      // the game behind must not feel these touches
      for (const e of ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "touchend", "mousedown", "mouseup", "click", "keydown", "keyup"]) d.addEventListener(e, (x) => x.stopPropagation());
      b.addEventListener("click", () => { d.remove(); end(); }); document.body.append(d); d.tabIndex = -1; d.focus({ preventScroll: true }); d.addEventListener("keydown", (x) => { if (x.key === "Enter" || x.key === " ") { x.preventDefault(); d.remove(); end(); } });
    };
    im.src = PIC;
  });
  W.coachTip = show;
  if (id === "city" || location.hash === "#test") return;
  document.body ? show(id) : document.addEventListener("DOMContentLoaded", () => show(id));
})();
