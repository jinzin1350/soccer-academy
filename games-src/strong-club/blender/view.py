"""pictures of a movement: python3 view.py <out.jpg> <kind> <view> move[:bad]@t ..."""
import sys,time;sys.path.insert(0,'.')
from moves import *
from PIL import Image,ImageDraw
def scene(w=420,h=420,samples=10):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=3; s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='PNG'; s.view_settings.view_transform='Standard'
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1); W.node_tree.nodes['Background'].inputs[1].default_value=.7
    l=bpy.data.lights.new('sun','SUN'); l.energy=3; l.angle=.2; o=bpy.data.objects.new('sun',l); o.rotation_euler=(.7,.2,.5); s.collection.objects.link(o)
    bpy.ops.mesh.primitive_plane_add(size=8); f=bpy.context.object; f.data.materials.append(mat('floor',(.35,.5,.45),.9))
    c=bpy.data.cameras.new('c'); c.lens=50; co=bpy.data.objects.new('c',c); s.collection.objects.link(co); s.camera=co; return co
def shoot(co,view,at=(0,.62,0),dist=3.6):
    a={'side':90,'front':0,'q':40,'back':180}[view]*D; p=Vector(at)+Vector((sin(a)*dist,.25 if view!='q' else .8,cos(a)*dist)); co.location=b_(p); co.rotation_euler=(b_(at)-b_(p)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.render.filepath='/tmp/_v.png'; bpy.ops.render.render(write_still=True); return Image.open('/tmp/_v.png').convert('RGB')
if __name__=='__main__':
    out,kind,views=sys.argv[1:4]; fresh(); B=Body(kind); setup(B); co=scene(); ims=[]; views=views.split(',')
    for j in sys.argv[4:]:
        m,t=j.split('@'); n,_,bad=m.partition(':'); F=ALL[n]; st={}; t=float(t); low=n in('pushup','plank','bridge','birddog')
        for x in (t*.5,t*.8,t): F(B,x,bad or None,st)
        for v in views: im=shoot(co,v,(0,.3 if low else .68+(.2 if n in('jump','jack','reach') else 0),0 if not low else -.05),3.2 if low else 3.9 if n in('jump','jack','reach') else 3.4); ImageDraw.Draw(im).text((8,6),j+' '+v,fill=(0,0,0)); ims.append(im)
    c=min(5,max(len(views) if len(views)>1 else 4,1)); c=max(c,1) if len(views)<2 else (len(views)*2 if len(ims)>=len(views)*2 else len(views)); W,Hh=ims[0].size; r=-(-len(ims)//c); T=Image.new('RGB',(W*c,Hh*r)); [T.paste(im,(i%c*W,i//c*Hh)) for i,im in enumerate(ims)]; T.save(out,quality=88)
