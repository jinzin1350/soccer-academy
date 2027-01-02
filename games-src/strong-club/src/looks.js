// Who plays. Invented people, invented teams.
const S=['#eab497','#d69c7c','#bb8060','#9c6344','#7a4a34','#583425'];
export const TEAMS={me:['#ff6b1a','#12234a','#ffffff'],Owls:['#5a3fa0','#ffd23f','#ffffff'],Foxes:['#c8402a','#ffe2b8','#ffffff'],Bears:['#6b4a2f','#ffcf7a','#ffffff'],Wolves:['#4a5a70','#d9e4f0','#ffffff'],Eagles:['#0f6a4a','#ffffff','#ffffff'],Sharks:['#0a7f9c','#ffffff','#ffffff'],Lynx:['#d99a00','#1b1b2a','#1b1b2a'],Bulls:['#8c1024','#ffffff','#ffffff'],Ravens:['#1b1b2a','#ff6b1a','#ff6b1a'],Storm:['#101a3a','#4ad4ff','#ffffff']};
export const kit=(team,home=true)=>{const [a,b,ink]=TEAMS[team]||TEAMS.me;return home?{a,b,ink,shorts:a,boots:a,socks:'#ffffff'}:{a:'#f6f8fb',b:a,ink:a,shorts:'#f6f8fb',boots:a,socks:'#ffffff'}};
const P=(name,kind,skin,hair,hairColor,face,o={})=>({name,kind,skin:S[skin],hair,hairColor,face,headS:1.06,...o});
export const KIDS={
 You:P('You','M',2,'spikes','#15100e',{jaw:.2,eye:.5,chin:-.2,tip:.4},{band:'#ffffff',iris:'#5a3517',number:7}),
 Maya:P('Maya','F',4,'knot','#120c0a',{eye:.6,lips:.7,nose:.5,cheek:.3},{band:'#ffffff',iris:'#3d2412',number:10}),
 Leo:P('Leo','M',1,'parted','#5b3317',{eye:.4,jaw:-.5,chin:-.4},{iris:'#3f7a3a',number:4}),
 Aisha:P('Aisha','F',3,'long','#17100d',{eye:.7,nose:-.2,lips:.4},{iris:'#5a3517',number:12}),
 Noah:P('Noah','M',0,'long','#c08a42',{jaw:.3,chin:.4,nose:-.3},{band:'#12234a',iris:'#2f6fa8',number:8}),
 Zoe:P('Zoe','F',0,'buns','#a63a17',{eye:.6,nose:-.4,tip:.8,cheek:.5},{iris:'#3f8a4a',number:3}),
 Jay:P('Jay','M',5,'buzz','#0e0a09',{nose:.8,lips:.8,jaw:.4,eye:.3},{iris:'#2e1b10',number:21}),
 Mei:P('Mei','F',1,'knot','#0f0c0c',{wide:.4,nose:-.3,eye:.2,chin:-.4},{iris:'#2e1b10',number:9}),
 Sam:P('Sam','M',2,'knot','#1c120d',{wide:.3,jaw:-.2,nose:.3},{iris:'#5a3517',number:15}),
 Kai:P('Kai','M',3,'long','#120d0b',{jaw:.7,nose:.6,lips:.4,wide:.4},{beard:1,iris:'#3d2412',number:6}),
 Tia:P('Tia','F',2,'parted','#1a100c',{eye:.5,jaw:.3,lips:.3},{band:'#ffffff',iris:'#6b4a1e',number:11}),
 Max:P('Max','M',0,'spikes','#e07a1c',{jaw:-.4,eye:.6,tip:.9,chin:-.3},{iris:'#2f8fb0',number:5}),
 Coach:P('Coach','M',1,'parted','#c9ccd2',{jaw:.3,chin:.3},{beard:1,scale:1.04,iris:'#3c4650',number:0})};
export const look=(who,team='me',home=true,o={})=>({...KIDS[who],...kit(team,home),style:'plain',tee:who!=='Coach'&&(team==='me'||'LeoZoeJayMeiTia'.includes(who)),...(KIDS[who].band?{band:team==='me'?'#12234a':'#ffffff'}:{}),...o});
export const NAMES=Object.keys(KIDS).filter(n=>n!=='You'&&n!=='Coach');
