const {min,max,random}=Math; export const clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[random()*a.length|0],ss=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
export const CALL={heels:'HEELS DOWN',knees:'KNEES OUT',lean:'CHEST UP',back:'LONG BACK'};
