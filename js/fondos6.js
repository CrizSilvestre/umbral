"use strict";
/* ============ v6: pixel-art backgrounds (img/fondo/*.png) ============
 Each image replaces its code-drawn background as soon as it loads. If one is missing,
 the old background stays, so nothing ever breaks. Same 2.4:1 shape as the old ones,
 so every existing CSS rule (cover, bottom-anchored) keeps working. */
const FONDOS6={orilla:0,ciudad:1,campanario:2,fondo:3,faro:null,cuarto:null,vacio:null,amanecer:null};
async function cargarFondos6(){
 const cambios=new Map();
 await Promise.all(Object.keys(FONDOS6).map(k=>new Promise(ok=>{
  const im=new Image(),nuevo=`img/fondo/${k}.png`;
  im.onload=()=>{const i=FONDOS6[k];
   if(i!==null){cambios.set(FONDOS[i],nuevo);FONDOS[i]=nuevo}
   if(FONDOS_ESC[k])cambios.set(FONDOS_ESC[k],nuevo);FONDOS_ESC[k]=nuevo;ok()};
  im.onerror=()=>ok();im.src=nuevo})));
 // backgrounds already on screen (the title is drawn before the images arrive)
 for(const el of document.querySelectorAll('[style*="url("]'))for(const v of['--fondo','--zf','--fb','--bgE']){
  const s=el.style.getPropertyValue(v);if(!s)continue;
  for(const[a,b]of cambios)if(s.includes(a)){el.style.setProperty(v,`url(${b})`);break}}
 return cambios.size;
}
