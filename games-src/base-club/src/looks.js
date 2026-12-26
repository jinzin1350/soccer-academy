// Who plays. Invented people, invented teams.
const S=['#eab497','#d69c7c','#bb8060','#9c6344','#7a4a34','#583425'];
export const TEAMS={me:['#f5efe2','#c8202f','#1c2b4a'],Robins:['#e9edf2','#1f5fb0','#1f5fb0'],Badgers:['#e8e6df','#2b2b2b','#2b2b2b'],Geese:['#eef2ea','#1d6b45','#1d6b45'],Beavers:['#efe5d4','#7a4a22','#7a4a22'],Comets:['#ece9f4','#5b32a3','#5b32a3'],Otters:['#e6f1f3','#0d7f91','#0d7f91'],Moose:['#f0eadc','#8a5a12','#5a3a08'],Falcons:['#eceff3','#18305c','#18305c'],Wolves:['#e4e6ea','#4c5a6b','#33404f'],Rockets:['#f4ede6','#e0651a','#a6430a']};
// a: shirt and trousers, b: cap, sleeves and shoes, ink: the number
export const kit=(team,home=true)=>{const [a,b,ink]=TEAMS[team]||TEAMS.me;return {a,b,ink,outline:'#ffffff',shorts:a,boots:b,socks:b,sole:'#f4f4f4',capInk:'#ffffff',hat:'cap',brim:team==='me'||!TEAMS[team]?'#1c2b4a':b}};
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
export const look=(who,team='me',home=true,o={})=>({...KIDS[who],...kit(team,home),style:'plain',...o});
export const NAMES=Object.keys(KIDS).filter(n=>n!=='You'&&n!=='Coach');
