"use strict";
/* ============ Arte v6: sprites pixelados (img/spr/*.png) ============
 Each PNG is a still at native size. Here, at load time, we build:
  - a 4-frame strip (compatible with every existing `idle` animation): breathing / floating
    and flicker of the glowing pixels,
  - a glow strip (only the emissive pixels) shown as a blurred halo (bloom) on top,
  - the shiny variant (_b) by moving the hue.
 The rules go in at the end of <head>, so they replace the old procedural sprites with
 no re-render needed. If an image fails to load, the old sprite stays. */
const ARTE6={
 // heroes and companions (they face right)
 jugador:{f:'heroe-penumbra',m:'torso'}, jug_brasa:{f:'heroe-brasa',m:'torso'}, jug_bastion:{f:'heroe-bastion',m:'torso'}, jug_lazo:{f:'heroe-lazo',m:'torso'},
 ari:{f:'heroe-ari',m:'torso'}, sombra:{f:'sombra',m:'flota',d:1.6},
 jugador_d:{f:'heroe-penumbra-d',m:'torso'}, jug_brasa_d:{f:'heroe-brasa-d',m:'torso'}, jug_bastion_d:{f:'heroe-bastion-d',m:'torso'}, jug_lazo_d:{f:'heroe-lazo-d',m:'torso'},
 mecha:{f:'mecha',m:'flota'}, ofelia:{f:'ofelia',m:'torso'}, dorian:{f:'dorian',m:'torso'}, nico:{f:'nico',m:'torso'}, mercader:{f:'mercader',m:'torso'}, lia:{f:'lia',m:'torso'},
 // spirit Ecos (they face right)
 lobo:{f:'eco-lobo',m:'torso',evo:1}, monje:{f:'eco-monje',m:'torso',evo:1}, farol:{f:'eco-farol',m:'torso',evo:1}, cuervo:{f:'eco-cuervo',m:'flota',evo:1},
 sirena:{f:'eco-sirena',m:'flota',evo:1}, guardian:{f:'eco-guardian',m:'torso',evo:1},
 // creatures (they face left: as Ecos they are flipped)
 rastrero:{f:'rastrero',m:'todo',evo:1}, larva:{f:'larva',m:'todo',evo:1}, polilla:{f:'polilla',m:'flota',evo:1}, ojo:{f:'ojo',m:'flota',evo:1},
 perro:{f:'perro',m:'todo',evo:1}, devoto:{f:'devoto',m:'torso',evo:1}, ahogado:{f:'ahogado',m:'torso',evo:1}, cantor:{f:'cantor',m:'torso',evo:1},
 hilandera:{f:'hilandera',m:'todo',evo:1}, centinela:{f:'centinela',m:'torso',evo:1}, relojero:{f:'relojero',m:'torso',evo:1},
 naufrago:{f:'naufrago',m:'torso',evo:1}, gaviota:{f:'gaviota',m:'flota',evo:1}, muneca:{f:'muneca',m:'torso',evo:1},
 hilo:{f:'hilo',m:'todo'}, capullo:{f:'capullo',m:'todo'}, badajo:{f:'badajo',m:'flota'}, perroC:{f:'perro-cadena',m:'todo'},
 farero:{f:'farero',m:'torso'},
 // guardians and bosses (one image per phase; missing phases reuse the first one)
 reina:{f:'reina',m:'flota',d:1.4}, reina2:{f:'reina2',m:'flota',d:1.2,alt:'reina'},
 tejedoraG:{f:'tejedora',m:'todo',d:1.4}, tejedoraG2:{f:'tejedora2',m:'todo',d:1.2,alt:'tejedoraG'},
 campana:{f:'campana',m:'flota',d:1.6}, campana2:{f:'campana2',m:'flota',d:1.4,alt:'campana'}, campana3:{f:'campana3',m:'flota',d:1.2,alt:'campana'},
 alba:{f:'alba',m:'flota',d:1.6}, alba2:{f:'alba2',m:'flota',d:1.4,alt:'alba'}, alba3:{f:'alba3',m:'flota',d:1.2,alt:'alba'},
 // new v6 enemies
 penitente:{f:'penitente',m:'torso'}, monaguillo:{f:'monaguillo',m:'torso'}, caballero:{f:'caballero',m:'torso'}, gargola:{f:'gargola',m:'todo'},
 abadesa:{f:'abadesa',m:'torso',d:1.8}, aurelio:{f:'aurelio',m:'torso',evo:1}, remedios:{f:'remedios',m:'torso'}, tito:{f:'tito',m:'torso'},
 rey:{f:'rey',m:'flota',d:1.8}
};
const ART6={listo:false,n:0,fallos:[],tam:{}};
const _hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]};
const _rgb=(h,s,l)=>{if(!s){const v=Math.round(l*255);return[v,v,v]}const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
 const f=t=>{t=(t%1+1)%1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return[f(h+1/3),f(h),f(h-1/3)].map(v=>Math.round(v*255))};
function _cargarImg(src){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=ko;im.src=src})}
/* emissive pixel: bright and saturated (flames, eyes, lanterns, threads) */
const _emis=(r,g,b)=>{const[h,s,l]=_hsl(r,g,b);return(s>.5&&l>.5)||(s>.32&&l>.68)};
function _tira(img,o,remap){
 const w=img.width,h=img.height,S=Math.ceil(Math.max(w,h)/4)*4+4,N=4;
 const src=document.createElement('canvas');src.width=w;src.height=h;const sx=src.getContext('2d');sx.drawImage(img,0,0);
 const D=sx.getImageData(0,0,w,h).data;
 if(remap)for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;const c=remap(D[i],D[i+1],D[i+2]);D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2]}
 const em=new Uint8Array(w*h);for(let i=0,p=0;i<D.length;i+=4,p++)em[p]=D[i+3]&&_emis(D[i],D[i+1],D[i+2])?1:0;
 const out=document.createElement('canvas');out.width=S*N;out.height=S;const ox=out.getContext('2d');
 const glo=document.createElement('canvas');glo.width=S*N;glo.height=S;const gx=glo.getContext('2d');
 const O=ox.createImageData(S*N,S),G=gx.createImageData(S*N,S),od=O.data,gd=G.data;
 const x0=Math.floor((S-w)/2),y0=S-h-1,cintura=Math.round(h*(o.m==='todo'?.5:.56));
 const resp=[0,1,1,0],flota=[0,-1,-2,-1],brillo=[1,1.12,.94,1.06];
 for(let f=0;f<N;f++){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=y*w+x,i=p*4;if(!D[i+3])continue;
   let ty=y0+y,tx=x0+x+f*S;
   if(o.m==='flota')ty+=flota[f];
   else if(y<cintura)ty+=resp[f];
   if(ty<0||ty>=S)continue;
   const j=(ty*S*N+tx)*4,k=em[p]?brillo[f]:1;
   od[j]=Math.min(255,D[i]*k);od[j+1]=Math.min(255,D[i+1]*k);od[j+2]=Math.min(255,D[i+2]*k);od[j+3]=D[i+3];
   if(em[p]){gd[j]=od[j];gd[j+1]=od[j+1];gd[j+2]=od[j+2];gd[j+3]=255}
  }
  // the breathing line: the row left uncovered under the torso keeps the original pixel
  if(o.m!=='flota'&&resp[f])for(let x=0;x<w;x++){const y=cintura,p=y*w+x,i=p*4;if(!D[i+3])continue;const j=((y0+y)*S*N+x0+x+f*S)*4;if(!od[j+3]){od[j]=D[i];od[j+1]=D[i+1];od[j+2]=D[i+2];od[j+3]=D[i+3]}}
 }
 ox.putImageData(O,0,0);gx.putImageData(G,0,0);
 const hayGlow=em.some(v=>v);
 return{out,glo:hayGlow?glo:null,S};
}
/* shiny: rotate the hue of the saturated colours and lift the light a little (pearl) */
const REMAP6_BR=(r,g,b)=>{const[h,s,l]=_hsl(r,g,b);if(s<.12)return _rgb(.6,.25,Math.min(1,l*1.06+.02));return _rgb((h+.42)%1,Math.min(1,s*1.05),Math.min(1,l*1.05+.02))};
const _url=c=>new Promise(ok=>c.toBlob(b=>ok(URL.createObjectURL(b)),'image/png'));
async function _regla(sel,t,o){
 const u=await _url(t.out),g=t.glo?await _url(t.glo):null,d=o.d||1.2;
 let css=`.spr.s-${sel}{background-image:url(${u});background-size:400% 100%;--dur:${d}s;--S:${t.S}}`;
 css+=`.stage .spr.s-${sel},.t-duo .spr.s-${sel},.pj .spr.s-${sel}{width:calc(var(--S)*var(--esc6)*1px);height:calc(var(--S)*var(--esc6)*1px)}`;
 if(g)css+=`.spr.s-${sel}{position:relative}.spr.s-${sel}::after{content:'';position:absolute;inset:0;background:url(${g}) 0 0/400% 100% no-repeat;animation:inherit;filter:blur(calc(var(--esc6)*1.5px)) brightness(1.5);mix-blend-mode:screen;opacity:.85;pointer-events:none;image-rendering:auto}`;
 return css;
}
async function cargarArte6(){
 const reglas=[],imgs={};
 await Promise.all(Object.entries(ARTE6).map(async([k,o])=>{
  try{imgs[k]=await _cargarImg(`img/spr/${o.f}.png`)}catch(e){ART6.fallos.push(k)}
  if(o.evo)try{imgs[k+'_evo']=await _cargarImg(`img/spr/${o.f}-evo.png`)}catch(e){}
 }));
 for(const[k,o]of Object.entries(ARTE6)){
  const im=imgs[k]||(o.alt&&imgs[o.alt]);if(!im)continue;
  const t=_tira(im,o,o.remap);reglas.push(await _regla(k,t,o));ART6.tam[k]=t.S;ART6.n++;
  if(o.evo){
   const ie=imgs[k+'_evo']||im;
   reglas.push(await _regla(k+'_e',_tira(ie,o),o));
   reglas.push(await _regla(k+'_b',_tira(im,o,REMAP6_BR),o));
   reglas.push(await _regla(k+'_be',_tira(ie,o,REMAP6_BR),o));
  }
 }
 const st=document.createElement('style');st.id='arte6';st.textContent=reglas.join('\n');document.head.appendChild(st);
 ART6.listo=true;document.body.classList.remove('cargando6');
 return ART6;
}
const tieneArte=k=>!!ART6.tam[k];
/* the hero changes sprite when the Don awakens (if that art exists) */
const sprJug=()=>{const k=DONES[G.don].spr;return G.despertar&&tieneArte(k+'_d')?k+'_d':k};
