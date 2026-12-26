import json,re
import body as B, numpy as np
v,o,lo,sc=B.build(B.MAN); n=lambda q:q/np.linalg.norm(q); R={}
for s,S in(('L',1),('R',-1)):
    wr,i,k,m=[B.J(v,x) for x in(f'wrist.{s}____head',f'finger2-1.{s}____head',f'finger5-1.{s}____head',f'finger3-1.{s}____head')]
    up=n(o['fore1'+s]-o['arm1'+s]); fo=n(o['hand'+s]-o['fore1'+s]); d=n(m-wr); t=i-k; p=n(np.cross(d,t)*S); b=fo-up; b=b-up*(b@up)
    print(s,'up',up.round(2),'fore',fo.round(2),'bend deg',np.degrees(np.arccos(up@fo)).round(1),'dir',n(b).round(2),'hand',d.round(2),'palm',p.round(2)); R[s]=dict(up=up.round(4).tolist(),fore=fo.round(4).tolist(),bend=n(b).round(4).tolist(),hand=d.round(4).tolist(),palm=p.round(4).tolist())
json.dump(R,open('../src/rest.json','w'))
