// Every game is a wide game. Opened by its own address on a phone or tablet, the page puts the game in a
// frame that always lies on its side; the child turns the phone. Inside the app the frame is already there.
(() => {
  const W = window; let top = false; try { top = W.top === W; } catch { /* framed by another site */ }
  // opened from a door in the city: a yellow button leads back. It is large at first, then a small tab at the edge
  if (/[?&]city=1/.test(location.search) && !(top && W.matchMedia && matchMedia("(pointer: coarse)").matches)) document.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("button"); b.type = "button"; b.id = "toCity"; b.setAttribute("aria-label", "Back to the city");
    b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>City</span>';
    b.style.cssText = "position:fixed;z-index:2147483000;left:0;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:4px;min-height:48px;margin:0;padding:0 14px 0 calc(6px + env(safe-area-inset-left));border:0;border-radius:0 15px 15px 0;background:#ffd23f;color:#10223a;font:800 18px/1 system-ui,sans-serif;box-shadow:0 0 0 3px #fff,0 4px 14px #0006;cursor:pointer;touch-action:manipulation";
    const s = b.querySelector("span"); s.textContent = "Back to the city";
    setTimeout(() => { s.textContent = "City"; b.style.fontSize = "14px"; b.style.minHeight = "44px"; b.style.padding = "0 9px 0 calc(1px + env(safe-area-inset-left))"; b.style.opacity = ".88"; }, 7000);
    for (const n of ["pointerdown", "pointerup", "touchstart", "mousedown"]) b.addEventListener(n, (e) => e.stopPropagation());
    b.onclick = () => { location.href = "/game/city/index.html"; }; document.body.append(b);
  });
  // football games and the city: the coach of the child's academy (see coach.js), when the app has said there is one
  if (/\/game\/(stadium-league|street-3v3|pitch-crew|keep-ball|penalty-duel|draw-the-play|dream-draft|skill-runner|road-to-glory|city)\//.test(location.pathname)) {
    let c = new URLSearchParams(location.search).get("c"); try { if (c !== null) sessionStorage.setItem("kc.coach", c); else c = sessionStorage.getItem("kc.coach"); } catch { /* private window */ }
    if (c && c !== "-" && !(top && W.matchMedia && matchMedia("(pointer: coarse)").matches && location.hash !== "#test")) { const s = document.createElement("script"); s.src = "/game/coach.js?v=1"; document.head.append(s); }
  }
  if (!top || !W.matchMedia || !matchMedia("(pointer: coarse)").matches || location.hash === "#test") return;
  const url = location.href; document.write('<plaintext style="display:none">');   // the rest of this page is not needed out here
  const go = () => {
    document.head.querySelectorAll("link").forEach((l) => l.remove());
    const st = document.createElement("style"); st.textContent = `html,body{margin:0;height:100%;overflow:hidden;background:#0b1430;overscroll-behavior:none}
#w{position:fixed;inset:0;display:flex}#w iframe{flex:1;min-width:0;height:100%;border:0;display:block;background:#0b1430}
#w button{flex:none;width:calc(48px + env(safe-area-inset-left));padding:8px 2px 0 env(safe-area-inset-left);border:0;background:#0b1430;color:#fff;display:flex;align-items:flex-start;justify-content:center;-webkit-tap-highlight-color:transparent}#w button[hidden]{display:none}
#w button svg{width:24px;height:24px;padding:9px;border-radius:12px;background:#ffffff22}#w button:active svg{background:#ffffff55}
#w p{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;padding:14px 22px;border-radius:16px;background:#ffd23f;color:#10142e;font:800 18px/1.2 system-ui,sans-serif;white-space:nowrap;pointer-events:none;animation:o .4s 3s forwards}@keyframes o{to{opacity:0}}
@media (orientation:portrait){#w{inset:auto;top:0;left:0;width:100vh;width:100dvh;height:100vw;transform-origin:0 0;transform:translateX(100vw) rotate(90deg)}#w button{width:calc(48px + env(safe-area-inset-top));padding-left:env(safe-area-inset-top)}}`;
    document.head.append(st); document.body.replaceChildren();
    const w = document.createElement("div"), f = document.createElement("iframe"), b = document.createElement("button"); w.id = "w";
    b.type = "button"; b.hidden = true; b.setAttribute("aria-label", "Leave the game"); b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    f.name = W.name || ""; f.allow = "autoplay; fullscreen; gamepad"; f.title = document.title || "Game"; const inCity = () => /\/game\/city\//.test(f.contentWindow.location.pathname);
    let city = false; try { city = sessionStorage.getItem("kickademy.fromCity") === "1"; } catch { /* private window */ }
    f.addEventListener("load", () => {
      let c; try { c = f.contentWindow; if (c.location.href === "about:blank") return; document.title = c.document.title; history.replaceState(null, "", c.location.href); c.document.documentElement.style.touchAction = "pan-x pan-y"; if (inCity()) { city = true; try { sessionStorage.setItem("kickademy.fromCity", "1"); } catch { /* fine */ } } b.hidden = inCity(); } catch { return; }
      c.addEventListener("pointerup", full, { passive: true }); try { c.focus(); } catch { /* fine */ }
    });
    // on phones that allow it the first touch also hides the address bar and locks the screen on its side
    const full = () => { const d = document.documentElement; if (document.fullscreenElement || !d.requestFullscreen || full.no) return; d.requestFullscreen({ navigationUI: "hide" }).then(() => screen.orientation?.lock?.("landscape")).catch(() => { full.no = true; }); };
    b.onclick = () => { if (city) f.contentWindow.location.href = "/game/city/index.html"; else location.href = "/play"; };
    f.src = url; w.append(b, f); if (innerHeight > innerWidth) { const p = document.createElement("p"); p.textContent = "Turn your phone sideways"; w.append(p); setTimeout(() => p.remove(), 3500); } document.body.append(w);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
})();
