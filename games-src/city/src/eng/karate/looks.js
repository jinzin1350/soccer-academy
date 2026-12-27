// Who trains here. Invented people, invented clubs. Everyone wears a gi; red (aka) or blue (ao) only on the match mat.
const S=['#eab497','#d69c7c','#bb8060','#9c6344','#7a4a34','#583425'];
export const SKIN=S;
export const BELTS={white:'#f4f4f0',yellow:'#f4c728',orange:'#ee7a1c',green:'#1f8a4c',blue:'#1f55b8',purple:'#6a3aa2',brown:'#6b4023',black:'#17181b',red:'#d3202c',ao:'#1d5fd0'};
const P=(name,kind,skin,hair,hairColor,face,o={})=>({name,kind,skin:S[skin],hair,hairColor,face,headS:1.06,...o});
export const KIDS={
 You:P('You','M',2,'spikes','#15100e',{jaw:.2,eye:.5,chin:-.2,tip:.4},{band:'#c4f03c',wrap:'#1b1c20',iris:'#5a3517'}),
 Maya:P('Maya','F',4,'knot','#120c0a',{eye:.6,lips:.7,nose:.5,cheek:.3},{band:'#f4f4f0',wrap:1,iris:'#3d2412'}),
 Leo:P('Leo','M',1,'parted','#5b3317',{eye:.4,jaw:-.5,chin:-.4},{iris:'#3f7a3a'}),
 Aisha:P('Aisha','F',3,'long','#17100d',{eye:.7,nose:-.2,lips:.4},{iris:'#5a3517'}),
 Noah:P('Noah','M',0,'long','#c08a42',{jaw:.3,chin:.4,nose:-.3},{band:'#17181b',iris:'#2f6fa8'}),
 Zoe:P('Zoe','F',0,'buns','#a63a17',{eye:.6,nose:-.4,tip:.8,cheek:.5},{wrap:'#17181b',iris:'#3f8a4a'}),
 Jay:P('Jay','M',5,'buzz','#0e0a09',{nose:.8,lips:.8,jaw:.4,eye:.3},{wrap:1,iris:'#2e1b10'}),
 Mei:P('Mei','F',1,'knot','#0f0c0c',{wide:.4,nose:-.3,eye:.2,chin:-.4},{wrap:1,iris:'#2e1b10'}),
 Sam:P('Sam','M',2,'knot','#1c120d',{wide:.3,jaw:-.2,nose:.3},{iris:'#5a3517',wrap:1}),
 Kai:P('Kai','M',3,'long','#120d0b',{jaw:.7,nose:.6,lips:.4,wide:.4},{beard:1,iris:'#3d2412'}),
 Tia:P('Tia','F',2,'parted','#1a100c',{eye:.5,jaw:.3,lips:.3},{band:'#1d5fd0',wrap:1,iris:'#6b4a1e'}),
 Max:P('Max','M',0,'spikes','#e07a1c',{jaw:-.4,eye:.6,tip:.9,chin:-.3},{wrap:1,iris:'#2f8fb0'}),
 Sensei:P('Sensei','M',1,'knot','#c9ccd2',{jaw:.3,chin:.3},{beard:1,belt:'black',scale:1.03,iris:'#3c4650'})};
export const look=(who,belt='white',o={})=>{const k=KIDS[who];return {a:'#f7f7f4',b:'#1d1e22',shorts:'#f4f4f1',boots:'#d3202c',tip:(k.belt||belt)==='black',...k,socks:BELTS[k.belt||belt]||belt,...o}};
export const side=(who,s,o={})=>look(who,s==='red'?'red':'ao',{boots:s==='red'?'#d3202c':'#1d5fd0',mitts:1,guards:1,tip:0,...o});
export const NAMES=Object.keys(KIDS).filter(n=>n!=='You'&&n!=='Sensei');
