import fs from 'fs'; import {createRequire} from 'module'; const rq=createRequire('/home/claude/city/'); const {MeshoptEncoder:E}=rq('meshoptimizer'); await E.ready;
const ZN=process.argv[2],W='/home/claude/world/',R=JSON.parse(fs.readFileSync(W+'out/raw.json')),B=fs.readFileSync(W+'out/raw.bin'),S=24,out=[];let o=0,vt=0;
for(const m of R.m){ let V=new Uint8Array(B.buffer.slice(B.byteOffset+m.o,B.byteOffset+m.o+m.n*S)),F=new Uint32Array(B.buffer.slice(B.byteOffset+m.o+m.n*S,B.byteOffset+m.o+m.n*S+m.t*12));
 // same corners once
 const map=new Map,rm=new Uint32Array(m.n),keep=[];const b=Buffer.from(V.buffer);for(let i=0;i<m.n;i++){const k=b.toString('latin1',i*S,i*S+S);let q=map.get(k);if(q===undefined){q=keep.length;map.set(k,q);keep.push(i)}rm[i]=q}for(let i=0;i<F.length;i++)F[i]=rm[F[i]];
 const [re,n]=E.reorderMesh(F,true,true),V2=new Uint8Array(n*S);keep.forEach((s,i)=>{const d=re[i];if(d!==0xffffffff)V2.set(V.subarray(s*S,s*S+S),d*S)});
 const ev=E.encodeVertexBuffer(V2,n,S),ei=E.encodeIndexBuffer(new Uint8Array(F.buffer),F.length,4);out.push(ev,ei);m.n=n;m.i3=F.length;delete m.t;m.o=o;m.vl=ev.length;m.il=ei.length;o+=ev.length+ei.length;vt+=n }
const J=Buffer.from(JSON.stringify(R)),h=Buffer.alloc(4);const pad=Buffer.alloc((4-J.length%4)%4,32);h.writeUInt32LE(J.length+pad.length);fs.writeFileSync(W+`public/${ZN}.bin`,Buffer.concat([h,J,pad,...out]));console.log('verts',vt,'MB',(o+J.length)/1e6);
