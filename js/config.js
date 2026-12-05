const ENEMY={
 normal:{r:12,hp:20,sp:80,dmg:10,xp:1,c:'#ff3d81'},
 fast:{r:10,hp:10,sp:150,dmg:8,xp:1,c:'#ffa63d'},
 tank:{r:22,hp:90,sp:55,dmg:18,xp:4,c:'#a66bff'}
};
const UP=[
 {e:'💥',n:'Más daño',d:'+30% de daño por disparo',f:(P,S)=>S.dmg*=1.3},
 {e:'⚡',n:'Cadencia',d:'+25% de velocidad de disparo',f:(P,S)=>S.rate*=1.25},
 {e:'🔱',n:'Disparo múltiple',d:'+1 proyectil por ráfaga',f:(P,S)=>S.multi++},
 {e:'🎯',n:'Perforación',d:'Las balas atraviesan +1 enemigo',f:(P,S)=>S.pierce++},
 {e:'👟',n:'Turbo',d:'+12% de velocidad de movimiento',f:(P,S)=>P.sp*=1.12},
 {e:'🧲',n:'Imán',d:'Atraes cristales desde más lejos',f:(P,S)=>S.mag*=1.5},
 {e:'🌀',n:'Cuchillas orbitales',d:'+1 cuchilla que gira a tu alrededor',f:(P,S)=>S.blades++},
 {e:'💚',n:'Reparación',d:'+25 vida máxima y curación total',f:(P,S)=>{P.max+=25;P.hp=P.max}},
 {e:'✨',n:'Regeneración',d:'Recuperas 1.5 de vida por segundo',f:(P,S)=>S.regen+=1.5}
];
