import shapefile,json,sys,collections
from pyproj import CRS,Transformer
base='/home/claude/gis/data/AL_D010_11_20261209'
r=shapefile.Reader(base,encoding='cp949',encodingErrors='replace'); F=[f[0] for f in r.fields[1:]]; print(len(r),r.fields[1:])
crs=CRS.from_wkt(open(base+'.prj').read()); print(crs.name,crs.to_epsg())
fw=Transformer.from_crs(4326,crs,always_xy=True); bk=Transformer.from_crs(crs,4326,always_xy=True)
xs,ys=zip(*[fw.transform(a,b) for a in(126.946,126.963) for b in(37.446,37.4705)]); bb=[min(xs),min(ys),max(xs),max(ys)]; print(bb)
out=[]
for i,s in enumerate(r.iterShapes(bbox=bb)):
    pass
for sr in r.iterShapeRecords(bbox=bb):
    g=sr.shape.__geo_interface__
    def tr(c): return [round(v,8) for v in bk.transform(*c[:2])] if isinstance(c[0],(int,float)) else [tr(x) for x in c]
    out.append(dict(g=dict(type=g['type'],coordinates=tr(g['coordinates'])),p={k:(str(v) if v is not None else '') for k,v in sr.record.as_dict().items()}))
json.dump(out,open('/home/claude/gis/snu.json','w'),ensure_ascii=False); print(len(out)); print(json.dumps(out[0]['p'],ensure_ascii=False))
