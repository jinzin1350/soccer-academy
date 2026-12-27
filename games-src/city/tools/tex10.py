# Pictures for the grounds: a row of seats for any colour
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0])
n=512;S=np.full((n,n,3),70,np.uint8);k=4;w=n//k
for i in range(k):   # one row, four seats: the back with its round corners, the fold, the seat
    x=i*w+w//2;q=np.zeros((n,w,3),np.float32);yy,xx=np.mgrid[0:n,0:w].astype(np.float32);u=(xx-w/2)/(w/2);v=yy/n
    def rr(x0,x1,y0,y1,r):   # soft round box
        dx=np.maximum(np.abs(u*w/2-(x0+x1)/2)-(x1-x0)/2+r,0);dy=np.maximum(np.abs(yy-(y0+y1)/2)-(y1-y0)/2+r,0);return np.clip(r-np.hypot(dx,dy)+.5,0,1)
    b=rr(-w*.44,w*.44,30,330,34);s=rr(-w*.45,w*.45,338,470,26);sh=.66+.30*(1-v/.65)-.20*np.abs(u)**3-.10*np.exp(-((v-.36)/.05)**2);s2=.95-.45*(v-.66)/.26-.16*np.abs(u)**3
    e=rr(-w*.44,w*.44,30,330,34)-rr(-w*.40,w*.40,44,326,30);a=70*(1-np.maximum(b,s))+255*b*np.clip(sh+.16*e,0,1)*(1-s)+255*s*np.clip(s2,0,1);S[:,i*w:(i+1)*w]=np.dstack([a]*3).clip(0,255)
wr('seatw',S)
