from view2 import *
K=sys.argv[1] if len(sys.argv)>1 else 'MF'
fs=[]
for k in K:
    clear(); hr=['Hair_SimpleParted'] if k=='M' else ['Hair_Buns']; person(k,hr,'T_Superhero_Male_Ligh.png' if k=='M' else 'T_Superhero_Female_Light_BaseColor.png'); d=np.load(f'/tmp/hr/gi{k}.npz')
    for n in ('trousers','jacket'): obj(n,d[n+'v'],d[n+'t'],(.86,.86,.84),rough=.85)
    shot(f'/tmp/hr/g{k}.png',[0,40,180],600,820,20,1.6,.78); fs.append(Image.open(f'/tmp/hr/g{k}.png'))
W=Image.new('RGB',(1800,820*len(fs))); [W.paste(f,(0,820*i)) for i,f in enumerate(fs)]; W.save('/tmp/hr/g.jpg')
