import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {soundtrack,unlock,musicLevel,setMusic,setSound,sfx,pageAudio} from '../src/audio.js';
const track=readFileSync(new URL('../src/golden-hour.mp3',import.meta.url));
const sources=[],gains=[];
const param=()=>({value:0,setValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},cancelScheduledValues(){},exponentialRampToValueAtTime(v){this.value=v}});
const node=()=>({connect(){},start(){this.playing=true},stop(){}});
let context,decodes=0;
globalThis.document={hidden:false};
globalThis.window={AudioContext:class{
 constructor(){context=this;this.state='suspended';this.currentTime=0;this.sampleRate=44100}
 createGain(){let g={...node(),gain:param()};gains.push(g);return g}
 createBuffer(){return {getChannelData(){return new Float32Array(88200)}}}
 createBufferSource(){const s=node();sources.push(s);return s}
 createOscillator(){return {...node(),frequency:param()}}
 createBiquadFilter(){return {...node(),frequency:param(),Q:param()}}
 async resume(){this.state='running'}
 async suspend(){this.state='suspended'}
 async decodeAudioData(data){assert.deepEqual(Buffer.from(data),track);decodes++;return {duration:57.6}}
}};
soundtrack(track.toString('base64'));
setMusic(55);
assert.equal(context,undefined);
unlock();unlock();
await Promise.resolve();
assert.equal(decodes,1);
assert.equal(sources.length,1);
assert(sources[0].loop && sources[0].playing && sources[0].loopEnd===57.6);
const master=gains[0].gain, music=gains[1].gain, menu=music.value;
assert(menu>0);
musicLevel('match');
const match=music.value;
sfx.tension();
assert(menu>match && match>music.value && music.value>0);
sfx.kick();sfx.glove();sfx.net();sfx.post();sfx.ooh();sfx.goal();sfx.fanfare();
musicLevel('result');assert(music.value>match);
setMusic(0);assert.equal(music.value,0);assert(master.value>0);
setMusic(55);musicLevel('menu');assert.equal(music.value,menu);
setSound(false);assert.equal(master.value,0);
document.hidden=true;pageAudio();assert.equal(context.state,'suspended');
document.hidden=false;pageAudio();assert.equal(context.state,'suspended');
setSound(true);unlock();assert.equal(context.state,'running');
document.hidden=true;pageAudio();assert.equal(context.state,'suspended');
document.hidden=false;pageAudio();assert.equal(context.state,'running');
assert.equal(decodes,1);
console.log('PASS music loop, volume, shot ducking, effects, mute and background pause (mock Web Audio)');
