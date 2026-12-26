from rend import *; import glob,mathutils
from PIL import Image
U='/home/claude/found/ubc/'; Mc='/home/claude/found/mco/Exports/glTF (Godot-Unreal)/'
def imp(f): 
    b=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); return [o for o in bpy.data.objects if o not in b]
def go(files,out,cams,skin=None,**k):
    clear()
    for f in files: imp(f)
    if skin:
        for m in bpy.data.materials:
            if m.node_tree:
                for n in m.node_tree.nodes:
                    if n.type=='TEX_IMAGE' and n.image and 'Dark' in n.image.name and 'Superhero' in n.image.name: n.image=bpy.data.images.load(skin)
    for o in bpy.data.objects:
        if o.name.startswith('Icosphere'): o.hide_render=True
    shot(out,cams,**k)
S=U+'Base Characters/Godot - UE/Superhero_%s_FullBody.gltf'; HR=U+'Hairstyles/Origin at 0/glTF (Godot)/%s.gltf'
go([S%'Male',Mc+'Outfits/Male_Peasant.gltf'],'/tmp/hr/1.png',[0,40,180],w=500,h=700,scale=2.3,cy=.95,samples=8)
go([Mc+'Outfits/Male_Ranger.gltf'],'/tmp/hr/2.png',[0,40,180],w=500,h=700,scale=2.3,cy=.95,samples=8)
go([Mc+'Outfits/Female_Peasant.gltf'],'/tmp/hr/3.png',[0,40,180],w=500,h=700,scale=2.3,cy=.95,samples=8)
W=Image.new('RGB',(1500,2100)); [W.paste(Image.open(f'/tmp/hr/{i+1}.png'),(0,700*i)) for i in range(3)]; W.save('/tmp/hr/o.jpg')
