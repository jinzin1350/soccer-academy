# All pictures of the city: skies, shop insides, walls, floors, trees -> pub/
import sys,glob,os; sys.path.insert(0,'/tmp'); import numpy as np,cv2; from PIL import Image; from city3d_py import *
O='/home/claude/city/pub/'; L=np.array([.2126,.7152,.0722]); lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.clip(a,0,1)**(1/2.4)-.055)
save=lambda a,n,q=74:Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')).save(O+n+'.webp',quality=q,method=6)
def f(k,w): return sorted(x for x in glob.glob(A+k+'/**/*1k*',recursive=True) if any(q in x.lower() for q in w))[0]
def tiles(k,n,size=768,mean=.42,desat=0,con=1.0):
    d=lin(np.asarray(Image.open(f(k,('diff','_col','color'))).convert('RGB').resize((size,size),Image.LANCZOS)).astype('f4')/255); l=(d@L)[...,None]; d=d*(1-desat)+l*desat; m=(d@L).mean(); d=((d/m-1)*con+1)*mean; m2=d.reshape(-1,3).mean(0); print(n,'mean colour',srgb(m2).round(2)); save(srgb(np.clip(d,0,1)),n)
    Image.open(f(k,('nor_gl',))).convert('RGB').resize((size,size),Image.LANCZOS).save(O+n+'_n.webp',quality=72,method=6)
S=[('red_brick_03','brick',768,.20,0),('brick_wall_10','dark',768,.10,0),('white_sandstone_bricks','rough',768,.42,.35),('red_sandstone_wall','sand',768,.42,.2),('painted_plaster_wall','plaster',512,.62,1),('patterned_clay_plaster','clay',512,.55,.6),('yellow_bricks','ybrick',768,.42,.55),('weathered_plank_siding','plank',512,.50,1),('rectangular_facade_tiles_02','tile',512,.30,.3),('white_rough_plaster','old',768,.55,.2),('concrete_pavement','ashlar',768,.58,.8),
 ('clean_asphalt','asphalt',768,.085,.6),('cobblestone_floor_08','cobble',768,.24,.2),('stone_pavers','pavers',768,.30,.5),('sand_02','sandy',512,.42,.0),('snow_01','snow',512,.80,.9),('monastery_stone_floor','fl_castle',768,.30,.2),('grass_path_2','fl_jungle',768,.20,.0),('wood_floor_deck','fl_pirate',768,.26,.1),('rock_ground_02','fl_rock',768,.24,.5),('coast_sand_01','fl_sand',768,.46,.0),('moon_01','fl_moon',768,.40,.6),('leafy_grass','fl_sky',768,.18,0),('marble_01','fl_throne',768,.34,.3),('pavement_03','walk',512,.30,.3),('concrete_pavement','slabs',512,.33,.7)]
for k,n,s,m,ds in S: tiles(k,n,s,m,ds)
# skies: from a little under the horizon to 62 degrees up
def soft(x,e,hi=1.0):
    # bright spots turn white, not yellow
    y=x*e; m=y.max(-1,keepdims=True); k=np.clip((m-hi)/(hi*2.5),0,1); return (y*(1-k)+m*k)/e
def sky(k,n,yaw,ex=.42,sat=1.15,mul=(1,1,1)):
    im=load(k); H,W=im.shape[:2]; im=np.roll(im,int(yaw/360*W),1); a=im[int(H*(.5-62/180)):int(H*.515)]; e=expo(a,ex); a=a*np.array(mul,'f4'); l=(a@L)[...,None]; a=np.clip(l+(a-l)*sat,0,None); u=cv2.resize(a.astype('f4'),(2048,512),interpolation=cv2.INTER_LINEAR); t=tm(soft(np.clip(u,0,None),e,.8),e); Image.fromarray(t).save(O+n+'.webp',quality=80,method=6); return t
V=[sky('kloofendal_48d_partly_cloudy_puresky','sky_day',90,.36,1.2),sky('belfast_sunset_puresky','sky_eve',-60,.17,1.7,(1.22,.95,.80)),sky('qwantani_dusk_2_puresky','sky_night',20,.040,1.05,(.72,.86,1.22)),sky('kloofendal_overcast_puresky','sky_snow',0,.52,1.0)]
# what you see behind the glass
IN=[('decor_shop',20,-6,78),('comfy_cafe',-120,-5,80),('comfy_cafe',95,-4,74),('gear_store',75,-4,80),('reading_room',90,-5,80),('decor_shop',65,-6,74),('comfy_cafe',-40,-5,80),('art_studio',-95,-3,80),('warm_restaurant',150,-3,76),('decor_shop',-150,-4,80)]
I=[]
for i,(k,y,p,fv) in enumerate(IN):
    im=load(k); im=np.minimum(im,np.percentile(im,97.5)); a=np.clip(persp(im,y,p,fv,512,384),0,None); t=tm(a,expo(im,.20)); I.append(t)
strip=np.concatenate([np.concatenate(I[:5],1),np.concatenate(I[5:],1)]); Image.fromarray(strip).resize((2000,600),Image.LANCZOS).save(O+'inside.webp',quality=74,method=6)
Image.fromarray(np.concatenate(V)).resize((1024,1024)).save('/tmp/skies.jpg'); Image.fromarray(strip).resize((1600,480)).save('/tmp/inside.jpg')
for n,o in (('t_small','tree1'),('t_island','tree2'),('t_jaca','tree3'),('t_pine','pine'),('t_palm3','palm1'),('t_palm11','palm2')):
    m=Image.open('/tmp/city3d/out/'+n+'.png').convert('RGBA'); a=np.asarray(m).astype('f4')/255; al=a[...,3:]; rgb=a[...,:3]
    if 'palm' in o: g=(rgb@L)[...,None]; rgb=np.where((rgb[...,1:2]>rgb[...,0:1]),(g+(rgb-g)*.62)*np.array([1.05,.92,.75]),rgb)
    # colour under the edge, so no light seam appears
    q=(np.clip(rgb,0,1)*255).astype('u1'); hole=((al[...,0]<.5)*255).astype('u1'); bl=cv2.inpaint(q,cv2.dilate(hole,None)*0+hole,3,cv2.INPAINT_TELEA) if 0 else np.where(al>.5,q,cv2.blur((q*(al>.5)).astype('f4'),(25,25))/np.maximum(cv2.blur((al>.5).astype('f4')[...,0],(25,25))[...,None],.02)).clip(0,255).astype('u1')
    Image.fromarray(np.dstack([bl,(al[...,0]*255).astype('u1')])).resize((640,640),Image.LANCZOS).save(O+o+'.webp',quality=78,method=6,alpha_quality=80)
    if o=='tree3':
        g=(bl.astype('f4')/255)@L; leaf=(bl[...,1].astype(int)>bl[...,0].astype(int)-6); pk=np.clip(np.stack([g*2.1+.36,g*1.7+.16,g*1.85+.24],-1),0,1); c=np.where(leaf[...,None],pk*255,bl).astype('u1'); Image.fromarray(np.dstack([c,(al[...,0]*255).astype('u1')])).resize((640,640),Image.LANCZOS).save(O+'cherry.webp',quality=78,method=6)
os.system('ls -la '+O+" | awk '{print $5,$9;s+=$5}END{print s}'")
