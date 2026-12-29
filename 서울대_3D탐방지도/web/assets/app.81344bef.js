{
/* ───── 1. 고칠 수 있는 내용 ─────
 at: 캠퍼스 좌표[m] (동쪽, 남쪽). osm: 강조할 건물 번호. d 거리, a 바라보는 방향(도), el 내려다보는 각도, 문구는 자유롭게 수정 */
/* 기타 시설 */
const SPOTS=[
{id:'gate',n:'정문',c:'서울대의 시작',at:[-318,-984],d:40,a:176,el:.07,t:'거대한 열쇠를 지나 들어가요',s:'정문은 학교의 얼굴이에요. 처음 온 사람도, 졸업하는 사람도 여기서 사진을 남겨요.\n서울대에서는 정문을 \'샤\'라고 불러요. \'국립서울대학교\'의 ㄱ, ㅅ, ㄷ을 합친 모양이고, 진리를 찾는 열쇠를 뜻해요. 예전에는 차가 문 아래로 지나갔지만, 지금은 광장이 되어 사람이 걸어서 지나가요.',q:'처음 이 문을 지난 날, 기억나요?'},
{id:'moa',n:'미술관',c:'렘 콜하스 설계',osm:'252233408',d:170,a:-62,el:.2,t:'건물이 땅에서 떠 있어요',s:'미술관은 작품을 모으고 연구해서 사람들에게 보여 주는 곳이에요. 서울대생이 아니어도 전시를 볼 수 있어요.\n서울대에서는 2006년에 국내 최초의 대학 미술관을 열었어요. 건축가 렘 콜하스가 설계했고, 가운데 콘크리트 부분만 땅에 닿은 채 나머지는 공중으로 뻗어 있어요.',q:'수업 말고 전시나 공연을 보러 간 적 있어요?'},
{id:'field',n:'대운동장',c:'운동과 축제',osm:'-',d:215,a:-118,el:.6,t:'땀과 함성, 합격의 기억이 있는 곳',s:'대운동장은 체육 수업과 동아리 경기, 큰 행사가 열리는 곳이에요. 인조잔디 둘레로 400m 트랙이 있어 축구, 럭비, 미식축구, 육상을 할 수 있어요.\n서울대에서는 예전에 합격자 명단을 이 운동장에 붙였어요. 수험생이 직접 와서 자기 이름을 찾았고, 1993년부터 전화로 알려 주기 시작했어요.',q:'여기서 경기를 하거나 응원해 본 적 있어요?'},
{id:'kyu',n:'규장각',c:'규장각한국학연구원',osm:'238935852',d:190,a:-35,el:.42,t:'교과서 속 책이 진짜로 있어요',s:'규장각은 정조가 힘을 쏟아 키운 조선의 왕실 도서관이에요. 책을 보관할 뿐 아니라 학자들이 모여 연구하는 곳이었어요.\n서울대에서는 그 이름과 자료를 이어받아 조선왕조실록, 동의보감, 대동여지도 등을 보관하고 연구해요. 국보 8종, 보물 30종, 유네스코 세계기록유산 7종이 있고, 전시실도 있어요.',q:'과제 때문에 찾아본 가장 특이한 자료는 뭐예요?'},
{id:'astro',n:'천문대',c:'별을 보는 곳',osm:'439704951',d:200,a:25,t:'시민에게도 별을 보여 줘요',s:'천문대는 큰 망원경으로 별과 은하를 관찰하는 곳이에요. 망원경은 거울이 클수록 빛을 많이 모아 어두운 별까지 볼 수 있어요.\n서울대에서는 국내 대학이 가진 것 중 가장 큰 지름 1m 광학망원경으로 우주를 연구해요. 1983년부터 시민을 초대해 별을 보여 주는 공개행사도 열어 왔어요.',q:'캠퍼스에서 본 가장 멋진 풍경은요?'},
{id:'stage',n:'버들골',c:'축제와 쉼',osm:'193893586',d:150,a:18,el:.62,t:'풀밭에서 쉬고, 축제도 즐겨요',s:'버들골은 산자락에 펼쳐진 넓은 풀밭이에요. 돗자리를 펴고 쉬거나 친구들과 이야기하기 좋아요.\n서울대에서는 1984년에 이곳 노천극장에서 축제를 열었어요. 2015년에는 극장을 헐고, 고대 원형극장처럼 반원형 계단으로 된 야외극장 \'풍산마당\'을 지었어요.',q:'버들골에서 해 본 가장 재미있는 일은요?'},
{id:'jaha',n:'자하연',c:'인문대학 앞 연못',osm:'383390147',d:112,a:-62,el:.68,t:'사라진 다리가 있던 연못',s:'자하연은 인문대학 앞에 있는 작은 연못이에요. 수업 사이에 물가에서 쉬어 가기 좋아요.\n서울대에서는 관악산의 옛 지명 \'자하동\'에서 이 이름을 따왔어요. 조선 시인 신위의 호 \'자하\'도 같은 곳에서 나왔어요. 2000년대 초까지 \'오작교\'라는 다리가 있었고, 최근 미대 학생들이 실로 다리를 다시 만들어 전시하기도 했어요.',q:'수업 사이 빈 시간에는 어디서 쉬어요?'},
{id:'lawn',n:'잔디광장',c:'행정관 앞',at:[-127,-346],d:178,a:-122,el:.56,t:'관악에서 첫 입학식이 열린 자리',s:'잔디광장은 행정관 앞에 탁 트인 넓은 잔디밭이에요. 학생회관과 도서관이 가까워 많은 학생이 지나다녀요.\n서울대에서는 1975년 서울 곳곳에 흩어져 있던 대학들을 관악으로 모았고, 그해 첫 입학식을 이 잔디밭에서 했어요.',q:'입학식 날 가장 기억에 남는 장면은요?'},
{id:'lib',n:'도서관',c:'중앙도서관과 관정관',osm:'148286730',d:330,a:-140,el:.42,t:'책이 530만 권이에요',s:'도서관은 책을 빌리고 공부하는 곳이면서, 논문과 자료를 찾아 연구하는 곳이에요. 친구들과 토론하는 스터디룸도 있어요.\n서울대에서는 하루에 한 권씩 읽어도 1만 4천 년이 넘게 걸릴 만큼 많은 책을 볼 수 있어요. 옛 도서관 위를 건너가는 길이 165m의 은빛 건물은 2015년에 문을 연 관정관이에요. 600억 원을 낸 재단과 5천 명이 넘는 사람들이 기부해 지었어요.',q:'시험 기간에 도서관에서 밤새워 봤어요?'},
{id:'union',n:'학생회관',c:'63동',osm:'167607356',d:230,a:25,t:'천 원으로 밥을 먹을 수 있어요',s:'학생회관은 수업이 없을 때 학생들이 모이는 생활 공간이에요. 식당과 편의점, 쉴 수 있는 라운지, 기념품점이 있어요.\n서울대에서는 재학생이 1층 식당에서 \'천원의 식사\'를 먹을 수 있어요. 2015년 아침밥으로 시작해 2018년부터 세 끼로 늘었고, 2023년에는 한 해 동안 약 39만 명이 이용했어요.',q:'학생식당에서 가장 자주 먹은 메뉴는 뭐예요?'},
{id:'dorm',n:'기숙사',c:'관악학생생활관',pos:'482220675',col:'기숙사',d:620,a:-40,t:'약 6,500명이 함께 살아요',s:'기숙사는 집이 먼 학생들이 함께 사는 곳이에요. 수업이 끝난 뒤에도 친구들과 밥을 먹고 공부하고 운동하며 지내요.\n서울대에서는 약 80개 나라에서 온 학생들이 함께 살아요. 1975년 남학생 970명으로 시작했고, 지금은 후문 쪽에 건물이 모여 있어요. 결혼한 대학원생을 위한 가족생활관도 있어요.',q:'기숙사에서 살아 봤어요? 가장 좋았던 점은 뭐예요?'}
];
const WALK=67, FAST=60; /* 일반 도보 m/분(시속 약 4km), 캐릭터 배속. 오르막은 10m마다 1분을 더함 */
const CAT={공부:'#1b64da',맛집:'#d9480f',휴식:'#0b7a3b',추억:'#c2255c','비밀 장소':'#6741d9'};
const COL={'인문대학':'#e8590c','사회과학대학':'#f2a900','자연과학대학':'#1098ad','공과대학':'#3b5bdb','농업생명과학대학':'#5c940d','경영대학':'#0b7285','사범대학':'#ae3ec9','생활과학대학':'#e64980','수의과대학':'#a0651a','약학대학':'#2f9e44','미술대학':'#e03131','음악대학':'#7048e8','법학전문대학원':'#495057','기숙사':'#c08b5c'};

/* 단과대학: dep 학과·학부(서울대 누리집 기준), t 한 줄 소개, s 이야기(\n으로 문단 나눔), q 멘토에게 물어볼 말 */
const INFO={
'인문대학':{t:'사람이 남긴 말과 이야기, 생각을 읽어요',dep:'국어국문 중어중문 영어영문 불어불문 독어독문 노어노문 서어서문 아시아언어문명 언어 역사 철학 종교 미학 고고미술사',s:'인문대학에서는 문학, 역사, 철학으로 "사람은 어떻게 살아왔고, 어떻게 살아야 할까?"를 물어요. 글을 깊이 읽고 자기 생각을 글로 쓰는 힘을 길러요.\n서울대에서는 여러 나라의 언어와 문학을 배울 수 있고, 배운 외국어로 공연하는 원어연극제도 열려요. 1975년 관악으로 옮길 때 문리과대학이 셋으로 나뉘며 지금의 인문대학이 됐어요.',q:'고등학교 때 상상한 인문대 수업과 실제는 어떻게 달라요?'},
'사회과학대학':{t:'사회가 왜 이렇게 움직이는지 밝혀요',dep:'정치외교 경제 사회 인류 심리 지리 사회복지 언론정보',s:'사회과학대학에서는 선거, 물가, 뉴스, 도시, 사람의 마음처럼 우리가 매일 겪는 일을 자료와 조사로 분석해요. 문제의 원인을 찾고 해결 방법도 고민해요.\n서울대에서는 정치, 경제, 심리, 지리 등 8개 학과·학부에서 약 3,000명이 공부해요. 해외에 나가 직접 조사하는 \'글로벌 스터디\'도 있어요.',q:'사회 현상을 보는 눈이 바뀐 수업이 있어요?'},
'자연과학대학':{t:'자연이 움직이는 원리를 찾아요',dep:'수리과학 통계 물리천문 화학 생명과학 지구환경과학',s:'자연과학대학에서는 수, 물질, 생명, 지구와 우주를 연구해요. "어디에 쓸까?"보다 "왜 그럴까?"를 먼저 묻는 기초과학의 중심이에요.\n서울대에서는 2022년 필즈상을 받은 허준이 교수가 물리와 수학을 공부했어요. 1994년부터 해마다 누구나 들을 수 있는 과학 강연도 열어요.',q:'밤새워 실험하거나 문제를 풀어 본 적 있어요?'},
'공과대학':{t:'상상을 실제로 만들어요',dep:'건설환경 기계 항공우주 재료 전기·정보 컴퓨터 화학생물 건축 산업 에너지자원 원자핵 조선해양',s:'공과대학에서는 과학 원리를 이용해 건물, 자동차, 로봇, 반도체, 배터리처럼 세상에 필요한 것을 설계하고 만들어요.\n서울대에서는 지금까지 7만 명이 넘는 공대 졸업생이 나왔어요. 제1공학관은 정문보다 {UP}m쯤 높은 산자락에 있어요. 2026년 6월에는 엔비디아 대표 젠슨 황이 찾아와 학생들을 만났어요.',q:'수업에 늦어서 뛰어 본 적 있어요? 어디서 어디까지요?'},
'농업생명과학대학':{t:'먹거리와 생명, 숲의 미래를 연구해요',dep:'식물생산과학 산림과학 응용생물화학 식품·동물생명공학 바이오시스템·소재 조경·지역시스템공학 농경제사회 스마트시스템과학',s:'농업생명과학대학에서는 농사만 배우지 않아요. 씨앗과 식품, 동물, 숲, 바이오 기술, 농촌 경제까지 다루며 식량과 기후 문제를 풀어요.\n서울대에서는 허문회 교수가 쌀이 부족하던 시절에 수확량이 많은 \'통일벼\'를 만들었어요. 농생대는 원래 수원에 있다가 2003년 관악으로 왔고, 2025년에는 스마트시스템과학과가 새로 생겼어요.',q:'농대에서 배우는 것 중 가장 뜻밖이었던 건 뭐예요?'},
'경영대학':{t:'사람과 돈, 아이디어를 움직이는 법을 배워요',dep:'경영',s:'경영대학에서는 회사가 어떻게 물건을 만들고, 알리고, 돈을 관리하고, 사람과 함께 일하는지 배워요. 기업뿐 아니라 여러 조직을 이끄는 데도 쓰여요.\n서울대에서는 1975년에 경영대학이 생겼고, 학과는 경영학과 하나예요. 창업을 배우는 \'벤처경영학\' 연합전공도 있어요.',q:'팀 과제에서 가장 기억에 남는 일은 뭐예요?'},
'사범대학':{t:'선생님과 교육 전문가를 길러요',dep:'교육 국어교육 영어교육 불어교육 독어교육 사회교육 역사교육 지리교육 윤리교육 수학교육 물리교육 화학교육 생물교육 지구과학교육 체육교육',s:'사범대학에서는 과목 지식과 함께 "어떻게 하면 잘 배울 수 있을까?"를 연구해요. 중·고등학교 교사는 물론 교육 연구나 정책 분야로도 나아가요.\n서울대에서는 1895년 문을 연 한성사범학교를 사범대의 뿌리로 봐요. 국어교육, 수학교육, 체육교육처럼 과목별로 나뉜 학과가 많고, 지금까지 약 3만 명이 졸업했어요.',q:'교생 실습에서 만난 학생들은 어땠어요?'},
'생활과학대학':{t:'먹고 입고 함께 사는 일을 과학으로 풀어요',dep:'소비자아동 식품영양 의류',s:'생활과학대학에서는 음식, 옷, 가족, 소비처럼 가장 가까운 생활을 연구해 삶의 질을 높여요. 실험도 하고, 사람과 사회도 조사해요.\n서울대에서는 전공이 달라도 \'생활과학의 이해\' 수업을 함께 들어요. 사범대의 \'가정과\'에서 출발해 1968년 가정대학으로 독립했고, 1997년에 지금 이름이 됐어요.',q:'일상이 다르게 보인 수업이 있어요?'},
'수의과대학':{t:'동물의 건강을 지켜 사람과 지구도 지켜요',dep:'수의예 수의',s:'수의과대학에서는 반려동물과 가축, 야생동물의 병을 예방하고 치료하는 법을 배워요. 동물이 사람에게 옮기는 병과 먹거리 안전도 연구해요. 수의사가 되려면 6년을 공부해요.\n서울대에서는 캠퍼스 안에 동물병원이 있고, 다친 야생동물을 치료하는 서울시 야생동물센터도 운영해요. 2019년에는 미국수의사회의 교육 인증을 받았어요.',q:'캠퍼스에서 동물을 만난 적 있어요?'},
'약학대학':{t:'약을 만들고 안전하게 쓰는 법을 연구해요',dep:'약 제약',s:'약학대학에서는 약이 몸에서 어떻게 작용하는지, 새로운 약을 어떻게 만드는지 배워요. 6년을 공부하고 약사, 신약 연구자 등으로 일해요.\n서울대에서는 1915년에 생긴 조선약학강습소를 약대의 뿌리로 봐요. 약학과와 제약학과가 있고, 신약 연구도 활발해요.',q:'약대에 가려면 어떤 과목을 좋아해야 해요?'},
'미술대학':{t:'생각을 눈에 보이는 작품으로 만들어요',dep:'동양화 서양화 조소 공예 디자인',s:'미술대학에서는 그리기만 배우지 않아요. 세상을 관찰하고 떠오른 생각을 그림, 조각, 공예, 디자인, 영상으로 표현해요.\n서울대에서는 도자기 가마, 한지를 만드는 방, 돌을 깎는 작업장에서 직접 작품을 만들어요. 1946년 예술대학 미술부로 출발했어요.',q:'졸업 전시를 본 적 있어요?'},
'음악대학':{t:'연주하고, 만들고, 연구해요',dep:'성악 작곡 음악학 피아노 관현악 국악',s:'음악대학에서는 노래와 악기 연주뿐 아니라 작곡, 음악의 역사와 이론까지 배워요.\n서울대에서는 1959년 국내 대학 가운데 처음으로 국악 전공을 열었어요. 그래서 서양 음악과 국악을 한곳에서 배워요. 공연을 여는 콘서트홀도 있어요.',q:'기억에 남는 공연이나 축제가 있어요?'},
'법학전문대학원':{t:'법으로 문제를 해결하는 사람을 길러요',dep:'',s:'법학전문대학원에서는 판사, 검사, 변호사가 되려는 사람이 대학을 졸업한 뒤 법을 배워요. 대학에서 어떤 전공을 했든 지원할 수 있어요.\n서울대에서는 1895년 문을 연 법관양성소를 뿌리로 봐요. 헤이그 특사로 알려진 이준 열사가 첫 졸업생 중 한 명이에요. 지금의 대학원은 2009년에 문을 열었어요.',q:'로스쿨에 가는 친구들은 어떤 학과를 나왔어요?'}
};
const CL=Object.keys(INFO),para=s=>s.split('\n').map(x=>`<p>${x}</p>`).join('');
/* ───── 2. 상태 ───── */
const $=i=>document.getElementById(i),D=window.CAMPUS,BUS=window.BUS,KEY='snu-3d-map-v01';
const toward=n=>{const c=String(n).charCodeAt(String(n).length-1)-44032;return n+(c<0||c>11171?'(으)로':c%28&&c%28!=8?'으로':'로')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const blank=team=>({team,step:'idle',id:null,place:null,auto:'',name:'',cat:null,txt:''}); /* step: idle 대기, pick 위치 누르기, write 범례와 내용 */
let S={tab:'tour',grp:'col',i:-1,pins:[],course:[],draft:blank('1'),col:null,walk:{at:null,seen:[],m:0,min:0,lock:false}};
const good=d=>d&&Array.isArray(d.pins)&&Array.isArray(d.course)&&d.draft;
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

const start=saved=>{
const T=THREE,G=D.grid,un=p=>{const o=[];for(let i=0;i<p.length;i+=2)o.push([p[i]/10,p[i+1]/10]);return o};
const W=(G.nx-1)*G.s,H=(G.nz-1)*G.s,cx=G.x+W/2,cz=G.z+H/2;
const h0=(x,z)=>{const u=Math.min(G.nx-1.001,Math.max(0,(x-G.x)/G.s)),v=Math.min(G.nz-1.001,Math.max(0,(z-G.z)/G.s)),i=u|0,j=v|0,a=u-i,b=v-j,g=(m,n)=>G.h[n*G.nx+m]/10;return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b};
const FINE=[],hAt=(x,z)=>{for(const p of FINE)if(x>p.x&&x<p.x+p.w&&z>p.z&&z<p.z+p.d)return p.walk(x,z);return h0(x,z)}; /* FINE: 사진대로 따로 만든 땅(3-1) */
const mid=p=>{let a=0,x=0,z=0;for(let i=0;i<p.length;i++){const[q,r]=p[i],[s,t]=p[(i+1)%p.length],c=q*t-s*r;a+=c;x+=(q+s)*c;z+=(r+t)*c}return a?[x/3/a,z/3/a]:p[0]};
const near=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>z!=e>z&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c};

/* ───── 3. 지형: OSM 길과 녹지를 그린 그림을 고도 격자에 입힘 ───── */
const K=innerWidth>860?2.2:1.6,cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;const g=cv.getContext('2d',{willReadFrequently:true});
g.setTransform(K,0,0,K,-G.x*K,-G.z*K);g.lineCap=g.lineJoin='round';
const line=(p,close)=>{g.beginPath();p.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));if(close)g.closePath()};
g.fillStyle='#8fbf7a';g.fillRect(G.x,G.z,W,H);
const roads=D.r.map(r=>({...r,q:un(r.p)})),bl=D.b.map(b=>({...b,q:un(b.p)})),ar=D.a.map(a=>({...a,q:un(a.p)})),camp=un(D.campus);
const car=r=>!/footway|steps|path|track/.test(r.k);
g.strokeStyle=g.fillStyle='#e6ebdc';for(const r of roads)if(car(r)){line(r.q);g.lineWidth=r.w+34;g.stroke()}for(const b of bl){line(b.q,1);g.lineWidth=30;g.stroke();g.fill()}
const fill={wood:'#8fbf7a',grass:'#b5dc93',pitch:'#7fc08a',water:'#5bb4e5',stadium:'#d98a5f'};
for(const k of['wood','grass','stadium','pitch','water'])for(const a of ar)if(a.k==k){line(a.q,1);g.fillStyle=a.k=='pitch'&&/tennis/.test(a.s)?'#5f9fc9':fill[k];g.fill();if(k=='pitch'){g.strokeStyle='#ffffffcc';g.lineWidth=1.2;g.stroke()}}
g.fillStyle='#efebe3';g.beginPath();g.ellipse(-318.6,-992,27,21,.12,0,7);g.fill();
for(const pass of[0,1])for(const r of roads){if(/footway|path|steps|track|pedestrian/.test(r.k)){if(pass){line(r.q);g.lineWidth=r.w;g.strokeStyle=r.k=='steps'?'#c9a37d':'#f7efdf';g.stroke()}}else{line(r.q);g.lineWidth=r.w+(pass?0:2.4);g.strokeStyle=pass?'#ffffff':'#b9c4cc';g.stroke()}}
const wood=g.getImageData(0,0,cv.width,cv.height).data;
line(camp,1);g.strokeStyle='#1b64da';g.lineWidth=4;g.setLineDash([14,10]);g.stroke();g.setLineDash([]);

/* ───── 3-1. 잔디광장과 자하연의 땅: 항공사진에서 잰 자리와 현장 사진을 보고 만듦. 지형 격자(15m)로는 못 그리는 단차와 물가를 촘촘한 땅으로 바꿔 끼움 ───── */
const sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
/* 광장 좌표 s: 아래 찻길을 따라 북동쪽으로[m], t: 찻길에서 행정관 쪽으로[m]. LY: 잔디 바닥 높이 */
const LY=91.3,lw=(s,t)=>[-190+.722*s+.692*t,-338-.692*s+.722*t],lu=(x,z)=>[(x+190)*.722-(z+338)*.692,(x+190)*.692+(z+338)*.722];
const DECK=[[0,13],[106,13],[106,25],[114,25],[114,82],[4,82],[0,58]],POOL=[[22,72],[35,72],[35,80],[22,80]],STA=[[26,33],[56,62]];
const lawnG=(x,z)=>{const o=h0(x,z),[s,t]=lu(x,z);if(near(DECK,s,t))return Math.min(o,LY-.15);
 if(t>=82&&s>-6&&s<126)return mix(LY,o,Math.max(sm(82,97,t),sm(114,126,s),sm(4,-5,s)));
 if(s>=106&&s<126&&t>13)return mix(LY,o,Math.max(sm(114,126,s),1-sm(13,30,t)));return o};
const lawnW=(x,z)=>{const[s,t]=lu(x,z);if(near(DECK,s,t))return LY;
 if(t>1&&t<13&&s>0&&s<97){if(s<26||s>62)return LY;return mix(h0(...lw(s,1)),LY,Math.min(1,Math.max(0,(t-2)/11)))}
 if(s>106&&s<114&&t>12&&t<25)return mix(h0(...lw(110,12)),LY,(t-12)/13);return lawnG(x,z)};
/* 자하연: PY 물 높이, POND 물가, DK 물가에서 물 위로 나온 나무 데크 */
const PY=93,POND=[[-6,-368.3],[-.5,-369.6],[5.8,-366.9],[11.3,-361],[17.6,-355.5],[23.1,-352.8],[27.6,-347.4],[28.5,-340.2],[24.5,-335.2],[18.5,-332.6],[13,-334],[5.8,-336.4],[-1.5,-338.9],[-5,-341],[-6.2,-343],[-2.4,-345.2],[2.4,-345.9],[.4,-348.9],[-3.7,-353.7],[-8.7,-356.9],[-10.1,-361.5],[-9.2,-365]],DK=[[-13.5,-366.5],[-6.4,-367.6],[-4.2,-357],[-11.5,-354.6]];
const pdist=(Q,x,z)=>{let d=1e9;for(let i=0;i<Q.length;i++){const[a,b]=Q[i],[c,e]=Q[(i+1)%Q.length],u=c-a,v=e-b,k=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)));d=Math.min(d,Math.hypot(x-a-u*k,z-b-v*k))}return near(Q,x,z)?-d:d},shore=(x,z)=>pdist(POND,x,z); /* 다각형 가장자리까지 거리. 안쪽은 음수 */
const pondG=(x,z)=>{const d=shore(x,z);return d<0?PY+.3-1.6*Math.min(1,-d/1.6):mix(PY+.3,h0(x,z),sm(0,8.5,d))},pondW=(x,z)=>near(DK,x,z)?PY+.95:pondG(x,z);
/* 대운동장 좌표 u: 남쪽으로, v: 서쪽(찻길)으로[m]. 운동장과 코트는 평평하게 고르고 바깥은 원래 비탈로 이어 줌 */
const FY=75.3,BY=74.5,fw=(u,v)=>[-170.6-.571*u-.821*v,-808.2+.821*u-.571*v],fu=(x,z)=>[(x+170.6)*-.571+(z+808.2)*.821,(x+170.6)*-.821-(z+808.2)*.571];
const rect=(u,v,a,b,c,d)=>Math.hypot(Math.max(a-u,0,u-b),Math.max(c-v,0,v-d)),oval=(u,v)=>Math.hypot(Math.max(Math.abs(u)-42.2,0),v)-52;
const flat=(L,o)=>{let D=1e9,y=0,r=0,w=0;for(const[d,h,R]of L){if(d<=0)return h;const k=1/(d*d);y+=h*k;r+=R*k;w+=k;D=Math.min(D,d)}return mix(y/w,o,sm(0,r/w,D))};
const fieldG=(x,z)=>{const[u,v]=fu(x,z);return flat([[Math.min(oval(u,v),rect(u,v,-66,62,0,57.6)),FY,20],[rect(u,v,-38,37,57.7,77),BY,10]],h0(x,z))};
/* 테니스장: [이름, 면 수, 바닥, 높이]. 1~8은 흙, 9~14는 인조잔디, 공대 세 면은 흙 */
const TEN=[['1-3',3,'clay',97.4],['4-6',3,'clay',97.4],['7-8',2,'clay',97.4],['9-11',3,'turf',97.4],['12-14',3,'turf',97.4],['A',1,'clay',104.2],['B&C',2,'clay',110]].map(([n,c,kind,y])=>{const a=ar.find(a=>(a.n||'').endsWith('테니스장 '+n));if(!a)return;let q=a.q.slice(0,4);const l=i=>Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1])/c;if(Math.abs(l(1)-14)<Math.abs(l(0)-14))q=[...q.slice(1),q[0]]; /* 코트가 나란히 놓인 변을 앞으로 */return{q,c,kind,y,eng:/공과/.test(a.n)}}).filter(Boolean);
const tenG=e=>{const L=TEN.filter(t=>t.eng==e);return(x,z)=>flat(L.map(t=>[pdist(t.q,x,z)-.8,t.y,e?5:9]),h0(x,z))};
const BIG=innerWidth>860;
for(const[i,j,n,m,e,k,ground,walk,paint]of[[19,64,12,12,7,BIG?8:5,lawnG,lawnW],[31,67,5,5,12,BIG?14:9,pondG,pondW],[13,30,16,17,9,BIG?8:4,fieldG,fieldG,g=>paintField(g)],[39,28,11,12,7,BIG?9:6,tenG(false),tenG(false),g=>paintTen(g,0,false)],[16,103,7,5,7,BIG?10:6,tenG(true),tenG(true),g=>paintTen(g,0,true)]])FINE.push({i,j,n,m,e,k,ground,walk,paint,x:G.x+i*G.s,z:G.z+j*G.s,w:n*G.s,d:m*G.s});
{const a=ar.find(a=>a.n=='자하연');if(a){a.q=POND.filter(p=>!near(DK,...p));a.q.splice(-1,1);a.q.push([-4.2,-357],[-6.4,-367.6])}} /* 데크 위로는 걸을 수 있음 */
const crisp=g=>{for(const pass of[0,1])for(const r of roads){const w=/footway|path|steps|track|pedestrian/.test(r.k);if(w&&!pass)continue;g.beginPath();r.q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=r.w+(w||pass?0:2.4);g.strokeStyle=w?r.k=='steps'?'#c9a37d':'#f7efdf':pass?'#ffffff':'#b9c4cc';g.stroke()}};
/* 대운동장 바닥: 붉은 8레인 트랙, 진한 초록 인조잔디, 연두색 반달 두 곳, 가운데 '샤', 파란 매트, 서쪽 농구장 */
const paintField=g=>{const L=(c,w)=>{g.strokeStyle=c;g.lineWidth=w},R=(c,u,v,w,h)=>{g.fillStyle=c;g.fillRect(u,v,w,h)},ov=(r,c)=>{g.beginPath();g.arc(42.2,0,r,-Math.PI/2,Math.PI/2);g.arc(-42.2,0,r,Math.PI/2,Math.PI*1.5);g.closePath();if(c){g.fillStyle=c;g.fill()}},box=(u,v,w,h)=>g.strokeRect(u,v,w,h),arc=(u,v,r,a,b)=>{g.beginPath();g.arc(u,v,r,a,b);g.stroke()};
 const M=g.getTransform(),loc=()=>{g.setTransform(M);g.transform(-.571,.821,-.821,-.571,-170.6,-808.2)};
 loc();g.save();g.beginPath();g.rect(-140,-90,280,136);g.clip();ov(80,'#a9d383');g.restore();R('#a9d383',-72,44,146,33);g.setTransform(M);crisp(g);loc();
 ov(52,'#b98a7e');R('#b98a7e',-66,0,128,56.5);ov(46.3,'#dc7560');R('#dc7560',-56,36,112,16.5);ov(36.5,'#97d5b4');
 L('#fff3ee',.2);for(let i=0;i<9;i++){ov(36.6+i*1.22);g.stroke()}L('#fff3ee',.35);g.beginPath();g.moveTo(42.2,36.5);g.lineTo(42.2,46.3);g.stroke();
 for(let i=0;i<20;i++)R(i%2?'#4f9f58':'#58ab61',-52+i*5.2,-32.5,5.25,65);
 L('#f4fbf2',.28);box(-51.2,-31.6,102.4,63.2);g.beginPath();g.moveTo(0,-31.6);g.lineTo(0,31.6);g.stroke();arc(0,0,9.15,0,7);for(const s of[-1,1]){box(s<0?-51.2:34.7,-20.15,16.5,40.3);box(s<0?-51.2:45.7,-9.15,5.5,18.3);arc(s*40.2,0,9.15,s<0?-.925:Math.PI-.925,s<0?.925:Math.PI+.925)}
 g.fillStyle='#ffffff';const P=(q,k=.6,x=.4,y=4.4)=>{g.beginPath();q.forEach(([a,b],i)=>i?g.lineTo(x+a*k,y-b*k):g.moveTo(x+a*k,y-b*k));g.closePath();g.fill()};P([[-9.1,0],[-.6,9.1],[7.9,0],[5.6,0],[-.6,6.6],[-6.8,0]]);P([[6.1,-.6],[8.3,-.6],[8.3,9.8],[10.4,9.8],[10.4,11.4],[8.3,11.4],[8.3,12.3],[10.4,12.3],[10.4,13.9],[8.3,13.9],[8.3,15.2],[4.4,15.2],[4.4,13.4],[6.1,13.4]]);
 g.fillStyle='#d9b27e';g.beginPath();g.moveTo(-70,3);g.lineTo(-57,22);g.lineTo(-54.5,0);g.closePath();g.fill(); /* 북쪽 모래 부채꼴 */
 R('#dc7560',54,-4,21,8);R('#dc7560',59.6,-21,1.8,42);R('#3f8fd0',-44,48.5,10,7);R('#3f8fd0',28,48.5,10,7);
 R('#d8705c',-38,58.8,75,17.7);for(const u of[-36,1.2]){R('#97d5b4',u,61,33.6,14.2);L('#ffffff',.22);box(u+1.2,61.8,31.2,12.6);g.beginPath();g.moveTo(u+16.8,61.8);g.lineTo(u+16.8,74.4);g.stroke();arc(u+16.8,68.1,1.8,0,7);for(const s of[-1,1]){const e=u+16.8+s*15.6;box(s<0?e:e-5.8,65.6,5.8,5);arc(e-s*1.6,68.1,6.2,s<0?-1.45:Math.PI-1.45,s<0?1.45:Math.PI+1.45)}}
 g.setTransform(M)};
/* 테니스 코트 바닥: 흙은 모래색, 인조잔디는 붉은 테두리에 초록 */
const tax=t=>{const[p,q,,r]=t.q,A=Math.hypot(q[0]-p[0],q[1]-p[1]),B=Math.hypot(r[0]-p[0],r[1]-p[1]);return{p,A,B,a:[(q[0]-p[0])/A,(q[1]-p[1])/A],b:[(r[0]-p[0])/B,(r[1]-p[1])/B]}};
const paintTen=(g,_,e)=>{const M=g.getTransform();for(const t of TEN)if(t.eng==e){const{p,A,B,a,b}=tax(t),turf=t.kind=='turf';g.beginPath();t.q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=g.strokeStyle=turf?'#cf6f58':'#dfb487';g.lineWidth=1.8;g.stroke();g.fill();
  g.transform(a[0],a[1],b[0],b[1],p[0],p[1]);if(!turf)for(let i=0;i<700;i++){g.fillStyle=i%2?'#d6a878':'#e6c098';g.globalAlpha=.45;g.fillRect(rnd2()*(A-3),rnd2()*(B-1),1+rnd2()*2,.4+rnd2()*.5)}g.globalAlpha=1;
  for(let i=0;i<t.c;i++){const x=A*(i+.5)/t.c-5.485,y=B/2-11.885;if(turf){g.fillStyle='#62b487';g.fillRect(x-1.1,y-2.6,13.17,28.97)}g.strokeStyle='#ffffff';g.lineWidth=.2;g.strokeRect(x,y,10.97,23.77);g.strokeRect(x+1.37,y,8.23,23.77);g.strokeRect(x+1.37,y+5.485,8.23,12.8);g.beginPath();g.moveTo(x+5.485,y+5.485);g.lineTo(x+5.485,y+18.285);g.stroke()}g.setTransform(M)}};
/* 땅 그림: 큰 지도 그림을 깔고 그 위에 포장과 길을 또렷하게 다시 그림 */
const rnd2=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();
const paintFine=(f,no)=>{const c=document.createElement('canvas'),k=f.k;c.width=f.w*k;c.height=f.d*k;const g=c.getContext('2d');g.drawImage(cv,(f.x-G.x)*K,(f.z-G.z)*K,f.w*K,f.d*K,0,0,c.width,c.height);
 const world=()=>g.setTransform(k,0,0,k,-f.x*k,-f.z*k),poly=q=>{g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()};g.lineCap=g.lineJoin='round';
 if(f.paint){world();f.paint(g)}else if(no){world();
  g.fillStyle='#8fbf7a';poly(POND);g.lineWidth=17;g.strokeStyle='#8fbf7a';g.stroke();g.fill();
  /* 물가 벽돌 마당 */const B=[[-7,-371],[-13,-374],[-23,-361.5],[-17.4,-349],[-10,-348],[-6,-355]];g.save();poly(B);g.fillStyle='#d8bfa8';g.fill();g.clip();g.fillStyle='#ccb199';for(let i=0;i<44;i++)for(let j=0;j<44;j++)if((i+j)%2)g.fillRect(-27+i*.55,-376+j*.7,.5,.32);g.restore();
  for(const r of roads)if(/footway|path|steps|pedestrian/.test(r.k)){g.beginPath();r.q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=r.w+.5;g.strokeStyle='#cfc4b0';g.stroke();g.lineWidth=r.w;g.strokeStyle=r.k=='steps'?'#c9a37d':'#f3ead9';g.stroke();if(r.k=='steps'){g.setLineDash([.35,.45]);g.lineCap='butt';g.strokeStyle='#a9835c';g.stroke();g.setLineDash([]);g.lineCap='round'}}
  poly(POND);g.lineWidth=2.6;g.strokeStyle='#a59c88';g.stroke();g.fillStyle='#4d6f5c';g.fill()}
 else{g.setTransform(k*.722,-k*.692,k*.692,k*.722,(-190-f.x)*k,(-338-f.z)*k);
  const R=(c,s,t,w,h)=>{g.fillStyle=c;g.fillRect(s,t,w,h)},pave=(s,t,w,h,u=1.6)=>{R('#e4e3df',s,t,w,h);g.fillStyle='#cfcec9';for(let a=s;a<s+w;a+=u)g.fillRect(a,t,.08,h);for(let b=t;b<t+h;b+=u)g.fillRect(s,b,w,.08)};
  pave(-15,-1,12,103);for(let t=2;t<100;t+=7){R('#89919a',-15,t,12,3.2);g.fillStyle='#dfe2e4';for(let i=0;i<46;i++)g.fillRect(-14.8+rnd2()*11.5,t+rnd2()*3,.2,.2)} /* 남서쪽 어두운 돌띠 길 */
  pave(-3,-2.6,121,16);for(let s=3;s<112;s+=8)R('#7d858d',s,-2.6,2.2,15); /* 처마 아래 정류장 보도 */
  pave(114,8,10,92);pave(-3,82,121,19);R('#8a6f55',-3,4,3,54);R('#9cc77f',-2.8,4.2,2.6,53.6);
  R('#5a6068',98,-2,8,15);g.strokeStyle='#f0a43a';g.lineWidth=.5;for(let t=0;t<13;t+=1.6){g.beginPath();g.moveTo(98.2,t);g.lineTo(99.6,t+1);g.stroke()} /* 지하주차장 들어가는 길 */
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ren.capabilities.getMaxAnisotropy();return t};
const fineMesh=(f,no)=>{const X=f.n*f.e,Z=f.m*f.e,p=[],uv=[],ix=[];for(let j=0;j<=Z;j++)for(let i=0;i<=X;i++){const x=f.x+f.w*i/X,z=f.z+f.d*j/Z;p.push(x,f.ground(x,z),z);uv.push(i/X,1-j/Z);if(i&&j){const k=j*(X+1)+i,q=k-X-1;ix.push(q-1,k-1,k,q-1,k,q)}}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setIndex(ix);o.computeVertexNormals();const m=new T.Mesh(o,new T.MeshLambertMaterial({map:paintFine(f,no)}));m.receiveShadow=true;return m};

const scene=new T.Scene();scene.background=new T.Color('#d9ecfa');scene.fog=new T.Fog('#d9ecfa',2600,6200);
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;$('stage').prepend(ren.domElement);ren.domElement.addEventListener('webglcontextrestored',()=>{ren.shadowMap.needsUpdate=true;dirty=true});
const cam=new T.PerspectiveCamera(42,1,2,9000);
scene.add(new T.HemisphereLight('#ffffff','#b9c9a8',1.75));const sun=new T.DirectionalLight('#fff6e6',2.1);sun.position.set(cx-900,1500,cz-700);sun.target.position.set(cx,100,cz);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0006;sun.shadow.normalBias=1.2;Object.assign(sun.shadow.camera,{left:-1500,right:1500,top:1600,bottom:-1600,near:100,far:4200});scene.add(sun,sun.target);
{const n=G.nx*G.nz,p=new Float32Array(n*3),uv=new Float32Array(n*2),ix=[];
for(let j=0;j<G.nz;j++)for(let i=0;i<G.nx;i++){const k=j*G.nx+i;p.set([G.x+i*G.s,G.h[k]/10,G.z+j*G.s],k*3);uv.set([i/(G.nx-1),1-j/(G.nz-1)],k*2);if(i&&j&&!FINE.some(f=>i>f.i&&i<=f.i+f.n&&j>f.j&&j<=f.j+f.m))ix.push(k-G.nx-1,k-1,k,k-G.nx-1,k,k-G.nx)}
const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(p,3));o.setAttribute('uv',new T.BufferAttribute(uv,2));o.setIndex(ix);o.computeVertexNormals();
const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=ren.capabilities.getMaxAnisotropy();const m=new T.Mesh(o,new T.MeshLambertMaterial({map:tx}));m.receiveShadow=true;m.name='land';scene.add(m);FINE.forEach((f,i)=>m.add(fineMesh(f,i)));
const v=[],q=[],edge=[];for(let i=0;i<G.nx;i++)edge.push([i,0]);for(let j=1;j<G.nz;j++)edge.push([G.nx-1,j]);for(let i=G.nx-2;i>=0;i--)edge.push([i,G.nz-1]);for(let j=G.nz-2;j>=0;j--)edge.push([0,j]);
edge.forEach(([i,j],k)=>{const x=G.x+i*G.s,z=G.z+j*G.s;v.push(x,G.h[j*G.nx+i]/10,z,x,10,z);if(k)q.push(k*2-2,k*2-1,k*2,k*2,k*2-1,k*2+1)});
const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(v,3));s.setIndex(q);s.computeVertexNormals();scene.add(new T.Mesh(s,new T.MeshLambertMaterial({color:'#b89b78',side:T.DoubleSide})))}

/* ───── 4. 건물 ───── */
const wc=document.createElement('canvas');wc.width=wc.height=64;{const w=wc.getContext('2d');w.fillStyle='#fff';w.fillRect(0,0,64,64);w.fillStyle='#a9bccd';w.fillRect(12,14,40,32);w.fillStyle='#c6d6e3';w.fillRect(12,14,40,10)}
const wt=new T.CanvasTexture(wc);wt.colorSpace=T.SRGBColorSpace;wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(1/4.4,1/3.8);wt.anisotropy=4;
const mats={},mat=c=>mats[c]??=[new T.MeshLambertMaterial({color:new T.Color(c).lerp(new T.Color('#fff'),.72)}),new T.MeshLambertMaterial({color:new T.Color(c).lerp(new T.Color('#fff'),.5),map:wt})];
const plain=['#ffffff','#eef1f4'].map(c=>new T.MeshLambertMaterial({color:c})),PL=[plain[0],new T.MeshLambertMaterial({color:'#eef2f5',map:wt})],OUT=[new T.MeshLambertMaterial({color:'#e3e6e3'}),new T.MeshLambertMaterial({color:'#d3d8d6'})],DIM=[new T.MeshLambertMaterial({color:'#f1f3f5'}),new T.MeshLambertMaterial({color:'#e3e7eb'})],HOT=[new T.MeshLambertMaterial({color:'#ffd43b',emissive:'#6b4a00',emissiveIntensity:.35}),new T.MeshLambertMaterial({color:'#ffc933',map:wt,emissive:'#6b4a00',emissiveIntensity:.3})];
const box=new Map(),pick=[],skin=(b,m)=>{b.mesh.material=m;for(const c of b.mesh.children)c.visible=m!=GHOST};
const wall=(q,y,h,m)=>{const s=new T.Shape(q.map(([x,z])=>new T.Vector2(x,-z))),o=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});o.rotateX(-Math.PI/2);o.translate(0,y,0);const e=new T.Mesh(o,m);e.castShadow=e.receiveShadow=true;return e};
const solid=(o,c,x,y,z,ry=0)=>{const m=new T.Mesh(o,new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;scene.add(m);return m};
for(const b of bl){b.m=mid(b.q);const hs=b.q.map(([x,z])=>hAt(x,z)),lo=Math.min(...hs),hi=Math.max(...hs);b.y0=lo-2;b.top=(b.f>=10?lo:(lo+hi)/2)+b.h;if(b.top<hi+3)b.top=hi+3;
 b.mat=b.o?OUT:b.c&&COL[b.c]?mat(COL[b.c]):PL;
 if(b.i=='252233408'){/* 미술관: 가운데 기둥만 땅에 닿은 모습을 단순하게 표현 */const c=b.m,k=b.q.map(([x,z])=>[c[0]+(x-c[0])*.32,c[1]+(z-c[1])*.32]);scene.add(wall(k,lo-2,hi-lo+10,new T.MeshLambertMaterial({color:'#98a4b0'})));b.mesh=wall(b.q,hi+7,13,[new T.MeshLambertMaterial({color:'#ffffff'}),new T.MeshLambertMaterial({color:'#d5e3ee'})]);b.top=hi+20;b.mat=b.mesh.material}
 else b.mesh=wall(b.q,b.y0,b.top-b.y0,b.mat);
 b.mesh.userData=b;scene.add(b.mesh);pick.push(b.mesh);box.set(b.i,b)}
{const a=box.get('439704951');if(a)solid(new T.SphereGeometry(6.5,24,14,0,Math.PI*2,0,Math.PI/2),'#dfe6ec',a.m[0],a.top,a.m[1]);
 const r=box.get('439704947');if(r){const s=solid(new T.SphereGeometry(6,24,12,0,Math.PI*2,0,1.1),'#ffffff',r.m[0],r.top+3,r.m[1]);s.rotation.set(2.4,0,.4);s.material.side=T.DoubleSide}
}
/* ───── 4-1. 대표 건물: 공개된 설명과 바닥 모양에 맞춰 따로 만든 모형. 사진이 생기면 여기 숫자를 고치면 됨 ───── */
const UP=new T.Vector3(0,1,0),lam=(color,o={})=>new T.MeshLambertMaterial({color,...o});
const deco=(b,m)=>{m.castShadow=m.receiveShadow=true;m.userData=b;b.mesh.add(m);return m};
const pat=(w,h,rw,rh,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/rw,1/rh);t.anisotropy=8;return t};
{/* 도서관. 본관: 1975년 콘크리트 건물. 관정관: 길이 165m, 폭 30m, 높이 42.75m. 위쪽 세 층이 본관 지붕 위를 건너감 */
const L=box.get('148286730'),K=box.get('329398175');if(L&&K){
 const con=[lam('#d8d4ca'),lam('#fff',{map:pat(64,64,3.6,3.8,g=>{g.fillStyle='#cfc8ba';g.fillRect(0,0,64,64);g.fillStyle='#72818d';g.fillRect(14,16,36,34);g.fillStyle='#e2dccf';g.fillRect(0,0,64,9);g.fillStyle='#bdb5a5';g.fillRect(0,9,64,3);g.fillRect(0,0,5,64)})})];
 const fin=[lam('#e6e8ea'),lam('#fff',{map:pat(96,96,4.8,4.5,g=>{g.fillStyle='#c9cdd0';g.fillRect(0,0,96,96);for(let i=0;i<6;i++){g.fillStyle='#5f7486';g.fillRect(i*16+9,6,6,84);g.fillStyle='#eef0f1';g.fillRect(i*16,0,3,96)}g.fillStyle='#aab1b6';g.fillRect(0,0,96,4)})})];
 const gls=[lam('#dfe3e6'),lam('#fff',{map:pat(64,64,3.2,4.4,g=>{g.fillStyle='#86a3b8';g.fillRect(0,0,64,64);g.fillStyle='#a9c2d2';g.fillRect(0,0,64,26);g.fillStyle='#e4e8ea';g.fillRect(0,0,5,64);g.fillRect(0,0,64,5)})})];
 L.real=K.real=1;L.mat=con;L.mesh.material=con;
 const o=[-4.8,-110.7],u=[.728,-.686],n=[-.686,-.728],f=(s,t)=>[o[0]+u[0]*s+n[0]*t,o[1]+u[1]*s+n[1]*t],blk=(s0,s1,t0,t1,y0,y1,m)=>deco(K,wall([f(s0,t0),f(s1,t0),f(s1,t1),f(s0,t1)],y0,y1-y0,m));
 const top=108+42.75,bot=Math.max(L.top+3,top-14);K.y0=hAt(...K.m)-6;scene.remove(K.mesh);pick.splice(pick.indexOf(K.mesh),1);K.mesh=wall(K.q,K.y0,L.top+1-K.y0,gls);K.mat=gls;K.mesh.userData=K;scene.add(K.mesh);pick.push(K.mesh);K.top=top;
 blk(-27,138,0,30,bot,top,fin); /* 본관 위를 건너는 위쪽 세 층 */
 blk(-26,9,1,29,106,bot,fin);blk(110,121,1,29,112,bot,fin); /* 양쪽에서 떠받치는 기둥 건물 */
 blk(-24,135,3,27,top,top+1.6,[lam('#cfd4d8'),lam('#b9c0c6')]);
 for(const s of[22,44,66,88,106])blk(s,s+1.2,15,29,L.top-1,bot,[lam('#9aa4ac'),lam('#9aa4ac')])}}
{/* 규장각: 네 층 건물에 얹은 큰 기와지붕. 처마가 밖으로 나오고 모서리가 살짝 들림 */
const k=box.get('238935852');if(k){k.real=1;let Lm=0,ang=0;k.q.forEach((p,i)=>{const n=k.q[(i+1)%k.q.length],l=Math.hypot(n[0]-p[0],n[1]-p[1]);if(l>Lm){Lm=l;ang=Math.atan2(n[1]-p[1],n[0]-p[0])}});
 const c=Math.cos(ang),s=Math.sin(ang),loc=k.q.map(([x,z])=>[x*c+z*s,-x*s+z*c]),X=loc.map(p=>p[0]),Z=loc.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z),mx=(x0+x1)/2,mz=(z0+z1)/2,wx=mx*c-mz*s,wz=mx*s+mz*c;
 const eave=k.top-3,a=(x1-x0)/2+3.4,b=(z1-z0)/2+3.4,H=11.5,gab=b*.34,G4=new T.Group();
 k.mat=[lam('#d9d3c6'),lam('#fff',{map:pat(64,64,4.6,4.4,g=>{g.fillStyle='#e8e2d5';g.fillRect(0,0,64,64);g.fillStyle='#6d7f8c';g.fillRect(16,14,32,34);g.fillStyle='#8b5a44';g.fillRect(16,14,32,3);g.fillRect(16,45,32,3);g.fillRect(16,14,3,34);g.fillRect(45,14,3,34);g.fillRect(30,14,3,34);g.fillStyle='#d2cabb';g.fillRect(0,58,64,6)})})];
 scene.remove(k.mesh);pick.splice(pick.indexOf(k.mesh),1);k.mesh=wall(k.q,k.y0,eave-k.y0,k.mat);k.mesh.userData=k;scene.add(k.mesh);pick.push(k.mesh);
 const xs=[],zs=[];for(let i=0;i<=20;i++){xs.push(gab*i/20)}for(let i=0;i<=30;i++)xs.push(gab+.02+(2*a-2*gab-.04)*i/30);for(let i=0;i<=20;i++)xs.push(2*a-gab+gab*i/20);for(let i=0;i<=44;i++)zs.push(2*b*i/44);
 const hy=(X,Z)=>{const dx=Math.min(X,2*a-X),dz=Math.min(Z,2*b-Z),t=(dx<=gab?Math.min(dx,dz):dz)/b,e=Math.pow(Math.abs(X-a)/a,7)*Math.pow(Math.abs(Z-b)/b,7);return H*(.62*t+.38*t*t)+e*2.2};
 const v=[],uv=[],ix=[];xs.forEach((X,i)=>zs.forEach((Z,j)=>{const dx=Math.min(X,2*a-X),dz=Math.min(Z,2*b-Z);v.push(X-a,hy(X,Z),Z-b);uv.push(dx<=gab&&dx<dz?Z:X,0);if(i&&j){const p=i*zs.length+j,q=p-zs.length;ix.push(q-1,q,p,q-1,p,p-1)}}));
 const gm=new T.BufferGeometry();gm.setAttribute('position',new T.Float32BufferAttribute(v,3));gm.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gm.setIndex(ix);gm.computeVertexNormals();
 G4.add(new T.Mesh(gm,lam('#fff',{side:T.DoubleSide,map:pat(32,4,1.5,1,g=>{g.fillStyle='#55616d';g.fillRect(0,0,32,4);g.fillStyle='#75828e';g.fillRect(4,0,11,4);g.fillStyle='#3d4752';g.fillRect(22,0,6,4)})})));
 const bar=(p,t,col)=>G4.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),false,'centripetal'),24,t,6),lam(col))),R='#dfe3e6';
 bar([[-(a-gab),H+.2,0],[0,H+.05,0],[a-gab,H+.2,0]],.75,R);
 for(const i of[-1,1])for(const j of[-1,1]){const f=t=>{const X=a+i*(a-t),Z=b+j*(b-t);return[X-a,hy(X,Z)+.25,Z-b]};bar([0,.25,.5,.75,.98].map(t=>f(gab*t)),.5,R);bar([.02,.3,.6,1].map(t=>{const Z=(b-gab)*(1-t);return[i*(a-gab-.1),hy(gab+.03,b+j*Z)+.25,j*Z]}),.5,R)}
 /* 처마 밑 단청 띠와 기둥 */
 const sl=new T.Mesh(new T.BoxGeometry(2*a-1.6,1.1,2*b-1.6),lam('#3f6b5c'));sl.position.y=-.35;G4.add(sl);const s2=new T.Mesh(new T.BoxGeometry(2*a-5.6,1.2,2*b-5.6),lam('#a2583f'));s2.position.y=-1.4;G4.add(s2);
 G4.position.set(wx,eave+.9,wz);G4.rotation.y=-ang;G4.traverse(m=>{m.castShadow=m.receiveShadow=true;m.userData=k});k.mesh.add(G4);
 k.q.forEach((p,i)=>{const q=k.q[(i+1)%k.q.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/5.4);for(let t=0;t<n;t++){const m=deco(k,new T.Mesh(new T.CylinderGeometry(.55,.6,eave-k.y0,8),lam('#f3efe6')));m.position.set(p[0]+(q[0]-p[0])*t/n,(eave+k.y0)/2,p[1]+(q[1]-p[1])*t/n)}});k.top=eave+H+1}}
{/* 버들골 풍산마당: 비탈을 따라 도는 반원형 계단 객석, 낮은 북쪽에 무대와 두 층 건물. 바깥 벽은 소용돌이처럼 높이가 변함 */
const p=box.get('193893586');if(p){p.real=1;const C=[307.5,-97.5],y=hAt(...C)-.2,ring=(r0,r1,a0,a1,yb,yt,col,n=40)=>{const q=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;q.push([C[0]+Math.cos(t)*r1,C[1]+Math.sin(t)*r1])}for(let i=n;i>=0;i--){const t=a0+(a1-a0)*i/n;q.push([C[0]+Math.cos(t)*r0,C[1]+Math.sin(t)*r0])}return wall(q,yb,yt-yb,Array.isArray(col)?col:[lam(col),lam(col)])};
 scene.remove(p.mesh);pick.splice(pick.indexOf(p.mesh),1);const Q=Math.PI,floor=[];for(let i=0;i<40;i++)floor.push([C[0]+Math.cos(i/20*Q)*12,C[1]+Math.sin(i/20*Q)*12]);p.mat=[lam('#e9e2d2'),lam('#cfc6b4')];p.mesh=wall(floor,y-4,4.3,p.mat);p.mesh.userData=p;scene.add(p.mesh);pick.push(p.mesh);
 for(let i=0;i<13;i++)deco(p,ring(12+i*1.15,13.15+i*1.15,-.12,Q+.12,y-5,y+.7+i*.46,i%2?'#e4e0d8':'#cfcac0')); /* 객석 */
 for(const t of[.1,.3,.5,.7,.9])for(let i=0;i<13;i++)deco(p,ring(12+i*1.15,13.15+i*1.15,t*Q-.022,t*Q+.022,y,y+.86+i*.46,'#b7a78c',2)); /* 통로 */
 const win=[lam('#f4f5f5'),lam('#fff',{map:pat(64,64,4,3.6,g=>{g.fillStyle='#f1f0ec';g.fillRect(0,0,64,64);g.fillStyle='#7d95a6';g.fillRect(6,14,52,38)})})];
 deco(p,ring(18,26.5,Q+.42,2*Q-.42,y-4,y+7.4,win));deco(p,ring(13.5,27.6,Q+.36,2*Q-.36,y+7.4,y+8.2,'#ffffff')); /* 무대 뒤 건물과 지붕 */
 const st=[];for(let i=0;i<=20;i++){const t=Q+.3+(Q-.6)*i/20;st.push([C[0]+Math.cos(t)*17.5,C[1]+Math.sin(t)*17.5])}deco(p,wall(st,y-2,3.2,[lam('#c49a6c'),lam('#8a6a48')])); /* 나무 무대 */
 for(let i=0;i<44;i++){const t=-.36+(Q+.72)*i/44;deco(p,ring(27.1,27.8,t,t+(Q+.72)/44+.004,y-5,y+6.6+1.6*Math.pow(1-i/44,1.6),'#f7f7f5',2))}p.top=y+9}}
{/* 문화관: 공사 중. 골조와 비계, 가림막, 타워크레인으로 짓는 중임을 보여 줌 */
const m=box.get('munhwa');if(m){m.real=1;m.mat=[lam('#c9c5bb'),lam('#fff',{map:pat(96,128,6,7,g=>{g.fillStyle='#8f8c84';g.fillRect(0,0,96,128);g.fillStyle='#5d5b56';g.fillRect(10,22,76,84);g.fillStyle='#c4c0b6';g.fillRect(0,0,96,16);g.fillRect(0,0,10,128);g.fillStyle='#5f8fb5aa';g.fillRect(48,16,48,112);g.strokeStyle='#e0a030';g.lineWidth=3;for(const x of[2,48,94]){g.beginPath();g.moveTo(x,0);g.lineTo(x,128);g.stroke()}for(const y of[2,43,85]){g.beginPath();g.moveTo(0,y);g.lineTo(96,y);g.stroke()}})})];m.mesh.material=m.mat;
 const I=(k,d=0)=>{const n=m.q.length;return m.q.map(([x,z])=>[m.m[0]+(x-m.m[0])*k,m.m[1]+(z-m.m[1])*k])};
 /* 아직 올라가는 기둥 철근 */
 for(const[x,z]of m.q){const c=deco(m,new T.Mesh(new T.BoxGeometry(.9,4,.9),lam('#b9b4a8')));c.position.set(x*.97+m.m[0]*.03,m.top+2,z*.97+m.m[1]*.03)}
 /* 가림막: 공사 구역 둘레 */
 const F=[[-139,-466],[-101,-501],[-64,-487],[-41,-446],[-7,-412],[-7,-405],[-40,-374],[-80,-411],[-112,-414],[-139,-444]],f1=lam('#f4f6f7'),f2=lam('#2f7d6b');F.forEach((a,i)=>{const b=F[(i+1)%F.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/6);for(let k=0;k<n;k++){const p=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n],q=p(k+.5),w=deco(m,new T.Mesh(new T.BoxGeometry(l/n+.05,4.6,.25),k%4==3?f2:f1));w.position.set(q[0],hAt(...q)+1.4,q[1]);w.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}});
 /* 타워크레인 */
 const cr='#f2b632',at=[-88,-455],y=m.top-3,B=(w,h,d,x,Y,z,c=cr)=>{const o=deco(m,new T.Mesh(new T.BoxGeometry(w,h,d),lam(c)));o.position.set(at[0]+x,y+Y,at[1]+z);return o};B(1.7,34,1.7,0,17,0);B(46,1.3,1.3,15,34.5,0);B(5,2.6,2.2,-9,33.6,0,'#6f7a83');B(2.2,2.4,2.2,1.6,32.4,0,'#ffffff');B(1,6,1,0,38,0);B(.18,14,.18,30,27,0,'#4a5560');B(3,1,1.4,30,19.6,0,'#a9793f')}}
{/* 정문 '샤': 담당자가 준 정면 사진에서 잰 비율. 속이 찬 밝은 회색 구조물. 폭 18m는 지도 바닥 모양, 높이는 사진 비율로 계산.
 u: 밖에서 볼 때 오른쪽[m], v: 높이[m]. 기둥 높이 15.2, ㅅ 꼭대기 9.1(기둥의 60%), 오른쪽 돌출은 높이의 72%와 83% 지점 */
const G5=new T.Group(),skinM=[lam('#e6e7e6',{emissive:'#3c3d3e'}),lam('#cdcfcf',{emissive:'#2c2d2e'})],seam=new T.LineBasicMaterial({color:'#a9aeb1'});
const slab=(q,d,holes)=>{const s=new T.Shape(q.map(p=>new T.Vector2(...p))),o=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});o.translate(0,0,-d/2);const m=new T.Mesh(o,skinM);m.castShadow=m.receiveShadow=true;G5.add(m);G5.add(new T.LineSegments(new T.EdgesGeometry(o,20),seam))};
slab([[-9.1,-1],[-9.1,0],[-.6,9.1],[7.9,0],[7.9,-1],[6,-1],[6,0],[-.6,7.07],[-7.2,0],[-7.2,-1]],2.3); /* ㅅ */
slab([[6.5,-1],[8.1,-1],[8.1,10.3],[9.35,10.3],[9.35,11.55],[8.1,11.55],[8.1,12.05],[9.35,12.05],[9.35,13.3],[8.1,13.3],[8.1,15.2],[4.65,15.2],[4.65,13.7],[6.5,13.7]],2.7); /* ㄱ과 ㄷ이 붙은 기둥 */
G5.position.set(-318.6,hAt(-318,-984),-984.3);G5.rotation.y=Math.PI+.12;scene.add(G5);
/* 광장의 둥근 돌기둥 */
for(const[u,w]of[[-10.6,1.5],[-10.6,-1],[-11.8,.4],[9.8,2],[10.9,.6],[12.2,1.4],[13.6,.4],[2,7],[-3,8]]){const c=Math.cos(G5.rotation.y),s=Math.sin(G5.rotation.y),x=-318.6+u*c+w*s,z=-984.3-u*s+w*c;solid(new T.CylinderGeometry(.42,.42,1.1,14),'#b9bbb8',x,hAt(x,z)+.5,z)}}
/* 같은 모양을 여러 개 놓을 때: L=[[x,y,z,ry,sx,sy,sz,색]…] */
const many=(o,c,L,to=scene)=>{const m=new T.InstancedMesh(o,lam(c),L.length),q=new T.Object3D(),k=new T.Color();L.forEach(([x,y,z,r=0,a=1,b=a,d=a,col],i)=>{q.position.set(x,y,z);q.rotation.set(0,r,0);q.scale.set(a,b,d);q.updateMatrix();m.setMatrixAt(i,q.matrix);if(col)m.setColorAt(i,k.set(col))});m.castShadow=m.receiveShadow=true;to.add(m);return m},CUBE=new T.BoxGeometry(1,1,1);
const EAVE=[],XT=[]; /* EAVE: 계단 위를 지나는 처마(캐릭터가 지나갈 때 숨김), XT: 자하연 둘레 나무 */
{/* 잔디광장(2022년 새 단장): 찻길 쪽이 한 층 높은 판 위의 잔디밭. 판 끝은 정류장 처마가 되고, 그 사이로 계단 두 개가 올라옴 */
const Z=new T.Group();Z.position.set(-190,0,-338);Z.rotation.y=Math.atan2(.692,.722);scene.add(Z);const add=m=>{Z.add(m);return m},con=lam('#eceae4',{emissive:'#1d1d1c'}),turf=lam('#a6d180'),dark=lam('#4b5661'),glass=lam('#9fc3d3',{transparent:true,opacity:.55}),
 bx=(m,s0,s1,t0,t1,y0,y1)=>{const o=add(new T.Mesh(CUBE,m));o.position.set((s0+s1)/2,(y0+y1)/2,(t0+t1)/2);o.scale.set(s1-s0,y1-y0,t1-t0);o.castShadow=o.receiveShadow=true;return o},gy=(s,t)=>hAt(...lw(s,t));
 /* 바닥 그림: 돌 포장, 잔디, 잔디 사이로 손가락처럼 파고드는 돌띠, 남서쪽 검은 자갈 삼각형 */
 const c=document.createElement('canvas'),k=innerWidth>860?12:7;c.width=117*k;c.height=84*k;const g=c.getContext('2d');g.setTransform(k,0,0,k,k,0);
 const R=(c,s,t,w,h)=>{g.fillStyle=c;g.fillRect(s,t,w,h)},P=(c,q)=>{g.fillStyle=c;g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()};
 R('#e7e5df',-1,0,117,84);g.fillStyle='#d3d1ca';for(let i=0;i<117;i+=1.5)g.fillRect(i,0,.07,84);for(let i=0;i<84;i+=1.5)g.fillRect(-1,i,117,.07);
 const LAWN=[[23,15.5],[97,15.5],[104,27],[111,27],[111,61],[101.5,61],[101.5,69],[86,77.5],[38,77.5],[36.5,70.5],[20.5,70.5],[8,65]];P('#a6d180',LAWN);
 g.save();g.beginPath();LAWN.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();for(let i=0;i<5200;i++){g.fillStyle=['#9bc875','#b1da8c','#a0cc7a'][i%3];g.globalAlpha=.5;g.fillRect(rnd2()*112,14+rnd2()*66,.3+rnd2()*1.3,.2+rnd2()*.4)}g.globalAlpha=1;g.restore();
 P('#64605b',[[3,14],[18,14],[6,63],[2.5,57]]);R('#8a6f55',101.8,61.5,11,7);R('#8a6f55',107.5,68,5.3,9);R('#97c47a',102.2,61.9,10.2,6.2);R('#97c47a',107.9,67,4.5,9.6);
 const FG=[];for(let t=29;t<60;t+=2.6)FG.push([111-(4+rnd2()*11),t,14,.8]);for(let t=17;t<27;t+=2.3)FG.push([96-(5+rnd2()*13),t,(t<22?14:18),.8]);for(let s=42;s<84;s+=10)FG.push([s+rnd2()*4,73.5+rnd2()*2.5,8,.7]);for(let t=19;t<58;t+=2.8)FG.push([19-(t-15)*.24-2-rnd2()*3,t,6+rnd2()*8,.7]);for(const f of FG){R('#c9c7c0',f[0]+.1,f[1]+.12,f[2],f[3]);R('#f3f2ee',...f)}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;tx.wrapS=tx.wrapT=T.ClampToEdgeWrapping;tx.repeat.set(1/117,1/84);tx.offset.set(1/117,1);
 const slab=wall(DECK,LY-7,7,[lam('#fff',{map:tx}),con]);slab.castShadow=true;add(slab);
 /* 정류장 처마: 위는 잔디, 앞은 흰 띠. 안쪽은 유리로 된 주차장 입구 */
 for(const[a,b]of[[0,26],[62,97]]){add(wall([[a,1],[b,1],[b,13],[a,13]],LY-.95,.95,[turf,con]));bx(lam('#5f7787'),a+4,b-.4,7.5,13,LY-6,LY-.95)}
 bx(con,33,56,1,4,LY-.95,LY);bx(turf,33,56,1.1,3.9,LY,LY+.02);for(const[a,b]of STA){EAVE.push(add(wall([[a,1],[b,1],[b,4],[a,4]],LY-.95,.95,[turf,con])),bx(dark,a,b,1.37,1.43,LY+1.06,LY+1.14))}
 bx(con,0,3.4,1,3.4,LY-7,LY-.9);many(new T.CylinderGeometry(.32,.32,6,10),'#59636d',[13,25.6,33.4,55.6,62.4,74,85.5,96].map(s=>[s,LY-3.9,2.4]),Z);
 /* 난간 */const ps=[];for(let s=.4;s<97;s+=1.9)if(!STA.some(([a,b])=>s>a&&s<b))ps.push([s,LY+.55,1.4,0,.08,1.1,.08]);for(let t=1.4;t<46;t+=1.9)ps.push([.35,LY+.55,t,0,.08,1.1,.08]);many(CUBE,'#59636d',ps,Z);for(const[a,b]of[[.4,26],[33,56],[62,97]])for(const y of[.6,1.1])bx(dark,a,b,1.37,1.43,LY+y-.04,LY+y+.04);for(const y of[.6,1.1])bx(dark,.32,.38,1.4,46,LY+y-.04,LY+y+.04);
 /* 계단: 찻길→잔디 두 곳, 북쪽 모서리, 행정관 쪽 두 곳 */
 const st=[],step=(s0,s1,t0,t1,n,f)=>{for(let i=0;i<n;i++){const d=(t1-t0)/n,y=f(i+1);st.push([(s0+s1)/2,y-1.5,t0+d*(i+.5),0,s1-s0,3,d,i%2?'#dedbd3':'#f0eee8'])}};
 for(const[a,b]of STA){const lo=h0(...lw((a+b)/2,1));step(a,b,2,13,14,i=>mix(lo,LY,i/14))}{const lo=h0(...lw(110,12));step(106,114,12,25,14,i=>mix(lo,LY,i/14))}
 for(const[a,b]of[[23,35],[57,63]])step(a,b,82,95,13,i=>Math.max(gy((a+b)/2,82+i),gy(a,82+i),gy(b,82+i))+.03);many(CUBE,'#fff',st,Z);
 for(const s of[29.5,59,110])for(const y of[0]){const t0=s==110?12:2,lo=h0(...lw(s,t0)),L=s==110?13:11,r=bx(dark,s-.05,s+.05,-L/2,L/2,-.05,.05);r.position.set(s,(lo+LY)/2+1.1,t0+L/2);r.scale.z=Math.hypot(L,LY-lo);r.rotation.x=-Math.atan2(LY-lo,L)}
 /* 계단 사이 비탈 화단 */for(let i=0;i<5;i++)bx(i%2?turf:lam('#93bd74'),33.2,55.8,4+i*1.8,5.8+i*1.8,LY-7,mix(LY-3,LY-.5,i/4));
 /* 지하로 빛이 드는 격자 창 */bx(lam('#2f3942'),64,74,4.2,12,LY-.05,LY+.04);many(CUBE,'#6d7882',Array.from({length:15},(_,i)=>[64.4+i*.66,LY+.18,8.1,0,.16,.3,7.8]),Z);
 /* 유리 승강기 집 둘과 가운데가 뚫린 네모 지붕 */
 for(const[a,b,t0,t1,h]of[[83,92,4.5,8.5,2.7],[91,94.5,4.3,8.7,4.4],[82,91,79,82.6,3]]){bx(glass,a+.3,b-.3,t0+.3,t1-.3,LY,LY+h);bx(lam('#a9b8bf'),a,b,t0,t1,LY+h,LY+h+.35)}
 {const[a,b,t0,t1,y]=[6,17,70,81,LY+3.7],w=3,m=lam('#b9d3d8');for(const q of[[a,b,t0,t0+w],[a,b,t1-w,t1],[a,a+w,t0+w,t1-w],[b-w,b,t0+w,t1-w]])bx(m,...q,y,y+.4);bx(glass,a+w,b-w,t0+w,t1-w,LY,y-.4);for(const s of[a+.6,b-.6])for(const t of[t0+.6,t1-.6])bx(dark,s-.14,s+.14,t-.14,t+.14,LY,y)}
 /* 거울못 */bx(lam('#5e666b'),22,35,72,80,LY,LY+.12);{const w=bx(new T.MeshPhongMaterial({color:'#7fb4cc',specular:'#ffffff',shininess:70}),22.5,34.5,72.5,79.5,LY+.1,LY+.17);w.castShadow=false}for(const q of[[22,35,71.7,72.3],[22,35,79.7,80.3],[21.7,22.3,72,80],[34.7,35.3,72,80]])bx(con,...q,LY,LY+.42);
 /* 행정관 앞 층층 화단 */const sh=[],co=[];for(const[s,w]of[[38,8],[48,7.5],[65,7.5],[74.5,8],[92,8.5],[103,8]])for(const[t,d]of[[84,3.6],[90,3.6]]){const y=Math.max(gy(s,t+d),gy(s+w,t+d))+.35;bx(con,s,s+w,t,t+d,y-2.2,y);bx(turf,s+.3,s+w-.3,t+.3,t+d-.3,y,y+.05);for(let i=.9;i<w-.4;i+=1.5)co.push([s+i,y+1,t+d-.8,0,.62,1.05,.62]);for(let i=.8;i<w-.4;i+=.95)sh.push([s+i,y+.25,t+.8,i,.55,.4,.5,['#8fbd6d','#c98f5a','#a9c76c'][(i*7|0)%3]])}
 for(let i=0;i<46;i++)sh.push([34+(i*3.7)%21,mix(LY-2.9,LY-.3,((i*1.9)%8.4)/8.4)+.2,4.4+(i*1.9)%8.4,i,.7,.5,.7,['#7fb064','#94c078','#b98a55'][i%3]]);for(let t=5;t<57;t+=1.1)sh.push([-1.9+(t*3%1.2),gy(-1.5,t)+.3,t,t,.8,.6,.8,['#7fb064','#94c078','#6fa25a'][(t*5|0)%3]]);
 for(const[s,t,y]of[[104,63.5],[107,65],[110.5,64],[110,69],[109.6,73],[103,66.5],[111,75]])sh.push([s,LY+.4,t,s,1,.7,1,'#7fb064']);
 many(new T.IcosahedronGeometry(1,0),'#fff',sh,Z);many(new T.ConeGeometry(1,2.4,7),'#4f8a55',co,Z);many(CUBE,'#a8714a',[[47,0,87.9],[73.3,0,87.9],[101,0,87.9]].map(([s,,t])=>[s,gy(s,t)+.45,t,0,5,.45,1.5]),Z);
 /* 돌 의자: 세 갈래 의자, 잔디 끝의 긴 돌 */const arm=[],Y=(s,t,n,l,r)=>{for(let i=0;i<n;i++){const a=r+i/n*Math.PI*2;arm.push([s+Math.cos(a)*l/2,LY+.27,t-Math.sin(a)*l/2,a,l,.54,.85])}};Y(9.5,23,3,3.4,.4);Y(8,34,3,3.4,1.2);Y(6,46,3,3.2,.1);Y(24,21.5,5,4.4,.3);FG.filter((_,i)=>i%3==1).forEach(f=>arm.push([f[0]+3,LY+.24,f[1]+.4,0,4.6,.48,.8]));many(CUBE,'#f2f0ea',arm,Z);
 /* 느티나무 한 그루, 초록 파라솔, 남서쪽 가로수 */
 const tk=[[24,LY+2.4,21.5,0,.32,4.8,.32]],lf=[[24,LY+6.4,21.5,.4,3,2.2,3,'#8cc06e'],[25.4,LY+5.6,22.3,1,2,1.5,2,'#7db262'],[22.6,LY+5.5,20.9,2,2,1.5,2,'#9acb7b']];for(let t=7;t<57;t+=4.1){const y=gy(-1.5,t);tk.push([-1.5,y+1.8,t,0,.13,3.8,.13]);lf.push([-1.5,y+4.5,t,t,1.25,2.1,1.25,['#8fc073','#c9a860','#7fb365'][(t|0)%3]])}
 many(new T.CylinderGeometry(1,1.2,1,7),'#7a5b42',tk,Z);many(new T.IcosahedronGeometry(1,1),'#fff',lf,Z);
 const um=[[16.5,31],[14.5,37.5],[12.5,44]];many(new T.ConeGeometry(1.9,.8,8),'#2f9a6b',um.map(([s,t])=>[s,LY+2.9,t]),Z);many(new T.CylinderGeometry(.06,.06,2.6,6),'#e9ecee',um.map(([s,t])=>[s,LY+1.3,t]),Z);many(new T.CylinderGeometry(.8,.8,.1,12),'#e9ecee',um.map(([s,t])=>[s,LY+.9,t]),Z);
 /* 행정관 앞 깃대 */for(const[s,col]of[[40,'#ffffff'],[43.5,'#ffffff'],[47,'#1f3f8f']]){const y=gy(s,97);bx(lam('#d5dadd'),s-.07,s+.07,96.9,97.1,y,y+11);bx(lam(col),s+.1,s+2.7,96.98,97.02,y+9.1,y+10.8)}}
{/* 자하연: 숲으로 둘러싸인 작은 연못. 서쪽은 벽돌 마당과 나무 데크, 동쪽은 돌을 층층이 쌓은 비탈. 물가의 능수버들은 2024년에 베어 내 없음 */
const wt2=pat(256,256,40,40,g=>{g.fillStyle='#669b84';g.fillRect(0,0,256,256);for(let i=0;i<150;i++){g.fillStyle=i%3?'#8dc0a8':'#4c7a64';g.globalAlpha=.35;g.fillRect(rnd2()*256,rnd2()*256,8+rnd2()*26,1.4)}});
 const w=wall(POND,PY-.02,.02,new T.MeshPhongMaterial({map:wt2,specular:'#bfe6ff',shininess:60}));w.castShadow=false;scene.add(w);
 /* 물가 돌과 돌 비탈 */const rk=[],off=(d,gap,ok,sz)=>{for(let i=0;i<POND.length;i++){const[a,b]=POND[i],[c,e]=POND[(i+1)%POND.length],l=Math.hypot(c-a,e-b),nx=(e-b)/l,nz=-(c-a)/l,n=Math.max(1,Math.round(l/gap)),o=near(POND,(a+c)/2+nx*.3,(b+e)/2+nz*.3)?-1:1;for(let j=0;j<n;j++){const k=(j+rnd2()*.6)/n,x=a+(c-a)*k+nx*o*d,z=b+(e-b)*k+nz*o*d;if(!ok(x,z)||near(DK,x,z)||Math.abs(shore(x,z)-d)>.6)continue;const r=sz*(.75+rnd2()*.6);rk.push([x,pondG(x,z)+r*.15,z,rnd2()*6,r*1.25,r*.8,r,['#a9a497','#bab5a8','#969184','#c5c0b3'][rnd2()*4|0]])}}},east=(x,z)=>x-z*.55>196&&z<-338;
 off(.2,1.15,()=>true,.62);off(2.7,1.5,east,.8);off(4.9,1.7,east,.85);off(7,1.9,east,.8);many(new T.DodecahedronGeometry(1,0),'#fff',rk);
 /* 나무 데크: 물 위로 나온 끝에 기둥과 밧줄 */const wd=pat(64,64,2.4,2.4,g=>{g.fillStyle='#b98d67';g.fillRect(0,0,64,64);for(let i=0;i<8;i++){g.fillStyle=i%2?'#c39a74':'#ae8159';g.fillRect(0,i*8,64,7)}});const dm=[lam('#fff',{map:wd}),lam('#8b6547')];scene.add(wall(DK,PY+.62,.33,dm));
 many(new T.CylinderGeometry(.2,.2,2,7),'#7a5a40',[[-5.9,-366.4],[-5.2,-362.5],[-4.7,-358.4],[-8,-357]].map(([x,z])=>[x,PY-.2,z]));
 const po=[],E=[[-13.2,-366.3],[-6.6,-367.3],[-4.5,-357.2],[-11.2,-355]],rope=[];for(let i=0;i<3;i++){const[a,b]=E[i],[c,d]=E[i+1],n=i==1?5:3;for(let j=0;j<=n;j++){const p=[a+(c-a)*j/n,b+(d-b)*j/n];if(j||!i)po.push(p);if(j){const o=[a+(c-a)*(j-1)/n,b+(d-b)*(j-1)/n];rope.push([o,p])}}}
 many(new T.CylinderGeometry(.17,.19,1.5,8),'#7a5238',po.map(([x,z])=>[x,PY+1.65,z]));for(const[a,b]of rope)for(const y of[2.2,1.75])scene.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(a[0],PY+y,a[1]),new T.Vector3((a[0]+b[0])/2,PY+y-.4,(a[1]+b[1])/2),new T.Vector3(b[0],PY+y,b[1])),6,.05,4),lam('#efe6d2')));
 many(new T.CylinderGeometry(.16,.18,1.7,7),'#6d5844',[[-1.6,-364.2],[-.4,-362],[.6,-359.6]].map(([x,z])=>[x,PY+.3,z])); /* 물속에 남은 말뚝 */
 /* 줄지어 뿜는 분수 */const jet=[],fm=[];for(let i=0;i<9;i++){const x=5+i*1.45,z=-355.5+i*1.15;fm.push([x,PY+.35,z]);for(let j=0;j<7;j++){const a=j/7*6.283,R=1.5;for(let k=0;k<6;k++){const f=u=>[x+Math.cos(a)*R*u,PY+.6+2.3*(1.1*u-u*u)*2,z+Math.sin(a)*R*u],p=f(k/6),q=f((k+1)/6);jet.push(...p,...q)}}}
 const jo=new T.BufferGeometry();jo.setAttribute('position',new T.Float32BufferAttribute(jet,3));scene.add(new T.LineSegments(jo,new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.75})));many(new T.CylinderGeometry(.07,.07,.8,6),'#59636d',fm);
 {const f=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.38,depthWrite:false}));f.rotation.set(-Math.PI/2,0,-Math.atan2(1.15,1.45));f.scale.set(8,2.4,1);f.position.set(10.8,PY+.05,-350.9);scene.add(f)}
 /* 마당 서쪽: 앉을 수 있는 나무 계단 */const a=Math.atan2(13,-6),bn=[[0,.5],[1.5,.95],[3,1.4]];for(const[d,h]of bn){const x=-24.6+d*.9,z=-351.8+d*-.42,m=new T.Mesh(CUBE,dm[1]);m.material=lam(d==1.5?'#b98d67':'#a87a55');m.scale.set(1.5,h+.8,8.5);m.position.set(x-1.6,hAt(x-1.6,z)+(h-.8)/2,z);m.rotation.y=.435;m.castShadow=m.receiveShadow=true;scene.add(m)}
 /* 가로등과 긴 의자 */const la=[[-15.5,-366.5],[-14.8,-350.5],[13,-329.4]];many(new T.CylinderGeometry(.11,.14,5,8),'#7b4a38',la.map(([x,z])=>[x,hAt(x,z)+2.5,z]));many(new T.CylinderGeometry(.55,.25,.5,10),'#4b4f55',la.map(([x,z])=>[x,hAt(x,z)+5.1,z]));
 many(CUBE,'#a8764f',[[-14.5,-362.5,1.35],[-13.6,-358,1.35],[21,-329.2,-.33]].map(([x,z,r])=>[x,hAt(x,z)+.55,z,r,2.6,.25,.8]));
 /* 둘레 나무: 길과 데크는 비움 */const bad=(x,z,r)=>shore(x,z)<r||near([[-26,-376],[-3,-376],[-3,-346],[-26,-344]],x,z)||bl.some(b=>near(b.q,x,z)||b.q.some(p=>Math.hypot(p[0]-x,p[1]-z)<4))||roads.some(q=>q.q.some((p,i)=>{if(!i)return false;const[c,d]=q.q[i-1],u=p[0]-c,v=p[1]-d,k=Math.min(1,Math.max(0,((x-c)*u+(z-d)*v)/(u*u+v*v||1)));return Math.hypot(x-c-u*k,z-d-v*k)<2.6})),col=['#5f9a50','#6fa75c','#82b56a','#8fbf5f','#77ad63','#c9804f','#a9bb5c'];
 for(let i=0;i<900&&XT.length<64;i++){const x=-27+rnd2()*73,z=-381+rnd2()*72,s=.5+rnd2()*.42;if(bad(x,z,2.4+s*2.2)||Math.hypot(x+27,z+352)<8||XT.some(t=>Math.hypot(t[0]-x,t[1]-z)<4.6))continue;XT.push([x,z,s,col[rnd2()*col.length|0]])}
 for(const[x,z]of[[-17.5,-370],[-18.6,-346.6]])XT.push([x,z,.62,'#82b56a']);XT.push([-5.6,-349.2,.42,'#8fbf5f'],[-9.6,-347,.5,'#77ad63']);
 const bu=[];for(let i=0;i<700&&bu.length<90;i++){const x=-14+rnd2()*56,z=-378+rnd2()*56;if(bad(x,z,1.3)||shore(x,z)>9)continue;const r=.55+rnd2()*.6;bu.push([x,hAt(x,z)+r*.35,z,i,r,r*.8,r,['#6b9f56','#84b368','#9cc174'][i%3]])}many(new T.IcosahedronGeometry(1,0),'#fff',bu)}
{/* 대운동장: 동쪽 풀 비탈에 붙은 본부석, 검은 울타리, 조명탑 넷, 골대와 농구대 */
const G6=new T.Group();G6.position.set(-170.6,0,-808.2);G6.rotation.y=Math.atan2(-.821,-.571);scene.add(G6);
const B=(c,u0,u1,v0,v1,y0,y1,to=G6)=>{const m=new T.Mesh(CUBE,typeof c=='string'?lam(c):c);m.position.set((u0+u1)/2,(y0+y1)/2,(v0+v1)/2);m.scale.set(u1-u0,y1-y0,v1-v0);m.castShadow=m.receiveShadow=true;to.add(m);return m};
const a=box.get('1469808348'),b=box.get('1469808353');if(a&&b){for(const q of[a,b]){scene.remove(q.mesh);pick.splice(pick.indexOf(q.mesh),1)}a.n='';b.real=1;b.mat=[lam('#dfe3e4'),lam('#cfd5d7')];const Q=(u0,u1,v0,v1)=>[fw(u0,v0),fw(u1,v0),fw(u1,v1),fw(u0,v1)];
 b.mesh=wall(Q(-22.5,22.5,-69,-57.5),FY-1.5,2.6,b.mat);b.mesh.userData=b;scene.add(b.mesh);pick.push(b.mesh);a.mesh=b.mesh;a.mat=b.mat;a.real=1;a.top=b.top=FY+11;
 for(let i=0;i<7;i++)deco(b,wall(Q(-22.5,22.5,-69,-58.6-i*1.35),FY+1,.75*(i+1),[lam(i%2?'#8fa9bd':'#a4bacb'),lam('#c8d2d9')])); /* 푸른 회색 계단석 */
 deco(b,wall(Q(-12,12,-69.6,-68.4),FY,9.6,b.mat));for(const u of[-11.4,-3.8,3.8,11.4])deco(b,wall(Q(u-.2,u+.2,-60.4,-60),FY,9.4,[lam('#ffffff'),lam('#ffffff')]));
 for(let i=0;i<3;i++)deco(b,wall(Q(-12.8+i*8.6,-4.4+i*8.6,-70.4,-57.4),FY+9.4+(i==1?.5:0),.55,[lam('#ffffff'),lam('#eceff0')]))}
/* 울타리 */const fc=[];const seg=(u0,v0,u1,v1)=>{const l=Math.hypot(u1-u0,v1-v0);fc.push([(u0+u1)/2,FY+.7,(v0+v1)/2,-Math.atan2(v1-v0,u1-u0),l+.05,1.4,.14])},arc=(c,a0,a1)=>{for(let i=0;i<22;i++){const t=a0+(a1-a0)*i/22,n=a0+(a1-a0)*(i+1)/22;seg(c+Math.cos(t)*52,Math.sin(t)*52,c+Math.cos(n)*52,Math.sin(n)*52)}};
arc(42.2,-Math.PI/2,.62);arc(-42.2,Math.PI*1.5,Math.PI-.62);seg(-42.2,-52,-23,-52);seg(23,-52,42.2,-52);seg(-56,56.5,54,56.5);const fm=many(CUBE,'#39434b',fc,G6);fm.material.transparent=true;fm.material.opacity=.72;
/* 조명탑 */const P4=[[-36,57.4],[36,57.4],[-36,-54],[36,-54]];many(new T.CylinderGeometry(.22,.38,21,8),'#8b959c',P4.map(([u,v])=>[u,FY+9.5,v]),G6);many(CUBE,'#f3f5f6',P4.map(([u,v])=>[u,FY+20.6,v+(v>0?-.3:.3),0,5,2.2,.5]),G6);
/* 골대, 농구대 */const w=[];for(const s of[-1,1]){const u=s*51.4;w.push([u,FY+2.5,0,0,.16,.16,7.6],[u,FY+1.25,3.75,0,.16,2.5,.16],[u,FY+1.25,-3.75,0,.16,2.5,.16],[u+s*1.8,FY+.1,0,0,.12,.12,7.6])}many(CUBE,'#ffffff',w,G6);
const h=[],bd=[];for(const u of[-36,1.2])for(const s of[-1,1]){const e=u+16.8+s*16.2;h.push([e,BY+1.7,68.1,0,.2,3.4,.2]);bd.push([e-s*.9,BY+3.3,68.1,0,.12,1.15,1.9],[e-s*.45,BY+3.2,68.1,0,.9,.12,.12])}many(CUBE,'#4c575f',h,G6);many(CUBE,'#ffffff',bd,G6);
B('#c9c5bd',-60,56,56.3,59.3,FY-3,FY+.04); /* 농구장 위 옹벽 */
/* 서쪽 가로수와 비탈 위 나무 */const clear=(x,z)=>!bl.some(b=>near(b.q,x,z)||b.q.some(p=>Math.hypot(p[0]-x,p[1]-z)<6))&&!roads.some(r=>pdist([...r.q,...r.q.slice(1,-1).reverse()],x,z)<4+r.w/2&&Math.abs(pdist([...r.q,...r.q.slice(1,-1).reverse()],x,z))<4+r.w/2);
for(let i=0;i<34;i++){const w=i<15,u=w?-62+i*9:-88+(i-15)*9.5,v=w?82+(i%3)*1.6:-80-(i%2)*4,[x,z]=fw(u,v);if(clear(x,z))XT.push([x,z,.62+(i*7%5)*.07,['#6fa75c','#82b56a','#5f9a50','#8fbf5f'][i%4]])}}
{/* 테니스장: 초록 바람막이 울타리, 네트, 조명 */
const fe=[],ne=[],wh=[],po=[],lp=[];for(const t of TEN){const{p,A,B,a,b}=tax(t),y=t.y,at=(s,r)=>[p[0]+a[0]*s+b[0]*r,p[1]+a[1]*s+b[1]*r],ra=-Math.atan2(a[1],a[0]),rb=-Math.atan2(b[1],b[0]);
 for(const r of[0,B]){const[x,z]=at(A/2,r);fe.push([x,y+1.3,z,ra,A,2.6,.14])}for(const s of[0,A]){const[x,z]=at(s,B/2);fe.push([x,y+1.3,z,rb,B,2.6,.14])}
 for(let i=0;i<t.c;i++){const s=A*(i+.5)/t.c,[x,z]=at(s,B/2);ne.push([x,y+.5,z,ra,12.6,.9,.08]);wh.push([x,y+1,z,ra,12.6,.14,.14]);for(const d of[-6.3,6.3]){const[u,v]=at(s+d,B/2);po.push([u,y+.6,v,ra,.2,1.2,.2])}}
 for(const[s,r]of t.c>1?[[.6,B*.27],[.6,B*.73],[A-.6,B*.27],[A-.6,B*.73]]:[[.6,B/2],[A-.6,B/2]]){const[x,z]=at(s,r);po.push([x,y+5,z,ra,.22,10,.22]);lp.push([x,y+10,z,rb,2.6,.8,.5])}}
const f=many(CUBE,'#2f9069',fe);f.material.transparent=true;f.material.opacity=.86;const n=many(CUBE,'#2f3b38',ne);n.material.transparent=true;n.material.opacity=.55;n.castShadow=false;many(CUBE,'#ffffff',wh);many(CUBE,'#5d6a70',po);many(CUBE,'#f3f5f6',lp)}
/* ───── 4-2. 버스 정류장과 순환버스 (bus.json: OSM 정류장, 서울대 교내셔틀 순환도로 노선) ───── */
const fuse=L=>{const P=[],N=[],C=[],k=new T.Color(),g=new T.BufferGeometry();for(const[x,y,z,w,h,d,c]of L){const b=new T.BoxGeometry(w,h,d).toNonIndexed().translate(x,y,z);P.push(...b.attributes.position.array);N.push(...b.attributes.normal.array);k.set(c);for(let i=0;i<36;i++)C.push(k.r,k.g,k.b)}for(const[n,a]of[['position',P],['normal',N],['color',C]])g.setAttribute(n,new T.Float32BufferAttribute(a,3));return g};
const STN=[];{const q=new T.Object3D(),blue='#1b64da',dk='#4b5661';for(const[g,L]of[[fuse([[0,4.5,-.1,6.6,.28,2.6,blue],[0,4.68,-.1,6.2,.1,2.2,'#e9f0f8'],[0,2.1,-1.1,6,3.4,.1,'#b9d6e4'],[-3,1.4,-1.1,.18,6,.18,dk],[3,1.4,-1.1,.18,6,.18,dk],[0,.95,-.6,4.4,.16,.8,'#c99a66'],[-1.7,-.1,-.6,.16,2,.6,dk],[1.7,-.1,-.6,.16,2,.6,dk]]),BUS.s.filter(s=>s[4])],[fuse([[4.3,1.4,.4,.2,6.4,.2,dk],[4.3,4.5,.4,1.5,1.5,.18,blue],[4.3,4.62,.4,.95,.55,.24,'#ffffff'],[4.3,4.2,.4,.95,.14,.24,'#ffffff']]),BUS.s]]){const m=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true}),L.length);L.forEach(([,x,z,h],i)=>{q.position.set(x,hAt(x,z),z);q.rotation.y=h;q.updateMatrix();m.setMatrixAt(i,q.matrix)});m.castShadow=m.receiveShadow=true;scene.add(m)}
/* 이름표: 길 양쪽의 같은 정류장은 하나로 */for(const[n,x,z]of BUS.s){const o=STN.find(o=>o.n==n&&Math.hypot(o.p[0][0]-x,o.p[0][1]-z)<130);o?o.p.push([x,z]):STN.push({n,p:[[x,z]]})}for(const o of STN){o.at=[0,1].map(i=>o.p.reduce((a,p)=>a+p[i],0)/o.p.length);o.y=Math.max(...o.p.map(p=>hAt(...p)))+6.4}}
/* LAP: 한 바퀴 도는 시간(초), HALT: 정류장에 서 있는 시간. 실제로는 15분쯤 걸리는 길 */
const LAP=150,HALT=1.4,RAMP=1.5,RT=un(BUS.p),RN=RT.length,RD=RT.reduce((a,p,i)=>a+Math.hypot(p[0]-RT[(i+1)%RN][0],p[1]-RT[(i+1)%RN][1]),0)/RN,BV=RN*RD/(LAP-BUS.t.length*(HALT+RAMP));
const LEG=[];{let t=0;BUS.t.forEach((a,i)=>{const d=((BUS.t[(i+1)%BUS.t.length]-a+RN)%RN)*RD,e=d/BV+RAMP;LEG.push({t,a:a*RD,d,e});t+=HALT+e})}
const busS=t=>{t=(t%LAP+LAP)%LAP;let g=LEG[0];for(const l of LEG)if(l.t<=t)g=l;const u=t-g.t-HALT;return g.a+(u<=0?0:u<RAMP?BV*u*u/2/RAMP:u<g.e-RAMP?BV*(u-RAMP/2):g.d-BV*Math.max(0,g.e-u)**2/2/RAMP)};
const onR=(s,o)=>{const u=(s/RD%RN+RN)%RN,i=u|0,k=u-i,a=RT[i],b=RT[(i+1)%RN],x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k;return o.set(x,hAt(x,z)+.08,z)};
const buses=[];{const b='#ff961f',w='#ffffff',g=fuse([[0,1.6,0,3.2,1.9,10.4,w],[0,1.35,0,3.26,.5,10.46,b],[0,3.1,0,3.06,1.3,10.2,'#34495c'],...[-5,-2.5,0,2.5].map(z=>[0,3.1,z,3.14,1.3,.3,w]),[0,3.95,0,3.2,.45,10.4,b],[0,4.3,-1.6,1.9,.35,3.2,'#e4ecf5'],[0,3.6,5.16,2.1,.42,.16,'#ffffff'],[-1.62,2.1,3.7,.08,2.7,1.4,'#8fb4cc'],...[-3.3,3.3].flatMap(z=>[-1.28,1.28].map(x=>[x,.6,z,.75,1.2,1.2,'#252c34'])),...[-1.1,1.1].flatMap(x=>[[x,1.95,5.2,.6,.35,.12,'#ffefb0'],[x,1.95,-5.2,.5,.4,.12,'#e2513f']])]),mt=new T.MeshLambertMaterial({vertexColors:true}),sg=new T.PlaneGeometry(4.2,11.6).rotateX(-Math.PI/2),sm=new T.MeshBasicMaterial({color:'#12304a',transparent:true,opacity:.24,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
for(let i=0;i<2;i++){const m=new T.Group(),h=new T.Mesh(sg,sm);h.position.y=.1;m.add(new T.Mesh(g,mt),h);scene.add(m);buses.push({m,t:LAP*i/2+HALT*.5,g:LAP*i/2+HALT*.5,w:0,s:-1})}}
/* 버스만 움직일 때는 화면에 보이는 동안만, 멀수록·기기가 느릴수록 드물게 다시 그림(slow: 그린 뒤 다음 화면까지 걸린 시간). 돌려주는 값: 다시 그려야 하는지 */
let busAt=0,busGap=0,rode=false,slow=.02;const bf=new T.Vector3(),bb0=new T.Vector3(),bp=new T.Vector3();
const runBus=(dt,t)=>{if(rode)slow+=(Math.min(.2,dt)-slow)*.1;rode=false;if(!calm)for(const b of buses){b.g+=dt;let k=1+Math.min(.3,Math.max(0,(b.g-b.t)*.15));
  if(me.visible&&b.s>=0){const a=b.m.rotation.y,x=A.x-b.m.position.x,z=A.z-b.m.position.z,f=x*b.d[0]+z*b.d[1],l=Math.abs(x*b.d[1]-z*b.d[0]);if(f>0&&f<26&&l<3.4){b.w+=dt;if(b.w<3)k*=Math.min(1,Math.max(0,(f-9)/17))}else b.w=0} /* 앞에 캐릭터가 있으면 3초까지 기다림 */
  b.t+=dt*k}
 if(!dirty&&(calm||t-busAt<busGap))return false;busAt=t;let see=false,gap=140;const H=ren.domElement.clientHeight||1,F=2*Math.tan(cam.fov*Math.PI/360);
 for(const b of buses){const s=busS(b.t),mv=Math.abs(s-b.s)>.02;b.s=s;onR(s+3.3,bf);onR(s-3.3,bb0);b.m.position.addVectors(bf,bb0).multiplyScalar(.5);b.m.lookAt(bf);const l=Math.hypot(bf.x-bb0.x,bf.z-bb0.z);b.d=[(bf.x-bb0.x)/l,(bf.z-bb0.z)/l];const D=b.m.position.distanceTo(cam.position);b.m.scale.setScalar(Math.min(3.8,Math.max(1,D/420)));bp.copy(b.m.position).project(cam);if(mv&&bp.z<1&&Math.abs(bp.x)<1.15&&Math.abs(bp.y)<1.2){see=true;gap=Math.min(gap,1400*D*F/H/BV)}}
 busGap=Math.max(BIG?33:48,slow*2500,gap)-6;rode=see&&!dirty;return see};

/* 나무(장식): 숲으로 칠한 곳에 뿌림. veil: 캐릭터를 가리는 나무만 골라 반투명하게 (건물의 GHOST와 같은 역할) */
let veil=()=>false;
{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,sp=[];for(let k=0;k<26000&&sp.length<5200;k++){const x=G.x+rnd()*W,z=G.z+rnd()*H,green=(x,z)=>{const i=((((z-G.z)*K)|0)*cv.width+(((x-G.x)*K)|0))*4;return wood[i]==143&&wood[i+1]==191};if(green(x,z)&&green(x+7,z)&&green(x-7,z)&&green(x,z+7)&&green(x,z-7)&&!SPOTS.some(s=>s.at&&Math.hypot(s.at[0]-x,s.at[1]-z)<70))sp.push([x,z,.7+rnd()*.8])}
for(let i=sp.length;i--;)if(Math.hypot(sp[i][0]+318,sp[i][1]+984)<42)sp.splice(i,1); /* 정문 광장은 비워 둠 */
for(let i=sp.length;i--;)if(sp[i][0]>-29&&sp[i][0]<50&&sp[i][1]>-384&&sp[i][1]<-306)sp.splice(i,1);for(let i=sp.length;i--;){const[x,z]=sp[i],[u,v]=fu(x,z);if(Math.min(oval(u,v),rect(u,v,-66,62,0,78))<5||TEN.some(t=>pdist(t.q,x,z)<4.5))sp.splice(i,1)}for(let i=sp.length;i--;){const[x,z]=sp[i];if(BUS.s.some(s=>Math.hypot(s[1]-x,s[2]-z)<8)||RT.some(p=>Math.abs(p[0]-x)<5&&Math.abs(p[1]-z)<5))sp.splice(i,1)}sp.push(...XT); /* 자하연 둘레는 사진에 맞춰 따로 심음 */
const o=new T.IcosahedronGeometry(5.2,0);o.scale(1,1.25,1);const m=new T.InstancedMesh(o,new T.MeshLambertMaterial({color:'#fff',flatShading:true}),sp.length),M=new T.Matrix4(),c=new T.Color();sp.forEach(([x,z,s],i)=>{M.makeScale(s,s,s).setPosition(x,hAt(x,z)+4.5*s,z);m.setMatrixAt(i,M);m.setColorAt(i,c.set(sp[i][3]||['#6fa75c','#5f9a50','#82b56a','#77ad63'][i%4]))});m.castShadow=true;scene.add(m);
 const N=600,gm=new T.InstancedMesh(o,new T.MeshLambertMaterial({color:'#8fc07c',transparent:true,opacity:.2,depthWrite:false,flatShading:true}),N),ty=sp.map(([x,z,s])=>hAt(x,z)+4.5*s);gm.count=0;gm.frustumCulled=false;scene.add(gm);let old=new Set();
 const set=(g,k,i,on)=>{const[x,z,s]=sp[i];on?M.makeScale(s,s,s):M.makeScale(0,0,0);g.setMatrixAt(k,M.setPosition(x,ty[i],z))};
 /* c 카메라, e 캐릭터. 둘을 잇는 선에 닿는 나무를 고름. 카메라에 가까울수록 화면을 크게 가리므로 넉넉하게 잡음 */
 veil=(c,e)=>{const now=new Set();if(c){const dx=e.x-c.x,dy=e.y-c.y,dz=e.z-c.z,L=dx*dx+dy*dy+dz*dz;for(let i=0;i<sp.length&&now.size<N;i++){const[x,z,s]=sp[i],ax=x-c.x,ay=ty[i]-c.y,az=z-c.z,t=Math.min(1,Math.max(0,(ax*dx+ay*dy+az*dz)/L));if(Math.hypot(ax-dx*t,ay-dy*t,az-dz*t)<6*s+1.5+9*(1-t))now.add(i)}}
  let ch=now.size!=old.size;for(const i of now)if(!old.has(i))ch=true;if(!ch)return false;
  for(const i of old)if(!now.has(i))set(m,i,i,1);let k=0;for(const i of now){if(!old.has(i))set(m,i,i,0);set(gm,k++,i,1)}
  gm.count=k;m.instanceMatrix.needsUpdate=gm.instanceMatrix.needsUpdate=true;old=now;return true};veil.count=()=>old.size}

const GHOST=[0,1].map(()=>new T.MeshLambertMaterial({color:'#dfe9f3',transparent:true,opacity:.28,depthWrite:false})),ray=new T.Raycaster();

/* ───── 5. 장소 좌표 정리 ───── */
for(const s of SPOTS){let b=s.osm&&box.get(s.osm);if(s.nm)b=bl.find(q=>q.n.includes(s.nm));if(s.pos){const q=box.get(s.pos);s.at=q.m;s.y=q.top}else if(b){s.b=b;s.at=b.m;s.y=b.top}else{if(s.osm){const a=ar.find(a=>a.n==s.n);if(a)s.at=mid(a.q)}s.y=hAt(...s.at)+(s.id=='gate'?15.6:s.id=='stage'?11:3)}}
INFO['공과대학'].s=INFO['공과대학'].s.replace('{UP}',Math.round((hAt(...box.get('228476658').m)-hAt(-318,-984))/10)*10);
const yAt=(x,z)=>{const b=bl.find(b=>near(b.q,x,z));return b?b.top:hAt(x,z)};
if(good(saved)){S={...S,...saved};if(!saved.grp){S.grp='col';S.i=-1;S.col=null}if(!(S.i<SPOTS.length))S.i=-1;if(!CL.includes(S.col))S.col=null;
 /* 예전 판에서 저장된 예시와 기본 코스는 버림 */
 S.pins=S.pins.filter(p=>p&&!p.ex&&CAT[p.cat]&&Array.isArray(p.at));if(!saved.draft.step){S.draft=blank(String(saved.draft.team||1));S.course=[];S.walk=null}if(S.tab=='walk')S.tab='course';if(S.draft.step=='pick')S.draft.step='idle';
 S.course=S.course.filter(id=>SPOTS.some(s=>s.id==id)||S.pins.some(p=>p.id==id))}
if(!S.walk||!Array.isArray(S.walk.seen))S.walk={at:null,seen:[],m:0,min:0,lock:false};

/* ───── 6. 카메라 ───── */
const oc=new OrbitControls(cam,ren.domElement);Object.assign(oc,{screenSpacePanning:false,minDistance:36,enablePan:true,maxDistance:3600,maxPolarAngle:1.5,zoomToCursor:true});oc.mouseButtons={LEFT:T.MOUSE.PAN,MIDDLE:T.MOUSE.DOLLY,RIGHT:T.MOUSE.ROTATE};oc.touches={ONE:T.TOUCH.PAN,TWO:T.TOUCH.DOLLY_ROTATE};
let dirty=true,fly=null;oc.addEventListener('change',()=>dirty=true);let grab=-1e9;oc.addEventListener('start',()=>{fly=null;grab=1e15});oc.addEventListener('end',()=>grab=performance.now());
const goTo=(at,y,d,a,el=.62,fast)=>{const r=a*Math.PI/180,to=new T.Vector3(at[0],y,at[1]),n=innerWidth<861?1.25:1,p=new T.Vector3(at[0]+Math.sin(r)*Math.cos(el)*d*n,y+Math.sin(el)*d*n,at[1]+Math.cos(r)*Math.cos(el)*d*n);p.y=Math.max(p.y,hAt(p.x,p.z)+(el<.15?2.6:30));
 if(calm||fast){oc.target.copy(to);cam.position.copy(p);oc.update();dirty=true;return}
 const f=cam.position.clone(),t=oc.target.clone(),L=f.distanceTo(p);fly={k:0,ms:Math.min(2600,900+L*1.1),f,t,p,to,lift:Math.min(260,L*.22),s:performance.now()}};
const all=fast=>goTo([cx-70,cz+190],130,2700,-14,.86,fast);

/* ───── 7. 길 찾기 (OSM 보행로) ───── */
const NN=D.g.n.map(([x,z])=>[x/10,z/10]),AD=NN.map(()=>[]);for(let i=0;i<D.g.e.length;i+=3){const a=D.g.e[i],b=D.g.e[i+1],l=Math.hypot(NN[a][0]-NN[b][0],NN[a][1]-NN[b][1]);AD[a].push([b,l]);AD[b].push([a,l])}
const comp=new Int32Array(NN.length).fill(-1);let main=0;{let best=0,c=0;for(let i=0;i<NN.length;i++)if(comp[i]<0){let n=0;const st=[i];comp[i]=c;while(st.length){const u=st.pop();n++;for(const[v]of AD[u])if(comp[v]<0){comp[v]=c;st.push(v)}}if(n>best){best=n;main=c}c++}}
const snap=p=>{let b=0,d=1e9;NN.forEach((q,i)=>{if(comp[i]!=main)return;const e=Math.hypot(q[0]-p[0],q[1]-p[1]);if(e<d){d=e;b=i}});return b};
const path=(a,b)=>{const di=new Float64Array(NN.length).fill(1e9),pr=new Int32Array(NN.length).fill(-1),q=[[0,a]];di[a]=0;while(q.length){let k=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[k][0])k=i;const[d,u]=q[k];q[k]=q[q.length-1];q.pop();if(u==b)break;if(d>di[u])continue;for(const[v,l]of AD[u]){const c=d+l+Math.abs(hAt(...NN[u])-hAt(...NN[v]))*2;if(c<di[v]){di[v]=c;pr[v]=u;q.push([c,v])}}}const o=[];for(let u=b;u>=0;u=pr[u])o.push(NN[u]);return o.reverse()};
const where=id=>SPOTS.find(s=>s.id==id)||S.pins.find(p=>p.id==id),label=o=>o.n||o.place;
let trail=null,thin=null,R={m:0,up:0}; /* trail: 멀리서 보는 굵은 선, thin: 캐릭터 가까이에서 보는 바닥 선 */
const tube=(p,w,up,color,top)=>{const v=[];let l0=null;for(const q of p){if(l0){const l=Math.hypot(q[0]-l0[0],q[1]-l0[1]);if(l<.3)continue;const n=Math.ceil(l/8);for(let k=1;k<=n;k++){const x=l0[0]+(q[0]-l0[0])*k/n,z=l0[1]+(q[1]-l0[1])*k/n;v.push(new T.Vector3(x,hAt(x,z)+up,z))}}else v.push(new T.Vector3(q[0],hAt(...q)+up,q[1]));l0=q}if(v.length<2)return null;return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(v,false,'centripetal'),Math.min(3000,v.length*2),w,5),new T.MeshBasicMaterial({color,depthTest:!top,transparent:!!top,opacity:top?.9:1}))};
const drawCourse=()=>{for(const t of[trail,thin])if(t){scene.remove(t);t.geometry.dispose()}trail=thin=null;R={m:0,up:0};dirty=true;const st=S.course.map(where).filter(Boolean);if(!st.length)return;st.unshift(START);
 let p=[];for(let i=1;i<st.length;i++)p=p.concat(path(snap(st[i-1].at),snap(st[i].at)));
 for(let i=1;i<p.length;i++){R.m+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);R.up+=Math.max(0,hAt(...p[i])-hAt(...p[i-1]))}
 trail=tube(p,3.4,3.2,'#e8590c',1);thin=tube(p,.4,.25,'#e8590c');if(trail){trail.renderOrder=5;scene.add(trail,thin)}};

/* ───── 7-1. 걷는 캐릭터 ───── */
const me=new T.Group(),limb={};{const L=(c,o,x,y,z)=>{const m=new T.Mesh(o,new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);return m},hang=(k,c,x,y,w,l)=>{const p=new T.Group();p.position.set(x,y,0);p.add(L(c,new T.CapsuleGeometry(w,l,3,8),0,-l/2,0));me.add(p);limb[k]=p};
me.add(L('#1b64da',new T.CapsuleGeometry(.72,1,4,12),0,2.25,0),L('#ffc933',new T.BoxGeometry(1.15,1.4,.6),0,2.45,-.82),L('#ffd9b8',new T.SphereGeometry(.82,18,14),0,4,0),L('#3a2a22',new T.SphereGeometry(.88,18,12,0,Math.PI*2,0,1.35),0,4.08,-.08),L('#191f28',new T.SphereGeometry(.1,8,6),-.28,4,.78),L('#191f28',new T.SphereGeometry(.1,8,6),.28,4,.78));
hang('la','#1957c2',-.92,2.9,.2,.95);hang('ra','#1957c2',.92,2.9,.2,.95);hang('ll','#2b3340',-.34,1.35,.26,.9);hang('rl','#2b3340',.34,1.35,.26,.9);
const sh=new T.Mesh(new T.CircleGeometry(1.5,20),new T.MeshBasicMaterial({color:'#12304a',transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));sh.rotation.x=-Math.PI/2;sh.position.y=.18;me.add(sh);me.visible=false;scene.add(me)}
const START={n:'71-1동',osm:'456356713'}; /* 캐릭터와 코스가 출발하는 건물 */
const A={x:0,z:0,h:0,sw:0,go:null,next:[],near:null,nb:null,stick:[0,0],keys:new Set(),follow:true,ghost:new Set(),v:new T.Vector3(),b:new T.Vector3()}; /* v: '나' 표시 자리, b: 이야기 말풍선 자리 */
for(const s of SPOTS)s.r=s.b?Math.max(...s.b.q.map(p=>Math.hypot(p[0]-s.at[0],p[1]-s.at[1])))+16:s.id=='stage'?70:s.id=='field'?95:s.id=='dorm'?90:s.id=='gate'?32:s.id=='jaha'?48:42;
const pond=[...ar.filter(a=>a.k=='water'),{q:POOL.map(p=>lw(...p))}],bb=bl.map(b=>{const x=b.q.map(p=>p[0]),z=b.q.map(p=>p[1]);return[Math.min(...x)-2,Math.min(...z)-2,Math.max(...x)+2,Math.max(...z)+2,b]});
const inB=(x,z)=>{for(const q of bb)if(x>q[0]&&x<q[2]&&z>q[1]&&z<q[3]&&near(q[4].q,x,z))return q[4];return null};
const hit=(x,z)=>x<G.x+8||z<G.z+8||x>G.x+W-8||z>G.z+H-8||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(([a,b])=>inB(x+a,z+b))||pond.some(a=>near(a.q,x,z));
const no=(x,z)=>hit(x,z)||Math.abs(hAt(x,z)-hAt(A.x,A.z))>.9; /* 광장 옹벽처럼 높은 턱도 못 넘음 */
const mins=(ax,az,bx,bz)=>Math.hypot(bx-ax,bz-az)/WALK+Math.max(0,hAt(bx,bz)-hAt(ax,az))/10; /* 실제 도보로 걸리는 분 */
let wline=null;const clearLine=()=>{if(wline){scene.remove(wline);wline.geometry.dispose();wline=null}};
const stop=()=>{A.go=null;clearLine();S.walk.at=[+A.x.toFixed(1),+A.z.toFixed(1)];keep()};
const walkTo=(at,name,id)=>{const c=[A.x,A.z],p=path(snap(c),snap(at));while(p.length>1&&Math.hypot(p[1][0]-c[0],p[1][1]-c[1])<=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])+.5)p.shift();if(!id&&!hit(...at)&&Math.hypot(p.at(-1)[0]-at[0],p.at(-1)[1]-at[1])<25)p.push(at);p.unshift(c);A.h=p[1]?Math.atan2(p[1][0]-c[0],p[1][1]-c[1]):A.h;setNear(null);clearLine();wline=tube(p,.55,.3,'#1b64da');if(wline)scene.add(wline);A.go={p,k:1,name,id};lift(false);if(!A.follow)home();show(1);dirty=true};
const rOf=o=>{if(o.r)return o.r;const b=inB(...o.at);return b?Math.max(...b.q.map(p=>Math.hypot(p[0]-o.at[0],p[1]-o.at[1])))+14:26};
const setNear=o=>{A.near=o||null;A.nb=o?o.b||inB(...o.at):null};
const visit=o=>{setNear(o);if(!S.walk.seen.includes(o.id))S.walk.seen.push(o.id)};
const go=id=>{const o=where(id);if(!o)return;if(Math.hypot(o.at[0]-A.x,o.at[1]-A.z)>4)walkTo(o.at,label(o),o.id);else{stop();visit(o);show(1)}};
const stops=()=>S.course.map(where).filter(Boolean),nextStop=()=>stops().find(o=>!S.walk.seen.includes(o.id));
const arrive=()=>{const g=A.go,o=g.id&&where(g.id);stop();if(o){visit(o);const a=[o.at[0]-A.x,o.at[1]-A.z];if(Math.hypot(...a)>1)A.h=Math.atan2(...a)}keep();msg(g.name+'에 도착했어요');show(1);$('panel').scrollTop=0};
/* 순간이동: 가장 가까운 길 위에 내려 주고 그쪽을 바라보게 함 */
const open=p=>{let b=0,d=1e9;NN.forEach((q,i)=>{if(comp[i]!=main)return;const e=Math.hypot(q[0]-p[0],q[1]-p[1]);if(e<d&&!hit(...q)){d=e;b=i}});return NN[b]};
{const b=box.get(START.osm);START.at=open(b.m);START.h=Math.atan2(START.at[0]-b.m[0],START.at[1]-b.m[1]);START.y=b.top;START.m=b.m;const w=S.walk.at,ok=Array.isArray(w)&&w.length==2&&w.every(Number.isFinite);[A.x,A.z]=ok?w:START.at;if(!ok)A.h=START.h}
const warp=(at,name,o)=>{stop();[A.x,A.z]=open(at);A.h=Math.atan2(at[0]-A.x,at[1]-A.z);S.walk.at=[A.x,A.z];if(o)visit(o);else setNear(null);lift(false);home(1,o?42:85);show(1);$('panel').scrollTop=0;msg(toward(name)+' 순간이동했어요')};
const area=q=>{let s=0;for(let i=0;i<q.length;i++){const[a,b]=q[i],[c,d]=q[(i+1)%q.length];s+=a*d-c*b}return Math.abs(s/2)};
const REP={};for(const c in COL)REP[c]=bl.filter(b=>b.c==c&&!b.o).sort((a,b)=>b.n.startsWith(c=='법학전문대학원'?'법과대학':c)-a.n.startsWith(c=='법학전문대학원'?'법과대학':c)||area(b.q)-area(a.q))[0];
const left=()=>{const g=A.go;let m=0,t=0,a=[A.x,A.z];for(let i=g.k;i<g.p.length;i++){const b=g.p[i];m+=Math.hypot(b[0]-a[0],b[1]-a[1]);t+=mins(...a,...b);a=b}return[m,t/FAST]};
/* 카메라: 캐릭터를 따라갈 때와 지도를 내려다볼 때의 조작을 바꿈 */
const hold=v=>{A.follow=v;const w=v&&S.tab=='course';oc.enablePan=oc.zoomToCursor=!w;oc.minDistance=w?16:36;oc.mouseButtons.LEFT=w?T.MOUSE.ROTATE:T.MOUSE.PAN;oc.touches.ONE=w?T.TOUCH.ROTATE:T.TOUCH.PAN};
const enter=()=>{me.visible=true;$('joy').hidden=false;$('w-lock').setAttribute('aria-pressed',!!S.walk.lock);stops().length?overview():home()};
const leave=()=>{me.visible=false;$('joy').hidden=true;hold(false);stop();A.keys.clear();for(const b of A.ghost)skin(b,norm(b));A.ghost.clear();veil()};
const home=(fast,d=42)=>{hold(true);const o=cam.position.clone().sub(oc.target);goTo([A.x,A.z],hAt(A.x,A.z)+3,d,(S.walk.lock?Math.atan2(o.x,o.z):A.h+Math.PI)*180/Math.PI,S.walk.lock?Math.max(.15,Math.asin(Math.min(1,o.y/o.length()))):.36,fast)};
const overview=()=>{hold(false);const p=[START.at,...stops().map(o=>o.at),[A.x,A.z]],x=p.map(q=>q[0]),z=p.map(q=>q[1]),a=[(Math.min(...x)+Math.max(...x))/2,(Math.min(...z)+Math.max(...z))/2],w=Math.hypot(Math.max(...x)-Math.min(...x),Math.max(...z)-Math.min(...z));goTo(a,hAt(...a),Math.max(380,w*1.45+200),-14,.95)};
const steer=()=>{let[x,y]=A.stick;const k=A.keys;if(k.has('ArrowLeft')||k.has('KeyA'))x-=1;if(k.has('ArrowRight')||k.has('KeyD'))x+=1;if(k.has('ArrowUp')||k.has('KeyW'))y-=1;if(k.has('ArrowDown')||k.has('KeyS'))y+=1;const l=Math.hypot(x,y);return l<.18?null:[x/Math.max(1,l),y/Math.max(1,l)]};
let paintT=0;
const walk=(dt,now)=>{ /* dt 초 */
 const ox=A.x,oz=A.z,man=steer();let T0=dt/60*FAST,m=0,used=0; /* T0: 이번 프레임에 쓸 '실제 도보' 분 */
 if(man){lift(false);if(A.go){stop();show(1)}const f=new T.Vector3();cam.getWorldDirection(f);const a=Math.atan2(f.x,f.z),dx=Math.sin(a)*-man[1]-Math.cos(a)*man[0],dz=Math.cos(a)*-man[1]+Math.sin(a)*man[0],mag=Math.hypot(dx,dz);T0*=mag;A.want=Math.atan2(dx,dz);
  const free=hit(A.x,A.z);let guard=0;while(T0>1e-6&&guard++<80){const L=.4,ux=dx/mag*L,uz=dz/mag*L;let nx=A.x+ux,nz=A.z+uz;if(!free&&no(nx,nz)){if(!no(nx,A.z))nz=A.z;else if(!no(A.x,nz))nx=A.x;else break}const c=mins(A.x,A.z,nx,nz);if(c<1e-7)break;const k=Math.min(1,T0/c);const px=A.x,pz=A.z;A.x+=(nx-A.x)*k;A.z+=(nz-A.z)*k;m+=Math.hypot(A.x-px,A.z-pz);used+=c*k;T0-=c*k}}
 else if(A.go){let guard=0;while(T0>1e-6&&A.go&&guard++<400){const g=A.go,b=g.p[g.k];if(!b){A.done=1;break}const d=Math.hypot(b[0]-A.x,b[1]-A.z);if(d<.05){g.k++;continue}const L=Math.min(2,d),nx=A.x+(b[0]-A.x)/d*L,nz=A.z+(b[1]-A.z)/d*L,c=mins(A.x,A.z,nx,nz),k=Math.min(1,T0/c);A.want=Math.atan2(b[0]-A.x,b[1]-A.z);A.x+=(nx-A.x)*k;A.z+=(nz-A.z)*k;m+=L*k;used+=c*k;T0-=c*k}}
 const mv=m>1e-4;S.walk.m+=m;S.walk.min+=used;
 if(mv){let d=A.want-A.h;d=Math.atan2(Math.sin(d),Math.cos(d));A.h+=d*Math.min(1,dt*9);A.sw+=Math.min(m*1.25,dt*15)}
 const y=hAt(A.x,A.z),sw=mv&&!calm?Math.sin(A.sw)*.75:0;me.position.set(A.x,y,A.z);me.rotation.y=A.h;limb.ll.rotation.x=sw;limb.rl.rotation.x=-sw;limb.la.rotation.x=-sw*.8;limb.ra.rotation.x=sw*.8;A.v.set(A.x,y+5.6,A.z);A.b.set(A.x,y+6.6,A.z);
 if(A.follow){const t=new T.Vector3(A.x,y+3,A.z);if(fly){const d=t.clone().sub(fly.to);fly.to.add(d);fly.p.add(d)}else{const d=t.sub(oc.target);oc.target.add(d);cam.position.add(d);
  if(mv&&!S.walk.lock&&now-grab>1800){const o=cam.position.clone().sub(oc.target);let e=A.h+Math.PI-Math.atan2(o.x,o.z);e=Math.atan2(Math.sin(e),Math.cos(e));if(!man||Math.abs(e)<1.9){o.applyAxisAngle(new T.Vector3(0,1,0),e*Math.min(1,dt*(man?1.2:4.5)));cam.position.copy(oc.target).add(o)}}
  const fl=hAt(cam.position.x,cam.position.z)+3;if(cam.position.y<fl)cam.position.y=fl;cam.lookAt(oc.target)}}
 if(mv||fly)dirty=true;
 if(now-paintT>160){paintT=now;{const[s,t]=lu(A.x,A.z),v=!(s>21&&s<67&&t>-9&&t<16);for(const m of EAVE)if(m.visible!=v){m.visible=v;dirty=true}} /* 가리는 건물과 나무는 반투명하게 */
  const g=new Set(),e=new T.Vector3(A.x,y+3,A.z),d=e.clone().sub(cam.position),L=d.length();if(L<240?veil(cam.position,e):veil())dirty=true;if(L<240){ray.set(cam.position,d.normalize());ray.far=L-1;for(const h of ray.intersectObjects(pick))g.add(h.object.userData);ray.far=Infinity}const i=inB(A.x,A.z);if(i)g.add(i);
  let ch=g.size!=A.ghost.size;for(const b of g)if(!A.ghost.has(b))ch=true;if(ch){const old=A.ghost;A.ghost=g;for(const b of old)if(!g.has(b))skin(b,norm(b));for(const b of g)skin(b,GHOST);dirty=true}
  /* 직접 움직일 때: 가까운 포인트를 먼저, 없으면 둘러보기 장소를 만남 */
  if(mv&&!A.go){const D2=o=>Math.hypot(o.at[0]-A.x,o.at[1]-A.z),f=L=>L.filter(o=>D2(o)<rOf(o)).sort((a,b)=>D2(a)-D2(b))[0],n=f(S.pins)||f(SPOTS)||null;
   if(n!=A.near&&!(A.near&&!n&&D2(A.near)<rOf(A.near)+25)){n?visit(n):setNear(null);show(1)}}
  live();if(mv&&now-(A.sv||0)>3000){A.sv=now;S.walk.at=[+A.x.toFixed(1),+A.z.toFixed(1)];keep()}}
 if(A.done){A.done=0;arrive()}};
const live=()=>{const t=$('w-left');if(t&&A.go){const[m,k]=left(),c=Math.max(1,Math.round(k*60));t.textContent=`${Math.round(m)}m 남음 · ${c>59?Math.floor(c/60)+'분 ':''}${c%60}초 뒤 도착`}};
{const pad=$('pad'),kn=$('knob');let on=null,r=null;const mv=e=>{const R=r.width/2;let x=(e.clientX-r.left-R)/(R*.62),y=(e.clientY-r.top-R)/(R*.62);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}A.stick=[x,y];kn.style.transform=`translate(${x*R*.55}px,${y*R*.55}px)`},up=()=>{on=null;A.stick=[0,0];kn.style.transform=''};
pad.addEventListener('pointerdown',e=>{on=e.pointerId;r=pad.getBoundingClientRect(); /* 누른 순간의 자리를 기준으로: 움직이는 동안 설명 칸이 내려가도 방향이 틀어지지 않음 */try{pad.setPointerCapture(on)}catch{}if(!A.follow)home();mv(e);e.preventDefault()});pad.addEventListener('pointermove',e=>{if(e.pointerId===on)mv(e)});for(const k of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(k,up)}
const MOVE=/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/;
document.addEventListener('keydown',e=>{if(S.tab!='course'||!MOVE.test(e.code)||e.ctrlKey||e.metaKey||e.altKey||/TEXTAREA|SELECT|INPUT/.test(e.target.tagName))return;e.preventDefault();A.keys.add(e.code);if(!A.follow)home()});
document.addEventListener('keyup',e=>A.keys.delete(e.code));addEventListener('blur',()=>A.keys.clear());

/* ───── 8. 글자표 ───── */
const tags=$('tags'),stems=new T.Group();scene.add(stems);const stemG=new T.CylinderGeometry(.8,.8,1,6);let LB=[];
let sel=null; /* 함께 채우기에서 펼쳐 본 포인트 */
const mark=()=>{tags.textContent='';stems.clear();LB=[];const add=(o,at,y,cls,html,pr,c,fn)=>{const e=document.createElement(fn?'button':'span');e.className='tag '+cls;e.innerHTML=html;if(c)e.style.background=c;if(fn)e.onclick=fn;tags.append(e);LB.push({e,v:new T.Vector3(at[0],y,at[1]),pr,cls})};
 const stem=(at,y,h,c)=>{const m=new T.Mesh(stemG,new T.MeshBasicMaterial({color:c}));m.scale.y=h;m.position.set(at[0],y+h/2,at[1]);stems.add(m)};
 const tour=S.tab=='tour',crs=S.tab=='course',cur=tour&&S.i>=0?SPOTS[S.i]:null,d=S.draft;
 SPOTS.forEach((s,i)=>{const on=s==cur||crs&&s==A.near,k=crs?S.course.indexOf(s.id):-1;if(!(tour&&S.grp=='fac')&&!on&&k<0)return add(s,s.at,s.y+3,'name',s.n,3);
  const up=s.id=='gate'?1.5:14;stem(s.at,s.y,up,on||k>=0?'#1b64da':'#6b7684');add(s,s.at,s.y+up+1,on||k>=0?'on':'',(k>=0?k+1+'. ':'')+s.n,on?0:k>=0?1:2,null,()=>{if(crs)go(s.id);else{S.grp='fac';S.i=i;S.col=null;show()}})});
 if(tour&&S.grp=='col')CL.forEach(c=>{const b=REP[c],on=c==S.col;if(!b)return;stem(b.m,b.top,14,COL[c]);add(b,b.m,b.top+15,on?'on':'',`<i class="d" style="--c:${on?'#fff':COL[c]}"></i>${c}`,on?0:2,on?COL[c]:null,()=>{S.col=on?null:c;S.i=-1;show()})});
 if(!tour)S.pins.forEach(p=>{if(d.id==p.id&&d.step!='idle')return;const y=yAt(...p.at),k=S.course.indexOf(p.id),big=crs?p==A.near:p.id==sel;if(crs&&big){add(p,[0,0],0,'pin card',`<b>${esc(p.place)}</b><span>${esc(p.txt)}</span>`,0,CAT[p.cat],()=>{});LB.at(-1).v=A.b;return}stem(p.at,y,26,CAT[p.cat]);
  add(p,p.at,y+27,'pin'+(big?' card':''),big?`<b>${esc(p.place)}</b><span>${esc(p.txt)}</span>`:`<b>${k>=0?k+1:'·'}</b><span> ${esc(p.place)}</span>`,big?0:1,CAT[p.cat],()=>{if(crs)go(p.id);else{sel=sel==p.id?null:p.id;mark()}})});
 if(S.tab=='map'&&d.step=='write'&&d.place){const p=d.place,y=yAt(...p.at),c=CAT[d.cat]||'#1b64da';stem(p.at,y,34,c);add(p,p.at,y+35,'on',esc(d.name||'새 포인트'),0,c)}
 for(const o of STN)add(o,o.at,o.y,'stop','<i>버스</i>'+esc(o.n),5);
 for(const e of[false,true]){const L=TEN.filter(t=>t.eng==e);if(L.length){const c=L.map(t=>mid(t.q)),at=[0,1].map(i=>c.reduce((a,p)=>a+p[i],0)/c.length);add(L,at,L[0].y+6,'name',e?'공대 테니스장':'테니스장',4)}}
 if(crs){stem(START.m,START.y,14,'#191f28');add(START,START.m,START.y+15,'start','출발 · '+START.n,1)}
 if(crs&&!A.near?.cat)add(A,[0,0],0,'on me','나',0),LB.at(-1).v=A.v,LB.at(-1).cls='me';
 for(const b of bl)if(b.n&&!b.o&&!SPOTS.some(s=>s.b==b)&&!(crs&&b.i==START.osm))add(b,b.m,b.top+3,'name',esc(b.n),b.c==S.col&&S.col||b.i=='munhwa'?3:4);dirty=true};
const pv=new T.Vector3();
const place=()=>{const w=ren.domElement.clientWidth,h=ren.domElement.clientHeight,used=[],far=cam.position.distanceTo(oc.target);for(const l of LB.slice().sort((a,b)=>a.pr-b.pr||a.v.distanceToSquared(cam.position)-b.v.distanceToSquared(cam.position))){pv.copy(l.v).project(cam);const x=(pv.x+1)/2*w,y=(1-pv.y)/2*h;let ok=pv.z<1&&x>-20&&x<w+20&&y>16&&y<h+10;if(l.cls=='me')ok=ok&&far>110;if(l.cls=='stop')ok=ok&&l.v.distanceTo(cam.position)<(S.tab=='course'&&far<200?200:360);if(l.cls=='name')ok=ok&&(S.tab=='course'&&far<200?l.v.distanceTo(cam.position)<230:l.pr==3?far<1500:far<520&&l.v.distanceTo(cam.position)<650);
 if(ok){l.w??=l.e.offsetWidth||80;l.h??=l.e.offsetHeight||26;let r=[x-l.w/2,y-l.h,x+l.w/2,y];const free=()=>!used.some(u=>r[0]<u[2]+4&&r[2]+4>u[0]&&r[1]<u[3]+2&&r[3]+2>u[1]);ok=l.pr==0||free();if(l.cls=='pin'){l.e.classList.toggle('mini',!ok);if(!ok){r=[x-15,y-30,x+15,y];ok=true}}if(ok){used.push(r);l.e.style.transform=`translate(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px)`}}l.e.style.visibility=ok?'visible':'hidden'}};

/* ───── 9. 화면 ───── */
let say;const msg=t=>{$('msg').textContent=t;$('msg').hidden=false;clearTimeout(say);say=setTimeout(()=>$('msg').hidden=true,2600)};
const norm=b=>{const hc=S.tab=='tour'&&(S.col||S.i>=0&&SPOTS[S.i].col);const cur=S.tab=='tour'&&S.i>=0?SPOTS[S.i].b:S.tab=='course'?A.nb:null;return b.real?b.mat:b==cur&&b.i!='252233408'?HOT:hc?(b.c==hc?b.mat:b.o?OUT:DIM):b.mat};
const paint=()=>{for(const b of bl)skin(b,A.ghost.has(b)?GHOST:norm(b));dirty=true};
const chip=(id,t,on,c)=>`<button class="chip" id="${id}" aria-pressed="${!!on}"${c?` style="--c:${c}"`:''}>${c?'<i></i>':''}${t}</button>`;
let edit=false,more=false;
/* 휴대폰 '내 코스'에서 설명 칸 올리기/내리기 */
const lift=v=>{const a=$('app').classList;a.toggle('up',v);$('lift').setAttribute('aria-expanded',v);$('lift').setAttribute('aria-label',v?'설명 내리고 지도 크게 보기':'설명 올려서 크게 보기')};lift(false);
const show=stay=>{keep();$('app').classList.toggle('crs',S.tab=='course');$('guide').hidden=!(S.tab=='map'&&S.draft.step=='pick');$('stage').classList.toggle('picking',!$('guide').hidden);for(const t of['tour','map','course'])$('t-'+t).setAttribute('aria-selected',S.tab==t);const P=$('panel');
 if(S.tab=='tour'){const s=SPOTS[S.i],col=S.grp=='col',f=S.col&&INFO[S.col],k=col?CL.indexOf(S.col):S.i,L=col?CL:SPOTS.map(q=>q.n),last=k==L.length-1;
  P.innerHTML=(f?`<p class="col" style="color:color-mix(in srgb,${COL[S.col]} 78%,#000)">단과대학 ${k+1}/${L.length}</p><h1>${S.col}</h1><h2>${f.t}</h2>${f.dep?`<div class="dep">${f.dep.split(' ').map(x=>`<span>${x}</span>`).join('')}</div>`:''}${para(f.s)}<div class="ask"><b>멘토에게 물어봐요</b>${f.q}</div>`
   :s?`<p class="col">${s.c}</p><h1>${s.n}</h1><h2>${s.t}</h2>${para(s.s)}<div class="ask"><b>멘토에게 물어봐요</b>${s.q}</div>`:`<h1>서울대 관악캠퍼스</h1><p>단과대학과 기타 시설로 나눠 둘러봐요. 지도나 아래 목록에서 궁금한 곳을 눌러 주세요.</p>`)+
  `<div class="row"><button class="pri" id="p-next">${k<0?toward(L[0])+' 출발':!last?'다음: '+L[k+1]:col?'기타 시설 보기':'함께 채우러 가기'}</button>${k>0?'<button class="sec" id="p-prev">이전</button>':''}</div>
  <div class="seg" role="group" aria-label="둘러볼 곳 나누기"><button data-g="col" aria-pressed="${col}">단과대학</button><button data-g="fac" aria-pressed="${!col}">기타 시설</button></div>
  ${col?`<div class="leg">${CL.map(c=>`<button data-c="${c}" aria-pressed="${S.col==c}" style="--c:${COL[c]}"><i></i>${c}</button>`).join('')}</div><p class="hint">대학을 고르면 그 대학 건물만 색이 남아요. 건물 이름으로 묶어서 빠진 건물이 있을 수 있어요.</p>`
   :`<div class="leg tri">${SPOTS.map((q,i)=>`<button data-i="${i}" aria-pressed="${i==S.i}" style="--c:#1b64da"><b>${i+1}</b>${q.n}</button>`).join('')}</div>`}`}
 else if(S.tab=='map'){const d=S.draft,ed=d.id?'고치기':'새 포인트';
  if(d.step=='pick')P.innerHTML=`<h1>${ed}</h1><p class="step"><i>1</i>지도에서 위치를 눌러 주세요</p><p>건물이나 길, 잔디밭 어디든 괜찮아요. 지도를 끌거나 확대해서 찾아보세요.</p><div class="row"><button class="sec" id="p-no">취소</button></div>`;
  else if(d.step=='write')P.innerHTML=`<h1>${ed}</h1>
  <label><span class="step"><i>1</i>위치</span><input id="f-name" maxlength="30" autocomplete="off" value="${esc(d.name)}" placeholder="장소 이름을 적어 주세요"></label><div class="row"><button class="sec" id="p-re">위치 다시 누르기</button></div>
  <p class="step"><i>2</i>범례</p><div class="leg">${Object.entries(CAT).map(([c,v])=>`<button data-cat="${c}" aria-pressed="${d.cat==c}" style="--c:${v}"><i></i>${c}</button>`).join('')}</div>
  <label><span class="step"><i>3</i>내용</span><textarea id="f-txt" rows="3" maxlength="100" placeholder="멘토에게 들은 이야기나 우리 생각을 적어 주세요">${esc(d.txt)}</textarea></label>
  <div class="row"><button class="pri" id="p-add">${d.id?'고친 내용 저장':'등록하기'}</button><button class="sec" id="p-no">취소</button></div>`;
  else P.innerHTML=`<h1>우리가 만드는 서울대 지도</h1><p>멘토와 이야기를 나누며 기억에 남는 곳을 포인트로 남겨요. 등록한 순서대로 내 코스가 돼요.</p>
  <button class="pri big" id="p-new">＋ 포인트 추가</button>
  <label>우리 조<select id="f-team">${Array.from({length:12},(_,i)=>`<option value="${i+1}"${d.team==i+1?' selected':''}>${i+1}조</option>`).join('')}</select></label>
  <h2>등록한 포인트 ${S.pins.length}개</h2><div class="key">${Object.entries(CAT).map(([c,v])=>`<span style="--c:${v}"><i></i>${c} ${S.pins.filter(p=>p.cat==c).length}</span>`).join('')}</div>
  ${S.pins.length?`<ul class="list">${S.pins.slice().reverse().map(p=>`<li><button class="go" data-p="${esc(p.id)}"><i class="d" style="--c:${CAT[p.cat]}"></i>${esc(p.place)}<small>${esc(p.team)}조 · ${esc(p.cat)} · ${esc(p.txt)}</small></button><button class="x" data-ed="${esc(p.id)}" aria-label="${esc(p.place)} 고치기">고치기</button><button class="x" data-del="${esc(p.id)}" aria-label="${esc(p.place)} 지우기">지우기</button></li>`).join('')}</ul><div class="row"><button class="sec" id="p-see">내 코스에서 구경하기</button></div>`:'<p class="hint">아직 비어 있어요. 첫 포인트를 추가해 보세요.</p>'}`}
 else{const st=stops(),s=A.near,g=A.go,nx=nextStop(),done=st.filter(o=>S.walk.seen.includes(o.id)).length,rest=[...S.pins,...SPOTS].filter(o=>!S.course.includes(o.id));
  P.innerHTML=(s&&s.cat?`<p class="col" style="color:${CAT[s.cat]}">${esc(s.cat)} · ${esc(s.team)}조</p><h1>${esc(s.place)}</h1><div class="ask">${esc(s.txt)}</div>`:s?`<p class="col">${s.c}</p><h1>${s.n}</h1><h2>${s.t}</h2>${para(s.s)}`:st.length?`<h1>우리 조 탐방 코스</h1><p>${START.n}에서 출발해 주황색 선을 따라 이어지는 우리 코스예요. 캐릭터로 걸으며 이야기를 만나 보세요.</p>`:`<h1>아직 코스가 비어 있어요</h1><p>함께 채우기에서 포인트를 등록하면 여기에 코스로 이어져요. 그 전에도 캐릭터로 자유롭게 걸을 수 있어요.</p>`)+
  (g?`<div class="place">${esc(toward(g.name))} 가는 중<br><span id="w-left" class="hint"></span></div><div class="row"><button class="sec" id="w-stop">멈추기</button><button class="sec" id="w-jump">바로 도착</button></div>`:
   !st.length?`<button class="pri big" id="p-fill">함께 채우러 가기</button>`:nx?`<button class="pri big" data-w="${esc(nx.id)}">${done?'다음':'출발'}: ${S.course.indexOf(nx.id)+1}번 ${esc(label(nx))}</button>`:`<div class="place">코스를 모두 둘러봤어요</div><button class="pri big" id="w-again">1번부터 다시 걷기</button>`)+
  (st.length?`<div class="sum"><div><span>코스 거리</span><b>${(R.m/1000).toFixed(1)}km</b></div><div><span>실제로 걸으면</span><b>${Math.round(R.m/WALK+R.up/10)}분</b></div><div><span>둘러본 곳</span><b>${done}/${st.length}</b></div></div>
  <ol class="list">${st.map((o,i)=>`<li class="${o==s?'now':S.walk.seen.includes(o.id)?'seen':''}"><span class="n">${i+1}</span><button class="go" data-w="${esc(o.id)}">${o.cat?`<i class="d" style="--c:${CAT[o.cat]}"></i>`:''}${esc(label(o))}</button>${edit?`${i?`<button class="x" data-up="${i}">위로</button>`:''}<button class="x" data-rm="${esc(o.id)}">빼기</button>`:`<button class="x" data-j="${esc(o.id)}">순간이동</button>`}</li>`).join('')}</ol>
  <div class="row"><button class="sec" id="w-over">코스 한눈에 보기</button><button class="sec" id="w-edit" aria-pressed="${edit}">${edit?'순서 정리 마치기':'순서 바꾸기'}</button></div>`:'')+
  `<h2>단과대학으로 순간이동</h2><div class="row">${CL.filter(c=>REP[c]).map(c=>`<button class="chip" data-t="${c}" style="--c:${COL[c]}"><i></i>${c}</button>`).join('')}</div>
  <h2>기타 시설로 순간이동</h2><div class="row">${SPOTS.map(q=>`<button class="chip" data-j="${q.id}">${q.n}</button>`).join('')}</div>
  ${rest.length?`<details${more?' open':''} id="more"><summary>코스에 다른 장소도 넣기</summary><div class="row">${rest.map(o=>`<button class="chip" data-add="${esc(o.id)}"${o.cat?` style="--c:${CAT[o.cat]}"`:''}>${o.cat?'<i></i>':''}${esc(label(o))}</button>`).join('')}</div></details>`:''}
  <p class="hint">방향키나 조이스틱으로 움직이고, 지도를 누르면 그곳까지 길을 따라가요. 캐릭터는 일반 걸음의 ${FAST}배로 움직여요.</p>
  <div class="row"><button class="sec" id="w-reset">${START.n}에서 다시 시작</button></div>`;live()}
 if(!stay)P.scrollTop=0;paint();mark();dirty=true;
 if(!stay){if(S.tab=='tour'){const s=SPOTS[S.i];if(s)goTo(s.at,s.b?(s.y+hAt(...s.at))/2:hAt(...s.at)+(s.id=='gate'?5.5:4),s.d,s.a,s.el||.62);else if(S.col){const q=bl.filter(b=>b.c==S.col);if(q.length){const x=q.map(b=>b.m[0]),z=q.map(b=>b.m[1]),a=[(Math.min(...x)+Math.max(...x))/2,(Math.min(...z)+Math.max(...z))/2],w=Math.hypot(Math.max(...x)-Math.min(...x),Math.max(...z)-Math.min(...z));goTo(a,hAt(...a),Math.max(420,w*1.5+260),-25,.85)}}else all()}}};
const tab=t=>{const was=S.tab;if(S.draft.step=='pick')S.draft.step=S.draft.place?'write':'idle';S.tab=t;sel=null;edit=false;if(was=='course'&&t!='course')leave();
 lift(false);if(t=='course'){drawCourse();if(was!='course')setNear(null);show(1);if(was!='course'||!me.visible)enter()}else if(t=='map'){show(1);goTo([20,-330],90,1250,-20,.85)}else show();$('panel').scrollTop=0};
const reCourse=()=>{drawCourse();show(1)};
/* 둘러보기: 다음과 이전. 단과대학이 끝나면 기타 시설로, 그다음은 함께 채우기로 */
const turn=d=>{const c=S.grp=='col',k=(c?CL.indexOf(S.col):S.i)+d;if(k<0)return;if(c){if(k>=CL.length){S.grp='fac';S.col=null;S.i=0}else S.col=CL[k]}else if(k>=SPOTS.length)return tab('map');else S.i=k;show()};
const cancel=()=>{S.draft=blank(S.draft.team);show(1);$('panel').scrollTop=0};
const put=(at,n)=>{const d=S.draft;d.place={at:[+at[0].toFixed(1),+at[1].toFixed(1)]};if(!d.name||d.name==d.auto)d.name=n;d.auto=n;d.step='write';show(1);$('panel').scrollTop=0};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,id=b.id;
 if(id=='t-tour'||id=='t-map'||id=='t-course')tab(id.slice(2));
 else if(d.w){go(d.w);$('panel').scrollTop=0}else if(d.j){const o=where(d.j);warp(o.at,label(o),o)}else if(d.t){const q=REP[d.t];warp(q.m,d.t)}
 else if(id=='w-stop'){stop();show(1)}else if(id=='w-jump'){if(A.go){[A.x,A.z]=A.go.p.at(-1);arrive();home(1)}}
 else if(id=='w-again'){S.walk.seen=S.walk.seen.filter(i=>!S.course.includes(i));go(S.course[0])}
 else if(id=='lift')lift(!$('app').classList.contains('up'));else if(id=='w-me')home();else if(id=='w-lock'){S.walk.lock=!S.walk.lock;b.setAttribute('aria-pressed',S.walk.lock);keep();if(!A.follow)home();msg(S.walk.lock?'지금 보고 있는 방향으로 고정했어요':'캐릭터가 가는 방향을 따라 봐요')}
 else if(id=='w-over')overview();else if(id=='w-edit'){edit=!edit;show(1)}else if(id=='p-fill')tab('map');else if(id=='p-see')tab('course');
 else if(id=='w-reset'){stop();S.walk={at:null,seen:[],m:0,min:0,lock:S.walk.lock};setNear(null);[A.x,A.z]=START.at;A.h=START.h;keep();show(1);$('panel').scrollTop=0;home(1)}
 else if(d.g){if(S.grp!=d.g){S.grp=d.g;S.i=-1;S.col=null;show()}}
 else if(d.i){S.grp='fac';S.i=+d.i;S.col=null;show()}else if(d.c){S.grp='col';S.col=S.col==d.c?null:d.c;S.i=-1;show()}
 else if(id=='p-next')turn(1);else if(id=='p-prev')turn(-1)
 else if(id=='p-new'){S.draft={...blank(S.draft.team),step:'pick'};sel=null;show(1);$('panel').scrollTop=0}
 else if(id=='p-no'||id=='p-no2'){if(S.draft.step=='pick'&&S.draft.place){S.draft.step='write';show(1)}else cancel()}else if(id=='p-re'){S.draft.step='pick';show(1)}
 else if(d.cat){S.draft.cat=d.cat;show(1)}
 else if(d.p){const p=where(d.p);sel=p.id;mark();goTo(p.at,yAt(...p.at),320,20)}
 else if(d.ed){const p=where(d.ed);sel=null;S.draft={team:S.draft.team,step:'write',id:p.id,place:{at:p.at},auto:'',name:p.place,cat:p.cat,txt:p.txt};show(1);$('panel').scrollTop=0;goTo(p.at,yAt(...p.at),320,20)}
 else if(d.del){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='정말 지우기';b.style.color='#c92a2a';return}S.pins=S.pins.filter(p=>p.id!=d.del);S.course=S.course.filter(c=>c!=d.del);S.walk.seen=S.walk.seen.filter(c=>c!=d.del);drawCourse();show(1)}
 else if(id=='p-add'){const q=S.draft,n=q.name.trim(),t=q.txt.trim();if(!n)return msg('장소 이름을 적어 주세요');if(!q.cat)return msg('범례를 하나 골라 주세요');if(!t)return msg('내용을 적어 주세요');
  const v={cat:q.cat,place:n,at:q.place.at,txt:t},old=q.id&&where(q.id);if(old)Object.assign(old,v);else{const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);S.pins.push({id,team:q.team,...v});S.course.push(id);sel=id}
  if(old)sel=old.id;S.draft=blank(q.team);drawCourse();show(1);$('panel').scrollTop=0;goTo(v.at,yAt(...v.at),340,20);msg(old?'고친 내용을 저장했어요':'등록했어요. 내 코스에도 이어졌어요')}
 else if(d.add){S.course.push(d.add);more=true;reCourse()}else if(d.rm){S.course=S.course.filter(c=>c!=d.rm);reCourse()}else if(d.up){const i=S.course.indexOf(stops()[+d.up].id);[S.course[i-1],S.course[i]]=[S.course[i],S.course[i-1]];reCourse()}});
document.addEventListener('toggle',e=>{if(e.target.id=='more')more=e.target.open},true);
document.addEventListener('input',e=>{if(e.target.id=='f-txt'){S.draft.txt=e.target.value;keep()}if(e.target.id=='f-name'){S.draft.name=e.target.value;keep();mark()}if(e.target.id=='f-team'){S.draft.team=e.target.value;keep()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&S.tab=='map'&&S.draft.step=='pick')return $('p-no').click();if(/TEXTAREA|SELECT|INPUT/.test(e.target.tagName)||S.tab!='tour')return;const f=e.key=='ArrowRight'||e.key=='PageDown';if(f||e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();if(!f||S.grp=='col'||S.i<SPOTS.length-1)turn(f?1:-1)}});
/* 지도 누르기 → 장소 고르기 */
let dn=null;ren.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6||e.button)return;const r=ren.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);const h=ray.intersectObjects([...pick,scene.getObjectByName('land')])[0];if(!h)return;const b=h.object.userData;
 if(S.tab=='course'){const s=b.q&&SPOTS.find(s=>s.b==b);if(s)go(s.id);else walkTo(b.q?b.m:[h.point.x,h.point.z],b.q?b.n||'이름 없는 건물':'누른 곳',b.q?'b':undefined)}
 else if(S.tab=='map'&&S.draft.step=='pick'){const x=h.point.x,z=h.point.z;if(b.q)put(inB(x,z)==b?[x,z]:b.m,b.n||'');else{const a=ar.find(a=>a.n&&near(a.q,x,z)),s=SPOTS.find(s=>Math.hypot(s.at[0]-x,s.at[1]-z)<45);put([x,z],a?a.n:s?s.n+' 근처':'')}}
 else if(b.i=='munhwa')msg('문화관은 공연장으로 다시 짓는 중이에요. 2028년 7월까지 공사할 예정이에요');
 else if(b.q)msg(`${b.n||'이름 없는 건물'}${b.f?` · ${b.f}층`:''}${b.e?' · 높이는 추정값':''}`)});

/* ───── 10. 그리기 ───── */
let first=true;const fit=()=>{const w=$('stage').clientWidth,h=$('stage').clientHeight;if(!w||!h)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true;if(!first){ren.render(scene,cam);place()}};const ro=new ResizeObserver(fit);ro.observe($('stage'));fit();
const ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2;let pt=0;
const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.5,Math.max(0,(t-pt)/1000));pt=t;if(fly){const k=Math.min(1,(t-fly.s)/fly.ms),e=ease(Math.max(0,k));cam.position.lerpVectors(fly.f,fly.p,e);cam.position.y+=Math.sin(Math.PI*e)*fly.lift;oc.target.lerpVectors(fly.t,fly.to,e);cam.lookAt(oc.target);if(k>=1){fly=null;if(S.tab!='course')oc.update()}dirty=true}if(S.tab=='course')walk(dt,performance.now());const ride=runBus(dt,t);if(!dirty){if(ride)ren.render(scene,cam);return}dirty=false;if(first){ren.shadowMap.needsUpdate=true;first=false}{const w=S.tab=='course'&&cam.position.distanceTo(oc.target)<170?.25:1;for(const s of stems.children){s.scale.x=s.scale.z=w;s.visible=w==1||Math.hypot(s.position.x-cam.position.x,s.position.z-cam.position.z)>30}}if(trail){const c=S.tab=='course',f=cam.position.distanceTo(oc.target)>170;trail.visible=c&&f;thin.visible=c&&!f}ren.render(scene,cam);place()};
all(true);drawCourse();S.i=good(saved)?S.i:-1;show(S.i<0&&!S.col||S.tab!='tour');if(S.tab=='course')enter();$('load').hidden=true;requestAnimationFrame(loop);
document.fonts?.ready.then(()=>{for(const l of LB)l.w=l.h=undefined;dirty=true});
window.MAP={veil,S,SPOTS,CL,bl,hAt,all,still:()=>!fly&&!dirty,A,REP,START,put,cam,oc,hit,inB,left,course:()=>R};
};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
const run=d=>{let v=d;if(!good(v))try{v=JSON.parse(localStorage.getItem(KEY))}catch{v=null}
 try{start(v)}catch(e){console.error(e);if(window.NOFILE)return;$('load').hidden=false;$('load').textContent='이 브라우저에서는 3D 화면을 열 수 없어요. 크롬이나 엣지로 열어 주세요.'}};
hot?.ready?hot.ready(run):run(hot?.data);
}
