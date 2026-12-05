const cv=document.getElementById('c'),cx=cv.getContext('2d'),$=id=>document.getElementById(id);
let W,H,D,mode='menu',P,S,bul,en,gem,par,txt,t,kills,lvl,xp,need,cd,ba,shake,spT,last=0,best=0,flash=0;
try{best=+localStorage.getItem('ns_best')||0}catch(e){}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
if(best)$('best').textContent='Mejor tiempo: '+fmt(best);
function rs(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
addEventListener('resize',rs);rs();

function reset(){
 P={x:0,y:0,hp:100,max:100,sp:220,r:13,inv:0,a:0};
 S={dmg:10,rate:2.2,multi:1,pierce:0,mag:90,blades:0,regen:0};
 bul=[];en=[];gem=[];par=[];txt=[];t=0;kills=0;lvl=1;xp=0;need=5;cd=0;ba=0;shake=0;spT=0;
}
function burst(x,y,c,n,s){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(.3+Math.random())*s;par.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.4+Math.random()*.4,c})}}

function spawn(){
 const a=Math.random()*6.283,d=Math.hypot(W,H)/2+50,r=Math.random(),k=1+t/80;
 const key=(t>60&&r<.13)?'tank':(t>20&&r<.38)?'fast':'normal',B=ENEMY[key];
 en.push({k:key,r:B.r,hp:B.hp*k,m:B.hp*k,sp:B.sp+(key==='normal'?t*.25:0),dmg:B.dmg,xp:B.xp,c:B.c,
  x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,f:0,cd:0,a:0});
}

function update(dt){
 t+=dt;const v=IN.vec();
 P.x+=v.x*P.sp*dt;P.y+=v.y*P.sp*dt;P.inv-=dt;P.hp=Math.min(P.max,P.hp+S.regen*dt);shake*=.88;flash*=.9;
 if(v.x||v.y&&Math.random()<.9)par.push({x:P.x-v.x*14,y:P.y-v.y*14,vx:-v.x*60,vy:-v.y*60,l:.3,c:'#38f2ff'});
 spT-=dt;
 if(spT<=0&&en.length<350){spT=Math.max(.1,.75-t*.004);const n=1+(t>90)+(t>180)+(t>270);for(let i=0;i<n;i++)spawn()}
 // objetivo y disparo
 let tg=null,bd=600*600;
 for(const e of en){const d=(e.x-P.x)**2+(e.y-P.y)**2;if(d<bd){bd=d;tg=e}}
 let want=P.a;
 if(tg)want=Math.atan2(tg.y-P.y,tg.x-P.x);else if(v.x||v.y)want=Math.atan2(v.y,v.x);
 let df=Math.atan2(Math.sin(want-P.a),Math.cos(want-P.a));P.a+=df*Math.min(1,dt*14);
 cd-=dt;
 if(cd<=0&&tg){
  cd=1/S.rate;SFX.shoot();
  for(let i=0;i<S.multi;i++){const a=want+(i-(S.multi-1)/2)*.17;
   bul.push({x:P.x,y:P.y,vx:Math.cos(a)*540,vy:Math.sin(a)*540,l:1.1,d:S.dmg,pi:S.pierce,h:[]})}
 }
 for(const b of bul){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
  for(const e of en){
   if(b.h.includes(e))continue;
   if((e.x-b.x)**2+(e.y-b.y)**2<(e.r+4)**2){
    e.hp-=b.d;e.f=.08;b.h.push(e);burst(b.x,b.y,e.c,3,130);SFX.hit();
    txt.push({x:e.x,y:e.y-e.r,v:Math.round(b.d),l:.6});
    if(b.pi<=0){b.l=0;break}b.pi--;
   }
  }
 }
 bul=bul.filter(b=>b.l>0);
 ba+=dt*3.5;
 for(let i=0;i<S.blades;i++){
  const a=ba+i*6.283/S.blades,bx=P.x+Math.cos(a)*80,by=P.y+Math.sin(a)*80;
  for(const e of en)if(e.cd<=0&&(e.x-bx)**2+(e.y-by)**2<(e.r+12)**2){e.hp-=S.dmg*1.2;e.cd=.35;e.f=.08;burst(bx,by,'#38f2ff',4,150);txt.push({x:e.x,y:e.y-e.r,v:Math.round(S.dmg*1.2),l:.6})}
 }
 for(const e of en){
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;e.a=Math.atan2(dy,dx);e.f-=dt;e.cd-=dt;
  if(d<e.r+P.r&&P.inv<=0){P.hp-=e.dmg;P.inv=.6;shake=12;flash=.5;SFX.hurt();burst(P.x,P.y,'#ff3d81',16,240)}
 }
 const dead=[];en=en.filter(e=>e.hp>0||(dead.push(e),false));
 for(const e of dead){kills++;SFX.kill();burst(e.x,e.y,e.c,14,230);gem.push({x:e.x,y:e.y,v:e.xp,s:0})}
 gem=gem.filter(g=>{
  const dx=P.x-g.x,dy=P.y-g.y,d=Math.hypot(dx,dy);
  if(d<S.mag){g.s=Math.min(g.s+900*dt,700);g.x+=dx/d*g.s*dt;g.y+=dy/d*g.s*dt}
  if(d<P.r+8){xp+=g.v;SFX.gem();return false}return true;
 });
 for(const p of par){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95;p.l-=dt}
 par=par.filter(p=>p.l>0);
 for(const q of txt){q.y-=40*dt;q.l-=dt}txt=txt.filter(q=>q.l>0);
 if(P.hp<=0)return die();
 if(xp>=need){xp-=need;lvl++;need=Math.floor(need*1.35+3);showLevel()}
}

function showLevel(){
 mode='pause';SFX.level();
 const opts=[...UP].sort(()=>Math.random()-.5).slice(0,3);
 $('cards').innerHTML='';
 opts.forEach((u,i)=>{
  const b=document.createElement('button');b.className='card';
  b.innerHTML='<span class="e">'+u.e+'</span><b>'+u.n+'</b><small>'+u.d+'</small><kbd>'+(i+1)+'</kbd>';
  b.onclick=()=>pick(i);$('cards').appendChild(b);
 });
 $('lvl')._o=opts;$('lvl').classList.remove('hide');
}
function pick(i){const o=$('lvl')._o[i];if(!o)return;o.f(P,S);$('lvl').classList.add('hide');mode='play';last=performance.now()}
function die(){
 mode='over';SFX.over();const nb=t>best;
 if(nb){best=t;try{localStorage.setItem('ns_best',String(Math.floor(t)))}catch(e){}}
 $('sc').textContent=fmt(t);
 $('sd').textContent=kills+' bajas · nivel '+lvl+(nb?' · ¡Nuevo récord!':' · récord '+fmt(best));
 $('over').classList.remove('hide');
}
function start(){SFX.init();reset();mode='play';last=performance.now();['menu','over','lvl'].forEach(i=>$(i).classList.add('hide'))}
$('play').onclick=start;$('again').onclick=start;
addEventListener('keydown',e=>{
 if(mode==='pause'&&'123'.includes(e.key))pick(+e.key-1);
 if((e.key==='Enter'||e.key===' ')&&(mode==='menu'||mode==='over')&&!$('play').disabled)start();
});

function spr(img,x,y,s,rot){cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.drawImage(img,-s/2,-s/2,s,s);cx.restore()}

function draw(){
 cx.setTransform(D,0,0,D,0,0);
 cx.fillStyle='#07070f';cx.fillRect(0,0,W,H);
 const sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake,ox=W/2-P.x+sx,oy=H/2-P.y+sy;
 if(IMG.bg&&IMG.bg.width){ // fondo con paralaje (dos capas)
  for(const [f,al] of [[.5,.6],[1,1]]){
   const T=512,px=(((W/2-P.x*f)%T)+T)%T,py=(((H/2-P.y*f)%T)+T)%T;
   cx.globalAlpha=al;
   for(let x=px-T;x<W;x+=T)for(let y=py-T;y<H;y+=T)cx.drawImage(IMG.bg,x,y,T,T);
  }
  cx.globalAlpha=1;
 }
 cx.save();cx.translate(ox,oy);
 // cristales
 for(const g of gem)spr(IMG.gem,g.x,g.y,22+Math.sin(t*6+g.x)*3,t*2);
 // balas
 cx.globalCompositeOperation='lighter';
 for(const b of bul){
  const a=Math.atan2(b.vy,b.vx),gr=cx.createLinearGradient(b.x,b.y,b.x-Math.cos(a)*26,b.y-Math.sin(a)*26);
  gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(56,242,255,0)');
  cx.strokeStyle=gr;cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(b.x-Math.cos(a)*26,b.y-Math.sin(a)*26);cx.stroke();
 }
 cx.globalCompositeOperation='source-over';
 // enemigos con sombra y sprite
 for(const e of en){
  const s=e.r*2.7;
  cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(e.x+4,e.y+e.r*.9,e.r*.9,e.r*.4,0,0,6.283);cx.fill();
  spr(IMG[e.k],e.x,e.y,s,e.a);
  if(e.f>0){cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.arc(e.x,e.y,e.r*.95,0,6.283);cx.fill()}
  if(e.k==='tank'&&e.hp<e.m){cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(e.x-e.r,e.y-e.r-12,e.r*2,3);cx.fillStyle='#fff';cx.fillRect(e.x-e.r,e.y-e.r-12,e.r*2*e.hp/e.m,3)}
 }
 // partículas
 cx.globalCompositeOperation='lighter';
 for(const p of par){cx.globalAlpha=Math.max(0,p.l*2);cx.fillStyle=p.c;cx.fillRect(p.x-1.5,p.y-1.5,3,3)}
 cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 // cuchillas
 for(let i=0;i<S.blades;i++){const a=ba+i*6.283/S.blades;
  cx.save();cx.shadowColor='#38f2ff';cx.shadowBlur=18;cx.fillStyle='#bff9ff';cx.translate(P.x+Math.cos(a)*80,P.y+Math.sin(a)*80);cx.rotate(a*4);
  cx.beginPath();cx.moveTo(14,0);cx.lineTo(-8,9);cx.lineTo(-3,0);cx.lineTo(-8,-9);cx.closePath();cx.fill();cx.restore()}
 // jugador
 cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(P.x+5,P.y+14,12,5,0,0,6.283);cx.fill();
 cx.globalAlpha=P.inv>0&&Math.floor(P.inv*20)%2?.35:1;
 spr(IMG.ship,P.x,P.y,52,P.a);cx.globalAlpha=1;
 // números de daño
 cx.font='700 13px "Space Grotesk",system-ui,sans-serif';cx.textAlign='center';
 for(const q of txt){cx.globalAlpha=Math.min(1,q.l*3);cx.fillStyle='#fff';cx.fillText(q.v,q.x,q.y)}
 cx.globalAlpha=1;cx.restore();
 if(flash>.02){cx.fillStyle='rgba(255,40,90,'+flash*.45+')';cx.fillRect(0,0,W,H)}
 const j=IN.joy;
 if(j){cx.strokeStyle='rgba(255,255,255,.25)';cx.lineWidth=2;cx.beginPath();cx.arc(j.x,j.y,60,0,6.283);cx.stroke();
  cx.fillStyle='rgba(255,255,255,.3)';cx.beginPath();cx.arc(j.cx,j.cy,22,0,6.283);cx.fill()}
 if(mode!=='menu'){
  $('hp').firstChild.style.width=Math.max(0,P.hp/P.max*100)+'%';
  $('xp').firstChild.style.width=(xp/need*100)+'%';
  $('lv').firstChild.textContent=lvl;$('tm').firstChild.textContent=fmt(t);$('kl').firstChild.textContent=kills;
 }
}

reset();
function loop(now){const dt=Math.min((now-last)/1000,.05);last=now;if(mode==='play')update(dt);draw();requestAnimationFrame(loop)}
loadAssets().then(()=>{$('play').disabled=false;$('play').textContent='Jugar'});
requestAnimationFrame(n=>{last=n;loop(n)});
