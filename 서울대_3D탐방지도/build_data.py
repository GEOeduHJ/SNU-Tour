"""공개 데이터(OSM, AWS Terrain Tiles) → campus.json
좌표: 동쪽 x, 남쪽 z, 단위 m. 원점은 LON0, LAT0."""
import json, math, os, subprocess, re, collections
import numpy as np
from PIL import Image
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import polygonize, unary_union, linemerge
from load import N, NT, W, R
LON0,LAT0=126.952,37.4575
MX=111320*math.cos(math.radians(LAT0)); MZ=110990
P=lambda lon,lat:((lon-LON0)*MX,-(lat-LAT0)*MZ)
pts=lambda i:[P(*N[n]) for n in W[i][0] if n in N]
# ── 캠퍼스 경계
rel=next(m for i,m,t in R if i=='11917142')
campus=max(polygonize(unary_union([LineString(pts(w)) for _,w,_ in rel if w in W])),key=lambda a:a.area)
print('캠퍼스 면적 m2',round(campus.area))
x0,z0,x1,z1=campus.bounds; pad=90
lo,hi=P(126.944,37.470),P(126.962,37.446)
x0,z0,x1,z1=max(x0-pad,lo[0]),max(z0-pad,lo[1]),min(x1+pad,hi[0]),min(z1+pad,hi[1]); dom=box(x0,z0,x1,z1)
# ── 지형
Z=14; n=2**Z; cache={}
def tile(tx,ty):
    if (tx,ty) not in cache:
        f=f'dem_{tx}_{ty}.png'
        if not os.path.exists(f): subprocess.run(['curl','-sf','-m','40','-o',f,f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{tx}/{ty}.png'],check=True)
        a=np.asarray(Image.open(f).convert('RGB')).astype(float); cache[tx,ty]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    return cache[tx,ty]
def px(lon,lat): s=math.radians(lat); return (lon+180)/360*n*256,(1-math.asinh(math.tan(s))/math.pi)/2*n*256
def elev(lon,lat):
    X,Y=px(lon,lat); X-=.5;Y-=.5; a,b=int(X),int(Y); u,v=X-a,Y-b
    g=lambda i,j:tile(i//256,j//256)[j%256,i%256]
    return (g(a,b)*(1-u)+g(a+1,b)*u)*(1-v)+(g(a,b+1)*(1-u)+g(a+1,b+1)*u)*v
step=15; nx=int((x1-x0)//step)+1; nz=int((z1-z0)//step)+1
H=np.array([[elev(LON0+(x0+i*step)/MX,LAT0-(z0+j*step)/MZ) for i in range(nx)] for j in range(nz)])
for _ in range(2):
    Q=np.pad(H,1,'edge'); H=(Q[1:-1,1:-1]*4+Q[:-2,1:-1]+Q[2:,1:-1]+Q[1:-1,:-2]+Q[1:-1,2:])/8
print('격자',nx,nz,'고도',H.min().round(),H.max().round())
# ── 단과대학 분류 (이름 기준, 초안)
RULE=[('인문대학','인문대|두산인문|신양학술정보관 Ⅱ|신양학술정보관 II$'),('사회과학대학','사회과학|우석경제|신양학술정보관 Ⅲ|아시아연구소'),('자연과학대학','자연과학|상산수리|천문대|^45동|기초과학|^2[4567]동|^25-1동'),('공과대학','공과대|공학관|공학교육|해동학술|신소재|풍동|선박|선형|반도체|유회진|정밀기계|에너지자원|신양학술정보관 I$|화학공정|대형구조|컴퓨터연구소|뉴미디어'),('농업생명과학대학','농업생명|농생명|제3식당'),('경영대학','경영'),('사범대학','사범|교육정보관'),('생활과학대학','생활과학'),('수의과대학','수의'),('약학대학','약학'),('미술대학','미술'),('음악대학','음악|예술관$|예술계'),('법학전문대학원','법과|법학'),('기숙사','^9\\d\\d|기숙|학생생활관|^[A-I]$')]
def col(nm):
    for c,rx in RULE:
        if nm and re.search(rx,nm): return c
    return ''
ring=lambda p:[round(v*10) for q in list(p.exterior.coords)[:-1] for v in q]
b=[];est=0
src=[(i,pts(i),t) for i,(_,t) in W.items() if 'building' in t]
for i,m,t in R:
    if 'building' in t:
        for g in polygonize(unary_union([LineString(pts(w)) for k,w,r in m if w in W and r!='inner'])): src.append((i,list(g.exterior.coords),t))
for i,p,t in src:
    if len(p)<4: continue
    g=Polygon(p).buffer(0)
    if g.is_empty or g.area<20 or not dom.contains(g.centroid): continue
    if g.geom_type!='Polygon': g=max(g.geoms,key=lambda a:a.area)
    g=g.simplify(.4)
    inside=campus.buffer(5).contains(g.centroid); L=0
    for k in('building:levels','level'):
        try: L=L or float(t.get(k,0))
        except ValueError: pass
    h=float(t['height']) if t.get('height','').isdigit() else L*3.8 if L>=1 else 0
    e=int(h==0)
    if e: h=15.2 if g.area>400 else 7.6 if g.area>80 else 4
    nm=t.get('name','')
    if inside: est+=e
    r=g.minimum_rotated_rectangle.exterior.coords[:4] if g.minimum_rotated_rectangle.geom_type=='Polygon' else None
    b.append(dict(i=i,p=ring(g),h=round(h,1),f=round(L),e=e,n=nm,c=col(nm) if inside else '',o=int(not inside)))
# ── 국토교통부 GIS건물통합정보: 층수와 높이, 동 번호 (gis_heights.py가 만든 파일)
if os.path.exists('gis_heights.json'):
    GH=json.load(open('gis_heights.json',encoding='utf8')); fix=0
    for q in b:
        if q['o']: continue
        ar_=Polygon([(q['p'][i]/10,q['p'][i+1]/10) for i in range(0,len(q['p']),2)]).buffer(0).area
        g=next((g for g in GH if g['i']==q['i'] and abs(g['a']-ar_)<3),None)
        if not g: continue
        est-=q['e']; q.update(h=g['h'],f=g['f'],e=0); fix+=1
        if not q['n'] and g['n']: q['n']=g['n']
        if g['d'] and g['d'][:-1] not in q['n'] and '학생생활관' not in g['n'] and '가족생활관' not in g['n']: q['n']+=f" ({g['d']})"
    print('국토부 자료로 높이를 고친 건물',fix)
for q in b:
    if W.get(q['i'],(0,{}))[1].get('building')=='construction': q.update(n='공사 중인 건물',h=5.0)
# ── 문화관(73동): 공사 중이라 OSM에는 공사 구역만 있음. 바닥 모양은 국토부 자료의 옛 건물, 규모는 서울대 공사 안내(지상 2층)
MUN=[(-59.4,-438.2),(-51.7,-429.8),(-42.9,-438.4),(-14.3,-409.3),(-39.7,-384.7),(-75.3,-423.1),(-106.4,-422.4),(-124.3,-441.4),(-119.7,-445.9),(-125.7,-452.2),(-108.0,-474.3),(-110.6,-476.9),(-100.5,-487.0),(-78.8,-486.2),(-69.7,-476.2),(-74.2,-471.1),(-54.8,-451.0),(-61.2,-444.9)]
b.append(dict(b[0],i='munhwa',p=[round(v*10) for xy in MUN for v in xy],h=14.0,f=2,e=0,n='문화관 (73동) · 공사 중',c='',o=0))
ins=[q for q in b if not q['o']]
print('건물 전체',len(b),'캠퍼스',len(ins),'높이 추정',est,'이름 없음',sum(not q['n'] for q in ins)); print(collections.Counter(q['c'] for q in ins))
# ── 면, 길
def clip(g): 
    g=g.buffer(0).intersection(dom); return [q for q in (g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon' and q.area>15]
KIND=[('water',lambda t:t.get('natural')=='water'),('wood',lambda t:t.get('natural') in('wood','scrub','shrubbery') or t.get('landuse')=='forest'),('pitch',lambda t:t.get('leisure')=='pitch'),('stadium',lambda t:t.get('leisure')=='stadium'),('grass',lambda t:t.get('landuse') in('grass','meadow') or t.get('leisure') in('park','garden'))]
A=[]
for i,(nd,t) in W.items():
    for k,f in KIND:
        if f(t) and len(nd)>3 and nd[0]==nd[-1]:
            A+=[dict(k=k,n=t.get('name',''),s=t.get('sport',''),p=ring(q.simplify(.5))) for q in clip(Polygon(pts(i)))]; break
WID=dict(trunk=16,primary=16,secondary=12,residential=7,service=6,unclassified=7,living_street=6,trunk_link=7,primary_link=7,secondary_link=7,pedestrian=5,footway=2.4,steps=2.4,path=1.6,cycleway=3,track=3)
Rd=[];adj={};nid={};nodes=[]
def node(k):
    if k not in nid: nid[k]=len(nodes); nodes.append([round(v*10) for v in P(*N[k])])
    return nid[k]
edges=[]
for i,(nd,t) in W.items():
    k=t.get('highway')
    if k not in WID: continue
    if t.get('tunnel')!='yes' and t.get('area')!='yes':
        g=LineString(pts(i)).intersection(dom)
        for q in (g.geoms if hasattr(g,'geoms') else [g]):
            if q.geom_type=='LineString' and q.length>2: Rd.append(dict(k=k,w=WID[k],p=[round(v*10) for a in q.simplify(.4).coords for v in a]))
    if k in('trunk','trunk_link','primary_link','cycleway') or t.get('foot')=='no': continue
    ins_=[x for x in nd if x in N]
    for a,c in zip(ins_,ins_[1:]):
        if dom.contains(Point(P(*N[a]))) and dom.contains(Point(P(*N[c]))): edges+=[node(a),node(c),1 if k=='steps' else 0]
cen=lambda i:[round(v,1) for v in Polygon(pts(i)).centroid.coords[0]] if len(W[i][0])>3 else [round(v,1) for v in LineString(pts(i)).centroid.coords[0]]
gt=pts('419542255'); ga=max(gt,key=lambda q:math.dist(q,gt[0])); 
print('정문',len(gt),W['419542255'][1],gt)
lawn=sorted([(round(Polygon([(a['p'][j]/10,a['p'][j+1]/10) for j in range(0,len(a['p']),2)]).area),[round(v) for v in Polygon([(a['p'][j]/10,a['p'][j+1]/10) for j in range(0,len(a['p']),2)]).centroid.coords[0]]) for a in A if a['k']=='grass'],reverse=True)[:12]; print('잔디',lawn,'행정관',cen('167609409'))
vet=next(q for q in b if '동물병원' in q['n'])
json.dump(dict(origin=[LON0,LAT0],grid=dict(x=round(x0,1),z=round(z0,1),s=step,nx=nx,nz=nz,h=[int(round(v*10)) for v in H.flat]),campus=ring(campus.simplify(1)),b=b,a=A,r=Rd,g=dict(n=nodes,e=edges)),open('campus.json','w'),ensure_ascii=False,separators=(',',':'))
print('면',collections.Counter(a['k'] for a in A),'길',len(Rd),'보행 노드',len(nodes),'KB',os.path.getsize('campus.json')//1024)
json.dump([dict(이름=q['n'],osm=q['i'],단과대=q['c'],층수=q['f'] or '',높이추정='예' if q['e'] else '') for q in ins],open('buildings_check.json','w'),ensure_ascii=False)
