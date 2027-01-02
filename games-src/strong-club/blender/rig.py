"""The player as a real Blender character: skin, clothes, skeleton with IK legs and arms, hinge knees and elbows with limits,
feet and hands that stay on their controls. Game space is y up, z forward; Blender is z up, -y forward."""
import bpy,json,os,math,numpy as np
from mathutils import Vector,Matrix,Quaternion,Euler
H=os.path.dirname(os.path.abspath(__file__)); META=json.load(open(H+'/player-meta.json')); NAMES=META['names']; BUF=open(H+'/player.bin','rb').read()
b_=lambda p:Vector((p[0],-p[2],p[1])); g_=lambda p:Vector((p[0],p[2],-p[1]))           # game -> Blender and back
C=Matrix(((1,0,0),(0,0,-1),(0,1,0)))                                                       # the same for turns
PARENT={'spine':'hips','chest':'spine','neck':'chest','head':'neck'}
for s in 'LR':
    PARENT.update({'clav'+s:'chest','arm'+s:'clav'+s,'fore'+s:'arm'+s,'fore2'+s:'fore'+s,'hand'+s:'fore'+s,'thigh'+s:'hips','shin'+s:'thigh'+s,'foot'+s:'shin'+s,'toe'+s:'foot'+s})
    for f in('index','middle','ring','pinky','thumb'): PARENT.update({f+'1'+s:'hand'+s,f+'2'+s:f+'1'+s,f+'3'+s:f+'2'+s})
TAIL={'hips':'spine','spine':'chest','chest':'neck','neck':'head'}
for s in 'LR':
    TAIL.update({'clav'+s:'arm'+s,'arm'+s:'fore'+s,'fore'+s:'hand'+s,'hand'+s:'middle1'+s,'thigh'+s:'shin'+s,'shin'+s:'foot'+s,'foot'+s:'toe'+s})
    for f in('index','middle','ring','pinky','thumb'): TAIL.update({f+'1'+s:f+'2'+s,f+'2'+s:f+'3'+s})
BEND=.35
BONES=[n for n in NAMES if n in PARENT or n=='hips']
def arr(o,n,t): return np.frombuffer(BUF,dtype=t,count=n,offset=o)
class Body:
    def __init__(s,kind='M',meshes=True):
        s.kind=kind; s.R={n:Vector(META['kinds'][kind]['bones'][n]) for n in NAMES}; R=s.R
        sc=bpy.context.scene; A=bpy.data.armatures.new('rig'+kind); s.arm=o=bpy.data.objects.new('rig'+kind,A); sc.collection.objects.link(o)
        bpy.context.view_layer.objects.active=o; bpy.ops.object.mode_set(mode='EDIT')
        for n in BONES:
            e=A.edit_bones.new(n); h=R[n]; e.head=b_(h)
            if n in TAIL: t=R[TAIL[n]]
            elif n=='head': t=h+Vector((0,.16,0))
            elif n[:3]=='toe': t=h+Vector((0,0,.06))
            elif n[:5]=='fore2': t=R['hand'+n[-1]]
            else: p=R[n[:-2]+'2'+n[-1]]; t=h+(h-p)*.8
            e.tail=b_(t); e.use_deform=True
        for n in BONES:
            e=A.edit_bones[n]; 
            if n in PARENT: e.parent=A.edit_bones[PARENT[n]]; e.use_connect=False
            # the hinge axis is the bone's own x: across the body for the legs, across the palm for the arms
            if n[:5] in('thigh','shinL','shinR'): e.align_roll(b_((0,0,1)))
            elif n[:3]=='arm' or n[:4]=='fore' or n[:4]=='hand': e.align_roll(b_((0,0,1)))
            else: e.align_roll(b_((0,0,1)) if abs((e.tail-e.head).normalized().y)<.9 else b_((0,1,0)))
        bpy.ops.object.mode_set(mode='OBJECT'); s.rest={n:A.bones[n].matrix_local.to_3x3() for n in BONES}
        s.P=o.pose.bones
        for p in s.P: p.rotation_mode='QUATERNION'
        s.ctl={}; 
        for S,k in(('L',1),('R',-1)):
            s.empty('foot'+S,R['foot'+S]); s.empty('knee'+S,R['shin'+S]+Vector((0,0,.6))); s.empty('hand'+S,R['hand'+S]); s.empty('elbow'+S,R['fore'+S]+Vector((0,0,-.5))); s.control('foot'+S,R['foot'+S],(0,0,0)); s.control('hand'+S,R['hand'+S],(0,0,0))
            s.ik('shin'+S,'foot'+S,'knee'+S,'thigh'+S,2.62); s.ik('fore'+S,'hand'+S,'elbow'+S,'arm'+S,2.6)
            for b in('foot','hand'):
                c=s.P[b+S].constraints.new('COPY_ROTATION'); c.name='hold'; c.target=s.ctl[b+S]
        if meshes: s.dress()
    def empty(s,n,p):
        e=bpy.data.objects.new(n+'_'+s.kind,None); e.empty_display_size=.05; e.location=b_(p); e.rotation_mode='QUATERNION'; bpy.context.scene.collection.objects.link(e); s.ctl[n]=e
    def ik(s,bone,target,pole,root,top):
        p=s.P[bone]; c=p.constraints.new('IK'); c.name='ik'; c.target=s.ctl[target]; c.pole_target=s.ctl[pole]; c.chain_count=2; c.iterations=200; c.use_stretch=False
        # a knee and an elbow are hinges: one axis, never backwards, never past the end
        p.lock_ik_y=p.lock_ik_z=True
        A=s.arm.data.bones; r,m=A[root],A[bone]; ax=(m.tail_local-r.head_local); pv=s.ctl[pole].location-r.head_local; n=ax.cross(pv); pr=n.cross(r.tail_local-r.head_local)
        p.rotation_quaternion=Quaternion((1,0,0),-.35 if bone[0]=='s' else BEND)   # never start from a dead straight limb
        a=r.x_axis.angle(pr); a=-a if r.x_axis.cross(pr).angle(r.tail_local-r.head_local)<1 else a; c.pole_angle=a
        # settle the pole so that the limb at rest isn't twisted at all
        f=lambda x:(setattr(c,'pole_angle',x),bpy.context.view_layer.update(),s.read()[root][1])[2].angle
        lo=min((math.radians(d) for d in range(-180,180,15)),key=lambda x:min(f(x),2*math.pi-f(x))); st=math.radians(7.5)
        for _ in range(12): lo=min((lo-st,lo,lo+st),key=lambda x:min(f(x),2*math.pi-f(x))); st/=2
        c.pole_angle=lo
    def dress(s):
        k=s.kind; s.obj=[]
        for name,col in((f'skin{k}',(.55,.33,.22)),(f'eyes{k}',(.9,.9,.9)),(f'brows{k}',(.05,.03,.02)),(f'kit{k}',None),(f'hair{k}_'+('parted' if k=='M' else 'knot'),(.06,.03,.02))):
            m=META['meshes'][name]; n=m['n']; v=arr(m['pos'],n*3,np.int16).reshape(-1,3)/20000; f=arr(m['idx'],m['t']*3,np.uint16).reshape(-1,3); si=arr(m['si'],n*4,np.uint8).reshape(-1,4); sw=arr(m['sw'],n*4,np.uint8).reshape(-1,4)/255; za=arr(m['za'],n*2,np.uint8).reshape(-1,2)
            M=bpy.data.meshes.new(name); M.from_pydata([tuple(b_(a)) for a in v],[],f.tolist()); M.shade_smooth(); o=bpy.data.objects.new(name,M); bpy.context.scene.collection.objects.link(o); s.obj.append(o)
            g={}
            for i in range(n):
                for j,w in zip(si[i],sw[i]):
                    if w>0:
                        b=NAMES[j]; 
                        if b not in BONES: b='hips'
                        g.setdefault(b,{}); g[b][i]=g[b].get(i,0)+float(w)
            for b,d in g.items():
                G=o.vertex_groups.new(name=b)
                for i,w in d.items(): G.add([i],w,'REPLACE')
            a=o.modifiers.new('rig','ARMATURE'); a.object=s.arm
            if col: M.materials.append(mat(name,col))
            else:
                cols={1:(.10,.25,.75),2:(.05,.07,.16),3:(.9,.9,.92),4:(.85,.15,.12),5:(.95,.95,.95),6:(.9,.9,.9)}
                for z in range(8): M.materials.append(mat(f'kit{z}',cols.get(z,(.8,.8,.8))))
                zone=za[f[:,0],0]; M.polygons.foreach_set('material_index',np.clip(zone,0,7).astype(np.int32))
    # ---- posing. all in game space; turns are given as (pitch,yaw,roll), like in the games
    def turn(s,e): return (e if isinstance(e,Quaternion) else (Quaternion((0,1,0),e[1])@Quaternion((1,0,0),e[0])@Quaternion((0,0,1),e[2])))
    def world(s,bone,q,pos=None):
        """give a bone this turn away from its rest pose (and place), whatever its parents do"""
        m=(C@s.turn(q).to_matrix()@C.transposed())@s.rest[bone]; M=m.to_4x4(); M.translation=b_(pos) if pos is not None else s.P[bone].matrix.translation; s.P[bone].matrix=M; bpy.context.view_layer.update()
    def control(s,n,pos,q=None):
        e=s.ctl[n]; e.location=b_(pos)
        if q is not None: e.rotation_quaternion=((C@s.turn(q).to_matrix()@C.transposed())@s.rest[n]).to_quaternion()
    def read(s):
        """every bone's turn away from rest and place, in game space"""
        d=bpy.context.evaluated_depsgraph_get(); P=s.arm.evaluated_get(d).pose.bones; o={}
        for n in BONES:
            m=P[n].matrix; q=(C.transposed()@(m.to_3x3().normalized()@s.rest[n].transposed())@C).to_quaternion(); o[n]=(g_(m.translation),q)
        return o
def mat(n,c,rough=.7):
    m=bpy.data.materials.get(n)
    if m: return m
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; m.diffuse_color=(*c,1); return m
def fresh(): bpy.ops.wm.read_factory_settings(use_empty=True)
