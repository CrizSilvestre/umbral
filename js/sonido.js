"use strict";
/* ============ sonido: todo sintetizado con WebAudio, sin archivos ============ */
const SND=(()=>{
 let ac=null,master=null,amb=null,ambZ=-1,nbuf=null;
 const volM=()=>typeof M!=='undefined'&&M.opt&&M.opt.vol!=null?M.opt.vol:.8;
 const on=()=>!SIM()&&!window.DEMO&&typeof M!=='undefined'&&M.opt&&M.opt.son!==false;
 function ctx(){if(ac)return ac;try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.55*volM();master.connect(ac.destination)}catch(e){ac=null}return ac}
 function tono(f,dur,{tipo='square',vol=.15,a=.005,f2=null,t0=0,filtro=null}={}){const c=ctx();if(!c)return;const t=c.currentTime+t0;const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=o;if(filtro){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filtro;o.connect(fl);n=fl}n.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
 function ruido(dur,{vol=.2,f=1200,q=.8,tipo='bandpass',t0=0,f2=null}={}){const c=ctx();if(!c)return;if(!nbuf){nbuf=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const t=c.currentTime+t0;const s=c.createBufferSource();s.buffer=nbuf;const fl=c.createBiquadFilter();fl.type=tipo;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
 const campana=(v=1,t0=0)=>[[196,1],[392,.5],[466,.3],[784,.16]].forEach(([f,k])=>tono(f,2.4,{tipo:'sine',vol:.15*v*k,a:.004,t0}));
 const S={
  carta:()=>ruido(.12,{vol:.1,f:2600,f2:700,q:.6}),
  quiebre:()=>{ruido(.45,{vol:.32,f:5200,f2:700,q:.9});ruido(.2,{vol:.2,f:1800,f2:400,q:1.4,t0:.05});[1568,1245,988,784].forEach((f,i)=>tono(f,.16,{tipo:'square',vol:.05,t0:.03+i*.045,f2:f*.72,filtro:3200}));tono(68,.5,{tipo:'triangle',vol:.34,f2:32})},
  golpe:n=>{ruido(.16,{vol:.22,f:900,f2:200,q:.7});tono(Math.max(45,150-n*3),.2,{tipo:'triangle',vol:.28,f2:40})},
  herido:()=>{ruido(.25,{vol:.28,f:500,f2:120});tono(110,.3,{tipo:'sawtooth',vol:.1,f2:55,filtro:600})},
  bloqueo:()=>{tono(880,.18,{tipo:'triangle',vol:.1});tono(1320,.12,{tipo:'sine',vol:.05,t0:.02})},
  bloqueado:()=>tono(660,.1,{tipo:'square',vol:.05,f2:500,filtro:1800}),
  sombra:()=>{tono(330,.35,{tipo:'sine',vol:.12,f2:110});ruido(.3,{vol:.05,f:600,f2:200,q:2})},
  tajoSombra:()=>{ruido(.22,{vol:.16,f:3000,f2:300,q:1.2});tono(220,.2,{tipo:'sawtooth',vol:.05,f2:70,filtro:900})},
  fuego:()=>{for(let i=0;i<4;i++)ruido(.05,{vol:.1,f:2000+Math.random()*2000,q:4,t0:i*.045})},
  cura:()=>[523,659,784].forEach((f,i)=>tono(f,.25,{tipo:'triangle',vol:.07,t0:i*.07})),
  muere:()=>{tono(220,.5,{tipo:'square',vol:.08,f2:40,filtro:900});ruido(.4,{vol:.14,f:400,f2:80})},
  enemigo:()=>ruido(.09,{vol:.07,f:300,q:1}),
  fase:()=>{campana(1.2);ruido(.7,{vol:.16,f:220,f2:60,tipo:'lowpass'})},
  click:()=>tono(1250,.035,{tipo:'square',vol:.035}),
  turno:()=>tono(440,.12,{tipo:'triangle',vol:.05,f2:660}),
  error:()=>tono(150,.16,{tipo:'square',vol:.06,filtro:800}),
  eco:()=>tono(988,.25,{tipo:'sine',vol:.06,f2:1480}),
  ascenso:()=>[392,523,659,784,1046].forEach((f,i)=>tono(f,.45,{tipo:'triangle',vol:.08,t0:i*.09})),
  victoria:()=>{[523,659,784,1046,784,1046].forEach((f,i)=>tono(f,.55,{tipo:'triangle',vol:.09,t0:i*.14}));campana(.6,.9)},
  derrota:()=>[392,349,311,262].forEach((f,i)=>tono(f,.8,{tipo:'sine',vol:.11,t0:i*.28})),
  carga:r=>{tono(110,1.4+r*.3,{tipo:'sawtooth',vol:.045,f2:330+r*160,filtro:1400});ruido(1.3+r*.3,{vol:.05,f:300,f2:3200,q:3})},
  rareza:r=>{const esc=[[523,659],[523,659,784],[523,659,784,1046],[523,659,784,1046,1318,1568]][r-1];esc.forEach((f,i)=>tono(f,.6,{tipo:'triangle',vol:.09,t0:i*.08}));if(r>=3)campana(.8,.2)},
  logro:()=>[784,988,1318].forEach((f,i)=>tono(f,.32,{tipo:'square',vol:.04,t0:i*.08,filtro:3000})),
  moneda:()=>{tono(1318,.08,{tipo:'square',vol:.04});tono(1760,.16,{tipo:'square',vol:.04,t0:.06})},
  nombrar:()=>{[659,784,988,1318,1568].forEach((f,i)=>tono(f,.55,{tipo:'sine',vol:.08,t0:i*.07}));ruido(.9,{vol:.05,f:6000,f2:2000,q:2,t0:.1});campana(.35,.38)},
  destello:()=>[1568,2093,2637,3136].forEach((f,i)=>tono(f,.2,{tipo:'sine',vol:.045,t0:i*.06})),
  eficaz:()=>{tono(1760,.12,{tipo:'square',vol:.045,filtro:4000});tono(2349,.2,{tipo:'triangle',vol:.05,t0:.05})},
  resiste:()=>tono(180,.18,{tipo:'triangle',vol:.08,f2:120}),
  evolucion:()=>{tono(220,2.1,{tipo:'sawtooth',vol:.05,f2:880,filtro:2200});ruido(2,{vol:.04,f:300,f2:5000,q:3});[523,659,784,1046,1318].forEach((f,i)=>tono(f,.7,{tipo:'triangle',vol:.08,t0:2.05+i*.09}));campana(.7,2.1)},
  arte:()=>{ruido(.55,{vol:.2,f:400,f2:5000,q:1});tono(110,.9,{tipo:'sawtooth',vol:.12,f2:50,filtro:900,t0:.45});ruido(.6,{vol:.26,f:900,f2:100,t0:.5});campana(.5,.55)},
  voz:p=>tono(p||520,.045,{tipo:'square',vol:.02,filtro:2400}),
  pagina:()=>ruido(.16,{vol:.05,f:3200,f2:1400,q:.5}),
  capitulo:()=>{campana(1.1,0);[262,330,392,523].forEach((f,i)=>tono(f,2.6,{tipo:'sine',vol:.045,t0:.25+i*.06}))},
  relevo:()=>{ruido(.25,{vol:.1,f:800,f2:3000,q:1.5});tono(660,.16,{tipo:'triangle',vol:.06,t0:.12,f2:990})},
  campanada:()=>campana(1.3,0),
  nivel:()=>[523,659,784,1046,1318,1568].forEach((f,i)=>tono(f,.5,{tipo:'square',vol:.04,t0:i*.07,filtro:3500}))
 };
 /* cajita de música para el Faro y el título: melodía original, muy bajita */
 const CAJA=[659,523,440,523,659,587,523,494,440,494,523,659,587,494,392,440];
 function cajita(t0){CAJA.forEach((f,i)=>{tono(f,1.1,{tipo:'sine',vol:.035,a:.003,t0:t0+i*.42});tono(f*2,.5,{tipo:'sine',vol:.008,a:.003,t0:t0+i*.42})})}
 /* v6 · generative score: organ pads with cathedral reverb, a distant choir, an echoing harp and, against guardians, war drums.
  Everything is synthesised here, so there are no third-party audio assets. */
 let mus=null,irBuf=null;
 const MUS={
  0:{r:146.8,esc:[0,2,3,5,7,8,10],prog:[0,5,3,6],cada:9,arpa:.55,coro:0,vol:.05},
  1:{r:110,esc:[0,1,3,5,7,8,10],prog:[0,1,6,0],cada:8,arpa:.45,coro:.25,vol:.05},
  2:{r:164.8,esc:[0,2,3,5,7,8,11],prog:[0,3,5,4],cada:8,arpa:.4,coro:.5,vol:.05},
  3:{r:130.8,esc:[0,2,3,5,7,8,10],prog:[0,5,6,4],cada:10,arpa:.35,coro:.2,vol:.045},
  4:{r:98,esc:[0,1,3,5,6,8,10],prog:[0,1,0,5],cada:4.2,arpa:.15,coro:.35,vol:.055,guerra:1},
  5:{r:174.6,esc:[0,2,4,7,9],prog:[0,3,4,0],cada:10,arpa:.6,coro:.4,vol:.04},
  6:{r:196,esc:[0,2,4,5,7,9,11],prog:[0,5,3,4],cada:9,arpa:.2,coro:0,vol:.032},
  7:{r:92.5,esc:[0,1,3,5,7,8,10],prog:[0,1,5,0],cada:12,arpa:.25,coro:.6,vol:.05}
 };
 function salaIR(c){if(irBuf)return irBuf;const n=Math.floor(c.sampleRate*3.2);irBuf=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=irBuf.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)*(i<c.sampleRate*.012?.3:1)}return irBuf}
 const fq=(Z,grado,oct=0)=>{const e=Z.esc,n=e.length,o=Math.floor(grado/n)+oct,i=((grado%n)+n)%n;return Z.r*Math.pow(2,o+e[i]/12)};
 function musica(z){
  const c=ctx(),Z=MUS[z];if(!c||!Z)return;pararMusica(true);
  const bus=c.createGain(),seco=c.createGain(),hum=c.createGain(),cv=c.createConvolver();
  cv.buffer=salaIR(c);bus.gain.setValueAtTime(0,c.currentTime);bus.gain.linearRampToValueAtTime(Z.vol,c.currentTime+4);
  seco.gain.value=.55;hum.gain.value=.9;bus.connect(seco);seco.connect(master);bus.connect(cv);cv.connect(hum);hum.connect(master);
  const nodos=[];const vivo=()=>mus&&mus.bus===bus;
  const env=(g,t,a,d,r,v)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+d);g.gain.linearRampToValueAtTime(0,t+a+d+r)};
  function pad(fs,t,dur){fs.forEach(f=>[-7,7].forEach(cent=>{const o=c.createOscillator(),fl=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;o.detune.value=cent;fl.type='lowpass';fl.frequency.setValueAtTime(380,t);fl.frequency.linearRampToValueAtTime(900,t+dur*.5);fl.frequency.linearRampToValueAtTime(420,t+dur);fl.Q.value=.7;o.connect(fl);fl.connect(g);g.connect(bus);env(g,t,dur*.3,dur*.35,dur*.5,.16/fs.length);o.start(t);o.stop(t+dur*1.2)}))}
  function arpa(f,t){[[1,'triangle',.22],[2,'sine',.07]].forEach(([m,tp,v])=>{const o=c.createOscillator(),g=c.createGain();o.type=tp;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.6);o.connect(g);g.connect(bus);o.start(t);o.stop(t+2.7)})}
  function coro(f,t,dur){const o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;v.frequency.value=4.6;vg.gain.value=f*.006;v.connect(vg);vg.connect(o.frequency);
   [[700,7,.6],[1150,9,.35],[2600,12,.12]].forEach(([ff,q,k])=>{const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=ff;b.Q.value=q;const bg=c.createGain();bg.gain.value=k;o.connect(b);b.connect(bg);bg.connect(g)});
   g.connect(bus);env(g,t,dur*.4,dur*.2,dur*.4,.5);o.start(t);v.start(t);o.stop(t+dur+.2);v.stop(t+dur+.2)}
  function tambor(t,v){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(34,t+.32);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55*v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.42);o.connect(g);g.connect(seco);o.start(t);o.stop(t+.45);
   ruido(.12,{vol:.06*v,f:240,q:.8,tipo:'lowpass',t0:t-c.currentTime})}
  function cuerda(f,t){const o=c.createOscillator(),fl=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=1400;o.connect(fl);fl.connect(g);g.connect(bus);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.start(t);o.stop(t+.22)}
  let paso=0,tAcorde=c.currentTime+.4,tArpa=c.currentTime+2.5,tBeat=c.currentTime+1,beat=0,acorde=0;
  const tick=()=>{if(!vivo())return;if(document.hidden)return;const ahora=c.currentTime,hor=ahora+.6;
   while(tAcorde<hor){acorde=Z.prog[paso%Z.prog.length];const fs=[fq(Z,acorde,-1),fq(Z,acorde+2,-1),fq(Z,acorde+4,-1)];pad(fs,tAcorde,Z.cada);
    if(Z.coro&&azarM()<Z.coro)coro(fq(Z,acorde+4,0),tAcorde+Z.cada*.25,Z.cada*.6);
    paso++;tAcorde+=Z.cada}
   while(tArpa<hor){if(azarM()<Z.arpa){const g=acorde+[0,2,4,7,9][Math.floor(azarM()*5)];arpa(fq(Z,g,1),tArpa);if(azarM()<.35)arpa(fq(Z,g+2,1),tArpa+.22)}tArpa+=1.1+azarM()*2.4}
   if(Z.guerra)while(tBeat<hor){const pat=[1,0,.5,0,1,.6,0,.5];const v=pat[beat%8];if(v)tambor(tBeat,v);if(beat%2===0)cuerda(fq(Z,acorde+(beat%4?4:0),0),tBeat);beat++;tBeat+=.39}
  };
  const tim=setInterval(tick,200);tick();
  mus={bus,tim,z};
 }
 const azarM=()=>Math.random();
 function pararMusica(rapido){if(!mus)return;const{bus,tim}=mus;mus=null;clearInterval(tim);try{const t=ac.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(0,t+(rapido?.8:1.6))}catch(e){}setTimeout(()=>{try{bus.disconnect()}catch(e){}},2200)}
 function parar(){pararMusica();if(!amb)return;const{g,os,tim}=amb;amb=null;ambZ=-1;clearInterval(tim);try{const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+1)}catch(e){}setTimeout(()=>os.forEach(o=>{try{o.stop()}catch(e){}}),1200)}
 /* ambiente: un zumbido grave distinto por zona (0-2), menú (3), jefe (4), santuario (5), Faro con cajita de música (6) y el Fondo (7) */
 function ambiente(z){if(!on()){parar();return}const c=ctx();if(!c||z===ambZ)return;parar();ambZ=z;
  const R=[55,49,41.2,61.7,36.7,73.4,65.4,32.7][z]||55,t=c.currentTime;
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(z===5||z===6?.03:.045,t+3);g.connect(master);
  const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=z===5?900:z===6?700:360;fl.Q.value=2;fl.connect(g);
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.06+z*.01;lg.gain.value=160;lfo.connect(lg);lg.connect(fl.frequency);lfo.start();
  const os=[R,R*1.498,R*2.004,R*(z===4?1.189:z===5?2.52:1.2)].map((f,i)=>{const o=c.createOscillator();o.type=i%2?'triangle':'sawtooth';o.frequency.value=f;o.connect(fl);o.start();return o});
  let tim=(z===2||z===4||z===7)?setInterval(()=>{if(on()&&!document.hidden)campana(z===4?.45:z===7?.18:.25)},z===4?8000:z===7?11000:14000):null;
  if(z===6){cajita(1.5);tim=setInterval(()=>{if(on()&&!document.hidden)cajita(0)},9200)}
  amb={g,os:[...os,lfo],tim};
  try{musica(z)}catch(e){}
 }
 return{play(k,...a){if(!on()||!S[k])return;try{S[k](...a)}catch(e){}},ambiente,parar,
  desbloquear(){const c=ctx();if(c&&c.state==='suspended')c.resume()},
  volumen(){if(master)master.gain.value=.55*volM()}};
})();

