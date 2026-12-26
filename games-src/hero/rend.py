import bpy,numpy as np,sys,math
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def obj(name,v,t,col=(.8,.55,.42),smooth=True,rough=.55):
    m=bpy.data.meshes.new(name); m.from_pydata([(a[0],-a[2],a[1]) for a in v],[],[tuple(map(int,x)) for x in t]); o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    if smooth: m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    M=bpy.data.materials.new(name); M.use_nodes=True; b=M.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; m.materials.append(M); return o
def shot(path,cams,w=520,h=900,samples=12,scale=1.75,cy=.78):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=samples; s.cycles.use_denoising=False; s.render.resolution_x=w; s.render.resolution_y=h; s.cycles.max_bounces=2
    if not s.world: s.world=bpy.data.worlds.new('w')
    s.world.use_nodes=True; s.world.node_tree.nodes['Background'].inputs[0].default_value=(.55,.6,.7,1); s.world.node_tree.nodes['Background'].inputs[1].default_value=.7; s.view_settings.view_transform='Standard'
    if 'sun' not in bpy.data.objects:
        l=bpy.data.lights.new('sun','SUN'); l.energy=3; l.angle=.1; o=bpy.data.objects.new('sun',l); o.rotation_euler=(math.radians(50),0,math.radians(35)); s.collection.objects.link(o)
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=scale; co=bpy.data.objects.new('c',c); s.collection.objects.link(co); s.camera=co; fs=[]
    from PIL import Image
    for k,a in enumerate(cams):
        r=math.radians(a); co.location=(4*math.sin(r),-4*math.cos(r),cy); co.rotation_euler=(math.pi/2,0,r); s.render.filepath=f'/tmp/hr/_{k}.png'; bpy.ops.render.render(write_still=True); fs.append(Image.open(f'/tmp/hr/_{k}.png').convert('RGB'))
    W=Image.new('RGB',(w*len(fs),h)); [W.paste(f,(i*w,0)) for i,f in enumerate(fs)]; W.save(path)
