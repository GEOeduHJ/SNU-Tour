import json,math,re
from shapely.geometry import Polygon,shape
from shapely.strtree import STRtree
c=json.load(open('campus.json')); LO,LA=c['origin']; MX=111320*math.cos(math.radians(LA)); MZ=110990
un=lambda p:[(p[i]/10,p[i+1]/10) for i in range(0,len(p),2)]; camp=Polygon(un(c['campus'])).buffer(5)
I=[]
for f in json.load(open('/home/claude/gis/snu.json')):
    g=shape(f['g']); ps=g.geoms if hasattr(g,'geoms') else [g]
    q=max((Polygon([((x-LO)*MX-1,-(y-LA)*MZ+1.2) for x,y in p.exterior.coords]).buffer(0) for p in ps),key=lambda a:a.area); p=f['p']
    if camp.contains(q.centroid): I.append((q,dict(fl=int(p['A26'] or 0),h=float(p['A16'] or 0),n=p['A24'],d=p['A25'],y=p['A13'][:4],u=p['A9'],no=p['A5'])))
B=[(Polygon(un(b['p'])).buffer(0),b) for b in c['b'] if not b['o']]; T=STRtree([g for g,_ in I])
def match(g):
    ov=[(I[i][0].intersection(g).area,i) for i in T.query(g)]; return sorted(((a,i) for a,i in ov if a>.35*min(g.area,I[i][0].area) and a>.25*g.area),reverse=True)
