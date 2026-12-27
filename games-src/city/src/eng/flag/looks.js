// Who plays. Invented people, invented teams.
const S=['#eab497','#d69c7c','#bb8060','#9c6344','#7a4a34','#583425'];
// shirt, second colour, shorts, flags
export const TEAMS={me:['#7a48c8','#ffffff','#16161c','#ffc629'],Hawks:['#d9382c','#ffffff','#3a1512','#38c4ff'],Lynx:['#f3f5f7','#0f7f8f','#0b4c57','#ff7a1a'],Bears:['#1d6b45','#f2e6c8','#0f3a26','#ff5a4a'],Comets:['#ff8a1f','#1d2b52','#1d2b52','#5be0ff'],Orcas:['#17325f','#9fd8ff','#0e1f3d','#ffd23f'],Foxes:['#e4572e','#fff2dc','#5a2413','#6be36b'],Wolves:['#59636f','#e9eef3','#2b323a','#ff4f8b'],Otters:['#7a4a22','#ffe0a8','#3d2410','#48d0c0'],Storm:['#0f97a8','#ffffff','#083f49','#ff4a4a'],Thunder:['#f2c230','#2b2b2b','#2b2b2b','#c43bff']};
export const kit=(team,home=true)=>{const [a,b,sh,fl]=TEAMS[team]||TEAMS.me;const dk=/^#(f3|ff|f2)/i.test(a);return {a,b,ink:dk?'#1b2030':'#ffffff',outline:dk?'rgba(255,255,255,.85)':'rgba(0,0,0,.55)',shorts:sh,boots:'#f4f5f8',socks:b,sole:'#ffffff',capInk:'#ffffff',mittC:fl,flagC:fl}};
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
 Coach:P('Coach','M',1,'parted','#c9ccd2',{jaw:.3,chin:.3},{beard:1,scale:1.04,iris:'#3c4650',number:0})};
export const look=(who,team='me',home=true,o={})=>({...KIDS[who],...kit(team,home),style:'yoke',...(team==='me'||!TEAMS[team]?{boots:'#1b1b21',sole:'#7a48c8'}:{}),...o});
export const NAMES=Object.keys(KIDS).filter(n=>n!=='You'&&n!=='Coach');
