// kickademy.ca news pages: the story player, the quiz, the filters on the lists.
(function () {
  "use strict";
  var embed = document.documentElement.classList.contains("embed");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function post(msg) { if (embed && window.parent !== window) try { window.parent.postMessage(msg, "*"); } catch (e) {} }

  $$("img").forEach(function (i) {
    var lost = function () { i.classList.add("lost"); };
    if (i.complete && !i.naturalWidth && i.getAttribute("loading") !== "lazy") lost(); else i.addEventListener("error", lost);
  });

  // inside the app, links to other stories stay inside the app view
  var kid = embed && /[?&]kid=1/.test(location.search);   // on a child's own tablet: no way out to other sites
  if (kid) $$("a[href]").forEach(function (a) { if (!/^(#|\/(news|players|world-cup|awards)(\/|$|\?|#))/.test(a.getAttribute("href"))) a.removeAttribute("href"); });
  if (embed) $$("a[href^='/']").forEach(function (a) {
    var h = a.getAttribute("href");
    if (/^\/(news|players|world-cup|awards)(\/|$|\?|#)/.test(h)) a.setAttribute("href", h + (h.indexOf("?") < 0 ? "?" : "&") + "embed=1" + (kid ? "&kid=1" : ""));
    else a.setAttribute("target", "_blank");
  });

  // ---- the story player
  var ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  // a story whose audio isn't ready yet: the device reads it aloud
  $$(".listen.tts").forEach(function (box) {
    var synth = window.speechSynthesis, btn = $(".play", box), fill = $(".bar i", box), speed = $(".speed", box), rate = 1;
    if (!synth || !window.SpeechSynthesisUtterance) { box.classList.add("none"); return; }
    var paras = $$(".story p").map(function (p) { return p.textContent; }), i = 0, on = false;
    function voice() { var v = synth.getVoices().filter(function (x) { return /^en(-|_)/i.test(x.lang); }); return v.find(function (x) { return /natural|neural|samantha|aria|jenny/i.test(x.name); }) || v[0] || null; }
    function next() {
      if (!on || i >= paras.length) { on = false; i = 0; btn.innerHTML = ICON_PLAY; fill.style.width = "0"; return; }
      var u = new SpeechSynthesisUtterance(paras[i]); u.lang = "en-US"; u.rate = 0.92 * rate; var v = voice(); if (v) u.voice = v;
      u.onend = function () { i++; fill.style.width = (100 * i / paras.length) + "%"; next(); };
      synth.speak(u);
    }
    btn.innerHTML = ICON_PLAY;
    btn.addEventListener("click", function () {
      if (on) { on = false; synth.cancel(); btn.innerHTML = ICON_PLAY; return; }
      on = true; btn.innerHTML = ICON_PAUSE; synth.cancel(); next(); post({ type: "news-listen", key: box.getAttribute("data-key") });
    });
    speed.addEventListener("click", function () { rate = rate === 1 ? 0.85 : rate === 0.85 ? 1.15 : 1; speed.textContent = rate + "x"; });
    window.addEventListener("pagehide", function () { synth.cancel(); });
  });
  $$(".listen:not(.tts)").forEach(function (box) {
    var src = box.getAttribute("data-src");
    var audio = new Audio(); audio.preload = "none"; audio.src = src;
    var btn = $(".play", box), bar = $(".bar", box), fill = $(".bar i", box), time = $("small", box), speed = $(".speed", box);
    var total = Number(box.getAttribute("data-dur")) || 0, rates = [1, 0.85, 1.15], ri = 0;
    function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
    function paint() {
      var d = audio.duration && isFinite(audio.duration) ? audio.duration : total;
      fill.style.width = d ? (100 * audio.currentTime / d) + "%" : "0";
      time.textContent = audio.currentTime > 0 ? mmss(audio.currentTime) + " / " + mmss(d) : d ? "Story time: " + Math.max(1, Math.round(d / 60)) + " min" : "Tap to listen";
    }
    btn.innerHTML = ICON_PLAY;
    btn.addEventListener("click", function () {
      if (audio.paused) {
        $$("audio").forEach(function (a) { if (a !== audio) a.pause(); });
        audio.play().catch(function () { time.textContent = "Couldn't play the story. Check the connection."; });
      } else audio.pause();
    });
    audio.addEventListener("play", function () { btn.innerHTML = ICON_PAUSE; btn.setAttribute("aria-label", "Pause the story"); post({ type: "news-listen", key: box.getAttribute("data-key") }); });
    audio.addEventListener("pause", function () { btn.innerHTML = ICON_PLAY; btn.setAttribute("aria-label", "Play the story"); });
    audio.addEventListener("ended", function () { audio.currentTime = 0; paint(); });
    audio.addEventListener("timeupdate", paint);
    audio.addEventListener("error", function () { box.classList.add("none"); });
    bar.addEventListener("click", function (e) {
      var d = audio.duration && isFinite(audio.duration) ? audio.duration : total; if (!d) return;
      var r = bar.getBoundingClientRect(); audio.currentTime = d * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); paint();
    });
    speed.addEventListener("click", function () { ri = (ri + 1) % rates.length; audio.playbackRate = rates[ri]; speed.textContent = rates[ri] + "x"; });
    paint();
  });

  // ---- the quiz: three questions, answers kept on this device
  $$(".quiz").forEach(function (quiz) {
    var key = quiz.getAttribute("data-key"), store = "kickademy.quiz.1";
    var saved = {}; try { saved = JSON.parse(localStorage.getItem(store) || "{}"); } catch (e) {}
    var sets = $$("fieldset", quiz), got = 0, done = 0, out = $(".score", quiz);
    sets.forEach(function (fs) {
      var right = Number(fs.getAttribute("data-a"));
      $$("button.opt", fs).forEach(function (b, i) {
        b.addEventListener("click", function () {
          $$("button.opt", fs).forEach(function (x, j) { x.disabled = true; if (j === right) x.classList.add("right"); });
          if (i === right) got++; else b.classList.add("wrong");
          done++;
          if (done === sets.length) {
            out.textContent = got === sets.length ? "Perfect! " + got + " out of " + got + "." : "You got " + got + " out of " + sets.length + ". Listen again and try once more!";
            saved[key] = Math.max(saved[key] || 0, got);
            try { localStorage.setItem(store, JSON.stringify(saved)); } catch (e) {}
            post({ type: "news-quiz", key: key, score: got, of: sets.length });
          }
        });
      });
    });
    if (saved[key]) out.textContent = "Your best: " + saved[key] + " out of " + sets.length + ".";
  });

  // ---- filters on the player list
  var chips = $("[data-filter]");
  if (chips) {
    var cards = $$("[data-kind]");
    $$("button", chips).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var f = b.getAttribute("data-f");
        cards.forEach(function (c) { c.hidden = !(f === "all" || c.getAttribute("data-kind") === f || c.getAttribute("data-pos") === f); });
      });
    });
  }
  // ---- search in a winners table
  $$("input.find").forEach(function (inp) {
    var rows = $$("tbody tr, .wcard", document.getElementById(inp.getAttribute("data-table")));
    inp.addEventListener("input", function () {
      var q = inp.value.trim().toLowerCase();
      rows.forEach(function (r) { r.hidden = q && r.textContent.toLowerCase().indexOf(q) < 0; });
    });
  });
})();
