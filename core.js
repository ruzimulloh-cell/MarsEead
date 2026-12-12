
(function(G){
'use strict';
const VER=1,N=56,DAY=120;
const R={metal:['Металл','🔩'],silicon:['Кремний','🔷'],water:['Вода','💧'],oxygen:['Кислород','🫧'],food:['Еда','🌱'],credits:['Кредиты','🪙'],science:['Наука','🔬']};
const CATS={hab:'Жильё',pow:'Энергия',res:'Вода и O₂',ind:'Производство',food:'Питание',sci:'Наука',tr:'Транспорт',inf:'Сервис',ter:'Терраформинг'};
const B={};
function d(id,n,cat,sz,cost,h,col,o){B[id]=Object.assign({id,n,cat,sz,cost,h,col,pw:0,wk:0,bt:6,rev:4,roof:'box'},o||{});}
d('lander','Посадочный модуль','hab',1,{},26,'#c9ced6',{house:4,pw:2,roof:'lander',rev:8,hide:1});
d('habitat','Жилой модуль','hab',1,{metal:30,silicon:10},22,'#e8e1d6',{house:4,pw:-1,roof:'pod'});
d('bighab','Жилой комплекс','hab',2,{metal:90,silicon:50},30,'#d8d2ec',{house:14,pw:-3,roof:'pod',tech:'habitats',bt:10});
d('dome','Купольный город','hab',3,{metal:200,silicon:160,credits:60},34,'#bfe7ee',{house:40,pw:-6,roof:'dome',tech:'dome',mood:8,bt:16});
d('solar','Солнечная панель','pow',1,{metal:12,silicon:22},7,'#2f4a8a',{pw:4,roof:'solar',bt:3});
d('solarbig','Солнечная станция','pow',2,{metal:40,silicon:80},9,'#2a5fb0',{pw:18,roof:'solar',tech:'solar2',bt:6});
d('nuclear','Ядерный реактор','pow',2,{metal:150,silicon:90,credits:80},30,'#9aa4b4',{pw:60,roof:'reactor',tech:'nuclear',bt:14});
d('iceext','Ледодобытчик','res',1,{metal:35,silicon:10},20,'#9ccbe8',{pw:-3,wk:1,req:[3],out:{water:.9},roof:'drill'});
d('oxy','Генератор кислорода','res',1,{metal:30,silicon:20},18,'#a6e0c8',{pw:-3,inp:{water:.4},out:{oxygen:.9},roof:'tank'});
d('storage','Склад','inf',1,{metal:40},16,'#c8a070',{pw:0,cap:400,roof:'box'});
d('mine','Шахта','ind',1,{metal:25,silicon:5},16,'#b5703f',{pw:-2,wk:1,req:[2],out:{metal:.6},roof:'drill'});
d('quarry','Кремниевый карьер','ind',1,{metal:30},14,'#d9b36c',{pw:-2,wk:1,req:[0,1],out:{silicon:.45},roof:'drill'});
d('factory','Фабрика','ind',2,{metal:80,silicon:50},24,'#a7a7bd',{pw:-6,wk:2,inp:{metal:.4,silicon:.3},out:{credits:1.1},roof:'factory',bt:9});
d('greenhouse','Теплица','food',1,{metal:25,silicon:30},14,'#8fd48a',{pw:-1,wk:1,inp:{water:.2},out:{food:.55},roof:'glass'});
d('hydro','Гидропонная ферма','food',2,{metal:60,silicon:60},16,'#6fe0a0',{pw:-4,wk:2,inp:{water:.5},out:{food:1.7},roof:'glass',tech:'hydro',bt:8});
d('lab','Лаборатория','sci',1,{metal:40,silicon:40,credits:20},20,'#c9b8f0',{pw:-3,wk:1,out:{science:.35},roof:'dish'});
d('obs','Обсерватория','sci',2,{metal:70,silicon:90,credits:40},26,'#e0e4f4',{pw:-4,wk:1,out:{science:.5},roof:'dish',tech:'obs',rev:16,bt:10});
d('med','Медицинский центр','inf',1,{metal:40,silicon:30,credits:30},20,'#f4f4f4',{pw:-2,wk:1,med:1,roof:'cross',tech:'med'});
d('rec','Центр отдыха','inf',1,{metal:35,silicon:25},18,'#f2a6c4',{pw:-2,rec:1,roof:'pod'});
d('hangar','Ангар','tr',2,{metal:80,silicon:30},18,'#8d97a8',{pw:-2,rover:2,roof:'hangar',bt:8});
d('road','Дорога','tr',1,{metal:2},1,'#8a6a5a',{bt:1,rev:2,roof:'road'});
d('atmo','Атмосферная установка','ter',2,{metal:160,silicon:120,credits:100},32,'#d0d8e0',{pw:-10,inp:{water:.3},tf:{p:.02,t:.01,o:.004},roof:'reactor',tech:'atmo',bt:16});
d('biodome','Биокупол','ter',3,{metal:200,silicon:150,credits:120},30,'#a8f0b8',{pw:-8,inp:{water:.4},tf:{o:.006,e:.012,w:.004},roof:'dome',tech:'bio',bt:20});
const T={
solar2:['Эффективные панели',40,[],'Солнечная станция'],
habitats:['Жилые комплексы',50,[],'Жилой комплекс'],
med:['Медицина',60,[],'Медицинский центр'],
hydro:['Гидропоника',90,['habitats'],'Гидропонная ферма'],
nuclear:['Ядерная энергетика',150,['solar2'],'Ядерный реактор'],
obs:['Астрономия',120,['solar2'],'Обсерватория, радиус разведки 16'],
dome:['Купольная архитектура',200,['habitats'],'Купольный город'],
auto:['Автоматизация',250,['nuclear'],'Нужно на 40% меньше рабочих'],
rover:['Улучшенные роверы',100,['solar2'],'Экспедиции на 30% быстрее, +1 ровер'],
atmo:['Изучение атмосферы',300,['obs'],'Атмосферная установка'],
bio:['Замкнутые экосистемы',400,['atmo','hydro'],'Биокупол'],
tf2:['Долгосрочный терраформинг',700,['bio'],'Терраформинг ×2']};
const MIS=[
['Первые панели','Постройте 2 солнечные панели',s=>cnt(s,'solar')>=2,{metal:40}],
['Вода и воздух','Постройте ледодобытчик и генератор кислорода',s=>cnt(s,'iceext')>=1&&cnt(s,'oxy')>=1,{silicon:40}],
['Добыча','Постройте шахту и кремниевый карьер',s=>cnt(s,'mine')>=1&&cnt(s,'quarry')>=1,{credits:40}],
['Еда','Постройте теплицу и жилой модуль',s=>cnt(s,'greenhouse')>=1&&cnt(s,'habitat')>=1,{metal:60}],
['Рост','Население 8 человек',s=>s.cols.length>=8,{credits:60}],
['Наука','Постройте лабораторию и изучите 1 технологию',s=>cnt(s,'lab')>=1&&Object.keys(s.tech.done).length>=1,{science:30}],
['Разведка','Завершите 1 экспедицию',s=>s.stats.exps>=1,{credits:80}],
['Индустрия','Постройте фабрику',s=>cnt(s,'factory')>=1,{metal:100,silicon:60}],
['Посёлок','Население 16 человек и центр отдыха',s=>s.cols.length>=16&&cnt(s,'rec')>=1,{credits:120}],
['Небо','Постройте обсерваторию или атмосферную установку',s=>cnt(s,'obs')+cnt(s,'atmo')>=1,{science:80}],
['Город','Население 35 человек',s=>s.cols.length>=35,{credits:250,science:100}],
['Новый воздух','Давление атмосферы 5 кПа',s=>s.tf.p>=5,{credits:400,science:200}],
['Цивилизация','Население 60, экосистема 10%',s=>s.cols.length>=60&&s.tf.e>=10,{credits:1000,science:500}]];
const ACH=[['Первый шаг','Построено 10 зданий',s=>s.blds.length>=10],['Сотня','Построено 50 зданий',s=>s.blds.length>=50],['Толпа','Население 30',s=>s.cols.length>=30],['Учёный','10 технологий',s=>Object.keys(s.tech.done).length>=10],['Богач','Заработано 2000 кредитов',s=>s.stats.earned>=2000],['Первопроходец','5 экспедиций',s=>s.stats.exps>=5],['Дыхание Марса','Давление 20 кПа',s=>s.tf.p>=20]];
const EV={
gen:{t:'Поломка генератора',x:'Нестабильность в энергосети. Починить сейчас или отложить?',o:[['Починить (−30 металла)',s=>{pay(s,{metal:30});log(s,'Генератор починен')}],['Отложить (−40% энергии на 40 с)',s=>{s.fx.mal=40;log(s,'Работа на сниженной мощности')}]]},
min:{t:'Редкие минералы',x:'Геологи нашли жилу редких минералов рядом с базой.',o:[['Отправить бригаду (−10 воды, −8 еды)',s=>{pay(s,{water:10,food:8});add(s,'credits',80);add(s,'science',25);log(s,'Бригада добыла минералы: +80🪙 +25🔬')}],['Пропустить',s=>{}]]},
med:{t:'Медицинская ситуация',x:'У колониста острый приступ. Нужны лекарства и время врачей.',o:[['Лечить (−25 кредитов)',s=>{pay(s,{credits:25});s.cols.forEach(c=>c.hp=Math.min(100,c.hp+15));s.rep+=1;log(s,'Колонисты поправились, репутация +1')}],['Только отдых (настроение −6)',s=>{s.cols.forEach(c=>c.mood=Math.max(0,c.mood-6))}]]},
crew:{t:'Прибыл новый экипаж',x:'Корабль просит разрешения принять 3 колонистов.',o:[['Принять (−20 еды)',s=>{if(housingFree(s)>=3){pay(s,{food:20});for(let i=0;i<3;i++)addCol(s);log(s,'Прибыли 3 колониста');}else log(s,'Нет жилья: экипаж улетел')}],['Отказать',s=>{}]]},
dis:{t:'Неожиданная находка',x:'Вездеход обнаружил странные породы с вкраплениями льда.',o:[['Изучить (−15 металла)',s=>{pay(s,{metal:15});add(s,'science',45);log(s,'Научное открытие: +45🔬')}],['Забрать образцы на продажу',s=>{add(s,'credits',60);log(s,'+60🪙')}]]}};
const FN=['Айдар','Мария','Елена','Дамир','Айгерим','Иван','Анна','Тимур','Сабина','Олег','Ляйля','Артём','Нурлан','Ольга','Кирилл','Камила','Ержан','Зоя','Павел','Дина'];
const LN=['Ахметов','Орлова','Ким','Сатпаев','Волков','Исаева','Ли','Новиков','Бектуров','Соколова','Зуев','Мусина'];
const PR=['Инженер','Учёный','Врач','Строитель','Геолог','Биолог','Фермер','Техник','Пилот','Исследователь'];
let S=null;
function rnd(a,b){return a+Math.random()*(b-a)}
function cnt(s,t){let c=0;for(const b of s.blds)if(b.type===t&&b.prog>=1)c++;return c}
function add(s,r,v){s.res[r]=Math.max(0,s.res[r]+v);if(v>0&&r==='credits')s.stats.earned+=v;if(v>0&&r==='science')s.stats.sci+=v}
function pay(s,c){for(const k in c)s.res[k]=Math.max(0,s.res[k]-c[k])}
function afford(s,c,m){m=m||1;for(const k in c)if(s.res[k]<c[k]*m)return false;return true}
function log(s,m){s.log.unshift('День '+s.day+': '+m);if(s.log.length>40)s.log.pop();if(G.onLog)G.onLog(m)}
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)}
function mkRand(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function noise(seed,sc){const r=mkRand(seed),g=[];const M=Math.ceil(N/sc)+2;for(let i=0;i<M*M;i++)g.push(r());
 return(x,y)=>{const gx=x/sc,gy=y/sc,ix=Math.floor(gx),iy=Math.floor(gy),fx=gx-ix,fy=gy-iy;const sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);const v=(a,b)=>g[(iy+b)*M+ix+a];
 return(v(0,0)*(1-sx)+v(1,0)*sx)*(1-sy)+(v(0,1)*(1-sx)+v(1,1)*sx)*sy}}
function genMap(seed){const n1=noise(seed,9),n2=noise(seed+7,6),n3=noise(seed+13,4),n4=noise(seed+3,16),r=mkRand(seed+99);const t=new Array(N*N).fill(0);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const h=n1(x,y)*.7+n4(x,y)*.3,m=n2(x,y);let v=0;if(h>.66)v=4;else if(h>.56)v=2;else if(m>.7&&h<.5)v=3;else if(n3(x,y)>.6)v=1;t[y*N+x]=v}
 for(let k=0;k<7;k++){const cx=4+r()*(N-8)|0,cy=4+r()*(N-8)|0,rad=3+r()*2;for(let y=cy-6;y<=cy+6;y++)for(let x=cx-6;x<=cx+6;x++){if(x<0||y<0||x>=N||y>=N)continue;const dd=Math.hypot(x-cx,y-cy);if(dd<rad-.7)t[y*N+x]=5;else if(dd<rad+.6)t[y*N+x]=6}}
 const c=N/2|0;for(let y=c-6;y<=c+6;y++)for(let x=c-6;x<=c+6;x++){if(Math.hypot(x-c,y-c)<6&&(t[y*N+x]===4||t[y*N+x]===6))t[y*N+x]=0}
 const patch=(px,py,rad,v)=>{for(let y=py-rad;y<=py+rad;y++)for(let x=px-rad;x<=px+rad;x++)if(Math.hypot(x-px,y-py)<=rad+.3)t[y*N+x]=v};
 patch(c+5,c-3,2,3);patch(c-5,c+3,2,2);patch(c+1,c+5,2,0);patch(c-2,c-5,1,2);patch(c+4,c+5,1,3);
 return t.join('')}
function newGame(){const seed=(Math.random()*1e9)|0;const c=N/2|0;
 S={v:VER,seed,t:0,day:1,res:{metal:220,silicon:140,water:90,oxygen:160,food:110,credits:120,science:0},
 terr:genMap(seed),fog:'0'.repeat(N*N),blds:[],cols:[],tech:{done:{},cur:null,prog:0},exps:[],rovers:1,
 ms:0,ach:{},w:{type:'clear',left:70},fx:{mal:0},evt:null,nextEvt:60,growT:0,rep:0,
 tf:{p:.6,t:-63,o:.1,w:0,e:0},stats:{earned:0,sci:0,exps:0,built:0},log:[],short:{},en:{gen:0,cons:0},rates:{},set:{music:true,sfx:true,q:2},gid:1,jt:0,mt:0,prio:{}};
 S.blds.push({id:S.gid++,type:'lander',x:c,y:c,rot:0,lvl:1,on:1,prog:1});
 reveal(c,c,8);for(let i=0;i<4;i++)addCol(S);rebuild();log(S,'Посадка завершена. Добро пожаловать на Марс!');return S}
function rebuild(){S.occ=new Int32Array(N*N).fill(-1);S.blds.forEach((b,i)=>{const s=B[b.type].sz;for(let y=0;y<s;y++)for(let x=0;x<s;x++)S.occ[(b.y+y)*N+b.x+x]=i});
 let cap=600,house=0,rov=1;S.blds.forEach(b=>{if(b.prog<1)return;const f=B[b.type];if(f.cap)cap+=f.cap;if(f.house)house+=f.house;if(f.rover)rov+=f.rover});S.cap=cap;S.house=house;S.rovcap=rov}
function reveal(cx,cy,r){let f=S.fog.split('');for(let y=Math.max(0,cy-r);y<=Math.min(N-1,cy+r);y++)for(let x=Math.max(0,cx-r);x<=Math.min(N-1,cx+r);x++)if(Math.hypot(x-cx,y-cy)<=r+.5)f[y*N+x]='1';S.fog=f.join('')}
function revealed(x,y){return x>=0&&y>=0&&x<N&&y<N&&S.fog.charCodeAt(y*N+x)===49}
function terr(x,y){return S.terr.charCodeAt(y*N+x)-48}
function housingFree(s){return s.house-s.cols.length}
function addCol(s){const c=N/2|0;s.cols.push({id:s.gid++,name:FN[rnd(0,FN.length)|0]+' '+LN[rnd(0,LN.length)|0],age:(rnd(24,55))|0,pro:PR[rnd(0,PR.length)|0],sk:(rnd(1,6))|0,hp:100,mood:70,tr:rnd(-6,6),x:c+rnd(0,2),y:c+rnd(0,2),tx:c,ty:c,wait:rnd(0,3),job:0,bio:'Прилетел на Марс в поисках нового дома.'})}
function canPlace(type,x,y){const f=B[type],s=f.sz;for(let j=0;j<s;j++)for(let i=0;i<s;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=N||Y>=N)return 'Вне карты';if(!revealed(X,Y))return 'Не исследовано';const t=terr(X,Y);if(t===4||t===6)return 'Непроходимо';if(S.occ[Y*N+X]>=0)return 'Занято';if(f.req&&f.req.indexOf(t)<0)return type==='iceext'?'Нужен лёд':type==='mine'?'Нужна порода':'Нужен песок'}return ''}
function unlocked(type){const f=B[type];return !f.hide&&(!f.tech||S.tech.done[f.tech])}
function place(type,x,y){const f=B[type];const e=canPlace(type,x,y);if(e)return e;if(!unlocked(type))return 'Закрыто';if(!afford(S,f.cost))return 'Не хватает ресурсов';pay(S,f.cost);S.blds.push({id:S.gid++,type,x,y,rot:0,lvl:1,on:1,prog:0});S.stats.built++;rebuild();return ''}
function bAt(x,y){const i=S.occ[y*N+x];return i>=0?S.blds[i]:null}
function demolish(b){if(b.type==='lander')return;const f=B[b.type];for(const k in f.cost)add(S,k,Math.floor(f.cost[k]*.5));S.blds=S.blds.filter(q=>q!==b);S.cols.forEach(c=>{if(c.job===b.id)c.job=0});rebuild()}
function upCost(b){const f=B[b.type],o={};for(const k in f.cost)o[k]=Math.ceil(f.cost[k]*.8*b.lvl);return o}
function upgrade(b){if(b.lvl>=3||b.type==='road')return 'Максимум';const c=upCost(b);if(!afford(S,c))return 'Не хватает ресурсов';pay(S,c);b.lvl++;return ''}
function lm(b){return 1+(b.lvl-1)*.4}
function wkNeed(f){return f.wk?Math.max(1,Math.ceil(f.wk*(S.tech.done.auto?.6:1))):0}
function startRes(id){if(S.tech.done[id]||S.tech.cur)return 'Уже идёт исследование или изучено';const t=T[id];if(!t.length||t[2].some(r=>!S.tech.done[r]))return 'Нужны другие технологии';S.tech.cur=id;S.tech.prog=0;return ''}
function expCost(k){return k==='scout'?{water:10}:k==='mine'?{water:15,food:10}:{food:15,water:5}}
function sendExp(k,x,y){if(S.exps.length>=S.rovers||S.exps.length>=S.rovcap)return 'Нет свободного ровера';if(x<0||y<0||x>=N||y>=N)return 'Вне карты';const c=expCost(k);if(!afford(S,c))return 'Не хватает ресурсов';pay(S,c);const m=N/2|0,dist=Math.hypot(x-m,y-m);const base={scout:20,mine:35,sci:45}[k];S.exps.push({id:S.gid++,k,tx:x,ty:y,t:0,dur:(base+dist*1.4)*(S.tech.done.rover?.7:1),rev:0});log(S,'Экспедиция отправлена');return ''}
function buyRover(){const c={metal:60,silicon:40};if(S.rovers>=S.rovcap+(S.tech.done.rover?1:0))return 'Нужен ангар';if(!afford(S,c))return 'Не хватает ресурсов';pay(S,c);S.rovers++;return ''}
function rovMax(){return S.rovcap+(S.tech.done.rover?1:0)}
function weather(dt){const w=S.w;w.left-=dt;if(w.left<=0){const r=Math.random();w.type=r<.5?'clear':r<.75?'dust':r<.85?'wind':r<.97?'cold':'aurora';w.left=rnd(40,90);log(S,{clear:'Ясная погода',dust:'Пылевая буря! Солнечные панели слабее',wind:'Сильный ветер',cold:'Похолодание: растёт расход энергии',aurora:'Полярное сияние: аномалия вдохновила учёных'}[w.type]);if(w.type==='aurora')add(S,'science',30)}}
function tick(dt){S.t+=dt;S.day=1+Math.floor(S.t/DAY);weather(dt);const wt=S.w.type;
 let gen=0,cons=0;const sm=wt==='dust'?.4:wt==='wind'?.8:1,cm=wt==='cold'?1.25:1;
 for(const b of S.blds){const f=B[b.type];if(b.prog<1){b.prog=Math.min(1,b.prog+dt/f.bt);if(b.prog>=1){reveal(b.x,b.y,f.rev);rebuild();log(S,f.n+' построено')}continue}
  if(!b.on)continue;const p=f.pw*lm(b);if(p>0)gen+=p*(f.id.indexOf('solar')===0?sm:1);else cons-=p*cm}
 if(S.fx.mal>0){S.fx.mal-=dt;gen*=.6}
 const ratio=cons>0?Math.min(1,gen/cons):1;S.en={gen,cons,ratio};
 const P={},C={};const add_=(o,k,v)=>{o[k]=(o[k]||0)+v};
 for(const b of S.blds){if(b.prog<1||!b.on)continue;const f=B[b.type];if(!f.out&&!f.inp&&!f.tf)continue;
  b.eff=0;let e=(f.pw<0?ratio:1)*lm(b);const need=wkNeed(f);if(need){const a=S.cols.filter(c=>c.job===b.id).length;e*=Math.min(1,a/need)}
  if(wt==='dust')e*=.85;let fr=e;if(f.inp)for(const k in f.inp)fr=Math.min(fr,S.res[k]/(f.inp[k]*dt));fr=Math.max(0,fr);b.eff=fr/lm(b);
  if(f.inp)for(const k in f.inp){const a=f.inp[k]*fr*dt;S.res[k]-=a;add_(C,k,a/dt)}
  if(f.out)for(const k in f.out){const a=f.out[k]*fr*dt;S.res[k]+=a;add_(P,k,a/dt);if(k==='credits')S.stats.earned+=a;if(k==='science')S.stats.sci+=a}
  if(f.tf){const m=S.tech.done.tf2?2:1,q=Math.min(1,fr)*dt*m,tf=S.tf;if(f.tf.p)tf.p=Math.min(101,tf.p+f.tf.p*q);if(f.tf.t)tf.t=Math.min(15,tf.t+f.tf.t*q);if(f.tf.o)tf.o=Math.min(21,tf.o+f.tf.o*q);if(f.tf.e)tf.e=Math.min(100,tf.e+f.tf.e*q);if(f.tf.w)tf.w=Math.min(100,tf.w+f.tf.w*q)}}
 const pop=S.cols.length;S.short={};
 for(const [k,r] of [['oxygen',.04],['water',.025],['food',.03]]){const n=r*pop*dt;add_(C,k,r*pop);if(S.res[k]>=n)S.res[k]-=n;else{S.res[k]=0;if(pop)S.short[k]=1}}
 for(const k in R){if(k!=='credits'&&k!=='science')S.res[k]=Math.min(S.res[k],S.cap)}
 for(const k in R){const nr=(P[k]||0)-(C[k]||0);S.rates[k]=(S.rates[k]||0)*.9+nr*.1}
 if(S.tech.cur)G.Core.spend();
 S.jt+=dt;if(S.jt>=2){S.jt=0;assign();mood()}
 for(let i=S.cols.length-1;i>=0;i--){const c=S.cols[i];const sh=S.short;let dh=.3;if(sh.oxygen)dh=-2.5;else if(sh.water)dh=-1;else if(sh.food)dh=-.6;if(dh>0&&cnt(S,'med'))dh*=2;c.hp=Math.min(100,c.hp+dh*dt);
  if(c.hp<=0){S.cols.splice(i,1);log(S,c.name+' погиб(ла)');S.rep-=1;continue}move(c,dt)}
 S.growT+=dt;if(S.growT>45&&housingFree(S)>0&&S.res.food>40&&S.res.oxygen>40&&avgMood()>=60){S.growT=0;addCol(S);log(S,'Новый колонист в колонии')}
 for(let i=S.exps.length-1;i>=0;i--){const e=S.exps[i];e.t+=dt;if(e.t>=e.dur/2&&!e.rev){e.rev=1;reveal(e.tx|0,e.ty|0,e.k==='scout'?8:5)}if(e.t>=e.dur){finishExp(e);S.exps.splice(i,1)}}
 S.nextEvt-=dt;if(S.nextEvt<=0&&!S.evt&&pop>=4){const ks=Object.keys(EV);S.evt=ks[Math.random()*ks.length|0];S.nextEvt=rnd(70,130)}
 S.mt+=dt;if(S.mt>=1){S.mt=0;missions()}}
function tickRes(sci){ }
function researchTick(dt){}
function finishExp(e){S.stats.exps++;const risk={scout:.1,mine:.15,sci:.12}[e.k];let m='';
 if(e.k==='scout')m='Разведка завершена, карта расширена';
 else if(e.k==='mine'){const g=(rnd(80,200))|0,r=Math.random()<.5?'metal':'silicon';add(S,r,g);m='Найдена жила: +'+g+' '+R[r][1]}
 else{const g=(rnd(40,90))|0;add(S,'science',g);m='Изучены образцы: +'+g+' 🔬'}
 if(Math.random()<.2){add(S,'science',30);m+='. Аномалия: +30🔬'}
 if(Math.random()<risk){pay(S,{metal:30});m+='. Ровер повреждён (ремонт −30 металла)'}
 log(S,m);S.rep+=.5}
function resolveEvt(i){const e=EV[S.evt];if(!e)return;e.o[i][1](S);S.evt=null}
function assign(){const free=S.cols.filter(c=>{if(!c.job)return true;const b=S.blds.find(q=>q.id===c.job);if(!b||!b.on||b.prog<1){c.job=0;return true}return false});
 const list=S.blds.filter(b=>b.prog>=1&&b.on&&B[b.type].wk).sort((a,b)=>(S.prio[b.id]||2)-(S.prio[a.id]||2));
 for(const b of list){const need=wkNeed(B[b.type]);let have=S.cols.filter(c=>c.job===b.id).length;while(have<need&&free.length){free.pop().job=b.id;have++}
  while(have>need){const c=S.cols.find(c=>c.job===b.id);c.job=0;have--}}}
function avgMood(){return S.cols.length?S.cols.reduce((a,c)=>a+c.mood,0)/S.cols.length:0}
function mood(){let t=62;t+=S.cols.length<=S.house?8:-18;t+=Math.min(14,cnt(S,'rec')*5);if(cnt(S,'med'))t+=6;let dm=0;S.blds.forEach(b=>{if(b.prog>=1&&B[b.type].mood)dm+=B[b.type].mood});t+=Math.min(16,dm);t-=Object.keys(S.short).length*15;if(S.w.type==='dust')t-=5;if(S.en.ratio<.7)t-=8;S.mt2=t;
 S.cols.forEach(c=>{c.mood+=(t+c.tr-c.mood)*.25;c.mood=Math.max(0,Math.min(100,c.mood))})}
function move(c,dt){const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d>.1){const road=S.occ[(c.y|0)*N+(c.x|0)]>=0&&S.blds[S.occ[(c.y|0)*N+(c.x|0)]].type==='road';const sp=(road?1.8:1.1)*dt;c.x+=dx/d*sp;c.y+=dy/d*sp;c.walk=1;return}
 c.walk=0;c.wait-=dt;if(c.wait>0)return;c.wait=rnd(2,7);let b=null;const bl=S.blds.filter(q=>q.prog>=1&&q.type!=='road');if(c.job&&Math.random()<.7)b=S.blds.find(q=>q.id===c.job);if(!b&&bl.length)b=bl[Math.random()*bl.length|0];
 if(b){const s=B[b.type].sz;c.tx=Math.max(0,Math.min(N-1,b.x+s/2+rnd(-.6,.6)+(s>1?0:0)));c.ty=Math.max(0,Math.min(N-1,b.y+s+.2+rnd(0,.5)))}}
function missions(){const m=MIS[S.ms];if(m&&m[2](S)){for(const k in m[3])add(S,k,m[3][k]);S.rep+=2;log(S,'Миссия «'+m[0]+'» выполнена!');S.ms++}
 ACH.forEach((a,i)=>{if(!S.ach[i]&&a[2](S)){S.ach[i]=1;log(S,'Достижение: '+a[0])}})}
function researchProgress(){}
function sciAdd(){}
function techStep(dt){}
function level(){return 1+Math.floor(S.cols.length/8+S.blds.length/10+Object.keys(S.tech.done).length/2)}
function serialize(){const o=Object.assign({},S);delete o.occ;const j=JSON.stringify(o);return JSON.stringify({h:hash(j),d:j})}
function deserialize(str){const w=JSON.parse(str);if(hash(w.d)!==w.h)throw new Error('checksum');let s=JSON.parse(w.d);s=migrate(s);S=s;rebuild();return S}
function migrate(s){if(!s.v)s.v=1;s.prio=s.prio||{};s.set=s.set||{music:true,sfx:true,q:2};return s}
G.Core={N,VER,DAY,R,CATS,B,T,MIS,ACH,EV,PR,get S(){return S},newGame,tick,canPlace,place,unlocked,bAt,demolish,upgrade,upCost,startRes,sendExp,buyRover,rovMax,expCost,resolveEvt,serialize,deserialize,rebuild,afford,revealed,terr,level,avgMood,wkNeed,lm,cnt,housingFree,reveal,log};
// research accrues from lab output: science is the shared currency spent on techs
G.Core.spend=function(){const t=S.tech;if(!t.cur)return;const c=T[t.cur][1];if(S.res.science>=c){S.res.science-=c;S.tech.done[t.cur]=1;log(S,'Изучено: '+T[t.cur][0]);t.cur=null;rebuild()}};
})(typeof window!=='undefined'?window:globalThis);
