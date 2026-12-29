"""src.html + campus.json + three.js + 글꼴 →
 1) 인터넷 없이 열리는 HTML 한 파일
 2) web/ : 웹 서버에 그대로 올리는 폴더"""
import re, base64, os, subprocess, hashlib, shutil
OUT='20261229_서울대_3D탐방지도_v1.7.html'
FONT=os.environ.get('FONT','/home/claude/game/f/package/dist/web/variable/woff2/PretendardVariable.woff2')
s=open('src.html',encoding='utf8').read()
t=open('package/build/three.module.min.js',encoding='utf8').read()
m=re.search(r'export\{([^}]*)\};?\s*$',t); names=[x.strip().split(' as ') for x in m.group(1).split(',')]
t=t[:m.start()]+'return{'+','.join(f'{n[-1]}:{n[0]}' for n in names)+'}'
o=open('package/examples/jsm/controls/OrbitControls.js',encoding='utf8').read()
o=re.sub(r"import \{([^}]*)\} from 'three';",r'const {\1}=THREE;',o); o=re.sub(r'export \{ OrbitControls \};','return OrbitControls;',o)
three='const THREE=(()=>{'+t+'})();\nconst OrbitControls=(()=>{'+o+'})();'
assert '</script' not in three
if not os.path.exists('sub.woff2'):
    ks=''.join(bytes([a,b]).decode('euc-kr') for a in range(0xB0,0xC9) for b in range(0xA1,0xFF))
    open('chars.txt','w',encoding='utf8').write(ks+''.join(map(chr,range(32,127)))+'·“”‘’…→↺↻＋－©')
    subprocess.run(['pyftsubset',FONT,'--text-file=chars.txt','--flavor=woff2','--output-file=sub.woff2'],check=True)
b=base64.b64encode(open('sub.woff2','rb').read()).decode()
data='window.CAMPUS='+open('campus.json',encoding='utf8').read().replace('</','<\\/')+';\nwindow.BUS='+open('bus.json',encoding='utf8').read()+';'
src=s
for k,v in(('/*FONT*/','@font-face{font-family:P;font-weight:45 920;src:url(data:font/woff2;base64,'+b+") format('woff2')}"),('/*THREE*/',three),('/*DATA*/',data)):
    assert s.count(k)==1; s=s.replace(k,v)
open(OUT,'w',encoding='utf8').write(s); print(OUT,len(s.encode())//1024,'KB')

# ── 웹용: 큰 파일을 나눠서 두 번째 방문부터 빨리 열리게 함. 내용이 바뀌면 파일 이름도 바뀌어 옛 파일이 섞이지 않음
WEB='web'; shutil.rmtree(WEB,ignore_errors=True); os.makedirs(WEB+'/assets')
def put(name,data):
    if isinstance(data,str): data=data.encode()
    a,e=name.rsplit('.',1); f=f'assets/{a}.{hashlib.sha256(data).hexdigest()[:8]}.{e}'
    open(f'{WEB}/{f}','wb').write(data); return f
def once(a,b):
    global src
    assert src.count(a)==1,a; src=src.replace(a,b)
font=put('font.woff2',open('sub.woff2','rb').read())
once('/*FONT*/',"@font-face{font-family:P;font-weight:45 920;font-display:swap;src:url("+font+") format('woff2')}")
once('<script>/*THREE*/</script>',f'<script src="{put("three.js",three)}"></script>')
once('<script>/*DATA*/</script>',f'<script src="{put("campus.js",data)}"></script>')
i=src.rindex('<script>'); j=src.rindex('</script>')
src=src[:i]+f'<script src="{put("app.js",src[i+8:j].strip()+chr(10))}"></script>'+src[j+9:]
src=re.sub(r'<title>.*?</title>','<title>서울대 3D 탐방지도</title>',src,count=1)
src=re.sub(r'<meta name="claude:search"[^>]*>\n','',src,count=1)
open(WEB+'/index.html','w',encoding='utf8').write(src)
open(WEB+'/.nojekyll','w').close() # GitHub Pages가 파일을 가공하지 않게 함
shutil.copy('package/LICENSE',WEB+'/assets/three-LICENSE.txt')
print(WEB+'/',sum(os.path.getsize(os.path.join(d,f)) for d,_,fs in os.walk(WEB) for f in fs)//1024,'KB')
