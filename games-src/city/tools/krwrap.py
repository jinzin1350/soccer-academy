# One street out of kr_streets.py as a file of its own, so that a phone loads them one by one.
import numpy as np
def load(ns,k):
    s=open('/home/claude/world/tools/kr_streets.py').read();exec(compile(s,'kr_streets','exec'),ns);g=ns['g'];o=160.*k;keep=[]
    for p in g.p:
        c=p['P'][:,0].mean()
        if abs(c-o)<60: p['P'][:,0]-=o;p['Q'][:,0]-=o;keep.append(p)
    g.p[:]=keep;L=ns['LIGHTS'];L[:]=[(l[0]-o,*l[1:]) for l in L if abs(l[0]-o)<60];M=ns['marks'];M.pop('shore',None);M['mid']=[0,30];M['cell']=30;ns['SUNRECT']=(-10.,-9.,0.,1.,8)
