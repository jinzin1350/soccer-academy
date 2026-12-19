import * as THREE from "three";

// A boot in ankle coordinates. Stud tips define y = -0.070 m.
// Each station gives longitudinal distance, half-width, upper and outsole heights.
const sections = [
  [-.075,.027,.023,-.049],[-.048,.052,.072,-.057],
  [.007,.057,.074,-.058],[.074,.061,.048,-.057],
  [.125,.060,.018,-.056],[.170,.050,-.001,-.049],[.197,.023,-.019,-.037]
];
export const SOLE = .070;
export function makeBoot(color, material) {
  const pos=[],rgb=[], gold=new THREE.Color(color), base=new THREE.Color(0x182642);
  function tri(a,b,c,col){
    pos.push(...a,...b,...c);
    for(let i=0;i<3;i++) rgb.push(col.r,col.g,col.b);
  }
  let prev;
  sections.forEach(([z,w,h,l],i)=>{
    const ring=[[-w*.8,l,z],[w*.8,l,z],[w,l+.018,z],[w*.93,h*.65+l*.35,z],
      [w*.50,h,z],[-w*.50,h,z],[-w*.93,h*.65+l*.35,z],[-w,l+.018,z]];
    if(prev)for(let j=0;j<8;j++){
      const k=(j+1)%8, col=j===0||j===1||j===7?base:gold;
      tri(prev[j],prev[k],ring[k],col);tri(prev[j],ring[k],ring[j],col)
    }
    if(!i||i===sections.length-1)for(let j=1;j<7;j++)
      i?tri(ring[0],ring[j],ring[j+1],gold):tri(ring[0],ring[j+1],ring[j],gold);
    prev=ring
  });
  for(const z of [-.038,.065,.124])for(const x of [-.03,.03]){
    const a=[x-.012,-SOLE,z-.012],b=[x+.012,-SOLE,z-.012],c=[x+.012,-SOLE,z+.012],d=[x-.012,-SOLE,z+.012];
    const pts=[a,b,c,d];tri(a,b,c,base);tri(a,c,d,base);
    for(let i=0;i<4;i++){
      const u=pts[i],v=pts[(i+1)%4],up=[u[0],-.045,u[2]],vp=[v[0],-.045,v[2]];
      tri(u,up,v,base);tri(up,vp,v,base)
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const mesh=new THREE.Mesh(g,material);mesh.castShadow=true;
  mesh.position.y=-.40;mesh.name='Boot';return mesh
}

// Solve against the rendered upper, including toe taper and the turn of the ankle.
export function atContact(boot,orientation,side,height,forward,ball,radius){
  const raw=boot.geometry.attributes.position, v=[], origin=side.clone();origin.y=height;
  for(let i=0;i<raw.count;i++)v.push(new THREE.Vector3().fromBufferAttribute(raw,i).applyQuaternion(orientation));
  const centre=new THREE.Vector3(),q=new THREE.Vector3(),triangle=new THREE.Triangle();
  function distance(z){
    centre.copy(ball).sub(origin).addScaledVector(forward,-z);
    let best=Infinity;
    for(let i=0;i<v.length;i+=3){
      triangle.set(v[i],v[i+1],v[i+2]).closestPointToPoint(centre,q);
      best=Math.min(best,centre.distanceToSquared(q))
    }
    return Math.sqrt(best)
  }
  let lo=-.50,hi=lo+.01;
  while(hi<.25 && distance(hi)>radius){lo=hi;hi+=.01}
  if(hi>=.25)throw Error('Boot does not reach ball');
  for(let i=0;i<22;i++){
    const z=(lo+hi)/2;if(distance(z)>radius)lo=z;else hi=z
  }
  return lo
}
