from rend import *
from PIL import Image
for k in 'MF':
    d=np.load(f'/tmp/hr/{k}.npz'); clear(); obj('b',d['v'],d['t']); shot(f'/tmp/hr/{k}.png',[0,35,90,180],450,760)
a=[Image.open(f'/tmp/hr/{k}.png') for k in 'MF']; W=Image.new('RGB',(1800,1520)); W.paste(a[0],(0,0)); W.paste(a[1],(0,760)); W.save('/tmp/hr/b.jpg')
