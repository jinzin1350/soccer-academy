from view2 import *; import pickle
fs=[]
for k in sys.argv[1]:
    clear(); person(k,['Hair_SimpleParted'] if k=='M' else ['Hair_Buns'],'T_Superhero_Male_Ligh.png' if k=='M' else 'T_Superhero_Female_Light_BaseColor.png'); o=pickle.load(open(f'/tmp/hr/dress{k}.pkl','rb')); w=(.80,.80,.78)
    for n,c in (('trousers',w),('jacket',w),('lapel',w),('belt',(.015,.015,.018))): obj(n,*o[n],c,rough=.85)
    for (m,_) in o['tails']: obj('t',*m,(.015,.015,.018),rough=.8)
    shot(f'/tmp/hr/g{k}.png',[0,40,180],600,820,20,1.6,.78); fs.append(Image.open(f'/tmp/hr/g{k}.png'))
W=Image.new('RGB',(1800,820*len(fs))); [W.paste(f,(0,820*i)) for i,f in enumerate(fs)]; W.save('/tmp/hr/g.jpg')
