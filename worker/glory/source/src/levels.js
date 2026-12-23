export const regions=['Backyard','School Team','Local Club','City League','Canadian Cup','World Championship'];
export const finals=[3,8,15,25,35,50];
export const bosses={8:'Bear',15:'Fox',25:'Ice Guardian',35:'Thunder Keeper',50:'The Legend'};
export const titles=`First Goal|Pick a Side|Backyard Hero|Meet the Keeper|The Open Side|Cross the Goal|Hit the Target|Bear at the Gate|One in the Way|Find the Gap|Around the Red|Curl School|Far Post|Break Away|Last Chance|Double Trouble|Through the City|Short Run-Up|Park Derby|Under the Lights|Left Lane|Late Equalizer|Bend It Back|Semifinal Night|The Wall|The Qualifier|Pacific Kick|Rocky Mountain Rise|Prairie Derby|Lakeside Lights|Toronto Roar|Montreal Magic|Atlantic Cross|The Captain|Canada Cup Final|A World Awaits|Four in Line|The Long Way|Touchline Twist|Counterattack|Extra Time|Thunder Alley|The Comeback|High Stakes|Stadium Lights|Quarterfinal|Beyond the Wall|Semifinal|Match Point|Become a Legend`.split('|');
export const tips=['Aim for open grass inside the post.','Draw a gentle curve around the wall.','Try a fast swipe toward the far side.','Watch the keeper. Find the bigger gap.','A longer swipe lifts the ball.','Bend your swipe, then finish straight.'];
export const special={1:'Your first kick! Swipe up from the ball.',2:'Pick a corner. Lean your swipe left or right.',3:'The school scout is watching. Show your aim!',4:'A keeper! Aim away from the gloves.',7:'Hit the gold ring for a bonus.',8:'Bear guards the middle. Go wide!',9:'One defender. Curl around the outside.',15:'Down by one. Beat Fox to save the match!',16:'Two defenders. Pick the open side.',25:'Beat the Ice Guardian to win the city title.',26:'Three in the wall. Look for daylight.',35:'Tied at full time. Win the Canadian Cup!',36:'Four defenders. Bend it around them.',50:'One winning goal to lift the world trophy!'};
export const LEVEL_COUNT=50;
export const STAGES=[{sky:'day'},{sky:'sunset'},{sky:'night'}];
export const groups=['U8','U10','U12','U14'];
export function level(i,age='U12',ranked=false,miss=0){
 const n=i+1,r=finals.findIndex(x=>n<=x), boss=bosses[n], aid=ranked?0:Math.max(0,2-groups.indexOf(age))+Math.min(2,miss);
 // from three in the wall on, the wall is what gets harder: the keeper only grows a little more
 const raw=(i-3)/49,t=Math.max(0,Math.min(1,(raw>.42?.42+(raw-.42)*.3:raw)+(boss?.12:0)-aid*.085));
 const angle=(i<3?[0,-5,7][i]:n===50?0:((i*7)%13-6)*(1.4+r*.84))*Math.PI/180;
 const dist=i<3?14+i:17.5+(r-1)*1.55+((i*3)%5)*.66;
 const ball=[Math.sin(angle)*dist,.11,Math.max(i<3?13:17.2,Math.cos(angle)*dist)];
 const color=[0xef3754,0x8e44f8,0xff7426,0xe62641,0x00a28e,0x322784][i%6];
 return {index:i,n,r,boss,aid,title:titles[i],tip:special[n]||tips[i%6],stage:[0,0,1,i%3,1,2][r],ball,empty:i<3,wallCount:Math.max(0,r-1),wallDist:9.15+(i%3-1)*.46,wallSide:Math.sign(ball[0])||1,
 keeper:{react:.34-.12*t,reach:.45+.33*t,read:.30+.5*t,track:.4+.4*t,quick:.58+.25*t,early:.24+.11*t},
 kit:{shirt:color,socks:color,shorts:0xffffff},kicks:3,guide:i<8||aid>0?'full':i<25?'short':'none'};
}
export const week=()=>Math.floor((Date.now()-345600000)/604800000);
export const weekly=(w,k)=>[8,15,25][k]+((w*5+k*3)%[7,10,10][k]);

