// Who plays. Invented people, invented teams.
const S=['#eab497','#d69c7c','#bb8060','#9c6344','#7a4a34','#583425'];
// jersey, second colour, thin stripe, pants, helmet
export const TEAMS={me:['#2442b0','#ffffff','#e0202e','#1d348f','#ffffff'],Icebergs:['#eef4f9','#1668b8','#0c2f5c','#0c2f5c','#1668b8'],Pikes:['#1f7a4a','#f3e6b8','#f3e6b8','#0f3a26','#f3f5f7'],Beavers:['#7a4a22','#ffd38a','#ffffff','#2b1a0d','#2b1a0d'],Owls:['#5b3aa6','#ffffff','#ffcf3a','#231347','#ffffff'],Moose:['#c8202f','#ffb428','#ffffff','#2b0a10','#ffb428'],Loons:['#20242c','#e9eef3','#e2323e','#20242c','#e9eef3'],Seals:['#8fb6cc','#1d3344','#ffffff','#1d3344','#1d3344'],Blades:['#f07818','#20242c','#ffffff','#20242c','#20242c'],Polars:['#f4f6f8','#d0142c','#20242c','#20242c','#f4f6f8'],Comets:['#f2c230','#17325f','#ffffff','#17325f','#17325f']};
export const kit=(team,home=true)=>{const [a,b,c,sh,he]=TEAMS[team]||TEAMS.me;const dk=/^#(f2|f4|ee|8f)/i.test(a);return {a,b,band:c,ink:dk?'#1b2030':'#ffffff',outline:dk?'rgba(255,255,255,.85)':'rgba(0,0,0,.55)',shorts:sh,boots:'#17191e',socks:a,sole:'#ffffff',gloves:sh,helmet:he,hat:'helmet',capInk:'#ffffff'}};
const P=(name,kind,skin,hair,hairColor,face,o={})=>({name,kind,skin:S[skin],hair,hairColor,face,headS:1.06,...o});
export const KIDS={
 You:P('You','M',2,'spikes','#15100e',{jaw:.2,eye:.5,chin:-.2,tip:.4},{iris:'#5a3517',number:7}),
 Maya:P('Maya','F',4,'knot','#120c0a',{eye:.6,lips:.7,nose:.5,cheek:.3},{iris:'#3d2412',number:10}),
 Leo:P('Leo','M',1,'parted','#5b3317',{eye:.4,jaw:-.5,chin:-.4},{iris:'#3f7a3a',number:4}),
 Aisha:P('Aisha','F',3,'long','#17100d',{eye:.7,nose:-.2,lips:.4},{iris:'#5a3517',number:12}),
 Noah:P('Noah','M',0,'long','#c08a42',{jaw:.3,chin:.4,nose:-.3},{iris:'#2f6fa8',number:8}),
 Zoe:P('Zoe','F',0,'buns','#a63a17',{eye:.6,nose:-.4,tip:.8,cheek:.5},{iris:'#3f8a4a',number:3}),
 Jay:P('Jay','M',5,'buzz','#0e0a09',{nose:.8,lips:.8,jaw:.4,eye:.3},{iris:'#2e1b10',number:21}),
 Mei:P('Mei','F',1,'knot','#0f0c0c',{wide:.4,nose:-.3,eye:.2,chin:-.4},{iris:'#2e1b10',number:9}),
 Sam:P('Sam','M',2,'knot','#1c120d',{wide:.3,jaw:-.2,nose:.3},{iris:'#5a3517',number:15}),
 Kai:P('Kai','M',3,'long','#120d0b',{jaw:.7,nose:.6,lips:.4,wide:.4},{beard:1,iris:'#3d2412',number:6}),
 Tia:P('Tia','F',2,'parted','#1a100c',{eye:.5,jaw:.3,lips:.3},{iris:'#6b4a1e',number:11}),
 Max:P('Max','M',0,'spikes','#e07a1c',{jaw:-.4,eye:.6,tip:.9,chin:-.3},{iris:'#2f8fb0',number:5}),
 Coach:P('Coach','M',1,'parted','#c9ccd2',{jaw:.3,chin:.3},{beard:1,visor:0,scale:1.04,iris:'#3c4650',number:0})};
export const look=(who,team='me',home=true,o={})=>({...KIDS[who],...kit(team,home),style:'plain',...(team==='me'||!TEAMS[team]?{gloves:'#c8202f',socks:'#f4f4f2'}:{}),...o});
export const NAMES=Object.keys(KIDS).filter(n=>n!=='You'&&n!=='Coach');
