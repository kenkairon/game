const SFX=(()=>{
 let ac=null,mute=false;
 const tone=(f,d,type='square',v=.05,slide=0)=>{
  if(!ac||mute)return;
  const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
  o.type=type;o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),n+d);
  g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);
  o.connect(g).connect(ac.destination);o.start();o.stop(n+d);
 };
 return{
  init(){if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(ac&&ac.state==='suspended')ac.resume()},
  toggle(){mute=!mute},
  shoot(){tone(700,.07,'square',.025,-400)},
  hit(){tone(180,.06,'sawtooth',.03,-80)},
  kill(){tone(320,.12,'triangle',.05,-200)},
  gem(){tone(900+Math.random()*300,.08,'sine',.04,500)},
  hurt(){tone(120,.3,'sawtooth',.09,-80)},
  level(){[520,660,880].forEach((f,i)=>setTimeout(()=>tone(f,.18,'triangle',.06),i*90))},
  over(){tone(300,.7,'sawtooth',.08,-250)}
 };
})();
