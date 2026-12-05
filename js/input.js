const IN={keys:{},joy:null,jv:{x:0,y:0}};
addEventListener('keydown',e=>{IN.keys[e.key.toLowerCase()]=1;if(e.key==='m'||e.key==='M')SFX.toggle()});
addEventListener('keyup',e=>IN.keys[e.key.toLowerCase()]=0);
const _cv=document.getElementById('c');
_cv.addEventListener('pointerdown',e=>{IN.joy={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,id:e.pointerId}});
addEventListener('pointermove',e=>{
 const j=IN.joy;if(!j||e.pointerId!==j.id)return;
 j.cx=e.clientX;j.cy=e.clientY;
 let dx=j.cx-j.x,dy=j.cy-j.y,l=Math.hypot(dx,dy);
 if(l>60){j.x=j.cx-dx/l*60;j.y=j.cy-dy/l*60;dx=j.cx-j.x;dy=j.cy-j.y;l=60}
 IN.jv=l>8?{x:dx/60,y:dy/60}:{x:0,y:0};
});
const _up=e=>{if(IN.joy&&e.pointerId===IN.joy.id){IN.joy=null;IN.jv={x:0,y:0}}};
addEventListener('pointerup',_up);addEventListener('pointercancel',_up);
IN.vec=()=>{
 const k=IN.keys;let mx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0),my=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
 if(mx||my){const l=Math.hypot(mx,my);return{x:mx/l,y:my/l}}
 return IN.jv;
};
