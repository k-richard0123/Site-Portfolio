/* Projets : une carte électronique que le signal traverse au rythme du défilement.
   Quand le signal arrive sur la puce d'un projet, la fiche du projet apparaît à côté. */
{
const {esc,openProject,RM,hooks}=window.PF;
const sec=document.getElementById("journey");
if(sec){
const svg=document.getElementById("board"),view=document.getElementById("j-view"),card=document.getElementById("j-card"),count=document.getElementById("j-count"),hint=document.getElementById("j-hint");
const NS="http://www.w3.org/2000/svg";
const BW=3000,BH=1400;

/* tracé du signal : segments droits avec des coudes à 45°, une puce par projet */
const P=[[40,760],[340,760],[520,580],[640,580],[900,580],[1160,840],[1300,840],[1560,840],[1800,600],[1960,600],[2200,600],[2440,840],[2600,840],[2960,840]];
const ST=[3,6,9,12];
const cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
const TOTAL=cum[cum.length-1],SD=ST.map(i=>cum[i]);
const at=d=>{d=Math.max(0,Math.min(TOTAL,d));let i=1;while(i<P.length-1&&cum[i]<d)i++;const k=(d-cum[i-1])/(cum[i]-cum[i-1]||1);return[P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]};
const pts=P.map(p=>p.join(",")).join(" ");

/* décor : pistes, vias et petits composants, toujours les mêmes (générateur pseudo-aléatoire fixe) */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let deco="";
for(let n=0;n<46;n++){
  let x=Math.round(rnd()*BW/20)*20,y=Math.round(rnd()*BH/20)*20,d=`M${x} ${y}`;
  for(let s=0;s<3;s++){const L=60+rnd()*260,dir=Math.floor(rnd()*4);
    if(dir===0)x+=L;else if(dir===1)y+=(rnd()<.5?-1:1)*L*.6;else{const q=L*.5;x+=q;y+=(dir===2?q:-q)}
    x=Math.max(30,Math.min(BW-30,x));y=Math.max(30,Math.min(BH-30,y));d+=` L${x.toFixed(0)} ${y.toFixed(0)}`}
  deco+=`<path class="dt" d="${d}"/><circle class="via" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="7"/>`;
}
for(let n=0;n<34;n++){const x=60+rnd()*(BW-120),y=60+rnd()*(BH-120),r=rnd()<.5;
  deco+=r?`<g class="smd" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><rect x="-14" y="-7" width="28" height="14" rx="2"/><rect class="cap" x="-14" y="-7" width="6" height="14"/><rect class="cap" x="8" y="-7" width="6" height="14"/></g>`
          :`<g class="smd" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(90)"><rect x="-18" y="-9" width="36" height="18" rx="2"/><rect class="cap" x="-18" y="-9" width="7" height="18"/><rect class="cap" x="11" y="-9" width="7" height="18"/></g>`}

/* bus de pistes parallèles qui partent des puces */
const bus=(x,y,dx,dy,n,len,gap)=>{let s="";for(let i=0;i<n;i++){const ox=dy?(i-(n-1)/2)*gap:0,oy=dx?(i-(n-1)/2)*gap:0;
  const x0=x+ox,y0=y+oy,x1=x0+dx*len,y1=y0+dy*len,x2=x1+(dx?dx*60:60),y2=y1+(dy?dy*60:60);
  s+=`<path class="bus" d="M${x0} ${y0} L${x1} ${y1} L${x2} ${y2}"/><circle class="via" cx="${x2}" cy="${y2}" r="6"/>`}return s};
const pins=(w,h,n,len)=>{let s="";const step=w/(n+1);for(let i=1;i<=n;i++){const p=-w/2+i*step;
  s+=`<rect class="pin" x="${p-4}" y="${-h/2-len}" width="8" height="${len}"/><rect class="pin" x="${p-4}" y="${h/2}" width="8" height="${len}"/><rect class="pin" x="${-w/2-len}" y="${p-4}" width="${len}" height="8"/><rect class="pin" x="${w/2}" y="${p-4}" width="${len}" height="8"/>`}return s};
const sidePins=(w,h,n,len)=>{let s="";const step=w/(n+1);for(let i=1;i<=n;i++){const p=-w/2+i*step;s+=`<rect class="pin" x="${p-5}" y="${-h/2-len}" width="10" height="${len}"/><rect class="pin" x="${p-5}" y="${h/2}" width="10" height="${len}"/>`}return s};

const [s1,s2,s3,s4]=ST.map(i=>P[i]);
const chips=[
 /* 1. FPGA en boîtier QFP */
 `<g class="chip" data-k="0" transform="translate(${s1[0]} ${s1[1]})">${bus(0,-150,0,-1,8,140,22)}${bus(0,150,0,1,8,120,22)}
   <rect class="body" x="-130" y="-130" width="260" height="260" rx="10"/>${pins(260,260,14,22)}
   <circle class="dot" cx="-100" cy="-100" r="9"/><text class="big" y="-6" text-anchor="middle">FPGA</text><text class="sm" y="34" text-anchor="middle">Nexys 4 · VHDL</text>
   <text class="silk" x="-130" y="-170">U1</text></g>`,
 /* 2. photodiode UV, ampli LMC6482, bargraphe LM3914 et 10 LED */
 `<g class="chip" data-k="1" transform="translate(${s2[0]} ${s2[1]})">${bus(-40,90,0,1,4,100,26)}
   <g transform="translate(-190 -150)"><rect class="body" x="-46" y="-46" width="92" height="92" rx="8"/><circle class="lens" r="28"/><text class="silk" x="-46" y="-62">D1 · UV-B</text></g>
   <path class="trace-s" d="M-190 -104 V-40 L-120 0"/>
   <rect class="body" x="-90" y="-60" width="180" height="120" rx="8"/>${sidePins(180,120,4,20)}
   <text class="mid" y="-4" text-anchor="middle">LMC6482</text><text class="sm" y="30" text-anchor="middle">AOP</text>
   <g transform="translate(250 -10)"><rect class="body" x="-70" y="-40" width="140" height="80" rx="6"/>${sidePins(140,80,5,16)}<text class="sm" y="10" text-anchor="middle">LM3914</text></g>
   <path class="trace-s" d="M90 0 H180"/>
   <g transform="translate(200 90)">${Array.from({length:10},(_,i)=>`<rect class="led" style="--i:${i}" x="${i*20}" y="0" width="14" height="34" rx="3"/>`).join("")}<text class="silk" x="0" y="64">LED 1–10</text></g>
   <text class="silk" x="-90" y="-80">U2</text></g>`,
 /* 3. module ESP32 avec antenne, capteur SHT31, horloge DS3231, carte microSD */
 `<g class="chip" data-k="2" transform="translate(${s3[0]} ${s3[1]})">${bus(0,-170,0,-1,6,110,24)}
   <rect class="body" x="-150" y="-110" width="300" height="220" rx="10"/>
   <path class="ant" d="M-120 -96 h40 v26 h30 v-26 h30 v26 h30 v-26 h30 v26 h30 v-26 h20"/>
   <rect class="shield" x="-120" y="-50" width="240" height="140" rx="6"/><text class="big" y="34" text-anchor="middle">ESP32</text>
   ${Array.from({length:12},(_,i)=>`<rect class="pin" x="${-150-18}" y="${-96+i*17}" width="18" height="8"/><rect class="pin" x="150" y="${-96+i*17}" width="18" height="8"/>`).join("")}
   <g transform="translate(-40 220)"><rect class="body" x="-50" y="-34" width="100" height="68" rx="6"/><text class="sm" y="8" text-anchor="middle">SHT31</text></g>
   <g transform="translate(150 230)"><rect class="body" x="-60" y="-34" width="120" height="68" rx="6"/>${sidePins(120,68,4,14)}<text class="sm" y="8" text-anchor="middle">DS3231</text></g>
   <g transform="translate(-260 40)"><rect class="body" x="-60" y="-80" width="120" height="160" rx="8"/><rect class="shield" x="-44" y="-62" width="88" height="70" rx="4"/><text class="sm" y="56" text-anchor="middle">microSD</text></g>
   <text class="silk" x="-150" y="-130">U3</text></g>`,
 /* 4. carte web : connecteur et repères de carte */
 `<g class="chip" data-k="3" transform="translate(${s4[0]} ${s4[1]})">${bus(0,120,0,1,5,90,24)}
   <rect class="body" x="-120" y="-90" width="240" height="180" rx="12"/>${sidePins(240,180,8,18)}
   <path class="map" d="M-90 -50 L-36 -62 L30 -46 L90 -60 V40 L30 56 L-36 40 L-90 54 Z"/>
   ${[[-50,-8],[4,-22],[52,10],[-10,26]].map(([x,y],i)=>`<path class="mpin" style="--i:${i}" d="M${x} ${y} c-12 -14 -12 -30 0 -30 s12 16 0 30z"/>`).join("")}
   <text class="sm" y="88" text-anchor="middle" dy="-8">Leaflet · JS</text>
   <text class="silk" x="-120" y="-110">U4</text></g>`
];

svg.setAttribute("width",BW);svg.setAttribute("height",BH);
svg.innerHTML=`<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.6" class="gdot"/></pattern></defs>
 <rect class="pcb" x="0" y="0" width="${BW}" height="${BH}" rx="40"/><rect x="0" y="0" width="${BW}" height="${BH}" rx="40" fill="url(#grid)"/>
 ${[[60,60],[BW-60,60],[60,BH-60],[BW-60,BH-60]].map(([x,y])=>`<circle class="hole" cx="${x}" cy="${y}" r="22"/>`).join("")}
 <g>${deco}</g>
 <g class="edge"><rect x="0" y="700" width="40" height="120"/>${[0,1,2,3,4].map(i=>`<rect class="pin" x="0" y="${708+i*22}" width="40" height="12"/>`).join("")}<path class="wave" d="M70 690 q15 -30 30 0 t30 0 t30 0 t30 0"/><text class="silk" x="70" y="650">SIGNAL IN</text></g>
 <g class="edge" transform="translate(${BW-40} 0)"><rect x="0" y="780" width="40" height="120"/>${[0,1,2,3,4].map(i=>`<rect class="pin" x="0" y="${788+i*22}" width="40" height="12"/>`).join("")}<text class="silk" x="-150" y="760">OUT</text></g>
 <polyline class="track" points="${pts}"/><polyline class="lit" id="lit" points="${pts}" style="stroke-dasharray:${TOTAL};stroke-dashoffset:${TOTAL}"/>
 ${chips.join("")}
 <g id="sig"><circle class="halo2" r="40"/><circle class="halo" r="24"/><circle class="core" r="11"/></g>`;
const lit=svg.querySelector("#lit"),sig=svg.querySelector("#sig"),chipEls=[...svg.querySelectorAll(".chip")];

/* défilement → distance parcourue : on avance, puis on s'arrête sur chaque puce */
const W=[1,.9,1,.9,1,.9,1,.9,.5],SUM=W.reduce((a,b)=>a+b,0);
function mapProgress(p){
  let acc=0,from=0;
  for(let i=0;i<W.length;i++){const w=W[i]/SUM;const seg=i>>1;
    if(p<=acc+w||i===W.length-1){const k=Math.min(1,Math.max(0,(p-acc)/w));
      if(i%2===0){const to=i===W.length-1?TOTAL:SD[seg];const e=k<.5?2*k*k:1-((-2*k+2)**2)/2;return{d:from+(to-from)*e,k:-1}}
      return{d:SD[seg],k:seg}}
    acc+=w;if(i%2===0)from=i===W.length-1?TOTAL:SD[seg]}
  return{d:TOTAL,k:-1};
}
const holdAt=k=>{let acc=0;for(let i=0;i<=2*k;i++)acc+=W[i]/SUM;return acc+W[2*k+1]/SUM/2};

const flat=()=>sec.classList.contains("flat");
const cardHTML=k=>{const p=PROJECTS[k],l=PF.lang(),c=p[l],t=T[l],tags=(l==="en"&&p.tagsEn)||p.tags;
  return `<div class="art in">${ART[p.art]||""}</div><div class="jc-b"><p class="jc-n">${esc(l==="fr"?`Projet ${k+1} sur ${PROJECTS.length}`:`Project ${k+1} of ${PROJECTS.length}`)}${p.status==="wip"?` · <span class="wip">${esc(t.wip)}</span>`:""}</p>
   <h3>${esc(c.t)}</h3><p class="jc-ctx">${esc(c.ctx)}</p><p class="jc-s">${esc(c.s)}</p><div class="tags">${tags.map(x=>`<span>${esc(x)}</span>`).join("")}</div>
   <button class="btn primary" type="button" data-open="${esc(p.id)}">${esc(t.details)}</button></div>`};

let cur={d:0,x:0,y:0,s:1},tgt={d:0},shown=-2,raf=0,first=true;
const CARD_H=330;
function camera(){
  const w=view.clientWidth,h=view.clientHeight,mob=w<760;
  const s=mob?Math.max(.34,w/760):Math.min(1.1,Math.max(.45,w/1500));
  /* téléphone : la puce se place entre les boutons du haut et la fiche du bas */
  return{s,fx:mob?w*.5:w*.34,fy:mob?Math.max(150,(130+h-CARD_H)/2):h*.5};
}
function frame(){
  raf=0;
  cur.d+=(tgt.d-cur.d)*(RM||first?1:.16);first=false;
  const [x,y]=at(cur.d),c=camera();
  svg.style.transform=`translate(${(c.fx-x*c.s).toFixed(1)}px,${(c.fy-y*c.s).toFixed(1)}px) scale(${c.s.toFixed(4)})`;
  lit.style.strokeDashoffset=(TOTAL-cur.d).toFixed(1);
  sig.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  chipEls.forEach((g,i)=>g.classList.toggle("on",cur.d>=SD[i]-6));
  if(Math.abs(tgt.d-cur.d)>.5)raf=requestAnimationFrame(frame);
}
function update(){
  if(flat())return;
  const r=sec.getBoundingClientRect(),run=sec.offsetHeight-innerHeight,p=run>0?Math.min(1,Math.max(0,-r.top/run)):0;
  const m=mapProgress(p);tgt.d=m.d;
  if(m.k!==shown){shown=m.k;
    if(m.k>=0){card.innerHTML=cardHTML(m.k);card.classList.remove("show");void card.offsetWidth;card.classList.add("show")}else card.classList.remove("show");
    hint.classList.toggle("off",p>.02);
    const near=m.k>=0?m.k:Math.min(3,Math.floor(p*4));
    count.textContent=(PF.lang()==="fr"?"Projet ":"Project ")+(near+1)+" / "+PROJECTS.length;
    sec.querySelector('[data-j="-1"]').disabled=p<holdAt(0)-.01;sec.querySelector('[data-j="1"]').disabled=p>holdAt(3)-.01}
  if(!raf)raf=requestAnimationFrame(frame);
}
function go(dir){
  const r=sec.getBoundingClientRect(),run=sec.offsetHeight-innerHeight,p=-r.top/run;
  let k=0;const H=[0,1,2,3].map(holdAt);
  if(dir>0)k=H.findIndex(h=>h>p+.01);else{k=-1;H.forEach((h,i)=>{if(h<p-.01)k=i})}
  if(k<0)k=dir>0?3:0;
  scrollTo({top:r.top+scrollY+run*H[k],behavior:RM?"auto":"smooth"});
}
function render(){
  const l=PF.lang();
  document.getElementById("j-skip").textContent=l==="fr"?"Passer l'animation ↓":"Skip the animation ↓";
  hint.textContent=l==="fr"?"Faites défiler : le signal traverse la carte et s'arrête sur chaque projet.":"Scroll: the signal runs across the board and stops at each project.";
  sec.querySelector('[data-j="-1"]').setAttribute("aria-label",l==="fr"?"Projet précédent":"Previous project");
  sec.querySelector('[data-j="1"]').setAttribute("aria-label",l==="fr"?"Projet suivant":"Next project");
  if(flat()){card.innerHTML=PROJECTS.map((_,k)=>`<article class="j-flat">${cardHTML(k)}</article>`).join("");return}
  shown=-2;update();
}
/* aimant : quand on arrête de défiler près d'une puce, la page s'y place toute seule */
let snapT=0,snapping=false;
function snap(){
  if(flat()||document.querySelector("dialog[open]"))return;
  const r=sec.getBoundingClientRect(),run=sec.offsetHeight-innerHeight;if(r.top>0||r.bottom<innerHeight)return;
  const p=-r.top/run,reach=(W[0]/SUM)*.55+(W[1]/SUM)*.5;
  let best=-1,dist=1;[0,1,2,3].forEach(k=>{const d=Math.abs(p-holdAt(k));if(d<dist){dist=d;best=k}});
  if(best<0||dist>reach||dist<(W[1]/SUM)*.35)return;
  snapping=true;scrollTo({top:r.top+scrollY+run*holdAt(best),behavior:RM?"auto":"smooth"});setTimeout(()=>snapping=false,700);
}
addEventListener("scroll",()=>{if(snapping)return;clearTimeout(snapT);snapT=setTimeout(snap,160)},{passive:true});
sec.classList.toggle("flat",RM);
sec.addEventListener("click",e=>{const o=e.target.closest("[data-open]");if(o)openProject(o.dataset.open);const j=e.target.closest("[data-j]");if(j)go(+j.dataset.j)});
hooks.render.push(render);hooks.scroll.push(update);hooks.resize.push(()=>{first=true;update()});
render();
}
}
