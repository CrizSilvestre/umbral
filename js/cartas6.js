"use strict";
/* ============ v6 cards: gothic pixel frame, cost gem, wax seal, big art, 3D tilt and foil ============
 The frame is drawn here at 68×99 (half the card size) and scaled ×2 with crisp pixels.
 The metal depends on rarity; the cost gem and the art tint take the card's colour (--c). */
const METAL6={
 base:['#24212f','#3f3a52','#625b7c','#938bb0'],
 r1:['#272c38','#4b546b','#7f8ca8','#c4cee6'],
 r2:['#16244a','#2a4f97','#5fa8ff','#c4e2ff'],
 ult:['#40280c','#8f6118','#e0a93a','#fff0b8'],
 story:['#3f380e','#9a912a','#e8e070','#fffbd8'],
 cur:['#34090d','#721b21','#c8463f','#ffa395']
};
function marco6(m){
 const W=68,H=99,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const r=(i,j,w,h,col)=>{x.fillStyle=col;x.fillRect(i,j,w,h)},N='#07060b',[d0,d1,d2,d3]=m;
 // outer line, bevelled metal band and inner line
 r(0,0,W,H,N);x.clearRect(1,1,W-2,H-2);
 r(1,1,W-2,1,d3);r(1,2,W-2,1,d2);r(1,1,1,H-2,d3);r(2,2,1,H-4,d2);
 r(1,H-2,W-2,1,d0);r(2,H-3,W-4,1,d1);r(W-2,1,1,H-2,d0);r(W-3,2,1,H-4,d1);
 r(3,3,W-6,1,N);r(3,H-4,W-6,1,N);r(3,3,1,H-6,N);r(W-4,3,1,H-6,N);
 // thin inner filigree line
 x.globalAlpha=.45;r(5,5,W-10,1,d2);r(5,H-6,W-10,1,d1);r(5,5,1,H-10,d2);r(W-6,5,1,H-10,d1);x.globalAlpha=1;
 // corners: diamond rivet plus spikes along the edges
 const esq=(cx,cy,sx,sy)=>{
  r(cx-1,cy-1,3,3,N);r(cx,cy-2,1,5,N);r(cx-2,cy,5,1,N);r(cx,cy,1,1,d3);r(cx-1,cy,1,1,d2);r(cx+1,cy,1,1,d1);r(cx,cy-1,1,1,d2);r(cx,cy+1,1,1,d1);
  for(let k=3;k<9;k++){const a=k%2?d2:d1;r(cx+sx*k,cy,1,1,a)}for(let k=3;k<9;k++){const a=k%2?d2:d1;r(cx,cy+sy*k,1,1,a)}
  r(cx+sx*9,cy-1,1,3,N);r(cx-1,cy+sy*9,3,1,N);
 };
 esq(5,5,1,1);esq(W-6,5,-1,1);esq(5,H-6,1,-1);esq(W-6,H-6,-1,-1);
 // pointed crest at the top centre and a socket at the bottom for the seal
 const mx=Math.floor(W/2);
 for(let k=0;k<5;k++){r(mx-k,1+k,1,1,k%2?d2:d3);r(mx+k,1+k,1,1,k%2?d1:d2)}r(mx,0,1,1,N);r(mx-5,6,11,1,N);
 r(mx-6,H-5,13,1,N);r(mx-5,H-4,11,1,d1);r(mx-4,H-3,9,1,d0);
 // side studs halfway down
 for(const sx of[2,W-3]){r(sx-1,Math.floor(H/2)-2,3,5,N);r(sx,Math.floor(H/2)-1,1,3,d3)}
 return c.toDataURL();
}
const DORSO6=()=>{const W=68,H=99,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const r=(i,j,w,h,col)=>{x.fillStyle=col;x.fillRect(i,j,w,h)};r(0,0,W,H,'#07060b');r(1,1,W-2,H-2,'#151222');
 for(let j=6;j<H-6;j+=6)for(let i=6+(j/6%2?3:0);i<W-6;i+=6)r(i,j,1,1,'#2c2640');
 const mx=W/2|0,my=H/2|0;for(let k=0;k<14;k++){r(mx-k,my-14+k,1,1,'#b07bff');r(mx+k,my-14+k,1,1,'#8a5ad8');r(mx-k,my+14-k,1,1,'#8a5ad8');r(mx+k,my+14-k,1,1,'#6a45b0')}
 r(mx-3,my-1,7,3,'#07060b');r(mx-2,my,5,1,'#d9b45a');r(mx,my-3,1,7,'#07060b');r(mx,my-2,1,5,'#d9b45a');
 r(2,2,W-4,1,'#d9b45a');r(2,H-3,W-4,1,'#8f6118');r(2,2,1,H-4,'#d9b45a');r(W-3,2,1,H-4,'#8f6118');return c.toDataURL()};
(()=>{
 const reglas=[];
 for(const[k,m]of Object.entries(METAL6))reglas.push(`.card.m-${k}{--marco:url(${marco6(m)})}`);
 reglas.push(`:root{--dorso:url(${DORSO6()})}`);
 IMGCSS.push(reglas.join('\n'));
})();
const metalDe=k=>{const d=C[k];return d.t==='cur'?'cur':d.story?'story':d.ult?'ult':d.rar===2?'r2':d.rar||d.av?'r1':'base'};

/* ---- illustrations per motif (img/cartas/<motif>.png), tinted with the card colour ---- */
const MOTIVOS6=['hoja','tajo2','escudo','luna','ojo','llama','mano','doble','espiral','corazon','estrella','garra','ola','muro','espinas','cadena','llamas','lazo','campana'];
async function cargarCartas6(){
 const ok=[];await Promise.all(MOTIVOS6.map(m=>new Promise(res=>{const im=new Image();im.onload=()=>{ok.push(m);res()};im.onerror=res;im.src=`img/cartas/${m}.png`})));
 if(!ok.length)return;
 const st=document.createElement('style');st.id='cartas6';
 st.textContent=ok.map(m=>`.card[data-m="${m}"] .art i{background:url(img/cartas/${m}.png) center/cover no-repeat}.card[data-m="${m}"] .art::after{content:'';position:absolute;inset:0;background:var(--c);mix-blend-mode:color;opacity:.78;pointer-events:none}.card[data-m="${m}"] .art::before{content:'';position:absolute;inset:0;background:radial-gradient(70% 80% at 50% 60%,transparent 40%,rgba(7,6,11,.75));z-index:1;pointer-events:none}`).join('\n');
 document.head.appendChild(st);
}

/* ---- 3D tilt and foil highlight that follow the pointer (only with a fine pointer) ---- */
(()=>{
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 let ult=null;
 addEventListener('pointermove',ev=>{
  const c=ev.target.closest&&ev.target.closest('.card:not(.off):not([disabled])');
  if(ult&&ult!==c){ult.style.removeProperty('--rx');ult.style.removeProperty('--ry');ult.style.removeProperty('--mx');ult=null}
  if(!c)return;ult=c;const r=c.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width,py=(ev.clientY-r.top)/r.height;
  c.style.setProperty('--ry',((px-.5)*16).toFixed(1)+'deg');c.style.setProperty('--rx',((.5-py)*12).toFixed(1)+'deg');c.style.setProperty('--mx',(px*100).toFixed(0)+'%');
 },{passive:true});
})();
