"""국토교통부 GIS건물통합정보(AL_D010, 서울) → gis_heights.json
겹친 건물 중 이름이 어긋난 것은 빼고(SKIP), 자리가 바뀐 것은 동 번호로 다시 연결(BYNAME)"""
from gis_match import *
SKIP=set('167609409 892896238 439703637 193893591 167656591 167608115 297047483 439703618 297047750 430040359 439693762 439693763 386889980 386890380 347806723 1537839925 179742151 482425585 439707880 167665986 439687808 905718842 435330211 297046999 179742154 439693764 329398248 167605495 439704951'.split())
BYNAME={'167659979':'65동','439693755':'59동','439703626':'135동','439703637':'316동','167656591':'25-1동','297047483':'82동','430040359':'132동','439707880':'936동','167665986':'109동','93549089':'38동'}
rec={}
for g,p in I:
    m=re.match(r'관악 ([\d-]+동)',p['n'])
    if m and p['fl'] and g.area>rec.get(m[1],(0,))[0]: rec[m[1]]=(g.area,p)
out=[]
for g,b in B:
    p=None
    if b['i'] in BYNAME: p=rec.get(BYNAME[b['i']],(0,None))[1]; print(b['n'],'→',p and p['n'],p and p['fl'])
    elif b['i'] not in SKIP:
        for a,i in match(g):
            if I[i][1]['fl']: p=I[i][1]; break
    if p:
        m=re.match(r'관악 ([\d-]+동)\[(.+?)\]',p['n']); one=m and m[1] or ''
        out.append(dict(i=b['i'],a=round(g.area),h=round(p['h'] or p['fl']*3.8,1),f=p['fl'],d=one,n=m[2] if m else '',e=int(not p['h'])))
json.dump(out,open('gis_heights.json','w'),ensure_ascii=False,indent=0); print(len(out),'높이값 있음',sum(not o['e'] for o in out))
