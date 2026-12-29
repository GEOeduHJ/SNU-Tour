import xml.etree.ElementTree as ET
r=ET.parse('map.osm').getroot()
N={n.get('id'):(float(n.get('lon')),float(n.get('lat'))) for n in r.findall('node')}
NT={n.get('id'):{t.get('k'):t.get('v') for t in n.findall('tag')} for n in r.findall('node') if n.find('tag') is not None}
W={w.get('id'):([x.get('ref') for x in w.findall('nd')],{t.get('k'):t.get('v') for t in w.findall('tag')}) for w in r.findall('way')}
R=[(x.get('id'),[(m.get('type'),m.get('ref'),m.get('role')) for m in x.findall('member')],{t.get('k'):t.get('v') for t in x.findall('tag')}) for x in r.findall('relation')]
