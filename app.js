
(function(){
'use strict';
const C=Core,N=C.N,B=C.B,R=C.R,TW=64,TH=32;
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
let rf=0,lastUI=0,S=null,W=0,H=0,dpr=1,cam={x:0,y:0,z:1},mode=null,ghost=null,sel=null,speed=1,panel=null,tab='hab',touching=0,last=0,saveT=0,bakT=0,uiT=0,animT=0,shown=null;
const $res=$('res');
const lerp=(a,b,t)=>a+(b-a)*t;
function hx(n,x,y){let h=(x*374761393+y*668265263+n*1442695041)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296}
const sc={};function rgb(h){return[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
function shade(h,f,a){const k=h+f+(a||'');if(sc[k])return sc[k];const c=rgb(h).map(v=>Math.max(0,Math.min(255,v*f|0)));return sc[k]=a!=null?'rgba('+c+','+a+')':'rgb('+c+')'}
const PAL={0:['#cf7d4e','#c97347','#d4864f','#c46c42'],1:['#a95a3d','#a15337','#b0613f','#9a4d33'],2:['#85625a','#7c5a52','#8d6a5f','#745249'],3:['#c3e6f4','#b5dcec','#cdeaf6','#aed5e6'],4:['#8a6558'],5:['#8f4b35','#874530','#965139','#7f402c'],6:['#a76852']};
const tc={};function tileCol(t,v,e){const k=t+'_'+v+'_'+e;if(tc[k])return tc[k];let c=rgb(PAL[t][v%PAL[t].length]);if(e>0&&(t===0||t===1)){const g=[96,150,80];c=c.map((x,i)=>lerp(x,g[i],e/12*.55))}return tc[k]='rgb('+c.map(x=>x|0)+')'}
function resize(){const q=S?S.set.q:2;dpr=Math.min(window.devicePixelRatio||1,[1,1.5,2][q]);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr}
addEventListener('resize',resize);
function P(x,y){return[(x-y)*TW/2*cam.z+cam.x,(x+y)*TH/2*cam.z+cam.y]}
function inv(sx,sy){const dx=(sx-cam.x)/cam.z,dy=(sy-cam.y)/cam.z;return[(dx/(TW/2)+dy/(TH/2))/2,(dy/(TH/2)-dx/(TW/2))/2]}
function poly(p,f){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();ctx.fillStyle=f;ctx.fill()}
function box(x,y,s,h,col,al){const z=cam.z,hh=h*z,t=P(x,y),r=P(x+s,y),b=P(x+s,y+s),l=P(x,y+s),u=p=>[p[0],p[1]-hh];if(al!=null)ctx.globalAlpha=al;
 poly([l,b,u(b),u(l)],shade(col,.82));poly([b,r,u(r),u(b)],shade(col,.58));poly([u(t),u(r),u(b),u(l)],shade(col,1.1));
 if(S.set.q>0){ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(u(l)[0],u(l)[1]);ctx.lineTo(u(b)[0],u(b)[1]);ctx.lineTo(u(r)[0],u(r)[1]);ctx.stroke()}
 ctx.globalAlpha=1;return{t:u(t),r:u(r),b:u(b),l:u(l),c:[(t[0]+b[0])/2,(t[1]+b[1])/2-hh]}}
function diamond(x,y,s,col){poly([P(x,y),P(x+s,y),P(x+s,y+s),P(x,y+s)],col)}
function ell(x,y,rx,ry,col,a0,a1){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,a0||0,a1==null?Math.PI*2:a1);ctx.fillStyle=col;ctx.fill()}
function roof(f,b,pt,T){const z=cam.z,s=f.sz,c=pt.c,hw=s*TW/2*z*.5,hh=s*TH/2*z*.5,sg=(b.rot&1)?-1:1,cx=c[0],cy=c[1];
 switch(f.roof){
 case'pod':ell(cx,cy,hw*.9,hh*.9,shade(f.col,1.2));ell(cx,cy-2*z,hw*.7,hw*.6,shade('#bfe7ff',1),Math.PI,0);ell(cx-hw*.2,cy-hw*.4,hw*.15,hw*.1,'rgba(255,255,255,.7)');break;
 case'dome':{ctx.beginPath();ctx.ellipse(cx,cy,hw*1.6,hh*1.6,0,0,7);ctx.fillStyle='rgba(200,240,250,.25)';ctx.fill();const g=ctx.createRadialGradient(cx-hw*.4,cy-hw*1.1,2,cx,cy-hw*.6,hw*1.7);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.5,'rgba(160,230,245,.45)');g.addColorStop(1,'rgba(90,170,210,.35)');ctx.beginPath();ctx.ellipse(cx,cy,hw*1.55,hw*1.5,0,Math.PI,0);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.stroke();for(let i=-1;i<=1;i++)ell(cx+i*hw*.6,cy-2*z,3*z,3*z,'#4cb860');break}
 case'solar':{const g=ctx.createLinearGradient(pt.l[0],pt.t[1],pt.r[0],pt.b[1]);g.addColorStop(0,'#5a86d8');g.addColorStop(1,'#1d336e');poly([pt.t,pt.r,pt.b,pt.l],g);ctx.strokeStyle='rgba(200,220,255,.45)';ctx.lineWidth=1;for(let i=1;i<4;i++){const k=i/4;ctx.beginPath();ctx.moveTo(lerp(pt.t[0],pt.l[0],k),lerp(pt.t[1],pt.l[1],k));ctx.lineTo(lerp(pt.r[0],pt.b[0],k),lerp(pt.r[1],pt.b[1],k));ctx.moveTo(lerp(pt.t[0],pt.r[0],k),lerp(pt.t[1],pt.r[1],k));ctx.lineTo(lerp(pt.l[0],pt.b[0],k),lerp(pt.l[1],pt.b[1],k));ctx.stroke()}break}
 case'drill':{const sw=Math.sin(T*3+b.id)*hw*.5;ctx.fillStyle='#555';ctx.fillRect(cx-1.5*z,cy-16*z,3*z,16*z);ctx.strokeStyle='#ffd24a';ctx.lineWidth=2*z;ctx.beginPath();ctx.moveTo(cx-sw,cy-16*z);ctx.lineTo(cx+sw,cy-16*z);ctx.stroke();break}
 case'tank':ell(cx,cy,hw*.8,hh*.8,'#e8fff5');ell(cx,cy-6*z,hw*.8,hh*.8,'#c8f0e0');ctx.fillStyle='#c8f0e0';ctx.fillRect(cx-hw*.8,cy-6*z,hw*1.6,6*z);ell(cx,cy-6*z,hw*.8,hh*.8,'#f4fffa');break;
 case'factory':for(let i=0;i<2;i++){const px=cx+(i?hw*.5:-hw*.4)*sg;ctx.fillStyle='#7a6f80';ctx.fillRect(px-3*z,cy-18*z,6*z,18*z);const ph=(T*.8+i*.5)%1;ell(px+ph*8*z,cy-20*z-ph*22*z,(4+ph*5)*z,(3+ph*3)*z,'rgba(230,220,230,'+(.6-ph*.6)+')')}break;
 case'glass':{poly([pt.t,pt.r,pt.b,pt.l],'rgba(150,235,170,.55)');ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(lerp(pt.t[0],pt.l[0],.5),lerp(pt.t[1],pt.l[1],.5));ctx.lineTo(lerp(pt.r[0],pt.b[0],.5),lerp(pt.r[1],pt.b[1],.5));ctx.stroke();ell(cx,cy,hw*.3,hh*.3,'#3fae52');break}
 case'dish':{ctx.strokeStyle='#bbb';ctx.lineWidth=2*z;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy-9*z);ctx.stroke();const a=Math.sin(T*.5+b.id)*.5;ctx.save();ctx.translate(cx,cy-10*z);ctx.rotate(-.5*sg+a);ell(0,0,hw*.7,hw*.28,'#f2f2f8');ell(0,-1*z,hw*.5,hw*.18,'#aab');ctx.restore();break}
 case'reactor':{ctx.beginPath();ctx.moveTo(cx-hw*.7,cy);ctx.lineTo(cx-hw*.4,cy-20*z);ctx.lineTo(cx+hw*.4,cy-20*z);ctx.lineTo(cx+hw*.7,cy);ctx.closePath();ctx.fillStyle='#d8dce6';ctx.fill();ell(cx,cy-20*z,hw*.4,hh*.4,'#6a7080');const ph=(T*.6)%1;ell(cx,cy-24*z-ph*16*z,(5+ph*6)*z,(3+ph*3)*z,'rgba(240,240,250,'+(.55-ph*.5)+')');break}
 case'hangar':ctx.strokeStyle='#d6dce8';ctx.lineWidth=3*z;ctx.beginPath();ctx.moveTo(pt.l[0]*.5+pt.t[0]*.5,pt.l[1]*.5+pt.t[1]*.5-4*z);ctx.lineTo(pt.b[0]*.5+pt.r[0]*.5,pt.b[1]*.5+pt.r[1]*.5-4*z);ctx.stroke();break;
 case'cross':ctx.fillStyle='#e03a3a';ctx.fillRect(cx-1.8*z,cy-5*z,3.6*z,10*z);ctx.fillRect(cx-5*z,cy-1.8*z,10*z,3.6*z);break;
 case'lander':{ctx.beginPath();ctx.moveTo(cx,cy-24*z);ctx.lineTo(cx-hw*.6,cy);ctx.lineTo(cx+hw*.6,cy);ctx.closePath();ctx.fillStyle='#eef0f4';ctx.fill();ell(cx,cy-12*z,3*z,3*z,'#4aa8e0');ctx.strokeStyle='#888';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy-24*z);ctx.lineTo(cx,cy-32*z);ctx.stroke();ell(cx,cy-33*z,2*z,2*z,Math.sin(T*4)>0?'#f44':'#611');break}
 }}
function drawB(b,T){const f=B[b.type],z=cam.z,prog=b.prog<1?Math.max(.08,b.prog):1;const h=f.h*prog*(1+(b.lvl-1)*.12);
 if(b.prog<1)ctx.globalAlpha=.75;const pt=box(b.x,b.y,f.sz,h,f.col);ctx.globalAlpha=1;
 if(b.prog>=1)roof(f,b,pt,T);else{ctx.strokeStyle='#ffd24a';ctx.lineWidth=1;const bw=f.sz*TW*.4*z,cx=pt.c[0],cy=pt.c[1]-14*z;ctx.fillStyle='#0008';ctx.fillRect(cx-bw/2,cy,bw,4*z);ctx.fillStyle='#ffd24a';ctx.fillRect(cx-bw/2,cy,bw*b.prog,4*z)}
 if(b.prog>=1){if(!b.on){ell(pt.c[0],pt.c[1]-8*z,4*z,4*z,'#e33')}else if(f.out&&(b.eff||0)<.05&&S.t>3){ctx.font=(12*z)+'px sans-serif';ctx.textAlign='center';ctx.fillText('⚠️',pt.c[0],pt.c[1]-22*z)}
  if(b.lvl>1){ctx.fillStyle='#ffd24a';ctx.font='bold '+(9*z)+'px sans-serif';ctx.textAlign='center';ctx.fillText('★'.repeat(b.lvl-1),pt.c[0],pt.c[1]+10*z)}}}
function drawCol(c,T){const z=cam.z,p=P(c.x,c.y),bob=c.walk?Math.abs(Math.sin(T*10+c.id))*1.6*z:0;ell(p[0],p[1],4*z,2*z,'rgba(0,0,0,.3)');
 const col=['#ff9a3c','#4aa8e0','#e05a8a','#6acb70','#c8b04a','#a07ae0'][c.id%6];ctx.fillStyle=col;const x=p[0],y=p[1]-bob;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-2.6*z,y-9*z,5.2*z,7*z,2*z):ctx.rect(x-2.6*z,y-9*z,5.2*z,7*z);ctx.fill();ell(x,y-11*z,3*z,3*z,'#f4f4f4');ell(x+.4*z,y-11*z,1.9*z,1.6*z,'#2a6a9a')}
function drawRover(x,y,T,col){const z=cam.z,p=P(x,y);ell(p[0],p[1],8*z,4*z,'rgba(0,0,0,.3)');const q=box(x-.3,y-.3,.6,5,col||'#e8e8f0');ell(p[0]-5*z,p[1]+1*z,2.4*z,2.4*z,'#222');ell(p[0]+5*z,p[1]+1*z,2.4*z,2.4*z,'#222');ctx.strokeStyle='#aaa';ctx.lineWidth=z;ctx.beginPath();ctx.moveTo(q.c[0],q.c[1]);ctx.lineTo(q.c[0]+3*z,q.c[1]-6*z);ctx.stroke()}
function mount(x,y,T){const z=cam.z,h=34+hx(5,x,y)*40,t=P(x,y),r=P(x+1,y),b=P(x+1,y+1),l=P(x,y+1),a=[(t[0]+b[0])/2,(t[1]+b[1])/2-h*z];
 poly([l,b,a],shade('#9a7060',.9));poly([b,r,a],shade('#9a7060',.6));poly([t,l,a],shade('#9a7060',.75));if(h>55)poly([a,[a[0]-8*z,a[1]+12*z],[a[0]+8*z,a[1]+12*z]],'rgba(235,235,245,.85)')}
function frame(now){const dt=Math.min(.25,(now-last)/1000);last=now;
 if(S){const g=dt*speed;if(speed>0&&!S.evt)acc(g);animT+=dt;draw(animT);uiT+=dt;saveT+=dt;
  if(uiT>.3){uiT=0;updHud();rf++;if(panel&&!touching&&rf%4===0&&performance.now()-lastUI>900&&['res','exp','menu','col','mis'].indexOf(panel)>=0&&!document.activeElement.matches('input'))renderPanel(true)}
  if(saveT>10){saveT=0;save()}}
 requestAnimationFrame(frame)}
let pend=0;function acc(g){pend+=g;while(pend>=.25){C.tick(.25);pend-=.25}if(S.evt&&!shown)showEvent()}
function draw(T){S=C.S;const q=S.set.q;ctx.setTransform(dpr,0,0,dpr,0,0);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b1220');g.addColorStop(1,'#120a10');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const z=cam.z,m=TW*z;const e=Math.round(S.tf.e/100*12);const objs=[];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=P(x,y);if(p[0]<-m||p[0]>W+m||p[1]<-m*2||p[1]>H+m)continue;const t=C.terr(x,y),rv=C.revealed(x,y);
  if(!rv){diamond(x,y,1,'#1d111a');continue}
  const v=(hx(1,x,y)*4)|0;const col=tileCol(t===4?0:t,v,e);const tl=P(x,y),r=P(x+1,y),b=P(x+1,y+1),l=P(x,y+1);poly([tl,r,b,l],col);ctx.strokeStyle=col;ctx.lineWidth=1;ctx.stroke();
  if(q>0){if(t===5){ell((tl[0]+b[0])/2,(tl[1]+b[1])/2,m*.3,m*.14,'rgba(0,0,0,.18)')}
   const rr=hx(2,x,y);if(rr>.82&&t!==3&&t!==4&&t!==6)ell((tl[0]+b[0])/2+(rr-.9)*m*2,(tl[1]+b[1])/2,m*.06,m*.03,'rgba(60,30,25,.45)');if(t===3){poly([[(tl[0]+r[0])/2,(tl[1]+r[1])/2],[(r[0]+b[0])/2,(r[1]+b[1])/2],[(b[0]+l[0])/2,(b[1]+l[1])/2],[(l[0]+tl[0])/2,(l[1]+tl[1])/2]],'rgba(255,255,255,.25)')}
   let u=0;if(!C.revealed(x-1,y))u++;if(!C.revealed(x+1,y))u++;if(!C.revealed(x,y-1))u++;if(!C.revealed(x,y+1))u++;if(u)poly([tl,r,b,l],'rgba(15,5,15,'+u*.14+')')}
  if(t===4||t===6)objs.push({d:x+y+.5,k:t,x,y})}
 for(const b of S.blds){const f=B[b.type];if(b.type==='road'){if(b.prog>=1){diamond(b.x,b.y,1,'#7a5a4c');ctx.strokeStyle='rgba(255,230,160,.4)';const a=P(b.x+.5,b.y+.2),c2=P(b.x+.5,b.y+.8);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(c2[0],c2[1]);ctx.stroke()}else diamond(b.x,b.y,1,'rgba(255,210,80,.4)');continue}
  if(q>0){const o=f.h*cam.z*.5,s=f.sz,p1=[P(b.x,b.y),P(b.x+s,b.y),P(b.x+s,b.y+s),P(b.x,b.y+s)];ctx.beginPath();for(const arr of[p1,p1.map(p=>[p[0]+o,p[1]+o*.5])]){ctx.moveTo(arr[0][0],arr[0][1]);for(let i=1;i<4;i++)ctx.lineTo(arr[i][0],arr[i][1]);ctx.closePath()}ctx.fillStyle='rgba(20,5,15,.24)';ctx.fill()}
  objs.push({d:b.x+b.y+f.sz,k:'b',b})}
 for(const c of S.cols)objs.push({d:c.x+c.y+.2,k:'c',c});
 const m0=N/2|0;for(const e2 of S.exps){const p=e2.t/e2.dur,fr=p<.5?p*2:2-p*2,x=lerp(m0+1.5,e2.tx,fr),y=lerp(m0+1.5,e2.ty,fr);objs.push({d:x+y+.3,k:'r',x,y})}
 for(let i=0;i<S.rovers-S.exps.length;i++)objs.push({d:m0+m0+4+i*.1,k:'r',x:m0+1.2+i*.7,y:m0+2.4,idle:1});
 objs.sort((a,b)=>a.d-b.d);
 for(const o of objs){const p=P(o.x!=null?o.x:(o.b?o.b.x:0),o.y!=null?o.y:0);if(o.k==='b')drawB(o.b,T);else if(o.k==='c')drawCol(o.c,T);else if(o.k==='r')drawRover(o.x,o.y,T);else if(o.k===4)mount(o.x,o.y,T);else{box(o.x,o.y,1,7+hx(3,o.x,o.y)*8,'#a76852')}}
 if(sel&&S.blds.indexOf(sel)>=0){const s=B[sel.type].sz;ctx.strokeStyle='#ffd24a';ctx.lineWidth=3;const a=[P(sel.x,sel.y),P(sel.x+s,sel.y),P(sel.x+s,sel.y+s),P(sel.x,sel.y+s)];ctx.beginPath();a.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke()}
 if(mode&&ghost){if(mode.type==='build'){const f=B[mode.t],err=C.canPlace(mode.t,ghost.x,ghost.y),ok=!err&&C.afford(S,f.cost);diamond(ghost.x,ghost.y,f.sz,ok?'rgba(80,255,120,.45)':'rgba(255,60,60,.5)');box(ghost.x,ghost.y,f.sz,f.h,ok?f.col:'#d44',.65);$('bmsg').textContent=f.n+(err?' — '+err:!ok?' — не хватает ресурсов':'')}
  else{const p=P(ghost.x+.5,ghost.y+.5);ctx.strokeStyle='#4af';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p[0],p[1],14*z,0,7);ctx.stroke();ctx.beginPath();ctx.arc(p[0],p[1],4*z,0,7);ctx.stroke()}}
 overlay(T)}
function overlay(T){const S2=S,ph=(S2.t%C.DAY)/C.DAY,sh=Math.sin(ph*Math.PI*2),a=Math.max(0,Math.min(1,(.35-sh)/.7));if(a>0){ctx.fillStyle='rgba(25,20,80,'+(a*.38)+')';ctx.fillRect(0,0,W,H);const w=1-Math.abs(2*a-1);ctx.fillStyle='rgba(255,110,40,'+(w*.2)+')';ctx.fillRect(0,0,W,H)}
 const wt=S2.w.type;if(wt==='dust'){ctx.fillStyle='rgba(200,100,40,.3)';ctx.fillRect(0,0,W,H)}else if(wt==='cold'){ctx.fillStyle='rgba(140,190,255,.12)';ctx.fillRect(0,0,W,H)}else if(wt==='aurora'){const g=ctx.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,'rgba(80,255,170,.25)');g.addColorStop(1,'rgba(80,255,170,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 if((wt==='dust'||wt==='wind')&&S2.set.q>0){ctx.strokeStyle=wt==='dust'?'rgba(240,170,100,.5)':'rgba(255,255,255,.25)';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<50;i++){const x=((i*97+T*420)%(W+200))-100,y=(i*53.7)%H;ctx.moveTo(x,y);ctx.lineTo(x-34,y+8)}ctx.stroke()}
 if(S2.tf.e>2){ctx.fillStyle='rgba(70,200,110,'+Math.min(.1,S2.tf.e/100*.1)+')';ctx.fillRect(0,0,W,H)}}
// HUD
function f1(v){return v>=1000?(v/1000).toFixed(1)+'k':Math.floor(v)}
function updHud(){const s=S,o=[];const en=s.en;o.push('<div class="rc"><small>⚡ Энергия</small><b class="'+(en.ratio<1?'neg':'pos')+'">'+en.gen.toFixed(0)+'/'+en.cons.toFixed(0)+'</b></div>');
 o.push('<div class="rc"><small>👥 Люди</small><b class="'+(s.cols.length>s.house?'neg':'')+'">'+s.cols.length+'/'+s.house+'</b></div>');
 for(const k in R){const r=s.rates[k]||0;o.push('<div class="rc"><small>'+R[k][1]+' '+R[k][0]+'</small><b class="'+(s.short[k]?'neg':'')+'">'+f1(s.res[k])+'</b><small class="'+(r<-.005?'neg':r>.005?'pos':'')+'">'+(r>=0?'+':'')+r.toFixed(2)+'/с</small></div>')}
 $res.innerHTML=o.join('');const wn={clear:'☀️ Ясно',dust:'🌪 Пылевая буря',wind:'💨 Ветер',cold:'❄️ Холод',aurora:'✨ Сияние'};$('day').textContent='День '+s.day;$('wx').textContent=wn[s.w.type];$('spd').textContent=speed===0?'⏸':'▶ x'+speed}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600)}
C.onLog=m=>{toast(m);sfx(520,.08)};
// audio
let ac=null,amb=false;function aud(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac}
function sfx(f,d,ty){if(!S||!S.set.sfx||!aud())return;const o=ac.createOscillator(),g=ac.createGain();o.type=ty||'triangle';o.frequency.value=f;g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function music(){if(!S||!aud())return;if(S.set.music&&!amb){amb=1;const mk=(f,v)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.value=v;l.frequency.value=.07+Math.random()*.1;lg.gain.value=v*.6;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(ac.destination);o.start();l.start();return g};amb=[mk(110,.035),mk(165.5,.025),mk(220.7,.02),mk(329.6,.012)]}
 if(amb&&amb.length)amb.forEach(g=>g.gain.setTargetAtTime(S.set.music?1:0,ac.currentTime,.3)),0}
// input
const ptr=new Map();let pinch=0,drag=null;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});touching=1;aud();music();if(ptr.size===1)drag={x:e.clientX,y:e.clientY,mv:0};else{drag=null;pinch=dist()}});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(ptr.size===2){const d=dist(),mx=[...ptr.values()].reduce((a,q)=>a+q.x,0)/2,my=[...ptr.values()].reduce((a,q)=>a+q.y,0)/2;if(pinch)zoomAt(mx,my,cam.z*d/pinch);pinch=d}
 else if(drag){drag.mv+=Math.abs(dx)+Math.abs(dy);if(drag.mv>10){cam.x+=dx;cam.y+=dy}}});
function end(e){const had=ptr.has(e.pointerId);ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(!ptr.size){touching=0;if(drag&&drag.mv<=10&&had)tap(e.clientX,e.clientY);drag=null}}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);drag=null;touching=0});
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,cam.z*(e.deltaY<0?1.1:.9))},{passive:false});
function dist(){const a=[...ptr.values()];return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
function zoomAt(px,py,nz){nz=Math.max(.45,Math.min(2.4,nz));const w=inv(px,py);cam.z=nz;cam.x=px-(w[0]-w[1])*TW/2*nz;cam.y=py-(w[0]+w[1])*TH/2*nz}
function centerOn(x,y){const p=[(x-y)*TW/2*cam.z,(x+y)*TH/2*cam.z];cam.x=W/2-p[0];cam.y=H/2-p[1]}
function tap(sx,sy){const w=inv(sx,sy);if(mode){const s=mode.type==='build'?B[mode.t].sz:1;ghost={x:Math.floor(w[0]-s/2+.5),y:Math.floor(w[1]-s/2+.5)};sfx(300,.05);return}
 let bc=null,bd=.8;for(const c of S.cols){const d=Math.hypot(c.x-w[0],c.y-w[1]-.1);if(d<bd){bd=d;bc=c}}if(bc){colInfo(bc);return}
 const x=Math.floor(w[0]),y=Math.floor(w[1]);if(x>=0&&y>=0&&x<N&&y<N&&C.revealed(x,y)){const b=C.bAt(x,y);if(b){sel=b;bInfo(b);sfx(400,.06);return}}sel=null;closeSheet()}
// panels
const NAV=[['build','🏗','Строить'],['res','🔬','Наука'],['exp','🚙','Вылазки'],['col','👥','Люди'],['mis','🎯','Миссии'],['menu','☰','Меню']];
$('nav').innerHTML=NAV.map(n=>'<button data-p="'+n[0]+'"><span>'+n[1]+'</span>'+n[2]+'</button>').join('');
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;cancelMode();openPanel(b.dataset.p);sfx(350,.05)};
$('sclose').onclick=closeSheet;
function closeSheet(){panel=null;sel=sel;$('sheet').classList.add('hide')}
function openPanel(p){if(panel===p){closeSheet();return}panel=p;$('sheet').style.height='70%';$('sheet').classList.remove('hide');renderPanel()}
function cost(c){return Object.keys(c).map(k=>'<span class="'+(S.res[k]<c[k]?'neg':'')+'">'+R[k][1]+c[k]+'</span>').join(' ')||'Бесплатно'}
function bstat(f){const a=[];if(f.pw)a.push((f.pw>0?'⚡+':'⚡')+f.pw);if(f.house)a.push('🏠'+f.house);if(f.wk)a.push('👷'+f.wk);if(f.out)for(const k in f.out)a.push('+'+f.out[k]+R[k][1]+'/с');if(f.inp)for(const k in f.inp)a.push('−'+f.inp[k]+R[k][1]+'/с');if(f.med)a.push('🏥 лечение');if(f.rec)a.push('😊 настроение');if(f.cap)a.push('📦+'+f.cap);if(f.rover)a.push('🚙+'+f.rover);if(f.tf)a.push('🌍 терраформ');if(f.req)a.push(f.req[0]===3?'на льду':f.req[0]===2?'на породе':'на песке');return a.join(' · ')}
const SC=(c,col)=>'<div class="sw" style="background:'+col+'"></div>';
const acts={
 tab:v=>{tab=v;renderPanel()},
 bld:v=>{if(!C.unlocked(v)){toast('Сначала изучите технологию');return}closeSheet();mode={type:'build',t:v};const w=inv(W/2,H/2);ghost={x:Math.floor(w[0]),y:Math.floor(w[1])};$('bbar').classList.remove('hide');$('brot').style.display=''},
 tech:v=>{const e=C.startRes(v);if(e)toast(e);else{toast('Исследование начато: копите 🔬');sfx(600,.1)}renderPanel(true)},
 exp:v=>{closeSheet();mode={type:'exp',k:v};ghost={x:N/2+6|0,y:N/2|0};$('bbar').classList.remove('hide');$('brot').style.display='none';$('bmsg').textContent='Нажмите на карту: цель экспедиции'},
 rov:()=>{const e=C.buyRover();toast(e||'Ровер куплен');renderPanel(true)},
 sp:v=>{S.set[v]=!S.set[v];if(v==='music')music();renderPanel(true)},
 q:()=>{S.set.q=(S.set.q+1)%3;resize();renderPanel(true)},
 save:()=>{save(true)},exp_:()=>exportSave(),imp:()=>$('file').click(),
 newg:()=>{if(confirm('Начать новую игру? Текущий прогресс будет заменён (сохраните экспорт заранее).')){C.newGame();S=C.S;S.set.q=S.set.q;centerOn(N/2,N/2);save(true);closeSheet()}},
 col:v=>{const c=S.cols.find(q=>q.id==v);if(c)colInfo(c)},
 focus:()=>{centerOn(N/2,N/2)}};
$('sheet').addEventListener('pointerdown',()=>{lastUI=performance.now()});const sb=$('sbody');sb.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a&&acts[a.dataset.a]){acts[a.dataset.a](a.dataset.v);sfx(420,.05)}});
function bar(p){return'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,p))+'%"></i></div>'}
function renderPanel(keep){const st=sb.scrollTop;let h='',t='';
 if(panel==='build'){t='Строительство';const cats=C.CATS;h='<div class="tabs">'+Object.keys(cats).map(k=>'<button class="'+(k===tab?'':'g')+'" data-a="tab" data-v="'+k+'">'+cats[k]+'</button>').join('')+'</div>';
  for(const id in B){const f=B[id];if(f.cat!==tab||f.hide)continue;const lock=f.tech&&!S.tech.done[f.tech];h+='<div class="card" '+(lock?'style="opacity:.5"':'data-a="bld" data-v="'+id+'"')+'>'+SC(0,f.col)+'<div class="i"><b>'+f.n+(f.sz>1?' ('+f.sz+'×'+f.sz+')':'')+'</b><small>'+bstat(f)+'</small><small>'+(lock?'🔒 '+C.T[f.tech][0]:cost(f.cost))+'</small></div></div>'}}
 else if(panel==='res'){t='Технологии';h='<p>Запас науки: <b>'+Math.floor(S.res.science)+'</b> 🔬. Выберите технологию — наука потратится, когда накопится нужное количество.</p>';
  for(const id in C.T){const x=C.T[id],done=S.tech.done[id],cur=S.tech.cur===id,ok=x[2].every(r=>S.tech.done[r]);h+='<div class="card"><div class="i"><b>'+x[0]+(done?' ✅':'')+'</b><small>'+x[3]+'</small><small>Цена: 🔬'+x[1]+(x[2].length?' · нужно: '+x[2].map(r=>C.T[r][0]).join(', '):'')+'</small>'+(cur?bar(S.res.science/x[1]*100):'')+'</div>'+(done||cur?'':'<button data-a="tech" data-v="'+id+'" '+(ok&&!S.tech.cur?'':'disabled')+'>Изучить</button>')+(cur?'<small>идёт…</small>':'')+'</div>'}}
 else if(panel==='exp'){t='Экспедиции';h='<p>Роверы: '+S.exps.length+' в пути / '+S.rovers+' всего (максимум '+C.rovMax()+', нужны ангары).</p><div class="card"><div class="i"><b>🔭 Разведка</b><small>Открывает область 8 клеток. '+cost(C.expCost('scout'))+'</small></div><button data-a="exp" data-v="scout">Выбрать цель</button></div><div class="card"><div class="i"><b>⛏ Поиск залежей</b><small>80–200 металла/кремния. '+cost(C.expCost('mine'))+'</small></div><button data-a="exp" data-v="mine">Выбрать цель</button></div><div class="card"><div class="i"><b>🧪 Исследование аномалий</b><small>40–90 науки. '+cost(C.expCost('sci'))+'</small></div><button data-a="exp" data-v="sci">Выбрать цель</button></div><div class="card"><div class="i"><b>Купить ровер</b><small>'+cost({metal:60,silicon:40})+'</small></div><button data-a="rov">Купить</button></div>';
  h+='<h4>Активные</h4>'+(S.exps.length?S.exps.map(e=>'<div class="card"><div class="i"><b>'+{scout:'Разведка',mine:'Поиск залежей',sci:'Исследование'}[e.k]+'</b><small>цель ('+(e.tx|0)+','+(e.ty|0)+') · осталось '+Math.ceil(e.dur-e.t)+' с</small>'+bar(e.t/e.dur*100)+'</div></div>').join(''):'<small>Нет</small>')}
 else if(panel==='col'){t='Колонисты ('+S.cols.length+'/'+S.house+')';h='<p>Средняя настроение: '+Math.round(C.avgMood())+'%. Работников назначает автоматически, приоритет — в карточке здания.</p>';
  h+=S.cols.map(c=>{const jb=S.blds.find(b=>b.id===c.job);return'<div class="card" data-a="col" data-v="'+c.id+'"><div class="i"><b>'+c.name+'</b> · '+c.pro+'<small>'+(jb?'Работает: '+B[jb.type].n:'Без работы')+'</small>'+bar(c.mood)+'</div><small>😊'+Math.round(c.mood)+'<br>❤️'+Math.round(c.hp)+'</small></div>'}).join('')}
 else if(panel==='mis'){t='Миссии';const m=C.MIS[S.ms];h=m?'<div class="card"><div class="i"><b>Этап '+(S.ms+1)+'/'+C.MIS.length+': '+m[0]+'</b><small>'+m[1]+'</small><small>Награда: '+Object.keys(m[3]).map(k=>R[k][1]+m[3][k]).join(' ')+'</small></div></div>':'<p>🏆 Все миссии выполнены! Вы основали марсианскую цивилизацию.</p>';
  h+='<h4>Выполнено</h4>'+C.MIS.slice(0,S.ms).map(m=>'<div class="card"><div class="i">✅ <b>'+m[0]+'</b></div></div>').join('')+'<h4>Достижения</h4>'+C.ACH.map((a,i)=>'<div class="card" style="opacity:'+(S.ach[i]?1:.45)+'"><div class="i"><b>'+(S.ach[i]?'🏅 ':'🔒 ')+a[0]+'</b><small>'+a[1]+'</small></div></div>').join('')}
 else if(panel==='menu'){t='Колония и меню';const tf=S.tf;h='<div class="card"><div class="i"><b>Уровень колонии '+C.level()+'</b><small>Репутация '+Math.round(S.rep)+' · Научный рейтинг '+Math.round(S.stats.sci)+' · Экономика '+Math.round(S.stats.earned)+' · Построено '+S.blds.length+'</small></div></div>';
  h+='<h4>Планета</h4><div class="card"><div class="i"><small>Давление '+tf.p.toFixed(2)+' кПа · Температура '+tf.t.toFixed(1)+' °C · O₂ '+tf.o.toFixed(2)+'% · Вода '+tf.w.toFixed(1)+'% · Экосистема '+tf.e.toFixed(1)+'%</small>'+bar(tf.e)+'</div></div>';
  h+='<h4>Настройки</h4><div class="card"><button class="g" data-a="sp" data-v="music">Музыка: '+(S.set.music?'вкл':'выкл')+'</button><button class="g" data-a="sp" data-v="sfx">Звуки: '+(S.set.sfx?'вкл':'выкл')+'</button><button class="g" data-a="q">Графика: '+['низкая','средняя','высокая'][S.set.q]+'</button></div>';
  h+='<h4>Сохранения</h4><div class="card"><button data-a="save">💾 Сохранить</button><button class="g" data-a="exp_">⬇ Экспорт</button><button class="g" data-a="imp">⬆ Импорт</button></div><div class="card"><button class="g" data-a="focus">🎯 К посадочному модулю</button><button class="g" data-a="newg">Новая игра</button></div>';
  h+='<h4>Журнал</h4>'+S.log.slice(0,15).map(l=>'<small style="display:block;margin:3px 0">'+l+'</small>').join('')}
 $('stitle').textContent=t;sb.innerHTML=h;if(keep)sb.scrollTop=st}
function bInfo(b){const f=B[b.type];panel='info';sel=b;$('sheet').style.height='46%';$('sheet').classList.remove('hide');$('stitle').textContent=f.n+(b.lvl>1?' ★'+b.lvl:'');
 const need=C.wkNeed(f),have=S.cols.filter(c=>c.job===b.id).length;let h='<div class="card"><div class="i"><small>'+bstat(f)+'</small><small>'+(b.prog<1?'Строится: '+Math.floor(b.prog*100)+'%':b.on?'Работает'+(f.out?' · эффективность '+Math.round((b.eff||0)*100)+'%':''):'Отключено')+'</small>'+(need?'<small>Работники: '+have+'/'+need+' · приоритет '+(S.prio[b.id]||2)+'</small>':'')+'<small>Обслуживание: энергия '+(f.pw<0?-f.pw*C.lm(b):0).toFixed(1)+'</small></div></div>';
 if(b.type!=='lander'&&b.prog>=1)h+='<div class="card" style="flex-wrap:wrap"><button class="g" id="i_on">'+(b.on?'⏻ Выключить':'⏻ Включить')+'</button>'+(b.type!=='road'&&b.lvl<3?'<button id="i_up">⬆ Улучшить '+cost(C.upCost(b))+'</button>':'')+(need?'<button class="g" id="i_pr">Приоритет</button>':'')+'<button class="g" id="i_rot">⟳ Повернуть</button><button class="g" id="i_del">🗑 Снести</button></div>';
 sb.innerHTML=h;const g=id=>document.getElementById(id);
 if(g('i_on'))g('i_on').onclick=()=>{b.on=b.on?0:1;bInfo(b)};if(g('i_up'))g('i_up').onclick=()=>{const e=C.upgrade(b);toast(e||'Улучшено');bInfo(b);sfx(700,.12)};
 if(g('i_pr'))g('i_pr').onclick=()=>{S.prio[b.id]=((S.prio[b.id]||2)%3)+1;bInfo(b)};if(g('i_rot'))g('i_rot').onclick=()=>{b.rot=(b.rot+1)%4;bInfo(b)};
 if(g('i_del'))g('i_del').onclick=()=>{if(confirm('Снести здание? Вернётся 50% стоимости.')){C.demolish(b);sel=null;closeSheet();save()}}}
function colInfo(c){panel='cinfo';$('sheet').style.height='46%';$('sheet').classList.remove('hide');$('stitle').textContent=c.name;const jb=S.blds.find(b=>b.id===c.job);sb.innerHTML='<div class="card"><div class="i"><b>'+c.pro+', '+c.age+' лет</b><small>Навык: '+'★'.repeat(c.sk)+'</small><small>'+(jb?'Работает: '+B[jb.type].n:'Без работы')+'</small><small>'+c.bio+'</small><small>😊 настроение '+Math.round(c.mood)+'% · ❤️ здоровье '+Math.round(c.hp)+'%</small>'+bar(c.mood)+'</div></div>'}
function cancelMode(){mode=null;ghost=null;$('bbar').classList.add('hide')}
$('bno').onclick=cancelMode;$('brot').onclick=()=>{};
$('bok').onclick=()=>{if(!mode||!ghost)return;if(mode.type==='build'){const e=C.place(mode.t,ghost.x,ghost.y);if(e){toast(e);sfx(150,.15,'square')}else{sfx(260,.15);save()}}else{const e=C.sendExp(mode.k,ghost.x,ghost.y);if(e)toast(e);else{cancelMode();sfx(500,.2)}}};
$('spd').onclick=()=>{speed=speed===1?2:speed===2?4:speed===4?0:1};
function showEvent(){const E=C.EV[S.evt];if(!E)return;shown=1;$('modal').classList.remove('hide');$('mbox').innerHTML='<h3>'+E.t+'</h3><p>'+E.x+'</p>'+E.o.map((o,i)=>'<button class="'+(i?'g':'')+'" data-o="'+i+'">'+o[0]+'</button>').join('');sfx(440,.2)}
$('mbox').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;C.resolveEvt(+b.dataset.o);shown=null;$('modal').classList.add('hide');save()};
// storage
function idb(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej();const r=indexedDB.open('marsfrontier',1);r.onupgradeneeded=()=>r.result.createObjectStore('saves');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const db=await idb();return new Promise((res,rej)=>{const t=db.transaction('saves','readwrite');t.objectStore('saves').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function get(k){const db=await idb();return new Promise((res,rej)=>{const r=db.transaction('saves').objectStore('saves').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function save(m){if(!C.S)return;try{C.S.saved=Date.now();C.S.cam=cam;const data=C.serialize();bakT++;if(bakT>=12){bakT=0;const prev=await get('auto');if(prev)await put('backup',prev)}await put('auto',data);try{localStorage.setItem('mf_set',JSON.stringify(C.S.set))}catch(e){}if(m===true)toast('Сохранено')}catch(e){if(m===true)toast('Ошибка сохранения')}}
async function load(){for(const k of['auto','backup']){try{const d=await get(k);if(d){C.deserialize(d);return k}}catch(e){}}return null}
function exportSave(){try{C.S.saved=Date.now();const b=new Blob([C.serialize()],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mars-frontier-save.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Файл сохранения готов')}catch(e){toast('Экспорт не удался')}}
const fi=document.createElement('input');fi.type='file';fi.accept='.json,application/json';fi.id='file';fi.style.display='none';document.body.appendChild(fi);
fi.onchange=()=>{const f=fi.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{C.deserialize(r.result);S=C.S;save(true);toast('Сохранение загружено');closeSheet()}catch(e){toast('Файл повреждён')}};r.readAsText(f)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',()=>save());
function begin(){$('intro').style.display='none';S=C.S;resize();if(!S.cam)centerOn(N/2+.5,N/2+.5);else{cam=S.cam}
 if(S.saved){const el=Math.min(300,(Date.now()-S.saved)/1000);for(let i=0;i<el/2;i++)C.tick(2);if(el>20)toast('Пока вас не было: '+Math.round(el)+' с')}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();last=performance.now();requestAnimationFrame(frame)}
$('newb').onclick=()=>{C.newGame();begin();save()};
$('contb').onclick=async()=>{const k=await load();if(k)begin();else toast('Нет сохранения')};
get('auto').then(d=>{if(!d)$('contb').disabled=true}).catch(()=>{$('contb').disabled=true});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__MF={C,cam:()=>cam,setSpeed:v=>speed=v};
})();
