// All sounds are made on the fly with Web Audio, so the game has no sound files to load.
import * as V from '../../shared/sound.js';
V.theme('glory'); V.tune(.4);
let ctx = null, master = null, crowdGain = null, on = true;
let noiseBuf = null;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = on ? 0.9 : 0; master.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  // pink-ish noise
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526;
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2;
  }
  return ctx;
}

export function unlock() {
  const c = ensure();
  if (c && c.state === "suspended") c.resume();
  if (c && !crowdGain) { startCrowd(); V.attach(c, master); V.people('crowd', .16, { loop: true, out: master }); }
}

export function setSound(v) {
  on = v; V.soundOn(v); V.tuneOn(v);
  if (master) master.gain.setTargetAtTime(v ? 0.9 : 0, ctx.currentTime, 0.05);
}
export function soundOn() { return on; }

function noise(dur, { type = "bandpass", f = 1000, q = 1, gain = 0.5, attack = 0.005, release, at = 0, f2 } = {}) {
  if (!ensure()) return;
  const t = ctx.currentTime + at;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + (release ?? dur));
  s.connect(fl); fl.connect(g); g.connect(master);
  s.start(t, Math.random()); s.stop(t + (release ?? dur) + 0.05);
  return g;
}

function tone(freq, dur, { type = "sine", gain = 0.3, at = 0, to, attack = 0.004 } = {}) {
  if (!ensure()) return;
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}

function startCrowd() {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 650; f.Q.value = 0.6;
  const f2 = ctx.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 2400;
  crowdGain = ctx.createGain(); crowdGain.gain.value = 0.07;
  s.connect(f); f.connect(f2); f2.connect(crowdGain); crowdGain.connect(master); s.start();
}

function swell(level, hold, back = 0.07) {
  if (!crowdGain) return;
  const t = ctx.currentTime;
  crowdGain.gain.cancelScheduledValues(t);
  crowdGain.gain.setTargetAtTime(level, t, 0.12);
  crowdGain.gain.setTargetAtTime(back, t + hold, 0.9);
}

export const sfx = {
  intro(region) {
    const notes = [[0,4,7],[4,7,12],[0,7,9,12],[0,3,7,10],[0,5,9,12],[0,7,12,16]];
    notes[region].forEach((n,i)=>tone(262*Math.pow(2,n/12),.23,{type:'triangle',gain:.11,at:i*.115}));
  },
  kick(power = 1) {
    tone(120, 0.16, { type: "sine", gain: 0.9 * power, to: 45 });
    noise(0.06, { type: "highpass", f: 1800, gain: 0.35 * power });
    noise(0.12, { type: "lowpass", f: 600, gain: 0.5 * power });
  },
  whistle() {
    tone(2900, 0.32, { type: "square", gain: 0.05 }); tone(2950, 0.32, { type: "sine", gain: 0.12 });
    tone(2900, 0.12, { type: "sine", gain: 0.12, at: 0.38 });
  },
  net() { noise(0.45, { type: "bandpass", f: 2600, q: 0.7, gain: 0.32, f2: 900 }); noise(0.25, { type: "lowpass", f: 300, gain: 0.3 }); },
  post() {
    for (const [f, g] of [[640, 0.25], [1530, 0.14], [2470, 0.09], [3920, 0.05]]) tone(f, 1.1, { type: "sine", gain: g });
    noise(0.05, { type: "highpass", f: 3000, gain: 0.3 });
  },
  thud(power = 1) { tone(90, 0.12, { gain: 0.6 * power, to: 50 }); noise(0.1, { type: "lowpass", f: 500, gain: 0.4 * power }); },
  bounce(power = 0.5) { tone(110, 0.08, { gain: 0.35 * power, to: 60 }); },
  glove() { noise(0.09, { type: "bandpass", f: 900, q: 1.2, gain: 0.6 }); tone(160, 0.1, { gain: 0.4, to: 80 }); },
  board() { noise(0.18, { type: "bandpass", f: 400, q: 2, gain: 0.5 }); tone(85, 0.25, { gain: 0.4 }); },
  goal() { V.people('roar', .9, { out: master }); swell(0.4, 2.6); noise(2.8, { type: "bandpass", f: 900, q: 0.5, gain: 0.35, attack: 0.15, release: 3 }); },
  ooh() {
    V.people('ooh', .5, { out: master }); if (V.heard('ooh')) return;
    swell(0.3, 0.9);
    noise(1.3, { type: "bandpass", f: 420, q: 4, gain: 0.32, attack: 0.12, f2: 300, release: 1.4 });
    noise(1.3, { type: "bandpass", f: 850, q: 5, gain: 0.18, attack: 0.12, f2: 600, release: 1.4 });
  },
  tension() { swell(0.13, 1.5); },
  star(i) { tone(660 * Math.pow(1.26, i), 0.35, { type: "triangle", gain: 0.22, at: 0 }); tone(1320 * Math.pow(1.26, i), 0.25, { type: "sine", gain: 0.08 }); },
  click() { tone(880, 0.06, { type: "triangle", gain: 0.12 }); },
  fanfare() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, { type: "triangle", gain: 0.18, at: i * 0.11 })); },
};

document.addEventListener('visibilitychange', () => { if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {}); });
