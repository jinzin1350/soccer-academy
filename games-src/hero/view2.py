from rend import *; from base import *
from PIL import Image
def tex(o,img,uv,t):
    m=o.data; l=m.uv_layers.new(); l.data.foreach_set('uv',np.stack([uv[t.reshape(-1),0],1-uv[t.reshape(-1),1]],1).reshape(-1)); M=m.materials[0]; n=M.node_tree.nodes.new('ShaderNodeTexImage'); n.image=bpy.data.images.load(img); M.node_tree.links.new(n.outputs[0],M.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
TX=U+'Base Characters/Textures/'
def person(k,hair,skin,x=0,col=(.12,.06,.03)):
    b=Base(k); 
    for d,im in ((b.body,TX+skin),(b.eyes,TX+'T_Eye_Brown.png')): tex(obj('b',d['P']+[x,0,0],d['t']),im,d['uv'],d['t'])
    obj('br',b.brows['P']+[x,0,0],b.brows['t'],col)
    for h in hair: d=b.hat(h); obj('h',d['P']+[x,0,0],d['t'],col)
    return b
if __name__=='__main__':
    clear(); person('M',['Hair_SimpleParted','Hair_Beard'],'T_Superhero_Male_Ligh.png',-.62); person('F',['Hair_Buns'],'T_Superhero_Female_Light_BaseColor.png',.62); shot('/tmp/hr/a.png',[0],1200,900,24,2.6,.8)
    shot('/tmp/hr/a2.png',[40],1200,900,24,2.6,.8); W=Image.new('RGB',(1200,1800)); W.paste(Image.open('/tmp/hr/a.png'),(0,0)); W.paste(Image.open('/tmp/hr/a2.png'),(0,900)); W.save('/tmp/hr/a.jpg')
