// Music, the crowd and the voices come from the shared sound engine; kicks, posts and gloves are made here.
import * as V from '../../shared/sound.js';
V.theme('twelveyards');
let ctx, master, noiseBuf, on=true, volume=.55, level=.5;
const mix=()=>V.tune(level*volume/.55);
export function musicLevel(scene){ level=({menu:.5,match:.3,shot:.13,result:.42})[scene]; mix() }
export function setMusic(percent){ volume=Math.max(0,Math.min(1,percent/100)); mix(); V.tuneOn(volume>0) }
function ensure() {
  if (!on || document.hidden) return null;
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.86; master.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  // pink-ish noise
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526;
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2;
  }
  V.attach(ctx,master);V.people('crowd',.16,{loop:true,out:master});
  return ctx;
}

export function unlock() {
  const c=ensure();
  if(!c)return;
  if(c.state!=='running')c.resume().catch(()=>{});
}
export function setSound(v){
  on=v;V.soundOn(v);V.tuneOn(v&&volume>0);
  if(master)master.gain.setTargetAtTime(on ? .86 : 0,ctx.currentTime,.02);
}
export function pageAudio(){
  if(!ctx)return;
  if(document.hidden){V.rest(true);ctx.suspend().catch(()=>{})}
  else{V.rest(false);if(on)unlock()}
}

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

export const sfx = {
  kick(power=1){
    tone(144,.21,{gain:.57*power,to:48});
    noise(.085,{f:1250,q:.68,gain:.33*power});
    noise(.15,{type:'lowpass',f:750,gain:.42*power});
  },
  net(){
    noise(.36,{f:1650,q:.68,gain:.22,f2:590});
    noise(.21,{type:'lowpass',f:420,gain:.27});
  },
  post(){
    for(const [f,g] of [[518,.14],[1048,.045],[1720,.018]])tone(f,.52,{gain:g});
    noise(.08,{f:1430,gain:.14});
  },
  bounce(power=.5){tone(125,.14,{gain:.28*power,to:65})},
  glove(){
    noise(.14,{f:870,q:.85,gain:.58});
    tone(180,.155,{gain:.39,to:78});
    noise(.105,{f:1420,gain:.21,at:.022});
  },
  goal(){V.people('roar',.8,{out:master});noise(.48,{type:'lowpass',f:570,gain:.16,attack:.052})},
  ooh(){V.people('ooh',.5,{out:master});noise(.28,{f:480,q:1,gain:.13,attack:.033,f2:295})},
  tension(){musicLevel('shot')},
  click(){tone(320,.085,{gain:.064,to:190})},
  fanfare(){
    [233.08,293.66,349.23,466.16].forEach((f,i)=>tone(f,.62,{gain:.113,at:i*.133,attack:.018}));
  }
};
