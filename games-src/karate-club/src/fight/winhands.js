// one fist to the sky, the other one at the hip
import * as M from '../moves.js'; const F=M.F,{sin}=Math,Q=M.defaultPose();
export function fist(P,w,t){ const h=F.HR;for(let i=0;i<15;i++)Q[h+i]=P[h+i];M.putHand(Q,h,-1,[-.23,1.66+sin(t*2.6)*.008,.10,0,.05,1,0,1,.05,.12,1],P[F.px],P[F.pz]);for(let i=0;i<15;i++)P[h+i]=M.mix(P[h+i],Q[h+i],w);P[h]=1;P[F.croll]-=.05*w;P[F.hpitch]-=.18*w;P[F.cpitch]-=.06*w;return P }
