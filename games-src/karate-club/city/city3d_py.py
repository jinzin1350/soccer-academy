import cv2,numpy as np,glob,sys
A='/tmp/city3d/a/'
def load(k): return cv2.imread(glob.glob(A+k+'/*.hdr')[0],cv2.IMREAD_UNCHANGED)[...,::-1].astype('f4')
def tm(x,e):  # filmic
    x=x*e; a,b,c,d,f=2.51,.03,2.43,.59,.14; y=np.clip(x*(a*x+b)/(x*(c*x+d)+f),0,1); return (y**(1/2.2)*255).astype('u1')
def persp(im,yaw,pitch,fov,w,h):
    H,W=im.shape[:2]; f=.5*w/np.tan(np.radians(fov)/2); x,y=np.meshgrid(np.arange(w)-w/2+.5,np.arange(h)-h/2+.5); d=np.stack([x,-y,np.full_like(x,f)],-1); d/=np.linalg.norm(d,axis=-1,keepdims=True)
    p=np.radians(pitch);Y=d[...,1]*np.cos(p)+d[...,2]*np.sin(p);Z=-d[...,1]*np.sin(p)+d[...,2]*np.cos(p);X=d[...,0]; q=np.arctan2(X,Z)+np.radians(yaw); u=((q/(2*np.pi)+.5)%1)*W; v=(.5-np.arcsin(np.clip(Y,-1,1))/np.pi)*H
    im2=np.concatenate([im,im[:,:4]],1); return cv2.remap(im2,u.astype('f4'),np.clip(v,0,H-1).astype('f4'),cv2.INTER_CUBIC)
def expo(x,t=.35): l=x@np.array([.2126,.7152,.0722]); return t/np.median(l[l>0])
if __name__=='__main__':
    rows=[]
    for k in sys.argv[1:]:
        im=load(k); e=expo(im,.30); rows.append(cv2.putText(cv2.resize(tm(im,e),(1000,500)).copy(),k,(10,30),0,.8,(255,60,60),2))
    n=len(rows); rows+= [np.zeros_like(rows[0])]*(n%2); G=np.concatenate([np.concatenate(rows[i:i+2],1) for i in range(0,len(rows),2)]); cv2.imwrite('/tmp/hdr.jpg',cv2.resize(G,None,fx=.8,fy=.8)[...,::-1])
