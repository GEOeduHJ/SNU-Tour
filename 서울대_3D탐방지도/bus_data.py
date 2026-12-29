"""map.osm → bus.json : 버스 정류장과 순환버스가 도는 길
좌표는 build_data.py와 같음(동쪽 x, 남쪽 z, m). 추가 프로그램 없이 python3 bus_data.py"""
import json, math, re, heapq, collections
from load import N as LL, NT, W
LON0,LAT0=126.952,37.4575; MX=111320*math.cos(math.radians(LAT0)); MZ=110990
N={k:((a-LON0)*MX,-(b-LAT0)*MZ) for k,(a,b) in LL.items()}
D=json.load(open('campus.json',encoding='utf8')); G=D['grid']; C=[(D['campus'][i]/10,D['campus'][i+1]/10) for i in range(0,len(D['campus']),2)]
# ── 순환 노선: 서울대 안내의 '교내셔틀 순환도로'(반시계방향) 순서. 지나는 곳 좌표
VIA=[('정문',-309,-896),('자연대',-264,-325),('농생대',-239,47),('공대입구',-193,252),('신소재',-156,402),('파워플랜트',-204,901),('건설환경',-196,1130),('302동',3,991),('301동',-2,835),('유전공학',139,424),('교수회관',284,168),('기숙사삼거리',418,-346),('국제대학원',280,-726),('수의대',235,-948),('경영대',1,-943)]
STOP=['서울대정문','법대.사회대입구','자연대.행정관입구','농생대','공대입구','신소재','제2공학관','301동','유전공학연구소','교수회관입구','관악사삼거리','국제대학원','수의대입구','경영대']
g=collections.defaultdict(set)
for nd,t in W.values():
    if t.get('highway') not in('primary','secondary','tertiary','unclassified','residential','service') or t.get('service') in('parking_aisle','driveway'): continue
    L=[x for x in nd if x in N]; o=t.get('oneway') or('yes' if t.get('junction')=='roundabout' else 'no')
    for a,b in zip(L,L[1:]):
        if o!='-1': g[a].add(b)
        if o!='yes': g[b].add(a)
near=lambda x,z:min((k for k in g if g[k]),key=lambda k:math.dist(N[k],(x,z)))
def way(a,b):
    d={a:0}; q={}; h=[(0,a)]
    while h:
        c,u=heapq.heappop(h)
        if u==b: break
        if c>d[u]: continue
        for v in list(g[u]):
            e=c+math.dist(N[u],N[v])
            if e<d.get(v,1e9): d[v]=e; q[v]=u; heapq.heappush(h,(e,v))
    p=[b]
    while p[-1]!=a: p.append(q[p[-1]])
    return p[::-1]
V=[near(x,z) for _,x,z in VIA]; L=[]
for i,a in enumerate(V): L+=way(a,V[(i+1)%len(V)])[:-1]
assert len(L)==len(set(L)),'같은 길을 두 번 지남'
P=[N[k] for k in L]
def line(P,step):
    s=[0]
    for i in range(len(P)): s.append(s[-1]+math.dist(P[i],P[(i+1)%len(P)]))
    n=round(s[-1]/step); o=[]; j=0
    for k in range(n):
        d=s[-1]*k/n
        while s[j+1]<=d: j+=1
        t=(d-s[j])/(s[j+1]-s[j]); a,b=P[j],P[(j+1)%len(P)]; o.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
    return o,s[-1]
Q,_=line(P,2)
for _ in range(10): Q=[tuple((Q[i-1][k]+Q[i][k]*2+Q[(i+1)%len(Q)][k])/4 for k in(0,1)) for i in range(len(Q))] # 모퉁이를 둥글게
Q=[(Q[i][0]-(Q[(i+1)%len(Q)][1]-Q[i-1][1])/math.dist(Q[(i+1)%len(Q)],Q[i-1])*1.6,Q[i][1]+(Q[(i+1)%len(Q)][0]-Q[i-1][0])/math.dist(Q[(i+1)%len(Q)],Q[i-1])*1.6) for i in range(len(Q))] # 오른쪽 차로
# 길에 바짝 붙은 건물은 옆으로 비켜 감
B=[[(b['p'][i]/10,b['p'][i+1]/10) for i in range(0,len(b['p']),2)] for b in D['b']]
def inside(p,x,z):
    c=False; j=len(p)-1
    for i in range(len(p)):
        (a,b),(q,e)=p[i],p[j]
        if (b>z)!=(e>z) and x<(q-a)*(z-b)/(e-b)+a: c=not c
        j=i
    return c
def seg(p,a,b):
    d=math.dist(a,b)**2; t=max(0,min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/d)) if d else 0
    c=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t); return math.dist(p,c),c
def gap(q): # 가장 가까운 건물 벽까지 거리(안쪽은 음수)와 그 점
    r=(99,None)
    for b in B:
        if min(math.dist(q,v) for v in b)>90: continue
        d,c=min(seg(q,b[i-1],b[i]) for i in range(len(b))); d=-d if inside(b,*q) else d
        if d<r[0]: r=(d,c)
    return r
for _ in range(12):
    n=0
    for i,q in enumerate(Q):
        d,c=gap(q)
        if d<2.6: k=(2.6-d)/(d or .01); Q[i]=(q[0]+(q[0]-c[0])*k,q[1]+(q[1]-c[1])*k); n+=1
    if not n: break
    for _ in range(6): Q=[tuple((Q[i-1][k]+Q[i][k]*2+Q[(i+1)%len(Q)][k])/4 for k in(0,1)) for i in range(len(Q))]
Q,total=line(Q,4); print('건물과 가장 가까운 거리',round(min(gap(q)[0] for q in Q),1))
# ── 정류장
S=[]
for k,t in NT.items():
    if (t.get('highway')!='bus_stop' and t.get('public_transport')!='platform') or not t.get('name'): continue
    p=N[k]; e=min(seg(p,C[i],C[i-1])[0] for i in range(len(C)))
    if not(inside(C,*p) or e<45) or not(G['x']+20<p[0]<G['x']+G['s']*(G['nx']-1)-20 and G['z']+20<p[1]<G['z']+G['s']*(G['nz']-1)-20): continue
    d,c=min(seg(p,N[a],N[b]) for a in g for b in g[a]) # 가장 가까운 찻길 쪽을 바라봄
    if d>25: continue
    nm=re.sub(r'\(\w+\)$','',t['name']).strip(); nm={'정문':'서울대정문','302동 공학관':'제2공학관','건설환경종합연구소앞':'건설환경종합연구소'}.get(nm,nm)
    if nm=='서울과학전시관': continue
    if d<6.4: u=6.4/max(d,.1); p=(c[0]+(p[0]-c[0])*u,c[1]+(p[1]-c[1])*u)
    if any(s['n']==nm and math.dist(s['p'],p)<12 for s in S): continue
    S.append(dict(n=nm,p=p,r=int(t.get('shelter')!='no'),h=math.atan2(c[0]-p[0],c[1]-p[1])))
# ── 버스가 서는 자리: 진행 방향 오른쪽에 있는 정류장
T=[]
for w in STOP:
    b=None
    for s in S:
        if w not in s['n']: continue
        for i in range(len(Q)):
            a,c=Q[i],Q[(i+1)%len(Q)]; d,_=seg(s['p'],a,c); r=((c[0]-a[0])*(s['p'][1]-a[1])-(c[1]-a[1])*(s['p'][0]-a[0]))>0
            v=d+(0 if r else 12)
            if b is None or v<b[0]: b=(v,i,s['n'],r,round(d,1))
    print(w,b); assert b and b[0]<40; T.append(b[1])
T[0]+=7 # 정문은 모퉁이를 돈 다음에 섬
assert T==sorted(T),'정류장 순서가 다름'
json.dump(dict(p=[round(v*10) for q in Q for v in q],t=T,s=[[s['n'].replace('.','·'),round(s['p'][0],1),round(s['p'][1],1),round(s['h'],2),s['r']] for s in S]),open('bus.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('한 바퀴',round(total),'m, 점',len(Q),', 정류장',len(S),', 이름',len({s['n'] for s in S})); print(sorted((s['n'],round(s['p'][0]),round(s['p'][1])) for s in S))
