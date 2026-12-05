const IMG={};
function loadAssets(){
 return Promise.all(['ship','normal','fast','tank','gem','bg'].map(n=>new Promise(res=>{
  const i=new Image();i.onload=i.onerror=res;i.src='assets/'+n+'.svg';IMG[n]=i;
 })));
}
