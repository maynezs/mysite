/* ================= GymQuest · Приложение ================= */
'use strict';

/* ---------- helpers ---------- */
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const fmtN=n=>Math.round(n).toLocaleString('ru-RU');
const fmtT=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const dateKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const daysBetween=(a,b)=>{const pa=a.split('-').map(Number),pb=b.split('-').map(Number);return Math.round((new Date(pb[0],pb[1]-1,pb[2])-new Date(pa[0],pa[1]-1,pa[2]))/864e5);};
function weekKey(d=new Date()){const t=new Date(d);t.setHours(0,0,0,0);t.setDate(t.getDate()+3-((t.getDay()+6)%7));const w1=new Date(t.getFullYear(),0,4);return t.getFullYear()+'-W'+Math.round(((t-w1)/864e5-3+((w1.getDay()+6)%7))/7+1);}
function hash(s){let h=9;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),387420489);return (h^h>>>9)>>>0;}
const pick=(arr,seed)=>arr[hash(seed)%arr.length];
const rnd=arr=>arr[Math.floor(Math.random()*arr.length)];
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const eqById=id=>EQ.find(e=>e.id===id)||(id==='floor'?FLOOR_EQ:id==='home'?HOME_EQ:null);
const getEx=id=>EX[id]||HOME_EX[id];
const eqOf=m=>eqById(m.eq)||HOME_EQ;
const isHomeEx=id=>!!HOME_EX[id];
const isBeginner=()=>!S?.tests||S.tests.level==='beginner';
const isPush=id=>getEx(id)?.push!==undefined;
const pushStep=()=>clamp(S?.progress?.pushStep??0,0,3);
const pushId=()=>PUSH_IDS[pushStep()];
const homePushId=()=>pushStep()<=1?'push_knee':'push_floor';
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}};

/* ---------- icons ---------- */
const IC={
  db:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  flame:'<path d="M12 2c1 4-4 6-4 11a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-4.5.2 2-1 3-2 3 .8-2.5-.5-6.5-1-9.5z"/>',
  bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9l4-6zM2 9h20M9 3l3 6 3-6M12 9v12"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4zM7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/>',
  book:'<path d="M4 4a2 2 0 0 1 2-2h14v18H6a2 2 0 0 0-2 2V4zM20 16H6a2 2 0 0 0-2 2M9 6h7"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  house:'<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/>',
  pdf:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  play:'<path d="M7 4.5v15l13-7.5-13-7.5z"/>',
  pause:'<path d="M7 4v16M17 4v16"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  snd:'<path d="M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  mute:'<path d="M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  ul:'<path d="M12 15V3M7 8l5-5 5 5M4 21h16"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.5"/>',
  timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9 2.5h6M12 2.5v3.5"/>',
  crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.5 11h-15L3 8z"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M4 12h16M13 5l7 7-7 7"/>',
  back:'<path d="M20 12H4M11 5l-7 7 7 7"/>',
  edit:'<path d="M4 20h4L20 8l-4-4L4 16v4zM13 7l4 4"/>',
  heart:'<path d="M12 21C6 16 2.5 12.5 2.5 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 2.5c0 4-3.5 7.5-9.5 12.5z"/>',
  snow:'<path d="M12 2v20M4 6l16 12M20 6 4 18M8 3.5 12 6l4-2.5M8 20.5 12 18l4 2.5"/>',
  refresh:'<path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5M4 4v4.5H8.5M4 13a8 8 0 0 0 13.7 4.7l2.3-2.2M20 20v-4.5H15.5"/>'
};
const I=(n,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]||''}</svg>`;

/* ---------- equipment art ---------- */
const EART={
  tm:'<path d="M6 40h44l6-8" stroke-width="3.5"/><path d="M12 40v6M46 40v6" stroke-width="3.5"/><rect x="10" y="33" width="38" height="6" rx="3" fill="var(--orange)" stroke="none"/><path d="M48 32V14h8" stroke-width="3.5"/><rect x="50" y="10" width="10" height="7" rx="2" fill="var(--orange)" stroke="none"/><circle cx="22" cy="22" r="4" fill="currentColor" stroke="none"/><path d="M22 26v6l-4 4M22 32l5 3" stroke-width="3"/>',
  back:'<path d="M8 46h44" stroke-width="3.5"/><path d="M16 46V28M46 46V22" stroke-width="3.5"/><rect x="10" y="22" width="20" height="7" rx="3.5" fill="var(--violet)" stroke="none" transform="rotate(-14 20 25)"/><circle cx="44" cy="18" r="5" fill="var(--violet)" stroke="none"/><circle cx="52" cy="24" r="5" fill="var(--violet)" stroke="none"/>',
  abs:'<path d="M14 48h34" stroke-width="3.5"/><path d="M22 48V30h16v18" stroke-width="3.5"/><rect x="18" y="24" width="24" height="7" rx="3.5" fill="var(--lime)" stroke="none"/><path d="M30 24V12" stroke-width="3.5"/><circle cx="30" cy="9" r="4" fill="var(--lime)" stroke="none"/><path d="M22 14h16" stroke-width="3.5"/>',
  tw:'<circle cx="32" cy="34" r="13" stroke-width="3.5"/><circle cx="32" cy="34" r="5" fill="var(--pink)" stroke="none"/><path d="M32 21V10M20 14l24 0" stroke-width="3.5"/><path d="M14 48h36" stroke-width="3.5"/><path d="m45 27 6-4M19 27l-6-4" stroke-width="3"/>',
  bic:'<path d="M10 48h42" stroke-width="3.5"/><path d="M18 48V32M46 48V30" stroke-width="3.5"/><rect x="12" y="22" width="26" height="8" rx="4" fill="var(--blue)" stroke="none" transform="rotate(-18 25 26)"/><path d="M42 30l8-12" stroke-width="3.5"/><circle cx="52" cy="15" r="4" fill="var(--blue)" stroke="none"/>',
  bench:'<path d="M8 44h46" stroke-width="3.5"/><path d="M14 44v-6M48 44v-8" stroke-width="3.5"/><rect x="10" y="30" width="40" height="7" rx="3.5" fill="var(--amber)" stroke="none" transform="rotate(-8 30 33)"/><circle cx="49" cy="20" r="4" stroke-width="3"/><circle cx="55" cy="26" r="4" stroke-width="3"/>',
  press:'<path d="M16 50h30" stroke-width="3.5"/><path d="M22 50V34h18v16" stroke-width="3.5"/><rect x="18" y="28" width="26" height="7" rx="3.5" fill="var(--orange)" stroke="none"/><path d="M22 28V16M40 28V16" stroke-width="3.5"/><path d="M16 12h12M34 12h12" stroke-width="4"/><circle cx="31" cy="20" r="4" fill="currentColor" stroke="none"/>',
  pull:'<path d="M12 8h40" stroke-width="4"/><path d="M32 8v8" stroke-width="3.5"/><path d="M18 16h28" stroke-width="4"/><path d="m18 16-4 6M46 16l4 6" stroke-width="3.5"/><rect x="22" y="38" width="20" height="6" rx="3" fill="var(--violet)" stroke="none"/><path d="M32 44v8M20 52h24" stroke-width="3.5"/><circle cx="32" cy="30" r="4" fill="currentColor" stroke="none"/>',
  db:'<g stroke-width="3.5"><path d="M14 20v24M26 20v24M8 26v12M32 26v12M14 32h12"/></g><rect x="36" y="30" width="22" height="8" rx="4" fill="var(--lime)" stroke="none" transform="rotate(-20 47 34)"/><circle cx="38" cy="39" r="5" fill="var(--lime)" stroke="none"/><circle cx="56" cy="32" r="5" fill="var(--lime)" stroke="none"/>',
  smith:'<path d="M10 6v46M54 6v46" stroke-width="4"/><path d="M10 6h44" stroke-width="4"/><path d="M6 26h52" stroke-width="3.5"/><rect x="14" y="21" width="6" height="10" rx="2" fill="var(--blue)" stroke="none"/><rect x="44" y="21" width="6" height="10" rx="2" fill="var(--blue)" stroke="none"/><path d="M14 40h8M42 40h8" stroke-width="3.5"/><circle cx="32" cy="34" r="4" fill="currentColor" stroke="none"/><path d="M32 38v8l-5 6M32 46l5 6" stroke-width="3"/>',
  push:'<path d="M6 46h52" stroke-width="3.5"/><circle cx="46" cy="24" r="5" fill="var(--green)" stroke="none"/><path d="M42 28 24 34l-12 4" stroke-width="4"/><path d="M24 34v10M30 32l6 12" stroke-width="3.5"/><path d="M12 38l-4 6" stroke-width="3.5"/>',
  pushup:'<path d="M6 46h52" stroke-width="3.5"/><circle cx="48" cy="20" r="5" fill="var(--amber)" stroke="none"/><path d="M44 24 26 32l-14 3" stroke-width="4"/><path d="M26 32v12M32 30l7 14" stroke-width="3.5"/><rect x="4" y="34" width="14" height="5" rx="2.5" fill="var(--amber)" stroke="none"/>'
};
const eqArt=id=>`<svg viewBox="0 0 64 58" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${EART[id]||EART.db}</svg>`;

/* ---------- mascot ---------- */
function mascot(mood='happy',size=110,cls=''){
  const face={
    happy:{eyes:'<circle cx="47" cy="70" r="7.5" fill="#fff"/><circle cx="73" cy="70" r="7.5" fill="#fff"/><circle cx="48.5" cy="71" r="3.4" fill="#1B2430"/><circle cx="74.5" cy="71" r="3.4" fill="#1B2430"/>',mouth:'<path d="M52 84q8 7 16 0" stroke="#1B2430" stroke-width="3.5" fill="none" stroke-linecap="round"/>',extra:''},
    strong:{eyes:'<circle cx="47" cy="70" r="7.5" fill="#fff"/><circle cx="73" cy="70" r="7.5" fill="#fff"/><circle cx="48.5" cy="70" r="3.4" fill="#1B2430"/><circle cx="74.5" cy="70" r="3.4" fill="#1B2430"/><path d="M40 60l12 4M80 60l-12 4" stroke="#1B2430" stroke-width="3.5" stroke-linecap="round"/>',mouth:'<path d="M52 85h16" stroke="#1B2430" stroke-width="3.5" stroke-linecap="round"/>',extra:'<path d="M88 58q6 4 4 10q-7-1-4-10z" fill="#4DA3FF"/>'},
    cool:{eyes:'<rect x="38" y="63" width="19" height="12" rx="5" fill="#1B2430"/><rect x="63" y="63" width="19" height="12" rx="5" fill="#1B2430"/><path d="M57 67h6" stroke="#1B2430" stroke-width="3.5"/>',mouth:'<path d="M52 84q8 6 16 0" stroke="#1B2430" stroke-width="3.5" fill="none" stroke-linecap="round"/>',extra:'<path d="m92 52 3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="#FFC53D"/>'},
    sad:{eyes:'<circle cx="47" cy="72" r="7.5" fill="#fff"/><circle cx="73" cy="72" r="7.5" fill="#fff"/><circle cx="48" cy="74" r="3.4" fill="#1B2430"/><circle cx="74" cy="74" r="3.4" fill="#1B2430"/><path d="M40 64l12-3M80 64l-12-3" stroke="#1B2430" stroke-width="3.5" stroke-linecap="round"/>',mouth:'<path d="M52 88q8-6 16 0" stroke="#1B2430" stroke-width="3.5" fill="none" stroke-linecap="round"/>',extra:'<path d="M42 82q-3 6 1 9q4-3-1-9z" fill="#4DA3FF"/>'},
    fire:{eyes:'<circle cx="47" cy="70" r="7.5" fill="#fff"/><circle cx="73" cy="70" r="7.5" fill="#fff"/><circle cx="48.5" cy="70" r="3.4" fill="#1B2430"/><circle cx="74.5" cy="70" r="3.4" fill="#1B2430"/>',mouth:'<path d="M50 83q10 10 20 0z" fill="#1B2430"/>',extra:'<path d="M88 50c2 5-4 7-4 12a5 5 0 0 0 10 0c0-4-3-6-6-12z" fill="#FF6A3D"/><path d="M89.5 58c1 3-2 4-2 7a2.6 2.6 0 0 0 5.2 0c0-2.4-1.6-3.6-3.2-7z" fill="#FFC53D"/>'}
  }[mood]||{};
  return `<svg class="mascot ${cls}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M42 40q18-24 36 0" stroke="#5B6B84" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M42 40q18-24 36 0" stroke="#8B9AB4" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="76" r="36" fill="#A6E63C"/>
    <path d="M28 88a36 36 0 0 0 64 0z" fill="#8CD12B"/>
    <ellipse cx="44" cy="56" rx="10" ry="6" fill="#C9F284" opacity=".8" transform="rotate(-24 44 56)"/>
    <ellipse cx="38" cy="82" rx="5.5" ry="3.5" fill="#FF7AC3" opacity=".55"/>
    <ellipse cx="82" cy="82" rx="5.5" ry="3.5" fill="#FF7AC3" opacity=".55"/>
    ${face.eyes}
    <rect class="lid" x="38" y="62" width="18" height="16" rx="8" fill="#A6E63C"/>
    <rect class="lid" x="64" y="62" width="18" height="16" rx="8" fill="#A6E63C"/>
    ${face.mouth}${face.extra}
    <path d="M22 76q-8 2-10 10M98 76q8 2 10 10" stroke="#8CD12B" stroke-width="7" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- iOS home-screen icon (real PNG) ---------- */
function makeIconPNG(size){
  const c=document.createElement('canvas');c.width=c.height=size;
  const x=c.getContext('2d');if(!x)return null;
  const s=size/512,TAU=Math.PI*2;
  const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();};
  const circ=(cx,cy,r)=>{x.beginPath();x.arc(cx*s,cy*s,r*s,0,TAU);x.fill();};
  const ell=(cx,cy,rx,ry)=>{x.beginPath();x.ellipse(cx*s,cy*s,rx*s,ry*s,0,0,TAU);x.fill();};
  x.fillStyle='#0F1218';rr(0,0,size,size,104*s);x.fill();
  x.globalAlpha=.10;x.fillStyle='#A6E63C';circ(404,118,150);x.fillStyle='#4DA3FF';circ(96,420,150);x.globalAlpha=1;
  x.lineCap='round';
  x.strokeStyle='#5B6B84';x.lineWidth=46*s;x.beginPath();x.moveTo(176*s,176*s);x.quadraticCurveTo(256*s,72*s,336*s,176*s);x.stroke();
  x.strokeStyle='#8B9AB4';x.lineWidth=20*s;x.beginPath();x.moveTo(176*s,176*s);x.quadraticCurveTo(256*s,72*s,336*s,176*s);x.stroke();
  x.fillStyle='#A6E63C';circ(256,322,150);
  x.save();x.beginPath();x.arc(256*s,322*s,150*s,0,TAU);x.clip();x.fillStyle='#8CD12B';x.fillRect(0,372*s,size,size);x.restore();
  x.save();x.translate(190*s,238*s);x.rotate(-24*Math.PI/180);x.globalAlpha=.85;x.fillStyle='#C9F284';x.beginPath();x.ellipse(0,0,42*s,24*s,0,0,TAU);x.fill();x.restore();x.globalAlpha=1;
  x.fillStyle='#fff';circ(204,300,31);circ(308,300,31);
  x.fillStyle='#1B2430';circ(210,304,14);circ(314,304,14);
  x.globalAlpha=.55;x.fillStyle='#FF7AC3';ell(166,352,22,14);ell(346,352,22,14);x.globalAlpha=1;
  x.strokeStyle='#1B2430';x.lineWidth=15*s;x.beginPath();x.moveTo(222*s,358*s);x.quadraticCurveTo(256*s,388*s,290*s,358*s);x.stroke();
  try{return c.toDataURL('image/png');}catch(e){return null;}
}
function applyAppleIcon(){
  try{
    const png=makeIconPNG(180);
    if(png){const l=document.querySelector('link[rel=apple-touch-icon]');if(l){l.setAttribute('sizes','180x180');l.href=png;}}
  }catch(e){}
}

/* ---------- audio ---------- */
const AU={ctx:null,master:null,
  unlock(){ if(!this.ctx){ try{ this.ctx=new (window.AudioContext||window.webkitAudioContext)(); this.master=this.ctx.createGain(); this.master.gain.value=(S?.settings.sound===false)?0:.5; this.master.connect(this.ctx.destination);}catch(e){} } if(this.ctx?.state==='suspended') this.ctx.resume(); },
  setMuted(m){ if(this.master) this.master.gain.linearRampToValueAtTime(m?0:.5,(this.ctx?.currentTime||0)+.05); },
  tone(f,d=.12,type='sine',v=.5,when=0,slide){ if(!this.ctx||S?.settings.sound===false)return; const t=this.ctx.currentTime+when,o=this.ctx.createOscillator(),g=this.ctx.createGain(); o.type=type;o.frequency.setValueAtTime(f,t); if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d); g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g);g.connect(this.master);o.start(t);o.stop(t+d+.05); },
  noise(d=.25,f=1200,v=.25,when=0){ if(!this.ctx||S?.settings.sound===false)return; const t=this.ctx.currentTime+when,len=this.ctx.sampleRate*d,buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),ch=buf.getChannelData(0); for(let i=0;i<len;i++)ch[i]=Math.random()*2-1; const src=this.ctx.createBufferSource();src.buffer=buf; const bp=this.ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=1; const g=this.ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d); src.connect(bp);bp.connect(g);g.connect(this.master);src.start(t); }
};
const SND={
  click(){AU.tone(700,.05,'triangle',.14);},
  set(){AU.tone(659,.1,'sine',.4);AU.tone(880,.16,'sine',.4,.09);},
  exDone(){[523,659,784].forEach((f,i)=>AU.tone(f,.14,'sine',.35,i*.08));},
  tick(urgent){ if(urgent){AU.tone(1320,.07,'square',.16);AU.tone(1760,.05,'sine',.1,.02);} else AU.tone(880,.05,'square',.09); },
  restEnd(){AU.tone(880,.12,'sine',.45);AU.tone(1174,.25,'sine',.45,.12);AU.tone(1568,.3,'sine',.3,.24);vib([120,60,120]);},
  finish(){[523,659,784,1046].forEach((f,i)=>AU.tone(f,.22,'sine',.4,i*.11));AU.noise(.5,3000,.12,.45);vib([80,60,80]);},
  ach(){AU.tone(600,.35,'sine',.3,0,1800);[1318,1568,2093].forEach((f,i)=>AU.tone(f,.18,'sine',.22,.15+i*.07));},
  tier(){[784,988,1318,1568].forEach((f,i)=>AU.tone(f,.16,'triangle',.3,i*.07));},
  lvl(){[440,554,659,880].forEach((f,i)=>AU.tone(f,.2,'triangle',.35,i*.09));},
  err(){AU.tone(160,.12,'triangle',.3);AU.tone(120,.16,'triangle',.3,.1);},
  streak(){AU.noise(.4,900,.3);AU.tone(300,.35,'sawtooth',.12,0,900);},
  claim(){AU.tone(784,.1,'sine',.35);AU.tone(988,.12,'sine',.35,.08);AU.tone(1318,.2,'sine',.35,.16);}
};
document.addEventListener('pointerdown',()=>AU.unlock(),{passive:true});

/* ---------- confetti ---------- */
const CF={cv:null,ctx:null,ps:[],run:false,
  init(){this.cv=$('#confetti');this.ctx=this.cv.getContext('2d');this.resize();addEventListener('resize',()=>this.resize());},
  resize(){const d=Math.min(devicePixelRatio||1,2);this.cv.width=innerWidth*d;this.cv.height=innerHeight*d;this.cv.style.width=innerWidth+'px';this.cv.style.height=innerHeight+'px';this.ctx.setTransform(d,0,0,d,0,0);},
  colors:['#A6E63C','#FF6A3D','#FFC53D','#4DA3FF','#A78BFA','#FF7AC3','#3DDC97'],
  spawn(n,x,y,spread){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=2+Math.random()*7;this.ps.push({x:x??Math.random()*innerWidth,y:y??-20,vx:Math.cos(a)*sp*(spread?1:.4)+(spread?0:(Math.random()-.5)*2),vy:spread?Math.sin(a)*sp-3:1+Math.random()*2,g:.12+Math.random()*.08,s:5+Math.random()*7,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,c:rnd(this.colors),life:130+Math.random()*70,shape:Math.random()<.5?0:1});}},
  burst(x,y,n=60){if(REDUCED)return;this.spawn(n,x,y,true);this.go();},
  rain(n=130){if(REDUCED)return;this.spawn(n);this.go();},
  go(){if(this.run)return;this.run=true;const loop=()=>{this.ctx.clearRect(0,0,innerWidth,innerHeight);this.ps=this.ps.filter(p=>p.life>0&&p.y<innerHeight+40);for(const p of this.ps){p.vy+=p.g;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life--;this.ctx.save();this.ctx.translate(p.x,p.y);this.ctx.rotate(p.r);this.ctx.globalAlpha=Math.min(1,p.life/40);this.ctx.fillStyle=p.c;if(p.shape)this.ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);else{this.ctx.beginPath();this.ctx.arc(0,0,p.s/2.6,0,7);this.ctx.fill();}this.ctx.restore();}if(this.ps.length){requestAnimationFrame(loop);}else{this.run=false;this.ctx.clearRect(0,0,innerWidth,innerHeight);}};requestAnimationFrame(loop);}
};

/* ---------- state ---------- */
const LS='gymquest_v2';
let S=null, V='home', SES=null, SES_TICK=null, TEST_TICK=null, RES=null, FB=null, MODAL_DISMISS=true, MODAL_ONCLOSE=null,
    GYM_Q='', GYM_F='Все', ACH_F='all', ACH_JUST=new Set(), LAUNCH_QUOTE=rnd(QUOTES), QUOTE_HIDDEN=false, DEFERRED_INSTALL=null;
function load(){try{const r=localStorage.getItem(LS)||localStorage.getItem('gymquest_v1');return r?JSON.parse(r):null;}catch(e){return null;}}
function save(){try{if(S?.session)S.session.savedAt=Date.now();localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function freshState(p){return{v:2,profile:p,tests:null,
  settings:{theme:document.documentElement.dataset.theme||'dark',sound:true,countdown:true,restOverride:0,reminders:{on:false,time:'',auto:true,guard:true,fired:{}}},
  progress:{xp:0,gems:0,gemsEarned:0,streak:0,bestStreak:0,lastWorkout:null,workouts:0,volume:0,minutes:0,sets:0,pushups:0,
    pushStep:0,pushReps:0,
    reps:{legs:0,core:0,back:0,chest:0,biceps:0,shoulders:0},cardioMin:0,maxWeight:0,
    equipUsed:[],seasons:0,fbCount:0,freezes:0,early:false,night:false,earlyCount:0,nightCount:0,homeCount:0,
    perfect:false,noPause:false,comeback:false,pdfDone:false,backupDone:false,remindOn:false,themes:{dark:true,light:false}},
  home:{adapt:{i:1},dur:10,focus:'core'},
  plan:null,history:[],achievements:{},challenges:[],weightLog:[{d:dateKey(),kg:p.weight}],session:null};}
function migrate(){
  if(!S)return;
  S.settings||(S.settings={theme:'dark',sound:true,restOverride:0});
  S.settings.countdown??=true;
  S.settings.reminders||(S.settings.reminders={on:false,time:'',auto:true,guard:true,fired:{}});
  S.home||(S.home={adapt:{i:1},dur:10,focus:'core'});
  const p=S.progress;
  p.homeCount??=0;p.freezes??=0;p.pushups??=0;
  p.reps||(p.reps={legs:0,core:0,back:0,chest:0,biceps:0,shoulders:0});
  ['legs','core','back','chest','biceps','shoulders'].forEach(k=>p.reps[k]??=0);
  p.cardioMin??=0;p.maxWeight??=0;p.gemsEarned??=p.gems||0;
  p.earlyCount??=p.early?1:0;p.nightCount??=p.night?1:0;
  ['perfect','noPause','comeback','pdfDone','backupDone','remindOn'].forEach(k=>p[k]??=false);
  p.themes||(p.themes={dark:true,light:false});
  /* ступень отжиманий: новичок — самый лёгкий вариант */
  if(p.pushStep===undefined){
    p.pushStep=S.tests?.level==='adv'?3:S.tests?.level==='mid'?2:0;
    p.pushReps=0;
    if(!S.settings.pushNote){
      S.settings.pushNote=true;
      setTimeout(()=>toast('🤸 Отжимания смягчены: новичку — вариант «от скамьи» и меньше повторов. Ступень меняется кнопками в тренировке.','ok',6000),2100);
    }
  }
  p.pushReps??=0;
  const valid=new Set();
  ACHS.forEach(a=>{if(a.chain)a.tiers.forEach((_,i)=>valid.add(a.id+':'+i));else valid.add(a.id);});
  const legacy=Object.keys(S.achievements||{}).filter(k=>!valid.has(k));
  if(legacy.length&&!S.achMigrated){
    legacy.forEach(k=>delete S.achievements[k]);
    ACHS.forEach(a=>{
      if(a.chain){const val=a.metric(S);a.tiers.forEach((t,i)=>{if(val>=t.t)S.achievements[a.id+':'+i]=Date.now();});}
      else if(a.cond(S))S.achievements[a.id]=Date.now();
    });
    S.achMigrated=true;
    setTimeout(()=>toast('🪜 Ачивки обновлены: 35 наград, 20 из них — лестницы со ступенями','achv',5200),1500);
  }
  S.achMigrated??=true;
  let rebuilt=false;
  if(S.plan){
    const bad=S.plan.nodes.some(n=>n.ex.some(e=>e.id!=='push'&&!getEx(e.id)));
    if(!S.v||S.v<2||bad){
      const keep=S.plan.nodes.map(n=>({i:n.i,tpl:n.tpl,done:n.done}));
      genPlan(S.plan.season);
      keep.forEach(k=>{const n=buildNode(k.i,k.tpl);n.done=k.done;S.plan.nodes[k.i]=n;});
      rebuilt=true;
    }
    regenUpcoming();
    if(isBeginner()&&!S.settings.lwNote){
      S.settings.lwNote=true;
      setTimeout(()=>toast('🌱 Стартовые веса снижены для начального уровня — вход мягче, прогресс по твоему фидбеку','ok',5200),1800);
    }
  }
  S.v=2;save();
  if(rebuilt)setTimeout(()=>toast('🛠️ Программа обновлена: свои инструкции у упражнений, больше подходов, отдых 2 минуты','ok',5200),1300);
}
function repairPlanFromHistory(){
  if(!S?.plan)return;
  let changed=false;
  S.history.forEach(h=>{
    if(!h.home&&!h.replay&&h.nodeIdx>=0&&S.plan.nodes[h.nodeIdx]&&!S.plan.nodes[h.nodeIdx].done){
      S.plan.nodes[h.nodeIdx].done=true;changed=true;
    }
  });
  if(changed){save();setTimeout(()=>toast('🧭 Прогресс пути восстановлен по дневнику — сезон продолжается с твоего места','ok',5000),1600);}
}

/* ---------- levels / xp / gems ---------- */
const xpNeed=l=>50*l*(l-1);
function lvlFromXp(x){let l=1;while(x>=xpNeed(l+1))l++;return l;}
const lvlTitle=l=>LVL_TITLES[Math.min(l-1,LVL_TITLES.length-1)];
function gainXp(n){if(n<=0)return;const b=lvlFromXp(S.progress.xp);S.progress.xp+=n;const a=lvlFromXp(S.progress.xp);if(a>b){setTimeout(()=>{toast(`🎖️ Новый уровень ${a} — «${lvlTitle(a)}»!`,'achv');SND.lvl();CF.burst(innerWidth/2,innerHeight*.3,80);},600);}updateChrome();}
function addGems(n){if(!n||n<=0)return;S.progress.gems+=n;S.progress.gemsEarned=(S.progress.gemsEarned||0)+n;}

/* ---------- plan generation ---------- */
function lvlF(){return S.tests?.level==='adv'?1.25:S.tests?.level==='mid'?1:.45;}
function roundW(w,dual,min){
  const step=dual?2:2.5;
  const rounded=isBeginner()?Math.floor(w/step)*step:Math.round(w/step)*step;
  return Math.max(min??(dual?2:5),rounded);
}
function pushRepsFor(base){
  const pref=S.progress.pushReps;
  if(pref)return clamp(pref,3,25);
  return clamp(Math.round(base*(isBeginner()?.5:1)),3,20);
}
function buildEx(id){
  if(id==='push')id=pushId();
  const m=EX[id],g=GOALS[S.profile.goal],a=S.plan?.adapt||{w:1,rest:0,vol:1};
  if(m.kind==='t')return{id,dur:m.dur,sets:1,reps:0,weight:0,rest:30};
  const bw=S.profile.weight;
  const sf=S.profile.sex==='f'?(m.u?.6:(m.core?.85:.8)):1;
  let weight=0;
  if(!m.bw)weight=roundW((m.coef||0)*bw*lvlF()*sf*g.wf*a.w,m.dual,m.minW);
  let reps=g.reps+(m.rm||0);
  if(m.push!==undefined)reps=pushRepsFor(reps);
  let sets=Math.round(g.sets*a.vol);
  if(isBeginner())sets=Math.max(3,sets-1);
  sets=clamp(sets,3,6);
  const rest=S.settings.restOverride||clamp(g.rest+a.rest,30,240);
  return{id,sets,reps,weight,rest};
}
function exCost(e){const m=getEx(e.id);return e.sets*((m.kind==='t'?e.dur:e.reps*3*(m.per?2:1))+e.rest)+30;}
function buildNode(i,tplIdx){
  const tpl=TPL[S.profile.goal][tplIdx],g=GOALS[S.profile.goal],h=S.profile.hours;
  const warm=buildEx('warm'),cool=buildEx('cool');
  let budget=h*3600-warm.dur-cool.dur;
  let cardio=null;
  if(g.cardio&&h>=1){
    const min=h>=2?20:h>=1.5?15:12;
    cardio=buildEx(g.cardio==='hard'?'intervals':'jog');cardio.dur=min*60;budget-=cardio.dur;
  }
  const ex=[];
  for(const id of tpl.list){
    if(ex.length>=8)break;
    const e=buildEx(id),cost=exCost(e);
    if(ex.length>=2&&cost>budget)break;
    ex.push(e);budget-=cost;
  }
  const list=[warm,...ex];if(cardio)list.push(cardio);list.push(cool);
  const sec=list.reduce((a,e)=>a+exCost(e),0);
  const est=Math.round(sec/60);
  const kcal=Math.round((g.cardio?5.5:4.5)*S.profile.weight*est/60);
  return{i,tpl:tplIdx,t:tpl.t,f:tpl.f,tags:tpl.tags,ex:list,est,kcal,done:false};
}
function genPlan(season){
  const nodes=[];for(let i=0;i<12;i++)nodes.push(buildNode(i,i%TPL[S.profile.goal].length));
  const adapt=S.plan?.adapt||{w:1,rest:0,vol:1};
  S.plan={season:season||1,nodes,adapt,createdAt:Date.now()};
}
function regenUpcoming(){
  if(!S.plan)return;
  S.plan.nodes.forEach((n,idx)=>{
    if(n.done)return;
    if(SES&&!SES.homeNode&&idx===SES.nodeIdx)return;
    S.plan.nodes[idx]=buildNode(n.i,n.tpl);
  });
}
const curNode=()=>S.plan?S.plan.nodes.find(n=>!n.done):null;
const seasonDone=()=>S.plan&&S.plan.nodes.every(n=>n.done);

/* ---------- home plan ---------- */
function buildHomeNode(dur,focus){
  const F=HOME_FOCUS[focus],i=S.home.adapt.i,calm=focus==='mob';
  const sets=dur===5?1:2,rest=calm?10:25;
  const rot=hash(dateKey()+focus)%F.list.length;
  const list=F.list.slice(rot).concat(F.list.slice(0,rot));
  let budget=dur*60;const ex=[];
  for(let id of list){
    if(ex.length>=9)break;
    if(id==='push_floor')id=homePushId();
    const m=HOME_EX[id],e={id,sets:calm?1:sets,reps:0,weight:0,rest};
    if(m.kind==='t')e.dur=Math.round(m.dur*((calm&&dur===15)?1.4:1)*i);
    else{
      let base=m.reps;
      if(m.push!==undefined)base=base*(isBeginner()?.6:1);
      e.reps=Math.max(3,Math.round(base*i));
    }
    const cost=e.sets*((m.kind==='t'?e.dur:e.reps*3*(m.per?2:1))+e.rest)+8;
    if(ex.length>=3&&cost>budget)break;
    ex.push(e);budget-=cost;
  }
  const sec=ex.reduce((a,e)=>{const m=HOME_EX[e.id];return a+e.sets*((m.kind==='t'?e.dur:e.reps*3*(m.per?2:1))+e.rest)+8;},0);
  const est=Math.max(1,Math.round(sec/60));
  return{i:-1,t:`Дом · ${F.name} · ${dur} мин`,f:'Мини-сессия между тренировками',tags:[F.name],home:true,ex,est,kcal:Math.round(4*S.profile.weight*est/60),done:false};
}

/* ---------- labels ---------- */
function wLabel(e){const m=getEx(e.id);if(m.kind==='t')return isHomeEx(e.id)?e.dur+' с':'⏱ '+Math.round(e.dur/60)+' мин';if(m.bw||isHomeEx(e.id))return 'Вес тела';if(m.plate)return e.weight+' кг блин';if(m.dual)return e.weight+' кг ×2';return e.weight+' кг';}
function exFull(id){const m=getEx(id),eq=eqOf(m);return m.eq==='floor'?`${m.n} · свободная зона`:m.eq?`${m.n} · №${eq.num} ${eq.name}`:m.n;}
function exSub(id){const m=getEx(id);if(!m.eq)return 'Дом · без оборудования';if(m.eq==='floor')return 'Свободная зона · собственный вес';const eq=eqOf(m);return `№${eq.num} · ${eq.name} — ${eq.model}`;}
function exLoad(e){const m=getEx(e.id);return (m.bw||isHomeEx(e.id))?Math.round((m.load||.15)*S.profile.weight):e.weight;}

/* ---------- streak / challenges ---------- */
function checkStreakOnLoad(){
  const p=S.progress;if(!p.lastWorkout||p.streak===0)return;
  const diff=daysBetween(p.lastWorkout,dateKey());
  if(diff<=1)return;
  if(diff===2&&p.freezes>0){p.freezes--;p.lastWorkout=dateKey(new Date(Date.now()-864e5));save();setTimeout(()=>toast('❄️ Заморозка спасла твою серию! Осталось: '+p.freezes,'warn'),900);return;}
  p.streak=0;save();
  setTimeout(()=>toast('🥀 Серия сгорела… Но план, сезон и XP сохранены — путь продолжается! Даже 5 минут дома считаются.','warn',6000),900);
}
function bumpStreak(){
  const p=S.progress,today=dateKey(),last=p.lastWorkout;let grew=false;
  if(last===today){if(p.streak===0){p.streak=1;grew=true;}}
  else if(!last){p.streak=1;grew=true;}
  else{const d=daysBetween(last,today);
    if(d===1){p.streak++;grew=true;}
    else if(d===2&&p.freezes>0){p.freezes--;p.streak++;grew=true;setTimeout(()=>toast('❄️ Заморозка серии использована автоматически','warn'),1400);}
    else{p.streak=1;grew=true;}}
  p.lastWorkout=today;p.bestStreak=Math.max(p.bestStreak,p.streak);
  if(grew&&p.streak>1)setTimeout(()=>SND.streak(),300);
  return grew;
}
function ensureChallenges(){
  const dk=dateKey(),wk=weekKey();
  S.challenges=(S.challenges||[]).filter(c=>(c.type==='daily'?c.key===dk:c.key===wk));
  if(!S.challenges.some(c=>c.type==='daily')){const t=pick(CHAL_D,dk);S.challenges.push({...t,type:'daily',key:dk,id:'d'+dk,claimed:false});}
  if(S.challenges.filter(c=>c.type==='weekly').length<2){const i0=hash(wk)%CHAL_W.length;for(let k=0;k<CHAL_W.length&&S.challenges.filter(c=>c.type==='weekly').length<2;k++){const idx=(i0+k)%CHAL_W.length;if(!S.challenges.some(c=>c.type==='weekly'&&c.m===CHAL_W[idx].m))S.challenges.push({...CHAL_W[idx],type:'weekly',key:wk,id:'w'+wk+idx,claimed:false});}}
  save();
}
function chalProg(c){
  const hs=S.history.filter(h=>c.type==='daily'?h.day===c.key:h.week===c.key);
  const val={workouts:hs.length,xp:hs.reduce((a,h)=>a+h.xp,0),sets:hs.reduce((a,h)=>a+h.sets,0),volume:hs.reduce((a,h)=>a+h.vol,0),minutes:hs.reduce((a,h)=>a+h.min,0)}[c.m]||0;
  return Math.min(val,c.t);
}
function checkChalToasts(){S.challenges.forEach(c=>{if(!c.claimed&&!c.notified&&chalProg(c)>=c.t){c.notified=true;setTimeout(()=>toast(`${c.e} Челлендж выполнен! Забери награду в «Наградах»`,'ok'),1800);}});save();}

/* ---------- achievements ---------- */
const achKey=(a,i)=>a.chain?`${a.id}:${i}`:a.id;
function achEarned(a){
  if(!a.chain)return S.achievements[a.id]?1:0;
  let n=0;for(let i=0;i<a.tiers.length;i++)if(S.achievements[achKey(a,i)])n++;
  return n;
}
function achView(a){
  if(a.chain){
    const total=a.tiers.length,earned=achEarned(a),maxed=earned>=total;
    const idx=Math.min(earned,total-1),tier=a.tiers[idx],val=a.metric(S);
    return{chain:true,total,earned,idx,maxed,got:earned>0,e:tier.e,n:tier.n,d:tier.d,g:tier.g,x:tier.x,
      val,target:tier.t,unit:a.unit,fam:a.fam,pct:clamp(val/tier.t*100,0,100)};
  }
  const [cur,t]=a.prog(S),got=!!S.achievements[a.id];
  return{chain:false,total:1,earned:got?1:0,idx:0,maxed:got,got,e:a.e,n:a.n,d:a.d,g:a.g,x:a.x,
    val:cur,target:t,unit:'',fam:'Особая',pct:clamp(cur/t*100,0,100)};
}
const achGotCount=()=>ACHS.filter(a=>achEarned(a)>0).length;
function achTierStats(){
  let earned=0,total=0;
  ACHS.forEach(a=>{if(a.chain){total+=a.tiers.length;earned+=achEarned(a);}else{total+=1;earned+=S.achievements[a.id]?1:0;}});
  return{earned,total};
}
function recentAch(n=4){
  const out=[];
  ACHS.forEach(a=>{
    if(a.chain)a.tiers.forEach((t,i)=>{const ts=S.achievements[achKey(a,i)];if(ts)out.push({ts,e:t.e,n:t.n});});
    else{const ts=S.achievements[a.id];if(ts)out.push({ts,e:a.e,n:a.n});}
  });
  return out.sort((x,y)=>y.ts-x.ts).slice(0,n);
}
function checkAch(opts={}){
  const newly=[];let pass=0;
  while(pass++<4){
    let found=0;
    for(const a of ACHS){
      if(a.chain){
        const val=a.metric(S);
        for(let i=0;i<a.tiers.length;i++){
          const k=achKey(a,i);
          if(S.achievements[k])continue;
          if(val>=a.tiers[i].t){
            const t=a.tiers[i];S.achievements[k]=Date.now();addGems(t.g);gainXp(t.x);
            newly.push({a,tier:t,idx:i,total:a.tiers.length,max:i===a.tiers.length-1});found++;
          } else break;
        }
      }else if(!S.achievements[a.id]&&a.cond(S)){
        S.achievements[a.id]=Date.now();addGems(a.g);gainXp(a.x);
        newly.push({a,tier:a,idx:0,total:1,max:true});found++;
      }
    }
    if(!found)break;
  }
  if(newly.length){
    newly.forEach(n=>ACH_JUST.add(n.a.id));
    const g=newly.reduce((s,n)=>s+(n.tier.g||0),0),x=newly.reduce((s,n)=>s+(n.tier.x||0),0);
    if(opts.quiet||newly.length>3){
      setTimeout(()=>{toast(`🏅 Новых наград: ${newly.length}! ${g?'+'+g+'💎':''}${x?' +'+x+' XP':''}`,'achv',5200);SND.ach();CF.burst(innerWidth-80,120,60);},900);
    }else{
      newly.forEach((n,i)=>setTimeout(()=>{
        const label=n.a.chain?`Ступень ${n.idx+1}/${n.total} · `:'';
        toast(`${n.tier.e} ${label}«${n.tier.n}»! ${n.tier.g?'+'+n.tier.g+'💎':''}${n.tier.x?' +'+n.tier.x+' XP':''}${n.max&&n.a.chain?' 👑 цепочка закрыта':''}`,'achv',5200);
        SND.tier();CF.burst(innerWidth-80,120,45);
      },900+i*1300));
    }
  }
  save();return newly;
}
function openAch(id){
  const a=ACHS.find(x=>x.id===id);if(!a)return;
  const v=achView(a);SND.click();
  if(!a.chain){
    openModal(`<div class="center"><div style="font-size:56px">${a.e}</div>
      <h2 style="padding:0;margin-top:6px">${a.n}</h2>
      <p class="mut small" style="font-weight:700">${a.d}</p>
      <div class="row wrap mt16" style="justify-content:center">
        <span class="chip ${v.got?'lime':'blue'}">${v.got?'✓ Получено':'В процессе'}</span>
        <span class="chip amber">+${a.g}💎${a.x?' +'+a.x+' XP':''}</span></div>
      ${v.got?'':`<div class="bar mt16"><i style="width:${v.pct}%"></i></div><div class="small mut mt8" style="font-weight:800">${fmtN(v.val)} / ${fmtN(v.target)}</div>`}
      <div class="infobox mt16">Особая награда — выдаётся один раз за конкретное достижение.</div>
      <div class="mt16"><button class="btn btn-p btn-big" data-action="modal-close">Понятно ${I('check')}</button></div></div>`);
    return;
  }
  const rows=a.tiers.map((t,i)=>{
    const done=!!S.achievements[achKey(a,i)];
    const cur=i===v.idx&&!v.maxed;
    const val=a.metric(S);
    return `<div class="lrow ${done?'done':cur?'cur':'lock'}">
      <span class="le">${t.e}</span>
      <div class="ln"><b>${t.n}</b><small>${t.d}${cur?` · сейчас ${fmtN(Math.min(val,t.t))} / ${fmtN(t.t)} ${a.unit}`:''}</small></div>
      <div class="lr">${t.g?'+'+t.g+'💎':''}${t.x?'<br>+'+t.x+' XP':''}</div>
      <span class="lmark">${done?'✅':cur?'🎯':'🔒'}</span>
    </div>`;
  }).join('');
  openModal(`<h2>${v.e} ${a.fam}: лестница наград</h2>
    <div class="mut small" style="font-weight:800">Ступень ${Math.min(v.earned+(v.maxed?0:1),v.total)} из ${v.total} · получено ${v.earned}/${v.total}</div>
    <div class="bar ladderbar"><i style="width:${v.earned/v.total*100}%"></i></div>
    <div class="ladder">${rows}</div>
    <div class="infobox mt16">🪜 Взял ступень — на карточке сразу появляется следующая. Прогресс копится сам: ${fmtN(a.metric(S))} ${a.unit} уже за тобой.</div>
    <div class="mt16"><button class="btn btn-p btn-big" data-action="modal-close">Погнали дальше ${I('arrow')}</button></div>`);
}

/* ---------- toasts / modal ---------- */
function toast(msg,type='ok',ms=3600){
  const box=$('#toasts');if(box.children.length>3)box.firstChild.remove();
  const el=document.createElement('div');el.className='toast '+type;
  const ic={ok:'✅',warn:'⚠️',err:'⛔',achv:'🏅'}[type]||'💬';
  el.innerHTML=`<span class="ti">${ic}</span><span>${msg}</span>`;box.appendChild(el);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),380);},ms);
}
function openModal(html,{dismiss=true,onClose=null}={}){
  MODAL_DISMISS=dismiss;MODAL_ONCLOSE=onClose;
  $('#modalRoot').innerHTML=`<div class="scrim" data-action="scrim"><div class="modal" role="dialog" aria-modal="true">${dismiss?`<button class="mx" data-action="modal-close" aria-label="Закрыть">${I('x')}</button>`:''}${html}</div></div>`;
}
function closeModal(){
  if(!$('#modalRoot').innerHTML)return;
  $('#modalRoot').innerHTML='';const cb=MODAL_ONCLOSE;MODAL_ONCLOSE=null;if(cb)cb();
}
const modalOpen=()=>!!$('#modalRoot').innerHTML;

/* ---------- chrome ---------- */
const NAV=[
  {v:'home',n:'Путь',ic:'map',acc:'--acc-lime'},
  {v:'house',n:'Дом',ic:'house',acc:'--acc-green'},
  {v:'gym',n:'Зал',ic:'db',acc:'--acc-blue'},
  {v:'awards',n:'Награды',ic:'trophy',acc:'--acc-amber'},
  {v:'guide',n:'Гид',ic:'book',acc:'--acc-violet'},
  {v:'profile',n:'Профиль',ic:'user',acc:'--acc-pink'}
];
function updateChrome(){
  const app=$('#app');
  app.classList.toggle('focus',V==='session'||V==='results');
  app.classList.toggle('nochrome',!S?.plan);
  const theme=S?.settings.theme||document.documentElement.dataset.theme;
  const snd=S?.settings.sound!==false;
  const stats=S?`
    <span class="stat fire" title="Серия дней">${I('flame')}${S.progress.streak}</span>
    <span class="stat xp" title="Опыт">${I('bolt')}${fmtN(S.progress.xp)}</span>
    <span class="stat gem" title="Кристаллы">${I('gem')}${S.progress.gems}</span>`:'';
  $('#top').innerHTML=`
    <a class="logo" href="#" data-action="nav" data-view="home">${I('db')}<span class="lt">Gym<b>Quest</b></span></a>
    <span class="sp"></span>${stats}
    <button class="iconbtn" data-action="sound" title="Звук" aria-label="Звук">${I(snd?'snd':'mute')}</button>
    <button class="iconbtn" data-action="theme" title="Тема" aria-label="Тема">${I(theme==='dark'?'sun':'moon')}</button>`;
  $('#tabbar').innerHTML=NAV.map(n=>`<button class="tab ${V===n.v?'on':''}" style="--tab-acc:var(${n.acc})" data-action="nav" data-view="${n.v}">${I(n.ic)}<span>${n.n}</span></button>`).join('');
  $('#side').innerHTML=`
    <a class="logo" href="#" data-action="nav" data-view="home">${I('db')}Gym<b>Quest</b></a>
    ${NAV.map(n=>`<button class="snav ${V===n.v?'on':''}" style="--tab-acc:var(${n.acc})" data-action="nav" data-view="${n.v}">${I(n.ic)}${n.n}</button>`).join('')}
    <div class="sidefoot">${mascot('happy',44)}<span>${S?`Серия: <b style="color:var(--acc-orange)">${S.progress.streak} дн. 🔥</b><br>Ур. ${lvlFromXp(S.progress.xp)} · ${lvlTitle(lvlFromXp(S.progress.xp))}`:'Твой карманный тренер'}</span></div>`;
}
const FOOT=()=>`<footer class="foot">
  <div>GymQuest · сделано с 💪 и 🎧</div>
  <a href="https://vk.ru/archigpt" target="_blank" rel="noopener">${I('heart')} vk.ru/archigpt</a>
  <div class="tiny">Не является медицинской рекомендацией.</div>
</footer>`;

/* ---------- router ---------- */
function showView(v){
  if(V==='session'&&v!=='session')stopTick();
  if(TEST_TICK&&v!=='test'){clearInterval(TEST_TICK);TEST_TICK=null;TEST.plankRun=false;}
  V=v;updateChrome();
  const el=$('#view');el.scrollTop=0;scrollTo({top:0,behavior:'instant'});
  const R={home:vHome,house:vHouse,gym:vGym,awards:vAwards,guide:vGuide,profile:vProfile,onboarding:vOnboard,test:vTest,session:vSession,results:vResults};
  el.innerHTML=`<div class="vwrap">${(R[v]||vHome)()}</div>`;
  if(v==='home')requestAnimationFrame(()=>requestAnimationFrame(drawPath));
  if(v==='session')afterSessionRender();
  if(v==='results')afterResults();
  if(v==='onboarding')afterObRender();
  if(v==='awards')setTimeout(()=>ACH_JUST.clear(),1400);
}

/* ================= ONBOARDING ================= */
let OB={step:0,name:'',sex:'m',age:'',height:175,weight:75,goal:null,hours:1};
const OB_STEPS=6;
function vOnboard(){
  const s=OB.step;
  const dots=`<div class="obdots">${Array.from({length:OB_STEPS},(_,i)=>`<i class="${i===s?'on':i<s?'past':''}"></i>`).join('')}</div>`;
  let body='';
  if(s===0)body=`
    <div class="center">${mascot('happy',150,'big')}</div>
    <h1>Привет! Я Жимик 🏋️</h1>
    <p class="sub">Превращу твой зал в игру: план тренировок, таймеры, челленджи и 35 ачивок. Ответь на 4 вопроса — и начнём!</p>
    <div class="quote mt16"><div>${mascot('cool',54)}</div><div><div class="qn">Жимик говорит:</div><div class="qt">«${LAUNCH_QUOTE}»</div></div></div>
    <div class="obnav"><button class="btn btn-p btn-big" data-action="ob-next">Погнали! ${I('arrow')}</button></div>`;
  if(s===1)body=`
    <h1>Расскажи о себе</h1><p class="sub">Имя — чтобы Жимик знал, кого хвалить</p>
    <div class="field"><label>Имя (необязательно)</label><input class="inp" id="ob-name" placeholder="Например, Алекс" value="${esc(OB.name)}" maxlength="24"></div>
    <div class="field"><label>Пол</label><div class="seg">
      <button class="${OB.sex==='m'?'on':''}" data-action="ob-sex" data-v="m">👨 Мужской</button>
      <button class="${OB.sex==='f'?'on':''}" data-action="ob-sex" data-v="f">👩 Женский</button></div></div>
    <div class="field"><label>Возраст (необязательно)</label><input class="inp" id="ob-age" type="number" inputmode="numeric" min="10" max="90" placeholder="25" value="${OB.age}"></div>
    ${OB.age&&+OB.age<16?`<div class="warnbox">⚠️ До 16 лет занимайся под присмотром тренера или взрослых — веса будут щадящими.</div>`:''}
    <div class="obnav"><button class="btn btn-ghost" data-action="ob-prev">${I('back')}</button><button class="btn btn-p" data-action="ob-next">Дальше ${I('arrow')}</button></div>`;
  if(s===2)body=`
    <h1>Параметры тела</h1><p class="sub">От них зависят рабочие веса и калории</p>
    <div class="card mt16"><div class="bignum" id="ob-h-v">${OB.height} <small>см</small></div>
      <input type="range" id="ob-height" min="130" max="220" value="${OB.height}" style="--fill:${(OB.height-130)/90*100}%">
      <div class="row" style="justify-content:space-between"><span class="small mut">130</span><b>Рост</b><span class="small mut">220</span></div></div>
    <div class="card mt16"><div class="bignum" id="ob-w-v">${OB.weight} <small>кг</small></div>
      <input type="range" id="ob-weight" min="35" max="180" value="${OB.weight}" style="--fill:${(OB.weight-35)/145*100}%">
      <div class="row" style="justify-content:space-between"><span class="small mut">35</span><b>Вес</b><span class="small mut">180</span></div></div>
    <div class="center mt16"><span class="chip ${bmiCls()}" id="ob-bmi">${bmiTxt()}</span></div>
    <div class="obnav"><button class="btn btn-ghost" data-action="ob-prev">${I('back')}</button><button class="btn btn-p" data-action="ob-next">Дальше ${I('arrow')}</button></div>`;
  if(s===3)body=`
    <h1>Твоя цель</h1><p class="sub">Больше подходов, меньше повторов, отдых 2 минуты</p>
    <div class="goalgrid">${Object.entries(GOALS).map(([k,g])=>`
      <button class="goalcard ${OB.goal===k?'on':''}" style="--gc:${g.gc}" data-action="ob-goal" data-v="${k}">
        <span class="ge">${g.icon}</span><div class="gn">${g.name}</div><div class="gd">${g.desc}</div>
      </button>`).join('')}</div>
    <div class="obnav"><button class="btn btn-ghost" data-action="ob-prev">${I('back')}</button><button class="btn btn-p" data-action="ob-next" ${OB.goal?'':'disabled'}>Дальше ${I('arrow')}</button></div>`;
  if(s===4)body=`
    <h1>Время на тренировку</h1><p class="sub">Сколько часов готов заниматься за одно занятие?</p>
    <div class="hourgrid">${[0.5,1,1.5,2].map(h=>`
      <button class="${OB.hours===h?'on':''}" data-action="ob-hours" data-v="${h}">${h===0.5?'30 мин':h===1?'1 час':h===1.5?'1.5 ч':'2 ч'}<small>${h===0.5?'экспресс':h===1?'база':h===1.5?'полная':'максимум'}</small></button>`).join('')}</div>
    <div class="quote mt24"><div>${mascot('happy',50)}</div><div class="qt">Даже 30 минут — уже победа. Главное — регулярность!</div></div>
    <div class="obnav"><button class="btn btn-ghost" data-action="ob-prev">${I('back')}</button><button class="btn btn-p" data-action="ob-next">Дальше ${I('arrow')}</button></div>`;
  if(s===5){const g=GOALS[OB.goal];body=`
    <h1>Всё готово!</h1><p class="sub">Проверь данные — и соберём твой план</p>
    <div class="recap">
      <div class="rrow"><span>👤 Кто</span><b>${esc(OB.name||'Атлет')}${OB.age?', '+OB.age+' лет':''}</b></div>
      <div class="rrow"><span>📏 Тело</span><b>${OB.height} см · ${OB.weight} кг</b></div>
      <div class="rrow"><span>${g.icon} Цель</span><b>${g.name}</b></div>
      <div class="rrow"><span>⏱ Время</span><b>${OB.hours===0.5?'30 минут':OB.hours+' часа'} за тренировку</b></div>
      <div class="rrow"><span>😮‍💨 Отдых</span><b>2 минуты · ${g.sets} подходов × ${g.reps} повторов</b></div>
      <div class="rrow"><span>🤸 Отжимания</span><b>лёгкая ступень · 4–6 повторов</b></div>
    </div>
    <div class="infobox mt16">🛋️ Учтено: в зале нет скамьи для жима лёжа — жимы будут лёжа на полу, в тренажёре №7 и отжиманиями. Веса и отжимания для новичка — мягкие.</div>
    <div class="warnbox mt8">⚕️ Если есть травмы или хронические болезни — сначала врач. Приложение не заменяет консультацию специалиста.</div>
    <div class="obnav"><button class="btn btn-ghost" data-action="ob-prev">${I('back')}</button><button class="btn btn-p" data-action="ob-finish">Дальше: проверка формы ${I('arrow')}</button></div>`;}
  return `<div class="ob">${dots}${body}</div>${s===0?FOOT():''}`;
}
function bmi(){return OB.weight/Math.pow(OB.height/100,2);}
function bmiCls(){const b=bmi();return b<18.5?'blue':b<25?'lime':b<30?'amber':'hot';}
function bmiTxt(){const b=bmi();return `ИМТ ${b.toFixed(1)} · ${b<18.5?'недовес':b<25?'норма':b<30?'избыток':'ожирение'}`;}
function afterObRender(){
  ['ob-height','ob-weight'].forEach(id=>{const r=$('#'+id);if(r)r.style.setProperty('--fill',((r.value-r.min)/(r.max-r.min)*100)+'%');});
}
function obRead(){const n=$('#ob-name');if(n)OB.name=n.value.trim();const a=$('#ob-age');if(a)OB.age=a.value;}

/* ================= FITNESS TEST ================= */
let TEST={push:'',plank:'',pulse:'',plankRun:false,plankStart:0};
function testLevel(){
  const f=S?.profile.sex==='f';
  let pts=0,has=false;
  const p=+TEST.push,s=+TEST.plank,pu=+TEST.pulse;
  if(p>0){has=true;pts+=p>=(f?18:25)?2:p>=(f?8:12)?1:0;}
  if(s>0){has=true;pts+=s>=90?2:s>=45?1:0;}
  if(pu>0){has=true;pts+=pu<=60?2:pu<=75?1:0;}
  if(!has)return null;
  return pts>=5?'adv':pts>=3?'mid':'beginner';
}
function vTest(){
  const retest=!!S.plan;
  const lv=testLevel();
  return `<div class="ob">
    <div class="center">${mascot('strong',110)}</div>
    <h1>Проверь свою форму 🧪</h1>
    <p class="sub">3 простых теста дома или в зале — и план станет точнее. Всё добровольно: пропустишь — посчитаем тебя новичком (это безопасно).</p>
    <div class="card testcard"><div class="th"><span class="te">💪</span><div><h3>Отжимания — максимум за подход</h3><div class="small mut">Сила верха тела · можно с колен или от скамьи</div></div></div>
      <div class="how"><b>Как проверить:</b> разомнись 3–5 минут. Упор лёжа, тело — прямая линия. Опускайся до угла 90° в локтях, выжимайся без прогиба поясницы. Считай только чистые повторы до отказа. Тяжело — делай с колен или от скамьи и укажи это число: план подстроится.</div>
      <div class="testrow"><input class="inp" id="t-push" type="number" inputmode="numeric" min="0" max="200" placeholder="0" value="${TEST.push}"><span class="chip">повторов</span></div></div>
    <div class="card testcard"><div class="th"><span class="te">🧘</span><div><h3>Планка — максимум удержания</h3><div class="small mut">Выносливость кора</div></div></div>
      <div class="how"><b>Как проверить:</b> упор на локтях и носках, тело прямое, таз не провисает и не торчит. Засеки время до потери положения. Дыши ровно! Кнопка ниже — встроенный секундомер.</div>
      <div class="testrow"><input class="inp" id="t-plank" type="number" inputmode="numeric" min="0" max="900" placeholder="0" value="${TEST.plank}"><span class="chip">секунд</span>
      <button class="btn ${TEST.plankRun?'btn-d':'btn-b'} btn-sm" data-action="test-plank" id="t-plank-btn">${TEST.plankRun?'⏹ Стоп':'⏱ Старт'}</button></div></div>
    <div class="card testcard"><div class="th"><span class="te">❤️</span><div><h3>Пульс в покое</h3><div class="small mut">Работа сердца</div></div></div>
      <div class="how"><b>Как проверить:</b> утром, лёжа, сразу после сна (или после 5 минут спокойного сидения). Найди пульс на запястье большим пальцем, считай удары 60 секунд. Норма 60–80; у тренированных — ниже.</div>
      <div class="testrow"><input class="inp" id="t-pulse" type="number" inputmode="numeric" min="30" max="150" placeholder="70" value="${TEST.pulse}"><span class="chip">уд/мин</span></div></div>
    <div class="center mt16" id="t-badge">${lv?`<span class="lvlbadge ${lv==='adv'?'b2':lv==='mid'?'b1':'b0'}">Твой уровень: ${LEVEL_NAMES[lv]} ${lv==='adv'?'🚀':lv==='mid'?'💪':'🌱'}</span>`:`<span class="chip">Заполни хотя бы один тест — покажу уровень</span>`}</div>
    <div class="warnbox mt16">⚠️ Тестируйся без боли и головокружения. При проблемах с сердцем или давлением тесты — только после врача.</div>
    <div class="obnav">
      <button class="btn btn-ghost" data-action="test-skip">${retest?'Отмена':'Пропустить'}</button>
      <button class="btn btn-p" data-action="test-done">${retest?'Обновить уровень':'Собрать план!'} ${I('bolt')}</button>
    </div></div>`;
}
function testRead(){['push','plank','pulse'].forEach(k=>{const el=$('#t-'+k);if(el&&(k!=='plank'||!TEST.plankRun))TEST[k]=el.value;});}
function testBadgeRefresh(){const b=$('#t-badge');if(!b)return;const lv=testLevel();b.innerHTML=lv?`<span class="lvlbadge ${lv==='adv'?'b2':lv==='mid'?'b1':'b0'}">Твой уровень: ${LEVEL_NAMES[lv]} ${lv==='adv'?'🚀':lv==='mid'?'💪':'🌱'}</span>`:`<span class="chip">Заполни хотя бы один тест — покажу уровень</span>`;}
/* ступень отжиманий из результата теста */
function pushStepFromTest(push,level){
  const f=S?.profile?.sex==='f',n=+push||0;
  if(!n)return level==='adv'?3:level==='mid'?2:0;
  if(n>=(f?18:25))return 3;
  if(n>=(f?10:15))return 2;
  if(n>=(f?5:8))return 1;
  return 0;
}

/* ================= HOME / PATH ================= */
function vHome(){
  const p=S.progress,l=lvlFromXp(p.xp),cur=curNode(),sd=seasonDone();
  const need=xpNeed(l+1)-xpNeed(l),into=p.xp-xpNeed(l);
  const daily=S.challenges.find(c=>c.type==='daily');
  const got=achGotCount(),ts=achTierStats();
  const doneCount=S.plan.nodes.filter(n=>n.done).length;
  const heroAcc=cur?['--lime','--orange','--blue','--violet'][cur.i%4]:'--amber';
  return `
    ${QUOTE_HIDDEN?'':`<div class="quote"><div>${mascot(p.streak>=3?'fire':'happy',62)}</div><div style="flex:1"><div class="qn">Жимик · настрой на сегодня</div><div class="qt">«${LAUNCH_QUOTE}»</div></div><button class="qx" data-action="quote-x" aria-label="Скрыть">${I('x')}</button></div>`}
    <div class="card lvlcard">
      <div class="lvlnum">${l}</div>
      <div style="flex:1;min-width:0"><div class="row" style="justify-content:space-between"><b>${lvlTitle(l)}</b><span class="small mut">${fmtN(into)} / ${fmtN(need)} XP</span></div>
      <div class="bar"><i style="width:${clamp(into/need*100,2,100)}%"></i></div></div>
    </div>
    ${sd?`
    <div class="hero" style="--hero-acc:var(--amber);--hero-acc-t:var(--acc-amber)">
      <div class="hk">Сезон ${S.plan.season} завершён</div><h2>🏆 Ты прошёл весь путь!</h2>
      <p class="mut small">12 тренировок позади. Новый сезон — новые веса (+5%) и новая слава.</p>
      <div class="mt16"><button class="btn btn-a btn-big" data-action="season-new">${I('crown')} Открыть сезон ${S.plan.season+1}</button></div>
    </div>`:cur?`
    <div class="hero" style="--hero-acc:var(${heroAcc});--hero-acc-t:var(${heroAcc.replace('--','--acc-')})">
      <div class="hk">Тренировка ${cur.i+1} из 12 · Сезон ${S.plan.season} · пройдено ${doneCount}</div>
      <h2>${cur.t}</h2><div class="mut" style="font-weight:700">${cur.f}</div>
      <div class="hmeta"><span class="chip">⏱ ~${cur.est} мин</span><span class="chip">🏋️ ${cur.ex.length} блоков</span><span class="chip blue">😮‍💨 отдых ${S.settings.restOverride||120} с</span><span class="chip hot">🔥 ~${cur.kcal} ккал</span><span class="chip lime">🤸 ${PUSH_SHORT[pushStep()]}</span></div>
      <button class="btn btn-p btn-big" data-action="node" data-i="${cur.i}">${I('play')} Начать тренировку</button>
    </div>`:''}
    ${daily&&!daily.claimed?`
    <div class="chal mt16"><span class="ce">${daily.e}</span><div class="cbody"><div class="row" style="justify-content:space-between"><span class="cn">Челлендж дня</span><span class="chip amber">+${daily.g}💎</span></div>
      <div class="small mut" style="font-weight:700">${daily.n}</div><div class="bar orange"><i style="width:${chalProg(daily)/daily.t*100}%"></i></div>
      <div class="cp"><span>${fmtN(chalProg(daily))} / ${fmtN(daily.t)}</span>${chalProg(daily)>=daily.t?`<a href="#" data-action="nav" data-view="awards" style="font-weight:900">Забрать →</a>`:'<span>до полуночи</span>'}</div></div></div>`:''}
    <h2 class="sect">${I('map')} Путь чемпиона · Сезон ${S.plan.season}</h2>
    <div class="pathwrap" id="path">
      <svg class="trail" id="trail"></svg>
      ${S.plan.nodes.map((n,i)=>{
        const st=n.done?'done':(cur&&cur.i===n.i?'cur':'lock');
        const fin=i===11?'fin':'';
        return `<div class="pnode ${st} ${fin}" data-i="${i}">
          ${st==='cur'?'<span class="pstart">СТАРТ</span>':''}
          <button class="pbtn" data-action="node" data-i="${i}" aria-label="Тренировка ${i+1}">
            ${n.done?I('check'):st==='cur'?I('db'):i===11?I('crown'):I('lock')}
          </button>
          <span class="pcap">${i+1}. ${n.f}</span>
        </div>`;}).join('')}
    </div>
    <h2 class="sect">${I('trophy')} Награды <span class="chip amber">${got}/${ACHS.length}</span><span class="chip violet">ступеней ${ts.earned}/${ts.total}</span></h2>
    <div class="row wrap">${recentAch(4).map(a=>`<span class="chip amber">${a.e} ${a.n}</span>`).join('')||'<span class="small mut">Первая ачивка ждёт за первой тренировкой 😉</span>'}
      <button class="btn btn-ghost btn-sm" data-action="nav" data-view="awards">Все награды ${I('arrow')}</button></div>
    ${FOOT()}`;
}
function drawPath(){
  const wrap=$('#path'),svg=$('#trail');if(!wrap||!svg)return;
  const W=wrap.clientWidth,H=wrap.scrollHeight;
  const amp=Math.min(W*.24,110);
  const nodes=$$('#path .pnode');
  const pts=[];
  nodes.forEach((n,i)=>{const off=Math.round(Math.sin(i*.95)*amp);n.style.setProperty('--off',off+'px');});
  requestAnimationFrame(()=>{
    nodes.forEach(n=>{const b=n.querySelector('.pbtn');const r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();pts.push([r.left-wr.left+r.width/2,r.top-wr.top+r.height/2]);});
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
    const path=pts.map((p,i)=>i===0?`M${p[0]} ${p[1]}`:`C${pts[i-1][0]} ${(pts[i-1][1]+p[1])/2}, ${p[0]} ${(pts[i-1][1]+p[1])/2}, ${p[0]} ${p[1]}`).join(' ');
    const doneCount=S.plan.nodes.filter(n=>n.done).length;
    const progPts=pts.slice(0,Math.max(1,Math.min(doneCount+1,pts.length)));
    const progPath=progPts.map((p,i)=>i===0?`M${p[0]} ${p[1]}`:`C${progPts[i-1][0]} ${(progPts[i-1][1]+p[1])/2}, ${p[0]} ${(progPts[i-1][1]+p[1])/2}, ${p[0]} ${p[1]}`).join(' ');
    svg.innerHTML=`<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lime)"/><stop offset="1" stop-color="var(--amber)"/></linearGradient></defs>
      <path d="${path}" fill="none" stroke="var(--line)" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
      ${doneCount?`<path d="${progPath}" fill="none" stroke="url(#pg)" stroke-width="5" stroke-linecap="round" opacity=".9"/>`:''}`;
  });
}

/* ================= HOUSE ================= */
function vHouse(){
  const h=S.home,node=buildHomeNode(h.dur,h.focus);
  const todayHome=S.history.filter(x=>x.home&&x.day===dateKey()).length;
  return `<h1 style="font-size:24px">Домашний режим 🏠</h1>
    <p class="mut small" style="font-weight:700;margin-bottom:10px">Мини-сессии 5–15 минут между походами в зал. Без оборудования. Засчитываются в серию 🔥 и в лестницу домашних ачивок.</p>
    <div class="row wrap"><span class="chip hot">🔥 Серия: ${S.progress.streak}</span><span class="chip lime">🏠 Сегодня: ${todayHome}</span><span class="chip blue">Всего дома: ${S.progress.homeCount}</span><span class="chip amber">🤸 ${pushStep()<=1?'с колен':'от пола'}</span></div>
    <h2 class="sect">${I('timer')} Длительность</h2>
    <div class="hourgrid durgrid">${[5,10,15].map(d=>`<button class="${h.dur===d?'on':''}" data-action="house-dur" data-v="${d}">${d} мин<small>${d===5?'минимум':d===10?'золотая середина':'полный комплекс'}</small></button>`).join('')}</div>
    <h2 class="sect">🎯 Фокус</h2>
    <div class="housegrid">${Object.entries(HOME_FOCUS).map(([k,f])=>`
      <button class="goalcard ${h.focus===k?'on':''}" style="--gc:${f.gc}" data-action="house-focus" data-v="${k}">
        <span class="ge">${f.e}</span><div class="gn">${f.name}</div><div class="gd">${f.desc}</div>
      </button>`).join('')}</div>
    <h2 class="sect">📋 План сессии · ~${node.est} мин · ~${node.kcal} ккал</h2>
    ${node.ex.map((e,i)=>{const m=HOME_EX[e.id];return `
      <div class="previewrow"><span class="pi">${i+1}</span>
        <div class="pn"><b>${m.n}</b><small>${m.m.join(' · ')}</small></div>
        <div class="pw">${m.kind==='t'?e.dur+' с':e.sets+'×'+e.reps+(m.per?' /стор.':'')}<small>${m.kind==='t'?'удержание':'отдых '+e.rest+' с'}</small></div>
      </div>`;}).join('')}
    <button class="btn btn-p btn-big mt16" data-action="house-start">${I('play')} Начать дома · ${h.dur} мин</button>
    <div class="infobox mt16">🤸 Отжимания дома тоже по твоей ступени: сейчас «${pushStep()<=1?'с колен':'от пола'}». Изменить можно в профиле или прямо в тренировке.</div>
    ${FOOT()}`;
}

/* ================= GYM CATALOG ================= */
const MUSCLES=['Все','Кардио','Спина','Грудь','Ноги','Пресс','Бицепс','Плечи','Поясница'];
function eqMatch(e){
  const q=GYM_Q.toLowerCase();
  const okQ=!q||(e.name+' '+e.model+' '+e.exercises.join(' ')).toLowerCase().includes(q);
  const okF=GYM_F==='Все'||e.muscles.join(' ').toLowerCase().includes(GYM_F.toLowerCase())||(GYM_F==='Ноги'&&e.muscles.join(' ').includes('Ягодицы'));
  return okQ&&okF;
}
function gymGrid(){
  const list=EQ.filter(eqMatch);
  if(!list.length)return `<div class="center mut mt24" style="font-weight:700">${mascot('sad',90)}<p>Ничего не нашлось… Попробуй другой запрос</p></div>`;
  return `<div class="eqgrid">${list.map(e=>`
    <button class="eqcard" style="--ec:var(${e.acc})" data-action="equip" data-id="${e.id}">
      <span class="enum">№${e.num}</span><div class="eart">${eqArt(e.icon)}</div>
      <h3>${e.name}</h3><div class="emodel">${e.model}</div>
      <div class="etags">${e.muscles.map(m=>`<span class="chip">${m}</span>`).join('')}<span class="chip lime">${e.exercises.length} упр.</span></div>
    </button>`).join('')}</div>`;
}
function pushCards(){
  return PUSH_IDS.map((id,i)=>{
    const m=EX[id],cur=i===pushStep();
    return `<button class="eqcard" style="--ec:var(${cur?'--lime':'--green'});${cur?'border-color:var(--lime);box-shadow:0 0 0 3px color-mix(in srgb,var(--lime) 22%, transparent)':''}" data-action="exinfo" data-id="${id}">
      <span class="enum">${cur?'твоя ступень':'ступень '+(i+1)}</span>
      <div class="eart">${eqArt(i>=2?'push':'pushup')}</div>
      <h3>${m.n}</h3><div class="emodel">${PUSH_LEVEL[i]} · ~${Math.round(m.load*100)}% массы тела</div>
      <div class="etags">${m.m.map(x=>`<span class="chip">${x}</span>`).join('')}</div>
    </button>`;
  }).join('');
}
function vGym(){
  return `<h1 style="font-size:24px">Твой зал 🏟️</h1>
    <p class="mut small" style="font-weight:700;margin-bottom:10px">Все 10 тренажёров из твоего зала. Нажми на карточку — откроется полная инструкция.</p>
    <div class="callout">🛋️ В зале нет скамьи для жима лёжа — жимы выполняются лёжа на полу (floor press), в тренажёре №7 и отжиманиями. У каждого упражнения своя техника.</div>
    <div class="searchrow"><div class="searchbox">${I('search')}<input class="inp" id="gym-q" placeholder="Поиск: жим, спина, Смита…" value="${esc(GYM_Q)}"></div></div>
    <div class="filters">${MUSCLES.map(m=>`<button class="fchip ${GYM_F===m?'on':''}" data-action="gym-filter" data-v="${m}">${m}</button>`).join('')}</div>
    <div id="gymgrid">${gymGrid()}</div>
    <h2 class="sect">🤸 Лестница отжиманий <span class="chip lime">сейчас: ${PUSH_SHORT[pushStep()]}</span></h2>
    <div class="callout">Четыре ступени от лёгкой к сложной. Приложение ставит твою автоматически, но переключить можно в любой момент — в тренировке или в профиле.</div>
    <div class="eqgrid">${pushCards()}</div>
    <h2 class="sect">${I('info')} Сводная таблица</h2>
    <div class="tablewrap"><table class="sum"><thead><tr><th>№</th><th>Тренажёр / инвентарь</th><th>Основные мышцы</th></tr></thead>
    <tbody>${EQ.map(e=>`<tr><td>${e.num}</td><td>${e.name} · ${e.model}</td><td>${e.muscles.join(', ')}</td></tr>`).join('')}</tbody></table></div>
    ${FOOT()}`;
}
function withSesPause(fn){
  const inSes=V==='session'&&SES&&!SES.paused&&SES.phase!=='feedback';
  if(inSes)pauseSession(true);
  fn(inSes);
}
function openEquip(id){
  const e=eqById(id);if(!e||!e.icon)return;
  SND.click();
  withSesPause(inSes=>{
    openModal(`<div class="eqmodal" style="--ec:var(${e.acc||'--lime'})">
      <div class="eart">${eqArt(e.icon)}</div>
      <h2>№${e.num} · ${e.name}</h2><div class="small" style="color:var(${(e.acc||'--lime').replace('--','--acc-')});font-weight:900;margin-bottom:10px">${e.model}</div>
      <div class="row wrap">${e.muscles.map(m=>`<span class="chip lime">${m}</span>`).join('')}</div>
      <h3 style="font-size:15px;margin-top:16px">Упражнения</h3>
      <div class="exlist">${e.exercises.map(x=>`<span class="chip">${x}</span>`).join('')}</div>
      <h3 style="font-size:15px;margin-top:14px">Инструкция к тренажёру</h3>
      <ol class="mt8">${e.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
      ${e.warn?`<div class="warnbox">⚠️ ${e.warn}</div>`:''}
      ${e.note?`<div class="infobox">🛋️ ${e.note}</div>`:''}
      <div class="mt16"><button class="btn btn-p btn-big" data-action="modal-close">Понятно ${I('check')}</button></div>
    </div>`,{onClose:inSes?()=>resumeSession():null});
  });
}
function openExInfo(id){
  const m=getEx(id);if(!m)return;
  const eq=eqOf(m);
  SND.click();
  withSesPause(inSes=>{
    const push=m.push!==undefined&&!isHomeEx(id);
    openModal(`<h2>${m.n}</h2>
      <div class="small mut" style="font-weight:800;margin-bottom:10px">${exSub(id)}</div>
      <div class="row wrap" style="margin-bottom:10px">${m.m.map(x=>`<span class="chip lime">${x}</span>`).join('')}
        ${push?`<span class="chip amber">ступень ${m.push+1}/4 · ${PUSH_LEVEL[m.push]}</span><span class="chip blue">~${Math.round(m.load*100)}% массы тела</span>`:''}</div>
      <p style="font-weight:800;color:var(--acc-lime);margin-bottom:10px">${m.cue||''}</p>
      <ol style="padding-left:22px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;line-height:1.55">${(m.steps||eq.steps||[]).map(s=>`<li>${s}</li>`).join('')}</ol>
      <div class="warnbox">⚠️ ${m.eq&&eqById(m.eq)?.warn?eqById(m.eq).warn:(m.eq?FLOOR_EQ.warn:HOME_EQ.warn)}</div>
      ${push?`<div class="mt16"><button class="btn ${m.push===pushStep()?'btn-ghost':'btn-p'} btn-big" data-action="push-set" data-v="${m.push}">${m.push===pushStep()?'✓ Это моя ступень':'Сделать моей ступенью'}</button></div>`:''}
      <div class="mt8"><button class="btn btn-ghost btn-big" data-action="modal-close">Закрыть</button></div>`,
      {onClose:inSes?()=>resumeSession():null});
  });
}

/* ================= AWARDS ================= */
const ACH_FILTERS=[['all','Все'],['chain','🪜 Лестницы'],['single','⭐ Особые'],['got','✅ Полученные'],['todo','🎯 В процессе']];
function achList(){
  return ACHS.filter(a=>{
    const v=achView(a);
    if(ACH_F==='chain')return a.chain;
    if(ACH_F==='single')return !a.chain;
    if(ACH_F==='got')return v.got;
    if(ACH_F==='todo')return !v.maxed;
    return true;
  });
}
function achGrid(){
  const list=achList();
  if(!list.length)return `<div class="achempty">${mascot('sad',80)}<p class="mt8">Здесь пока пусто — выбери другой фильтр</p></div>`;
  return list.map(a=>{
    const v=achView(a),just=ACH_JUST.has(a.id);
    const dots=a.chain?`<div class="tierdots">${a.tiers.map((_,i)=>`<i class="${i<v.earned?'on':(i===v.idx&&!v.maxed?'cur':'')}"></i>`).join('')}</div>`:'';
    return `<button class="ach ${v.got?'got':''} ${v.maxed?'max':''} ${just?'levelup':''}" data-action="ach-open" data-id="${a.id}">
      ${a.chain?`<span class="fambadge">${v.fam}</span><span class="tierbadge">${v.earned}/${v.total}</span>`:`<span class="fambadge">особая</span>`}
      <div class="ae">${v.e}</div>
      <div class="an">${v.n}</div>
      <div class="ad">${v.d}</div>
      ${dots}
      <div class="bar"><i style="width:${v.pct}%"></i></div>
      <div class="ap">${v.maxed?'👑 Максимум':`${fmtN(Math.min(v.val,v.target))} / ${fmtN(v.target)}${v.unit?' '+v.unit:''}`}</div>
      <div class="achrew">${v.maxed?'цепочка закрыта':`${v.g?'+'+v.g+'💎':''}${v.x?' +'+v.x+' XP':''}`}</div>
    </button>`;
  }).join('');
}
function vAwards(){
  const p=S.progress,l=lvlFromXp(p.xp),got=achGotCount(),ts=achTierStats();
  const chains=ACHS.filter(a=>a.chain).length;
  return `<h1 style="font-size:24px">Награды 🏆</h1>
    <div class="card lvlcard mt16"><div class="lvlnum">${l}</div>
      <div style="flex:1"><div class="row" style="justify-content:space-between"><b>${lvlTitle(l)}</b><span class="small mut">${fmtN(p.xp)} XP всего</span></div>
      <div class="bar"><i style="width:${clamp((p.xp-xpNeed(l))/(xpNeed(l+1)-xpNeed(l))*100,2,100)}%"></i></div></div></div>
    <div class="grid2 mt16">
      <div class="card center"><div class="disp" style="font-size:30px;color:var(--acc-orange)">🔥 ${p.streak}</div><div class="small mut" style="font-weight:800">Текущая серия</div><div class="chip mt8">Рекорд: ${p.bestStreak} дн.</div></div>
      <div class="card center"><div class="disp" style="font-size:30px;color:var(--acc-blue)">💎 ${p.gems}</div><div class="small mut" style="font-weight:800">Кристаллы</div><div class="chip blue mt8">❄️ Заморозок: ${p.freezes}</div></div>
    </div>
    <div class="card shopcard mt16"><span class="se">❄️</span>
      <div style="flex:1"><b>Заморозка серии</b><div class="small mut" style="font-weight:700">Спасёт стрик, если пропустишь один день. Автоматическая. Максимум 2. Серия ≠ прогресс: план не сбрасывается.</div></div>
      <button class="btn btn-b btn-sm" data-action="freeze-buy" ${p.gems<50||p.freezes>=2?'disabled':''}>50 💎</button></div>
    <h2 class="sect">${I('bolt')} Челленджи</h2>
    ${S.challenges.map(c=>{const pr=chalProg(c),done=pr>=c.t;return `
      <div class="chal"><span class="ce">${c.e}</span><div class="cbody">
        <div class="row" style="justify-content:space-between"><span class="cn">${c.n}</span><span class="chip ${c.type==='daily'?'amber':'violet'}">${c.type==='daily'?'День':'Неделя'}</span></div>
        <div class="bar ${c.type==='daily'?'orange':'blue'}"><i style="width:${pr/c.t*100}%"></i></div>
        <div class="cp"><span>${fmtN(pr)} / ${fmtN(c.t)}</span><span>+${c.g}💎${c.x?' +'+c.x+' XP':''}</span></div></div>
        ${c.claimed?`<span class="chip lime">✓</span>`:done?`<button class="btn btn-a btn-sm" data-action="chal-claim" data-id="${c.id}">Забрать</button>`:''}
      </div>`;}).join('')}
    <h2 class="sect">${I('trophy')} Ачивки <span class="chip amber">${got}/${ACHS.length}</span><span class="chip violet">🪜 ${chains} лестниц</span><span class="chip blue">ступеней ${ts.earned}/${ts.total}</span></h2>
    <div class="callout">🪜 Прогрессивная награда не исчезает: взял ступень «10 домашних» — на её месте сразу появляется «15 домашних», потом 30 и 60. Нажми на карточку, чтобы увидеть всю лестницу.</div>
    <div class="filters">${ACH_FILTERS.map(([k,n])=>`<button class="fchip ${ACH_F===k?'on':''}" data-action="ach-filter" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="achgrid" id="achgrid">${achGrid()}</div>
    ${FOOT()}`;
}

/* ================= GUIDE ================= */
function vGuide(){
  return `<h1 style="font-size:24px">Гид атлета 📖</h1>
    <p class="mut small" style="font-weight:700">Общие рекомендации, которые делают тренировки безопасными и эффективными.</p>
    <div class="mt16">${RECS.map((r,i)=>`
      <div class="acc" id="rec-${i}"><button data-action="rec" data-i="${i}"><span style="font-size:20px">${r.e}</span><span style="flex:1;text-align:left">${r.t}</span>${I('chev','chev')}</button>
      <div class="abody"><div class="ain">${r.d}</div></div></div>`).join('')}</div>
    <div class="warnbox mt24">⚕️ GymQuest — тренировочный помощник, а не врач. При боли, травмах и хронических заболеваниях обращайся к специалисту.</div>
    ${FOOT()}`;
}

/* ================= PROFILE ================= */
function spark(){
  const w=S.weightLog;if(w.length<2)return '<div class="small mut mt8" style="font-weight:700">Измени вес в профиле ещё раз — и появится график 📈</div>';
  const pts=w.slice(-14),min=Math.min(...pts.map(p=>p.kg))-1,max=Math.max(...pts.map(p=>p.kg))+1;
  const X=i=>10+i*(280/Math.max(1,pts.length-1)),Y=v=>46-(v-min)/(max-min)*36;
  const str=pts.map((p,i)=>`${X(i)},${Y(p.kg)}`).join(' ');
  const last=pts[pts.length-1],first=pts[0],d=last.kg-first.kg;
  return `<svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none"><polyline points="${str}"/><circle cx="${X(pts.length-1)}" cy="${Y(last.kg)}" r="4"/></svg>
    <div class="row" style="justify-content:space-between"><span class="small mut" style="font-weight:800">${first.kg} кг → ${last.kg} кг</span><span class="chip ${d<=0?'lime':'amber'}">${d>0?'+':''}${d.toFixed(1)} кг</span></div>`;
}
function remStatus(){
  if(!('Notification' in window))return 'Уведомления не поддерживаются этим браузером — напоминания будут всплывать внутри приложения.';
  if(Notification.permission==='denied')return 'Разрешение отклонено — включи уведомления для этого сайта в настройках браузера.';
  if(location.protocol==='file:')return 'PWA и системные уведомления работают через localhost или хостинг (https). Сейчас напоминания показываются внутри приложения.';
  if(Notification.permission==='granted')return 'Разрешение получено ✓ Напоминания приходят, пока приложение открыто или установлено как PWA.';
  return 'Нажми «Вкл» — браузер спросит разрешение на уведомления.';
}
function pushCard(){
  const st=pushStep(),m=EX[PUSH_IDS[st]];
  const reps=S.progress.pushReps||pushRepsFor(GOALS[S.profile.goal].reps+(m.rm||0));
  return `<h2 class="sect">🤸 Отжимания · твоя ступень</h2>
    <div class="card">
      <div class="filters" style="margin-bottom:6px">${PUSH_IDS.map((id,i)=>`<button class="fchip ${i===st?'on':''}" data-action="push-set" data-v="${i}">${PUSH_SHORT[i]} · ${PUSH_LEVEL[i]}</button>`).join('')}</div>
      <div class="tierdots" style="justify-content:flex-start;margin:2px 0 10px">${PUSH_IDS.map((_,i)=>`<i class="${i<st?'on':i===st?'cur':''}"></i>`).join('')}</div>
      <div class="row wrap" style="justify-content:space-between">
        <div><b>${m.n}</b><div class="small mut" style="font-weight:700">≈${Math.round(m.load*100)}% массы тела на руки · ${exSub(m.eq==='floor'?'pushup0':PUSH_IDS[st])}</div></div>
        <div class="wtstepper" style="margin:0"><button class="iconbtn" data-action="push-rep" data-v="-1" aria-label="Меньше повторов">${I('minus')}</button><span class="wv">🔁 ${reps}</span><button class="iconbtn" data-action="push-rep" data-v="1" aria-label="Больше повторов">${I('plus')}</button></div>
      </div>
      <div class="infobox mt8">Ступень и повторы применятся ко всем будущим тренировкам — и в зале, и дома. Внутри тренировки их тоже можно менять на лету.</div>
      <div class="row wrap mt8"><button class="btn btn-ghost btn-sm" data-action="exinfo" data-id="${PUSH_IDS[st]}">${I('info')} Техника варианта</button>
      <button class="btn btn-ghost btn-sm" data-action="push-auto">🎯 Подобрать по уровню</button></div>
    </div>`;
}
function vProfile(){
  const p=S.profile,pr=S.progress,r=S.settings.reminders,ts=achTierStats();
  return `<h1 style="font-size:24px">Профиль</h1>
    <div class="card profhead mt16"><div class="avatar">${p.sex==='f'?'👩‍🎤':'🧑‍🎤'}</div>
      <div style="flex:1;min-width:0"><b style="font-size:19px">${esc(p.name||'Атлет')}</b>
      <div class="small mut" style="font-weight:800">Ур. ${lvlFromXp(pr.xp)} · ${lvlTitle(lvlFromXp(pr.xp))} · ${S.tests?LEVEL_NAMES[S.tests.level]+' уровень':'уровень: новичок'}</div>
      <div class="row wrap mt8"><span class="chip hot">🔥 ${pr.streak} дн.</span><span class="chip amber">⚡ ${fmtN(pr.xp)} XP</span><span class="chip blue">💎 ${pr.gems}</span><span class="chip lime">🏠 ${pr.homeCount}</span><span class="chip violet">🏅 ${achGotCount()}/${ACHS.length}</span></div></div></div>
    <div class="statgrid">
      <div class="pstat"><div class="pv">${pr.workouts}</div><div class="pk">Тренировок</div></div>
      <div class="pstat"><div class="pv">${fmtN(pr.minutes)}</div><div class="pk">Минут занятий</div></div>
      <div class="pstat"><div class="pv">${fmtN(pr.volume)}</div><div class="pk">кг поднято</div></div>
      <div class="pstat"><div class="pv">${ts.earned}</div><div class="pk">Ступеней наград</div></div>
    </div>
    ${pushCard()}
    <h2 class="sect">${I('bell')} Умные напоминания</h2>
    <div class="card">
      <div class="remrow"><div><b>Push-уведомления</b><div class="small mut" style="font-weight:700">«Серия под угрозой!» и напоминание в твоё время</div></div>
        <button class="tgl ${r.on?'on':''}" data-action="rem-toggle">${r.on?'Вкл ✓':'Выкл'}</button></div>
      <div class="remrow"><div><b>Обычное время тренировки</b><div class="small mut" style="font-weight:700">${r.auto?'Авто по истории: '+REM.usual():'Задано вручную'}</div></div>
        <div class="row"><input type="time" class="inp" id="rem-time" style="width:112px" value="${REM.usual()}"><button class="tgl ${r.auto?'on':''}" data-action="rem-auto">Авто</button></div></div>
      <div class="remrow"><div><b>Страж серии</b><div class="small mut" style="font-weight:700">Вечером (после 20:30), если серия ещё не спасена</div></div>
        <button class="tgl ${r.guard?'on':''}" data-action="rem-guard">${r.guard?'Вкл ✓':'Выкл'}</button></div>
      <div class="row wrap mt8">
        <button class="btn btn-ghost btn-sm" data-action="rem-test">🔔 Тест</button>
        <button class="btn btn-b btn-sm" data-action="pf-install" id="pf-install" style="${DEFERRED_INSTALL?'':'display:none'}">${I('phone')} Установить приложение</button>
      </div>
      <div class="small mut mt8" style="font-weight:700">${remStatus()}</div>
    </div>
    <h2 class="sect">${I('pdf')} Печать и PDF</h2>
    <div class="card">
      <p class="small mut" style="font-weight:700">Печатная версия плана и дневника — взять в зал, где нет телефона, или показать тренеру. В диалоге печати выбери «Сохранить как PDF». Есть колонки для фактических весов и отметки подходов.</p>
      <div class="row wrap mt8">
        <button class="btn btn-p btn-sm" data-action="prof-pdf-plan">${I('pdf')} План в PDF</button>
        <button class="btn btn-b btn-sm" data-action="prof-pdf-full">${I('book')} План + дневник</button>
      </div>
    </div>
    <h2 class="sect">${I('edit')} Мои данные</h2>
    <div class="card"><div class="formgrid">
      <div class="field full"><label>Имя</label><input class="inp" id="pf-name" value="${esc(p.name||'')}" maxlength="24"></div>
      <div class="field"><label>Рост, см</label><input class="inp" id="pf-height" type="number" inputmode="numeric" value="${p.height}" min="130" max="220"></div>
      <div class="field"><label>Вес, кг</label><input class="inp" id="pf-weight" type="number" inputmode="decimal" value="${p.weight}" min="35" max="200"></div>
      <div class="field"><label>Возраст</label><input class="inp" id="pf-age" type="number" inputmode="numeric" value="${p.age||''}" min="10" max="90"></div>
      <div class="field"><label>Пол</label><select class="inp" id="pf-sex"><option value="m" ${p.sex==='m'?'selected':''}>Мужской</option><option value="f" ${p.sex==='f'?'selected':''}>Женский</option></select></div>
      <div class="field"><label>Цель</label><select class="inp" id="pf-goal">${Object.entries(GOALS).map(([k,g])=>`<option value="${k}" ${p.goal===k?'selected':''}>${g.icon} ${g.name}</option>`).join('')}</select></div>
      <div class="field"><label>Часов за тренировку</label><select class="inp" id="pf-hours">${[0.5,1,1.5,2].map(h=>`<option value="${h}" ${p.hours===h?'selected':''}>${h===0.5?'30 минут':h+' часа'}</option>`).join('')}</select></div>
      <div class="field full"><label>Отдых между подходами</label><select class="inp" id="pf-rest"><option value="0" ${!S.settings.restOverride?'selected':''}>Авто · 2 минуты</option>${[45,60,90,120,150,180].map(x=>`<option value="${x}" ${S.settings.restOverride===x?'selected':''}>${x} секунд</option>`).join('')}</select></div>
      <div class="full"><div class="remrow" style="padding-top:0"><div><b>🔔 Отсчёт последних 10 секунд</b><div class="small mut" style="font-weight:700">Звуковой тик каждую секунду + финальный сигнал отдыха</div></div>
        <button class="tgl ${S.settings.countdown!==false?'on':''}" data-action="snd-count">${S.settings.countdown!==false?'Вкл ✓':'Выкл'}</button></div></div>
    </div>
    <button class="btn btn-p btn-big mt8" data-action="prof-save">${I('check')} Сохранить и обновить план</button>
    <div class="small mut mt8" style="font-weight:700">Пройденные тренировки сохранятся — пересоберутся только будущие. Потеря серии никогда не сбрасывает программу.</div></div>
    <h2 class="sect">${I('timer')} Физподготовка</h2>
    <div class="card row" style="justify-content:space-between"><div><b>${S.tests?`Тесты: ${S.tests.push||'—'} отжим. · ${S.tests.plank||'—'} с планка · ${S.tests.pulse||'—'} уд/мин`:'Тесты ещё не пройдены'}</b>
      <div class="small mut" style="font-weight:700">Уровень влияет на веса, подходы и ступень отжиманий</div></div>
      <button class="btn btn-b btn-sm" data-action="prof-retest">Пройти 🧪</button></div>
    <h2 class="sect">📈 Вес тела</h2>
    <div class="card">${spark()}</div>
    <h2 class="sect">${I('book')} История тренировок</h2>
    ${S.history.length?S.history.slice(-10).reverse().map(h=>`
      <div class="histrow"><span class="hd">${h.day.slice(5)}</span><span class="ht">${h.home?'🏠 ':''}${h.title}${h.replay?' ↻':''}</span>
      <span class="chip">${h.min} мин</span><span class="chip amber">+${h.xp} XP</span><span>${{easy:'😴',ok:'🙂',hard:'😤',max:'🥵'}[h.diff]||'💬'}</span></div>`).join(''):'<div class="small mut" style="font-weight:700">Пока пусто — первая тренировка ждёт на «Пути»!</div>'}
    <h2 class="sect">${I('dl')} Данные</h2>
    <div class="card"><div class="row wrap">
      <button class="btn btn-ghost btn-sm" data-action="prof-export">${I('dl')} Экспорт JSON</button>
      <button class="btn btn-ghost btn-sm" data-action="prof-import">${I('ul')} Импорт</button></div>
      <div class="small mut mt8" style="font-weight:700">Весь прогресс хранится в localStorage твоего браузера.</div></div>
    <div class="card dangerzone mt16"><div class="row wrap" style="justify-content:space-between"><div><b style="color:var(--acc-red)">Сбросить весь прогресс</b><div class="small mut" style="font-weight:700">Удалит профиль, план, XP и ачивки</div></div>
      <button class="btn btn-d btn-sm" data-action="prof-reset">${I('trash')} Сброс</button></div></div>
    ${FOOT()}`;
}

/* ================= SESSION ENGINE ================= */
const RING_C=2*Math.PI*86;
function totalSets(node){return node.ex.reduce((a,e)=>a+(getEx(e.id).kind==='t'?1:e.sets),0);}
function beginSession(node,{replay=false,home=false}={}){
  SES={nodeIdx:home?-1:node.i,homeNode:home?node:null,replay,ex:0,set:0,
    phase:getEx(node.ex[0].id).kind==='t'?'timed':'exercise',
    startedAt:Date.now(),pausedTotal:0,paused:false,pausedAt:0,skips:0,pauses:0,hasPush:false,
    rp:{},varOv:{},
    doneSets:0,total:totalSets(node),volume:0,xp:0,wt:{},restEnds:0,restTotal:0,timedEnds:0,timedTotal:0,lastTick:-1,tip:rnd(REST_TIPS),savedAt:Date.now()};
  node.ex.forEach((e,idx)=>{const m=getEx(e.id);if(m.kind==='s'&&!m.bw&&!home)SES.wt[idx]=e.weight;});
  if(SES.phase==='timed'){SES.timedTotal=node.ex[0].dur*1000;SES.timedEnds=Date.now()+SES.timedTotal;}
  S.session=SES;save();closeModal();SND.exDone();showView('session');startTick();
}
function startSession(i,replay=false){const node=S.plan.nodes[i];if(node)beginSession(node,{replay});}
function startHome(){const node=buildHomeNode(S.home.dur,S.home.focus);beginSession(node,{home:true});}
function startTick(){stopTick();SES_TICK=setInterval(tick,200);}
function stopTick(){if(SES_TICK){clearInterval(SES_TICK);SES_TICK=null;}}
function sesNode(){return SES.homeNode||S.plan.nodes[SES.nodeIdx];}
function sesEx(){
  const e=sesNode().ex[SES.ex];
  const ov=SES.varOv&&SES.varOv[SES.ex];
  return ov?{...e,id:ov}:e;
}
const sesReps=()=>SES.rp[SES.ex]??sesEx().reps;
function elapsed(){return Date.now()-SES.startedAt-SES.pausedTotal-(SES.paused?Date.now()-SES.pausedAt:0);}
function pauseSession(silent){
  if(!SES||SES.paused)return;
  if(!silent)SES.pauses=(SES.pauses||0)+1;
  SES.paused=true;SES.pausedAt=Date.now();save();
  if(!silent)openModal(`<div class="center"><div>${mascot('cool',100)}</div><h2>Пауза</h2><p class="mut small" style="font-weight:700">Таймеры заморожены. Отдохни и возвращайся!</p>
  <div class="mt16"><button class="btn btn-p btn-big" data-action="ses-resume">${I('play')} Продолжить</button></div>
  <div class="mt8"><button class="btn btn-ghost btn-big" data-action="ses-quit">Завершить без сохранения</button></div></div>`,{onClose:()=>resumeSession()});
}
function resumeSession(){if(!SES||!SES.paused)return;const gap=Date.now()-SES.pausedAt;SES.pausedTotal+=gap;SES.restEnds+=gap;SES.timedEnds+=gap;SES.paused=false;SES.pausedAt=0;save();closeModal();}
function countdownTick(sec){
  if(S.settings.countdown===false)return;
  if(sec<=10&&sec>=1)SND.tick(sec<=3);
}
function tick(){
  if(!SES||SES.paused)return;
  const el=$('#ses-elapsed');if(el)el.textContent=fmtT(elapsed()/1000);
  if(SES.phase==='rest'||SES.phase==='next'){
    const rem=(SES.restEnds-Date.now())/1000;
    updateRing(rem,SES.restTotal/1000);
    const sec=Math.ceil(rem);
    if(sec!==SES.lastTick){SES.lastTick=sec;countdownTick(sec);}
    if(rem<=0)advanceRest();
  }else if(SES.phase==='timed'){
    const rem=(SES.timedEnds-Date.now())/1000;
    updateRing(rem,SES.timedTotal/1000);
    const m=getEx(sesEx().id);
    if(m.interval){const gone=(SES.timedTotal/1000)-rem,cyc=m.interval[0]+m.interval[1],within=gone%cyc;
      const ph=$('#ses-phase');if(ph){const fast=within<m.interval[0];ph.textContent=fast?'🏃 Ускорение! '+Math.ceil(m.interval[0]-within)+' с':'🚶 Восстановление '+Math.ceil(cyc-within)+' с';ph.style.color=fast?'var(--acc-orange)':'var(--acc-blue)';}}
    const sec=Math.ceil(rem);
    if(sec!==SES.lastTick){SES.lastTick=sec;countdownTick(sec);}
    if(rem<=0)completeTimed(false);
  }
}
function updateRing(rem,total){
  const t=$('#ring-time'),fg=$('#ring-fg'),w=$('#ringwrap');if(!t||!fg)return;
  t.textContent=fmtT(rem);
  fg.style.strokeDashoffset=RING_C*(1-clamp(rem/total,0,1));
  if(w)w.classList.toggle('hot',rem<=10&&SES.phase!=='timed');
}
function countReps(e,m,reps){
  const total=reps*(m.per?2:1),R=S.progress.reps,tags=m.m.join(' ').toLowerCase();
  if(/ног|ягодиц/.test(tags))R.legs+=total;
  if(/пресс|косы|кор/.test(tags))R.core+=total;
  if(/спин|поясниц|широчайш/.test(tags))R.back+=total;
  if(/груд/.test(tags))R.chest+=total;
  if(/бицепс/.test(tags))R.biceps+=total;
  if(/плеч/.test(tags))R.shoulders+=total;
  if(m.push!==undefined)S.progress.pushups=(S.progress.pushups||0)+total;
}
function setDone(){
  const e=sesEx(),m=getEx(e.id),reps=sesReps();
  const w=SES.wt[SES.ex]??e.weight;
  SES.volume+=((m.bw||isHomeEx(e.id))?Math.round((m.load||.15)*S.profile.weight):w)*(m.dual?2:1)*(m.per?2:1)*reps;
  countReps(e,m,reps);
  if(m.push!==undefined)SES.hasPush=true;
  if(!m.bw&&!isHomeEx(e.id))S.progress.maxWeight=Math.max(S.progress.maxWeight||0,w);
  SES.doneSets++;SES.xp+=10;SND.set();vib(40);
  if(SES.set+1<e.sets){SES.phase='rest';SES.restTotal=e.rest*1000;SES.restEnds=Date.now()+SES.restTotal;SES.lastTick=-1;SES.tip=rnd(REST_TIPS);}
  else endExercise();
  save();renderSesBody();
}
function endExercise(){
  SND.exDone();
  if(SES.ex+1>=sesNode().ex.length){finishSession();return;}
  SES.phase='next';const extra=SES.homeNode?10:30;
  const rest=(sesEx().rest||60)+extra;
  SES.restTotal=rest*1000;SES.restEnds=Date.now()+SES.restTotal;SES.lastTick=-1;SES.tip=rnd(REST_TIPS);
}
function advanceRest(){
  SND.restEnd();
  if(SES.phase==='rest'){SES.set++;SES.phase='exercise';}
  else{SES.ex++;SES.set=0;const e=sesEx();SES.phase=getEx(e.id).kind==='t'?'timed':'exercise';
    if(SES.phase==='timed'){SES.timedTotal=e.dur*1000;SES.timedEnds=Date.now()+SES.timedTotal;}}
  SES.lastTick=-1;save();renderSesBody();
}
function completeTimed(skipped){
  const e=sesEx(),m=getEx(e.id);
  if(!skipped&&(m.eq==='tm'||m.m.includes('Кардио')))S.progress.cardioMin=(S.progress.cardioMin||0)+e.dur/60;
  if(!skipped&&m.kind==='t'&&/пресс|кор|косы/.test(m.m.join(' ').toLowerCase()))S.progress.reps.core+=Math.round(e.dur/3);
  SES.doneSets++;SES.xp+=30;
  save();endExercise();if(V==='session')renderSesBody();
}
function skipTimed(){SND.click();SES.skips=(SES.skips||0)+1;completeTimed(true);}
function skipRest(){SND.click();advanceRest();}
function addRest(){SES.restEnds+=20000;SES.restTotal+=20000;save();SND.click();}
function finishSession(){stopTick();SES.phase='feedback';save();FB={step:0,diff:null,mood:null,rest:null};openFeedback();}
function primarySession(){if(!SES||SES.paused||modalOpen())return;if(SES.phase==='exercise')setDone();else if(SES.phase==='rest'||SES.phase==='next')skipRest();else if(SES.phase==='timed')skipTimed();}

function vSession(){
  if(!SES)return '<div class="center mut">Сессия не найдена</div>';
  return `<div class="sesbar">
      <button class="iconbtn" data-action="ses-quit" aria-label="Выйти">${I('x')}</button>
      <div class="bar"><i id="ses-prog" style="width:${SES.doneSets/SES.total*100}%"></i></div>
      <span class="t">${I('timer')}<span id="ses-elapsed">${fmtT(elapsed()/1000)}</span></span>
      <button class="iconbtn" data-action="ses-pause" aria-label="Пауза">${I('pause')}</button>
    </div><div id="ses-body"></div>`;
}
function afterSessionRender(){renderSesBody();}
function renderSesBody(){
  const b=$('#ses-body');if(!b||!SES)return;
  const pb=$('#ses-prog');if(pb)pb.style.width=(SES.doneSets/SES.total*100)+'%';
  if(SES.phase==='feedback'){b.innerHTML='<div class="center mut" style="font-weight:800;padding:40px 0">Тренировка завершена — ответь на вопросы 💬</div>';return;}
  const node=sesNode(),e=sesEx(),m=getEx(e.id),home=isHomeEx(e.id),floor=m.eq==='floor',eq=eqOf(m);
  const steps=m.steps||eq.steps||[];
  const warn=home?HOME_EQ.warn:(floor?FLOOR_EQ.warn:eq.warn);
  const chip=home
    ?`<button class="chip blue eqchip" data-action="ses-info" data-eq="home" data-ex="${e.id}">🏠 Дом · техника и инструкция</button>`
    :floor
      ?`<button class="chip blue eqchip" data-action="ses-info" data-eq="floor" data-ex="${e.id}">🤸 Свободная зона · собственный вес</button>`
      :`<button class="chip blue eqchip" data-action="ses-info" data-eq="${eq.id}" data-ex="${e.id}">🏷️ №${eq.num} · ${eq.name} <span class="mut">· ${eq.model}</span></button>`;
  const accHtml=`<div class="acc" id="ses-acc"><button data-action="ses-acc">${I('info')}<span style="flex:1;text-align:left">Техника: ${m.n}</span>${I('chev','chev')}</button>
    <div class="abody"><div class="ain"><p style="font-weight:800;color:var(--acc-lime);margin-bottom:8px">${m.cue||''}</p><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>${warn?`<div class="warnbox">⚠️ ${warn}</div>`:''}</div></div></div>`;
  if(SES.phase==='exercise'){
    const w=SES.wt[SES.ex]??e.weight,reps=sesReps();
    const perTxt=m.per==='leg'?' на каждую ногу':m.per==='arm'?' на каждую руку':m.per==='side'?' на каждую сторону':'';
    const wTxt=(m.bw||home)?'вес тела':m.plate?w+' кг блин':m.dual?w+' кг ×2':w+' кг';
    const pushRow=m.push!==undefined?`
      <div class="filters" style="justify-content:center;margin:12px 0 2px;padding-bottom:4px">
        ${(home?['push_knee','push_floor']:PUSH_IDS).map((pid,i)=>{
          const idx=home?(pid==='push_knee'?1:2):i;
          return `<button class="fchip ${pid===e.id?'on':''}" data-action="push-var" data-v="${idx}" data-home="${home?1:0}">${home?(pid==='push_knee'?'С колен':'От пола'):PUSH_SHORT[i]}</button>`;
        }).join('')}
      </div>
      <div class="small mut" style="font-weight:800">🪜 Ступень ${m.push+1}/4 · ${PUSH_LEVEL[m.push]} · ≈${Math.round(m.load*100)}% массы тела. Меняй прямо сейчас.</div>`:'';
    const repRow=`<div class="wtstepper"><button class="iconbtn" data-action="rp-minus" aria-label="Меньше повторов">${I('minus')}</button><span class="wv">🔁 ${reps} повт.</span><button class="iconbtn" data-action="rp-plus" aria-label="Больше повторов">${I('plus')}</button></div>`;
    const wtRow=(!m.bw&&!home)?`<div class="wtstepper"><button class="iconbtn" data-action="wt-minus" aria-label="Легче">${I('minus')}</button><span class="wv">⚖️ ${w} кг${m.dual?' ×2':''}</span><button class="iconbtn" data-action="wt-plus" aria-label="Тяжелее">${I('plus')}</button></div>`:'';
    const hint=m.push!==undefined
      ?`<div class="small mut" style="font-weight:700;margin-top:8px">🌱 Не идёт? Ступень ниже или fewer повторов — это умный старт, а не откат. Ответ «Тяжело» после тренировки снизит нагрузку сам.</div>`
      :(!m.bw&&!home&&isBeginner())?`<div class="small mut" style="font-weight:700;margin-top:8px">🌱 Вес снижен для мягкого старта. Стало легко — отметь «Легко» после тренировки, и план прибавит.</div>`:'';
    b.innerHTML=`<div class="exhead">
      ${chip}
      <h1>${m.n}</h1><div class="row wrap" style="justify-content:center">${m.m.map(x=>`<span class="chip lime">${x}</span>`).join('')}</div>
      ${pushRow}
      <div class="extarget">${reps}<small>повторов${perTxt} · ${wTxt}</small></div>
      ${repRow}${wtRow}${hint}
      <div class="setdots">${Array.from({length:e.sets},(_,i)=>`<i class="${i<SES.set?'done':i===SES.set?'now':''}"></i>`).join('')}</div>
      <div class="small mut" style="font-weight:800">Подход ${SES.set+1} из ${e.sets} · отдых ${e.rest} с</div>
    </div>${accHtml}
    <div class="sesbottom"><button class="btn btn-p btn-big" data-action="set-done">${I('check')} Подход выполнен</button></div>`;
  }
  else if(SES.phase==='timed'){
    b.innerHTML=`<div class="exhead">
      ${chip}
      <h1>${m.n}</h1><div class="small mut" style="font-weight:800">${m.cue||''}</div></div>
      <div class="ringwrap cardio" id="ringwrap"><svg viewBox="0 0 200 200">
        <circle class="rbg" cx="100" cy="100" r="86" fill="none" stroke-width="13"/>
        <circle class="rfg" id="ring-fg" cx="100" cy="100" r="86" fill="none" stroke-width="13" stroke-linecap="round" stroke-dasharray="${RING_C}" stroke-dashoffset="0"/></svg>
        <div class="ringtxt"><span class="rl">${m.interval?'Интервалы':home?'Блок по времени':'Кардио-блок'}</span><span class="rt" id="ring-time">${fmtT(e.dur)}</span>${m.interval?'<span class="ph" id="ses-phase">🏃 Ускорение!</span>':''}</div></div>
      ${accHtml}
      <div class="sesbottom"><button class="btn btn-ghost btn-big" data-action="timed-skip">Пропустить блок →</button></div>`;
  }
  else{
    const isNext=SES.phase==='next';
    const nextEx=isNext?node.ex[SES.ex+1]:e;
    const nm=getEx(nextEx.id);
    const info=isNext?`Следующее: <b>${exFull(nextEx.id)}</b> · ${nm.kind==='t'?wLabel(nextEx):nextEx.sets+'×'+nextEx.reps+' · '+wLabel(nextEx)}`
      :`Далее: подход <b>${SES.set+2}/${e.sets}</b> · ${m.n}`;
    const infoEq=isNext?(nm.eq||'home'):null;
    b.innerHTML=`<div class="exhead"><h1 style="color:var(--acc-blue)">${isNext?'Следующее упражнение 💠':'Отдых 😮‍💨'}</h1></div>
      <div class="ringwrap" id="ringwrap"><svg viewBox="0 0 200 200">
        <circle class="rbg" cx="100" cy="100" r="86" fill="none" stroke-width="13"/>
        <circle class="rfg" id="ring-fg" cx="100" cy="100" r="86" fill="none" stroke-width="13" stroke-linecap="round" stroke-dasharray="${RING_C}" stroke-dashoffset="0"/></svg>
        <div class="ringtxt"><span class="rl">осталось</span><span class="rt" id="ring-time">…</span><span class="rl">секунд отдыха</span></div></div>
      <div class="resttip">${SES.tip}</div>
      <div class="nextcard"><span class="ne">${isNext?'🎯':'🔁'}</span><div style="flex:1">${info}</div>${infoEq?`<button class="iconbtn" data-action="ses-info" data-eq="${infoEq}" data-ex="${nextEx.id}" aria-label="Инструкция">${I('info')}</button>`:''}</div>
      <div class="sesbottom"><div class="restbtns">
        <button class="btn btn-b" data-action="rest-add">${I('plus')} 20 сек</button>
        <button class="btn btn-p" data-action="rest-skip">Готов! ${I('arrow')}</button></div></div>`;
  }
}

/* ================= FEEDBACK & RESULTS ================= */
const FB_Q=[
  {k:'diff',q:'Как тебе нагрузка сегодня?',opts:[['easy','😴','Легко'],['ok','🙂','В самый раз'],['hard','😤','Тяжело'],['max','🥵','На пределе']]},
  {k:'mood',q:'Как настроение после тренировки?',opts:[['fire','🔥','Полон энергии'],['ok','😊','Хорошо'],['tired','😮‍💨','Устал'],['dead','🫠','Выжат как лимон']]},
  {k:'rest',q:'Успевал восстановиться между подходами?',opts:[['yes','✅','Да, легко'],['tight','🤏','Впритык'],['no','⛔','Не успевал'],['more','🛋️','Хотелось больше']]}
];
function openFeedback(){
  const q=FB_Q[FB.step];
  openModal(`<div class="center"><div class="fbdots">${FB_Q.map((_,i)=>`<i class="${i===FB.step?'on':''}"></i>`).join('')}</div>
    <div>${mascot('happy',72)}</div>
    <h2 style="padding:0">${q.q}</h2>
    <p class="small mut" style="font-weight:700">Ответ ${FB.step+1} из 3 — план подстроится под тебя</p>
    <div class="fbemoji">${q.opts.map(([v,e,t])=>`<button data-action="fb-opt" data-v="${v}"><span class="fe">${e}</span>${t}</button>`).join('')}</div>
    <div class="mt16"><button class="btn btn-ghost btn-sm" data-action="fb-skip">Пропустить опрос</button></div></div>`,{dismiss:false});
}
function fbAnswer(v){
  FB[FB_Q[FB.step].k]=v;SND.click();FB.step++;
  if(FB.step<FB_Q.length)openFeedback();
  else{closeModal();finalize(FB);}
}
function applyAdapt(fb){
  const a=S.plan.adapt;let msg=[];
  if(fb.diff==='easy'){a.w=Math.min(1.5,a.w+.05);msg.push('веса +5%');}
  else if(fb.diff==='ok'){a.w=Math.min(1.5,a.w+.02);msg.push('плавный прогресс +2%');}
  else if(fb.diff==='hard'){a.rest=Math.min(60,a.rest+10);msg.push('отдых +10 с');}
  else if(fb.diff==='max'){a.w=Math.max(.7,a.w-.07);a.rest=Math.min(60,a.rest+15);msg.push('веса −7%','отдых +15 с');}
  if(fb.rest==='no'||fb.rest==='more'){a.rest=Math.min(60,a.rest+15);msg.push('отдых удлинён');}
  if(fb.rest==='yes'&&a.rest>0&&fb.diff==='easy')a.rest=Math.max(0,a.rest-5);
  a.vol=(fb.mood==='tired'||fb.mood==='dead')?.85:1;
  if(a.vol<1)msg.push('следующая тренировка чуть легче');
  regenUpcoming();
  return msg;
}
function pushAdapt(fb){
  const p=S.progress,before=pushStep();
  if(fb.diff==='easy')p.pushStep=clamp(before+1,0,3);
  else if(fb.diff==='hard'||fb.diff==='max')p.pushStep=clamp(before-1,0,3);
  if(p.pushStep!==before){
    regenUpcoming();
    return `отжимания: ${PUSH_SHORT[p.pushStep]} (${PUSH_LEVEL[p.pushStep]})`;
  }
  return '';
}
function homeAdapt(fb){
  const a=S.home.adapt;
  if(fb.diff==='easy')a.i=Math.min(1.3,a.i+.1);
  else if(fb.diff==='ok')a.i=Math.min(1.3,a.i+.02);
  else if(fb.diff==='hard')a.i=Math.max(.7,a.i-.05);
  else if(fb.diff==='max')a.i=Math.max(.7,a.i-.1);
}
function finalize(fb){
  const node=sesNode(),p=S.progress,replay=SES.replay,home=!!SES.homeNode;
  const min=Math.max(1,Math.round(elapsed()/60000));
  const skipped=!fb.diff;
  let xp,gems,adaptMsg='',sd=false;
  if(p.lastWorkout&&daysBetween(p.lastWorkout,dateKey())>=7)p.comeback=true;
  if(home){
    xp=SES.xp+20+Math.min(20,p.streak*2);gems=3;p.homeCount++;
    if(!skipped){
      homeAdapt(fb);
      const pm=SES.hasPush?pushAdapt(fb):'';
      adaptMsg='🧠 Домашняя интенсивность подстроена'+(pm?` · ${pm}`:'')+'.';
    }
  }else{
    if(!replay)S.plan.nodes[SES.nodeIdx].done=true;
    xp=SES.xp+40+Math.min(40,p.streak*2);
    if(replay)xp=Math.round(xp/2);
    gems=replay?2:5;
    if(!skipped){
      const parts=applyAdapt(fb);
      const pm=SES.hasPush?pushAdapt(fb):'';
      if(pm)parts.push(pm);
      adaptMsg=parts.length?'🧠 План адаптирован: '+parts.join(', ')+'.':'';
    }
    if((SES.skips||0)===0&&SES.doneSets>=SES.total)p.perfect=true;
    if((SES.pauses||0)===0)p.noPause=true;
    sd=!replay&&seasonDone();if(sd)p.seasons++;
  }
  if(!skipped)p.fbCount++;
  const grew=bumpStreak();
  p.workouts++;p.volume+=SES.volume;p.minutes+=min;p.sets+=SES.doneSets;addGems(gems);
  const hour=new Date().getHours();
  if(hour<9){p.early=true;p.earlyCount=(p.earlyCount||0)+1;}
  if(hour>=21){p.night=true;p.nightCount=(p.nightCount||0)+1;}
  if(!home)node.ex.forEach(e=>{const eq=getEx(e.id).eq;if(eq&&eq!=='floor'&&!p.equipUsed.includes(eq))p.equipUsed.push(eq);});
  const kcal=Math.round((home?4:(GOALS[S.profile.goal].cardio?5.5:4.5))*S.profile.weight*min/60);
  S.history.push({ts:Date.now(),day:dateKey(),week:weekKey(),nodeIdx:SES.nodeIdx,title:node.t,min,vol:Math.round(SES.volume),xp,sets:SES.doneSets,diff:fb.diff||'ok',replay,home});
  const newAch=checkAch();
  gainXp(xp);
  ensureChallenges();checkChalToasts();
  RES={xp,min,vol:Math.round(SES.volume),kcal,sets:SES.doneSets,streak:p.streak,grew,newAch,adaptMsg,sd,home,quote:rnd(RES_MSG[fb.diff==='max'?'max':fb.diff||'ok']),replay,gems};
  SES=null;S.session=null;save();
  showView('results');
}
function vResults(){
  if(!RES)return vHome();
  const r=RES,shown=r.newAch.slice(0,4),extra=r.newAch.length-shown.length;
  return `<div class="res">
    <div>${mascot(r.sd?'cool':r.home?'happy':'strong',140,'big')}</div>
    <h1>${r.home?'Мини-сессия завершена! 🏠':r.sd?'Сезон пройден! 🏆':'Тренировка завершена!'}</h1>
    <p class="mut" style="font-weight:800">${r.home?'Серия живёт — тело говорит спасибо 💚':r.replay?'Повторение засчитано (½ XP)':'Ещё один шаг к цели сделан'}</p>
    <div class="resxp">+<span id="res-xp">0</span> XP</div>
    <div class="row wrap" style="justify-content:center"><span class="chip blue">💎 +${r.gems}</span>${r.grew?`<span class="streakbig">${I('flame')} Серия: ${r.streak} дн.!</span>`:`<span class="chip hot">🔥 Серия: ${r.streak}</span>`}</div>
    <div class="resgrid">
      <div class="resstat"><div class="rv">⏱ ${r.min}</div><div class="rk">минут</div></div>
      <div class="resstat"><div class="rv">🏋️ ${fmtN(r.vol)}</div><div class="rk">кг поднято</div></div>
      <div class="resstat"><div class="rv">🔥 ~${r.kcal}</div><div class="rk">ккал сожжено</div></div>
      <div class="resstat"><div class="rv">💪 ${r.sets}</div><div class="rk">подходов</div></div>
    </div>
    ${r.adaptMsg?`<div class="resnote">${r.adaptMsg}</div>`:''}
    ${shown.map((n,i)=>`<div class="resach" style="animation-delay:${.3+i*.15}s"><span class="ae">${n.tier.e}</span>
      <div><b>${n.tier.n}</b><div class="small mut" style="font-weight:700">${n.tier.d} · ${n.tier.g?'+'+n.tier.g+'💎':''}${n.tier.x?' +'+n.tier.x+' XP':''}</div>
      ${n.a.chain?`<div class="atier">🪜 ступень ${n.idx+1}/${n.total}${n.max?' · цепочка закрыта 👑':` · дальше: ${n.a.tiers[n.idx+1].n}`}</div>`:'<div class="atier">⭐ особая награда</div>'}</div></div>`).join('')}
    ${extra>0?`<div class="chip amber mt8">+${extra} наград ещё — смотри в «Наградах»</div>`:''}
    <div class="quote mt16" style="text-align:left"><div>${mascot('happy',54)}</div><div><div class="qn">Жимик гордится:</div><div class="qt">«${r.quote}»</div></div></div>
    ${r.sd?`<button class="btn btn-a btn-big mt24" data-action="season-new">${I('crown')} Открыть сезон ${S.plan.season+1}</button>`:''}
    <button class="btn btn-p btn-big mt16" data-action="res-home">${r.home?'🏠 К домашним':'Продолжить путь'} ${I('arrow')}</button>
    <div class="foot"><a href="https://vk.ru/archigpt" target="_blank" rel="noopener">${I('heart')} vk.ru/archigpt</a></div>
  </div>`;
}
function afterResults(){
  SND.finish();CF.rain(150);setTimeout(()=>CF.burst(innerWidth/2,innerHeight*.35,70),500);
  const el=$('#res-xp');if(!el)return;
  const target=RES.xp,t0=performance.now();
  const step=t=>{const k=clamp((t-t0)/1200,0,1),ease=1-Math.pow(1-k,3);el.textContent=fmtN(target*ease);if(k<1&&document.body.contains(el))requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
function newSeason(){
  S.plan.adapt.w=Math.min(1.5,S.plan.adapt.w+0.05);
  genPlan(S.plan.season+1);save();SND.lvl();CF.rain(120);
  toast(`👑 Сезон ${S.plan.season} открыт! Веса +5% — ты вырос!`,'achv',4500);
  checkAch();showView('home');
}

/* ================= PREVIEW ================= */
function openPreview(i){
  const n=S.plan.nodes[i];if(!n)return;
  const cur=curNode();
  if(!n.done&&(!cur||cur.i!==i)){SND.err();toast('🔒 Сначала пройди предыдущие тренировки!','warn');return;}
  SND.click();
  openModal(`<h2>${n.t}</h2><div class="mut small" style="font-weight:800;margin-bottom:10px">${n.f} · план занятия по порядку</div>
    <div class="row wrap" style="margin-bottom:12px"><span class="chip">⏱ ~${n.est} мин</span><span class="chip hot">🔥 ~${n.kcal} ккал</span><span class="chip blue">😮‍💨 отдых ${S.settings.restOverride||120} с</span>${n.done?'<span class="chip lime">✓ Пройдено</span>':''}</div>
    ${n.ex.map((e,idx)=>{const m=getEx(e.id);return `
      <div class="previewrow"><span class="pi">${idx+1}</span>
        <div class="pn"><b>${m.n}</b><small>${exSub(e.id)}${m.push!==undefined?` · ступень ${m.push+1}/4`:''}</small></div>
        <div class="pw">${m.kind==='t'?wLabel(e):e.sets+'×'+e.reps}<small>${m.kind==='t'?'по времени':wLabel(e)+' · отдых '+e.rest+' с'}</small></div>
      </div>`;}).join('')}
    <div class="mt16">${n.done
      ?`<button class="btn btn-b btn-big" data-action="preview-start" data-i="${i}" data-replay="1">${I('refresh')} Повторить (½ XP)</button>`
      :`<button class="btn btn-p btn-big" data-action="preview-start" data-i="${i}">${I('play')} Начать тренировку</button>`}</div>`);
}

/* ================= PDF / PRINT ================= */
function printHTML(withDiary){
  const p=S.profile,g=GOALS[p.goal],rest=S.settings.restOverride||120;
  const lv=S.tests?LEVEL_NAMES[S.tests.level]:'Начальный';
  const now=new Date().toLocaleDateString('ru-RU');
  const days=S.plan.nodes.map((n,idx)=>{
    const rows=n.ex.map((e,i)=>{
      const m=getEx(e.id);
      const scheme=m.kind==='t'?('⏱ '+(isHomeEx(e.id)?e.dur+' с':Math.round(e.dur/60)+' мин')):(e.sets+' × '+e.reps+(m.per==='leg'?' /нога':m.per==='arm'?' /рука':m.per==='side'?' /стор.':''));
      const weight=m.kind==='t'?'—':wLabel(e);
      const boxes=m.kind==='t'?'☐':'☐'.repeat(e.sets);
      return `<tr><td>${i+1}</td><td><b>${esc(m.n)}</b><br><span class="small">${esc(exSub(e.id))}${m.push!==undefined?` · ступень ${m.push+1}/4 (${PUSH_LEVEL[m.push]})`:''}</span></td><td>${scheme}</td><td>${weight}</td><td>${m.kind==='t'?'—':e.rest+' с'}</td><td class="boxes">${boxes}</td><td></td></tr>`;
    }).join('');
    return `<section class="day"><h2>Тренировка ${idx+1} — ${esc(n.t)} ${n.done?'✓':''}</h2>
      <div class="small">${esc(n.f)} · ≈${n.est} мин · ≈${n.kcal} ккал · отдых между подходами ${rest} с</div>
      <table><thead><tr><th>№</th><th>Упражнение · тренажёр</th><th>Схема</th><th>Вес</th><th>Отдых</th><th>Подходы</th><th>Факт. вес</th></tr></thead><tbody>${rows}</tbody></table></section>`;
  }).join('');
  const diary=withDiary?`<section class="day"><h2>📓 Дневник тренировок</h2>${
    S.history.length?`<table><thead><tr><th>Дата</th><th>Тренировка</th><th>Мин</th><th>Объём, кг</th><th>XP</th><th>Самочувствие</th></tr></thead><tbody>${
      S.history.slice(-40).reverse().map(h=>`<tr><td>${h.day}</td><td>${h.home?'🏠 ':''}${esc(h.title)}${h.replay?' ↻':''}</td><td>${h.min}</td><td>${fmtN(h.vol)}</td><td>${h.xp}</td><td>${{easy:'легко',ok:'нормально',hard:'тяжело',max:'на пределе'}[h.diff]||'—'}</td></tr>`).join('')
    }</tbody></table>`:'<div class="small">Дневник пока пуст — записи появятся после первой тренировки.</div>'}</section>`:'';
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>GymQuest — План · Сезон ${S.plan.season}</title><style>
    @page{size:A4;margin:12mm}
    body{font:12px/1.45 system-ui,'Segoe UI',Arial,sans-serif;color:#111;margin:0}
    h1{font-size:20px;margin:0 0 2px}
    h2{font-size:14px;margin:0 0 4px}
    .meta{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:11px;margin:6px 0 4px}
    .meta b{font-weight:700}
    .note{font-size:10.5px;color:#444;border:1px solid #bbb;border-radius:6px;padding:6px 8px;margin:8px 0}
    .day{break-inside:avoid;margin:12px 0 16px}
    table{width:100%;border-collapse:collapse;font-size:10.5px;margin-top:5px}
    th,td{border:1px solid #999;padding:4px 6px;text-align:left;vertical-align:top}
    th{background:#efefef;font-size:9.5px;text-transform:uppercase;letter-spacing:.4px}
    .small{color:#555;font-size:9.5px}
    .boxes{letter-spacing:3px;font-size:12px;white-space:nowrap}
    .foot{margin-top:14px;border-top:1px solid #999;padding-top:6px;font-size:10.5px;display:flex;justify-content:space-between;gap:10px}
    a{color:#111;font-weight:700}
  </style></head><body>
    <h1>🏋️ GymQuest — план тренировок · Сезон ${S.plan.season}</h1>
    <div class="meta">
      <span><b>Атлет:</b> ${esc(p.name||'Атлет')}${p.age?', '+p.age+' лет':''}</span>
      <span><b>Тело:</b> ${p.height} см · ${p.weight} кг</span>
      <span><b>Цель:</b> ${g.icon} ${g.name}</span>
      <span><b>Время:</b> ${p.hours===0.5?'30 мин':p.hours+' ч'}</span>
      <span><b>Уровень:</b> ${lv}</span>
      <span><b>Схема:</b> ${g.sets} подходов × ${g.reps} повторов · отдых ${rest} с</span>
      <span><b>Отжимания:</b> ${EX[pushId()].n} (ступень ${pushStep()+1}/4)</span>
      <span><b>Сгенерировано:</b> ${now}</span>
    </div>
    <div class="note">🛋️ В зале нет скамьи для жима лёжа — жимы лёжа на полу (floor press), в тренажёре №7 и отжимания по своей ступени. 🤸 Отжимания: от скамьи (~30% массы) → с колен (~45%) → от пола (~60%) → ноги выше (~70%); при тяжёлой технике переходи на ступень ниже. В Смите всегда выставляй страховочные упоры. Отмечай подходы ☐ и вписывай фактический вес.</div>
    ${days}
    <section class="day"><h2>🏠 Домашний режим (между тренировками)</h2>
      <div class="small">5–15 минут без оборудования: кор/пресс, всё тело или мобилити. Отжимания — ${pushStep()<=1?'с колен':'от пола'}. Засчитывается в серию и в лестницу ачивок. Текущий выбор: ${HOME_FOCUS[S.home.focus].name} · ${S.home.dur} мин.</div></section>
    ${diary}
    <div class="foot"><span>GymQuest · печатная версия плана и дневника</span><a href="https://vk.ru/archigpt">♥ Автор: vk.ru/archigpt</a></div>
  </body></html>`;
}
function popupPrint(html){
  const w=window.open('','_blank');
  if(!w){toast('⛔ Разреши всплывающие окна для печати','err');return;}
  w.document.write(html);w.document.close();
  setTimeout(()=>{w.focus();w.print();},450);
}
function exportPDF(withDiary){
  SND.click();
  S.progress.pdfDone=true;save();checkAch();
  const html=printHTML(withDiary);
  try{
    const f=document.createElement('iframe');
    f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
    document.body.appendChild(f);
    f.srcdoc=html;
    f.onload=()=>{setTimeout(()=>{
      try{f.contentWindow.focus();f.contentWindow.print();toast('📄 В диалоге печати выбери «Сохранить как PDF»','ok',4500);}
      catch(e){popupPrint(html);}
      setTimeout(()=>f.remove(),120000);
    },350);};
  }catch(e){popupPrint(html);}
}

/* ================= REMINDERS / PWA ================= */
const REM={timer:null,
  init(){if(!S)return;if(S.settings.reminders.on)this.start();},
  usual(){
    const r=S.settings.reminders;
    if(!r.auto&&r.time)return r.time;
    const hs=S.history.filter(h=>!h.home);
    if(hs.length<2)return r.time||'18:00';
    const cnt={};hs.forEach(h=>{const hr=new Date(h.ts).getHours();cnt[hr]=(cnt[hr]||0)+1;});
    const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
    return String(best).padStart(2,'0')+':00';
  },
  start(){this.stop();this.timer=setInterval(()=>this.check(),30000);this.check();},
  stop(){if(this.timer){clearInterval(this.timer);this.timer=null;}},
  check(){
    const r=S.settings.reminders;if(!r.on)return;
    const today=dateKey();
    Object.keys(r.fired).forEach(k=>{if(!k.startsWith(today))delete r.fired[k];});
    const now=new Date(),hm=now.getHours()*60+now.getMinutes();
    const trainedToday=S.history.some(h=>h.day===today);
    const [uh,um]=this.usual().split(':').map(Number),u=uh*60+um;
    if(!trainedToday&&hm>=u&&hm<u+90)this.fire('workout','⏰ Время тренировки!','Жимик уже размял блины. Твоё обычное время — сейчас! 💪');
    if(r.guard&&!trainedToday&&S.progress.streak>0&&hm>=20*60+30)this.fire('guard','🔥 Серия под угрозой!',`${S.progress.streak} дн. сгорят в полночь. Даже 5 минут дома спасут серию! План и сезон при этом не сбрасываются.`);
  },
  fire(type,title,body){
    const r=S.settings.reminders,k=dateKey()+type;
    if(r.fired[k])return;r.fired[k]=1;save();
    showNote(title,body);
  }
};
async function showNote(title,body){
  vib(80);
  try{
    if('Notification' in window&&Notification.permission==='granted'){
      const reg=navigator.serviceWorker?await navigator.serviceWorker.getRegistration():null;
      if(reg?.showNotification)reg.showNotification(title,{body,icon:'icon.svg',badge:'icon.svg',tag:'gymquest-'+Date.now(),data:{url:location.href}});
      else new Notification(title,{body,icon:'icon.svg'});
    }
  }catch(e){}
  toast(title+' '+body,'warn',5200);
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFERRED_INSTALL=e;const b=$('#pf-install');if(b)b.style.display='';});
addEventListener('appinstalled',()=>{DEFERRED_INSTALL=null;toast('📲 GymQuest установлен! Теперь он как настоящее приложение.','achv');if(V==='profile')showView('profile');});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){AU.unlock();if(S?.settings.reminders.on)REM.check();}});

/* ================= ACTIONS ================= */
function setPushStep(v,announce=true){
  S.progress.pushStep=clamp(+v,0,3);
  regenUpcoming();save();
  if(announce)toast(`🤸 Отжимания: ${EX[pushId()].n} · ${PUSH_LEVEL[pushStep()]}`,'ok',3200);
}
const ACTIONS={
  nav(t){SND.click();if(!S?.plan)return;showView(t.dataset.view);},
  theme(){const cur=document.documentElement.dataset.theme,next=cur==='dark'?'light':'dark';
    document.documentElement.dataset.theme=next;
    if(S){S.settings.theme=next;S.progress.themes=S.progress.themes||{dark:false,light:false};S.progress.themes[next]=true;save();checkAch();}
    document.querySelector('meta[name=theme-color]').content=next==='dark'?'#0F1218':'#F5F4EE';
    SND.click();updateChrome();if(V==='profile')showView('profile');},
  sound(){if(!S){AU.unlock();toast('🔊 Звук включится после создания профиля','ok');return;}S.settings.sound=!S.settings.sound;save();AU.unlock();AU.setMuted(!S.settings.sound);if(S.settings.sound)SND.click();updateChrome();toast(S.settings.sound?'🔊 Звук включён':'🔇 Звук выключен','ok',1800);},
  'snd-count'(){S.settings.countdown=S.settings.countdown===false;save();SND.click();if(S.settings.countdown)SND.tick(true);showView('profile');},
  'quote-x'(){QUOTE_HIDDEN=true;$('.quote')?.remove();SND.click();},
  'push-set'(t){SND.set();setPushStep(t.dataset.v);closeModal();if(V==='profile'||V==='gym'||V==='house')showView(V);},
  'push-rep'(t){const d=+t.dataset.v;const m=EX[pushId()];
    const cur=S.progress.pushReps||pushRepsFor(GOALS[S.profile.goal].reps+(m.rm||0));
    S.progress.pushReps=clamp(cur+d,3,25);regenUpcoming();save();SND.click();showView('profile');},
  'push-auto'(){const lv=S.tests?.level||'beginner';S.progress.pushStep=lv==='adv'?3:lv==='mid'?2:0;S.progress.pushReps=0;regenUpcoming();save();SND.set();toast('🎯 Ступень отжиманий подобрана по твоему уровню','ok');showView('profile');},
  'push-var'(t){
    const home=t.dataset.home==='1',idx=+t.dataset.v;
    const id=home?(idx<=1?'push_knee':'push_floor'):PUSH_IDS[idx];
    SES.varOv[SES.ex]=id;delete SES.rp[SES.ex];
    S.progress.pushStep=home?(idx<=1?Math.min(pushStep(),1):Math.max(pushStep(),2)):idx;
    SES.hasPush=true;save();SND.set();renderSesBody();
    toast(`🤸 Вариант: ${getEx(id).n}`,'ok',2400);
  },
  'rp-minus'(){const e=sesEx(),m=getEx(e.id);const v=clamp(sesReps()-1,1,50);SES.rp[SES.ex]=v;if(m.push!==undefined){S.progress.pushReps=clamp(v,3,25);}save();SND.click();renderSesBody();},
  'rp-plus'(){const e=sesEx(),m=getEx(e.id);const v=clamp(sesReps()+1,1,50);SES.rp[SES.ex]=v;if(m.push!==undefined){S.progress.pushReps=clamp(v,3,25);}save();SND.click();renderSesBody();},
  'ob-next'(){obRead();if(OB.step===3&&!OB.goal){SND.err();return;}OB.step=Math.min(5,OB.step+1);SND.click();showView('onboarding');},
  'ob-prev'(){obRead();OB.step=Math.max(0,OB.step-1);SND.click();showView('onboarding');},
  'ob-sex'(t){obRead();OB.sex=t.dataset.v;SND.click();showView('onboarding');},
  'ob-goal'(t){obRead();OB.goal=t.dataset.v;SND.set();showView('onboarding');},
  'ob-hours'(t){obRead();OB.hours=+t.dataset.v;SND.click();showView('onboarding');},
  'ob-finish'(){obRead();SND.exDone();
    S=freshState({name:OB.name,sex:OB.sex,age:OB.age?clamp(+OB.age,10,90):null,height:clamp(OB.height,130,220),weight:clamp(OB.weight,35,200),goal:OB.goal,hours:OB.hours});
    save();TEST={push:'',plank:'',pulse:'',plankRun:false};showView('test');},
  'test-plank'(){testRead();
    if(TEST.plankRun){clearInterval(TEST_TICK);TEST_TICK=null;TEST.plankRun=false;TEST.plank=Math.round((Date.now()-TEST.plankStart)/1000);const inp=$('#t-plank');if(inp)inp.value=TEST.plank;const btn=$('#t-plank-btn');if(btn){btn.className='btn btn-b btn-sm';btn.textContent='⏱ Старт';}SND.set();testBadgeRefresh();}
    else{TEST.plankRun=true;TEST.plankStart=Date.now();SND.click();const btn=$('#t-plank-btn');if(btn){btn.className='btn btn-d btn-sm';btn.textContent='⏹ Стоп 0:00';}
      TEST_TICK=setInterval(()=>{const s=Math.round((Date.now()-TEST.plankStart)/1000);const b=$('#t-plank-btn');if(b)b.textContent='⏹ Стоп '+fmtT(s);const inp=$('#t-plank');if(inp)inp.value=s;},250);}
  },
  'test-done'(){testRead();if(TEST.plankRun){clearInterval(TEST_TICK);TEST_TICK=null;TEST.plankRun=false;TEST.plank=Math.round((Date.now()-TEST.plankStart)/1000);}
    const lv=testLevel()||'beginner';const retest=!!S.plan;
    S.tests={push:+TEST.push||0,plank:+TEST.plank||0,pulse:+TEST.pulse||0,level:lv,date:dateKey()};
    S.progress.pushStep=pushStepFromTest(TEST.push,lv);
    if(retest){regenUpcoming();save();checkAch();SND.exDone();toast(`🧪 Уровень: ${LEVEL_NAMES[lv]} · отжимания: ${PUSH_SHORT[pushStep()]}. Будущие тренировки пересобраны`,'ok',4600);showView('profile');}
    else{genPlan(1);save();ensureChallenges();checkAch();SND.finish();CF.rain(120);showView('home');toast('🗺️ План готов: 12 тренировок! Отжимания — по лёгкой ступени, отдых 2 мин 💪','achv',4800);}},
  'test-skip'(){if(TEST_TICK){clearInterval(TEST_TICK);TEST_TICK=null;}TEST.plankRun=false;
    if(S.plan){showView('profile');return;}
    S.tests=null;S.progress.pushStep=0;genPlan(1);save();ensureChallenges();SND.click();showView('home');toast('🌱 Считаем тебя новичком: веса щадящие, отжимания — от скамьи. Тесты можно пройти в профиле!','ok',4600);},
  node(t){openPreview(+t.dataset.i);},
  'preview-start'(t){startSession(+t.dataset.i,t.dataset.replay==='1');},
  'modal-close'(){SND.click();closeModal();},
  scrim(t,e){if(e.target===t&&MODAL_DISMISS)closeModal();},
  'set-done'(){setDone();},
  'wt-minus'(){const m=getEx(sesEx().id);const step=m.dual?1:2.5;SES.wt[SES.ex]=Math.max(m.dual?1:2.5,(SES.wt[SES.ex]??sesEx().weight)-step);save();SND.click();renderSesBody();},
  'wt-plus'(){const m=getEx(sesEx().id);const step=m.dual?1:2.5;SES.wt[SES.ex]=Math.min(300,(SES.wt[SES.ex]??sesEx().weight)+step);save();SND.click();renderSesBody();},
  'timed-skip'(){skipTimed();},
  'rest-skip'(){skipRest();},
  'rest-add'(){addRest();},
  'ses-pause'(){SND.click();pauseSession(false);},
  'ses-resume'(){SND.click();resumeSession();},
  'ses-quit'(){openModal(`<div class="center"><div>${mascot('sad',96)}</div><h2>Уже уходишь?</h2><p class="mut small" style="font-weight:700">Прогресс этой тренировки не сохранится, XP не начислится. Пройденные ранее занятия, сезон и ачивки останутся на месте.</p>
    <div class="mt16"><button class="btn btn-p btn-big" data-action="modal-close">${I('play')} Остаюсь!</button></div>
    <div class="mt8"><button class="btn btn-d btn-big" data-action="ses-quit-yes">Выйти без сохранения</button></div></div>`);},
  'ses-quit-yes'(){const wasHome=!!SES?.homeNode;stopTick();SES=null;S.session=null;save();closeModal();SND.err();showView(wasHome?'house':'home');toast('Тренировка отменена. Возвращайся скорее! 💪','warn');},
  'ses-info'(t){const eq=t.dataset.eq;if(eq==='home'||eq==='floor')openExInfo(t.dataset.ex);else openExInfo(t.dataset.ex);},
  exinfo(t){openExInfo(t.dataset.id);},
  'ses-acc'(){$('#ses-acc')?.classList.toggle('open');SND.click();},
  'fb-opt'(t){fbAnswer(t.dataset.v);},
  'fb-skip'(){closeModal();finalize({diff:null,mood:null,rest:null});},
  'res-home'(){SND.click();const home=RES?.home;RES=null;ACH_JUST.clear();showView(home?'house':'home');},
  'season-new'(){newSeason();},
  equip(t){openEquip(t.dataset.id);},
  'gym-filter'(t){GYM_F=t.dataset.v;SND.click();$$('.filters .fchip').forEach(c=>c.classList.toggle('on',c.dataset.v===GYM_F));$('#gymgrid').innerHTML=gymGrid();},
  'ach-filter'(t){ACH_F=t.dataset.v;SND.click();$$('.filters .fchip').forEach(c=>c.classList.toggle('on',c.dataset.v===ACH_F));$('#achgrid').innerHTML=achGrid();},
  'ach-open'(t){openAch(t.dataset.id);},
  'house-dur'(t){S.home.dur=+t.dataset.v;save();SND.click();showView('house');},
  'house-focus'(t){S.home.focus=t.dataset.v;save();SND.set();showView('house');},
  'house-start'(){startHome();},
  'chal-claim'(t){const c=S.challenges.find(x=>x.id===t.dataset.id);if(!c||c.claimed||chalProg(c)<c.t)return;
    c.claimed=true;addGems(c.g);gainXp(c.x);save();SND.claim();CF.burst(innerWidth/2,innerHeight*.3,60);
    toast(`${c.e} Награда получена: +${c.g}💎${c.x?' +'+c.x+' XP':''}!`,'achv');checkAch();showView('awards');},
  'freeze-buy'(){const p=S.progress;if(p.gems<50||p.freezes>=2){SND.err();return;}p.gems-=50;p.freezes++;save();SND.claim();updateChrome();toast('❄️ Заморозка куплена! Серия под защитой.','ok');showView('awards');},
  rec(t){$('#rec-'+t.dataset.i)?.classList.toggle('open');SND.click();},
  async 'rem-toggle'(){const r=S.settings.reminders;
    if(!r.on){
      if('Notification' in window&&Notification.permission!=='granted'){
        try{const perm=await Notification.requestPermission();
          if(perm==='denied'){SND.err();toast('⛔ Браузер запретил уведомления. Разрешить можно в настройках сайта.','err');r.on=false;save();showView('profile');return;}
        }catch(e){}
      }
      r.on=true;S.progress.remindOn=true;REM.start();SND.set();toast('🔔 Умные напоминания включены!','ok');checkAch();
    }else{r.on=false;REM.stop();SND.click();toast('🔕 Напоминания выключены','ok',2000);}
    save();showView('profile');},
  'rem-auto'(){const r=S.settings.reminders;r.auto=!r.auto;save();SND.click();showView('profile');},
  'rem-guard'(){const r=S.settings.reminders;r.guard=!r.guard;save();SND.click();showView('profile');},
  'rem-test'(){SND.click();showNote('🔔 Тест GymQuest','Так выглядит напоминание. «Серия под угрозой!» придёт вечером, если не потренируешься.');},
  async 'pf-install'(){if(!DEFERRED_INSTALL){toast('📲 Установка доступна в браузере Chrome/Edge через localhost или https-хостинг','warn');return;}
    DEFERRED_INSTALL.prompt();try{await DEFERRED_INSTALL.userChoice;}catch(e){}DEFERRED_INSTALL=null;const b=$('#pf-install');if(b)b.style.display='none';},
  'prof-pdf-plan'(){exportPDF(false);},
  'prof-pdf-full'(){exportPDF(true);},
  'prof-save'(){const p=S.profile;
    const name=$('#pf-name').value.trim(),h=clamp(+$('#pf-height').value||p.height,130,220),w=clamp(+$('#pf-weight').value||p.weight,35,200),age=+$('#pf-age').value||null;
    const sex=$('#pf-sex').value,goal=$('#pf-goal').value,hours=+$('#pf-hours').value,rest=+$('#pf-rest').value;
    const goalChanged=goal!==p.goal||hours!==p.hours;
    if(w!==p.weight)S.weightLog.push({d:dateKey(),kg:w});
    Object.assign(p,{name,height:h,weight:w,age:age?clamp(age,10,90):null,sex,goal,hours});
    S.settings.restOverride=rest;
    if(goalChanged){const keep=S.plan.nodes.map(n=>({i:n.i,done:n.done,tpl:n.tpl}));genPlan(S.plan.season);keep.forEach(k=>{const n=buildNode(k.i,k.tpl);n.done=k.done;S.plan.nodes[k.i]=n;});}
    regenUpcoming();save();checkAch();SND.set();toast('💾 Сохранено! Будущие тренировки обновлены под тебя.','ok');showView('profile');},
  'prof-retest'(){TEST={push:S.tests?.push||'',plank:S.tests?.plank||'',pulse:S.tests?.pulse||'',plankRun:false};SND.click();showView('test');},
  'prof-export'(){const blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='gymquest-backup-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);SND.click();S.progress.backupDone=true;save();checkAch();toast('📦 Бэкап скачан','ok');},
  'prof-import'(){$('#importFile').click();},
  'prof-reset'(){openModal(`<div class="center"><div>${mascot('sad',96)}</div><h2>Сбросить всё?</h2><p class="mut small" style="font-weight:700">Профиль, план, XP, серия и все 35 ачивок будут удалены навсегда.</p>
    <div class="mt16"><button class="btn btn-p btn-big" data-action="modal-close">Нет, я передумал</button></div>
    <div class="mt8"><button class="btn btn-d btn-big" data-action="prof-reset-yes">${I('trash')} Да, удалить всё</button></div></div>`);},
  'prof-reset-yes'(){try{localStorage.removeItem(LS);localStorage.removeItem('gymquest_v1');}catch(e){}location.reload();},
  'resume-yes'(){closeModal();SES=S.session;SES.rp||(SES.rp={});SES.varOv||(SES.varOv={});
    const gap=Date.now()-(SES.savedAt||Date.now());SES.pausedTotal+=gap;SES.restEnds+=gap;SES.timedEnds+=gap;SES.paused=false;
    if(SES.phase==='feedback'){FB={step:0,diff:null,mood:null,rest:null};showView('session');openFeedback();stopTick();}
    else{showView('session');startTick();}SND.click();},
  'resume-no'(){S.session=null;SES=null;save();closeModal();SND.err();showView('home');}
};
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-action]');if(!t)return;
  const a=t.dataset.action;if(a==='nav'||t.tagName==='A')e.preventDefault();
  const fn=ACTIONS[a];if(fn)fn(t,e);
});
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='ob-height'||id==='ob-weight'){const r=e.target,v=+r.value;r.style.setProperty('--fill',((v-r.min)/(r.max-r.min)*100)+'%');
    if(id==='ob-height'){OB.height=v;$('#ob-h-v').innerHTML=v+' <small>см</small>';}else{OB.weight=v;$('#ob-w-v').innerHTML=v+' <small>кг</small>';}
    const b=$('#ob-bmi');if(b){b.textContent=bmiTxt();b.className='chip '+bmiCls();}}
  if(id==='ob-name')OB.name=e.target.value;
  if(id==='ob-age')OB.age=e.target.value;
  if(id==='gym-q'){GYM_Q=e.target.value;$('#gymgrid').innerHTML=gymGrid();}
  if(id==='t-push'){TEST.push=e.target.value;testBadgeRefresh();}
  if(id==='t-plank'&&!TEST.plankRun){TEST.plank=e.target.value;testBadgeRefresh();}
  if(id==='t-pulse'){TEST.pulse=e.target.value;testBadgeRefresh();}
  if(id==='rem-time'){S.settings.reminders.time=e.target.value||'18:00';S.settings.reminders.auto=false;save();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='importFile'){const f=e.target.files[0];if(!f)return;
    const rd=new FileReader();rd.onload=()=>{try{const obj=JSON.parse(rd.result);
      if(!obj.profile||!obj.progress||!obj.plan)throw 0;
      S=obj;S.achMigrated=false;migrate();repairPlanFromHistory();checkAch({quiet:true});
      toast('📥 Прогресс импортирован!','ok');document.documentElement.dataset.theme=S.settings?.theme||'dark';AU.setMuted(S.settings?.sound===false);REM.init();showView('home');}
      catch(err){SND.err();toast('⛔ Файл не похож на бэкап GymQuest','err');}};
    rd.readAsText(f);e.target.value='';}
  if(e.target.id==='rem-time'&&V==='profile')showView('profile');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(modalOpen()&&MODAL_DISMISS)closeModal();else if(V==='session'&&SES&&!SES.paused&&SES.phase!=='feedback')pauseSession(false);}
  if(V==='session'&&!modalOpen()&&(e.code==='Space'||e.code==='Enter')&&!/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(e.target.tagName)){e.preventDefault();primarySession();}
});
let RZ=null;
addEventListener('resize',()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(V==='home')drawPath();},180);});

/* ================= INIT ================= */
(function init(){
  applyAppleIcon();
  S=load();if(S){migrate();repairPlanFromHistory();}
  CF.init();
  const theme=S?.settings?.theme||'dark';
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#0F1218':'#F5F4EE';
  if('serviceWorker' in navigator&&location.protocol!=='file:'){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
  if(!S){showView('onboarding');return;}
  AU.setMuted(S.settings.sound===false);
  checkStreakOnLoad();ensureChallenges();REM.init();
  if(!S.plan){TEST={push:'',plank:'',pulse:'',plankRun:false};showView('test');return;}
  checkAch({quiet:true});
  showView('home');
  if(S.session&&S.session.phase){
    const t=S.session.homeNode?.t||S.plan.nodes[S.session.nodeIdx]?.t||'Тренировка';
    openModal(`<div class="center"><div>${mascot('strong',100)}</div><h2>Незавершённая тренировка!</h2>
      <p class="mut small" style="font-weight:700">«${esc(t)}» — продолжить с того же места?</p>
      <div class="mt16"><button class="btn btn-p btn-big" data-action="resume-yes">${I('play')} Продолжить</button></div>
      <div class="mt8"><button class="btn btn-ghost btn-big" data-action="resume-no">Начать заново позже</button></div></div>`,{dismiss:false});
  } else {
    const name=S.profile.name?', '+esc(S.profile.name):'';
    setTimeout(()=>toast(`👋 С возвращением${name}! Жимик уже размял блины.`,'ok',3200),700);
  }
})();
