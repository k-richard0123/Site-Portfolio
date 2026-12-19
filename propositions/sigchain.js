/* Accueil : la chaîne capteur → affichage, en vrai. Le geste du visiteur (souris ou doigt) est le signal
   d'entrée ; chaque étage montre ce que ce signal devient : brut et bruité, filtré, numérisé, stocké en
   binaire, puis affiché sur une barre de 10 LED (comme l'indicateur UV). Sans geste, un signal de démo tourne. */
{
const {hooks,RM}=window.PF;
const pad=document.getElementById("sigpad"),cv=document.getElementById("sigcv");
if(pad&&cv){
const ctx=cv.getContext("2d");
const probe=n=>{const s=document.createElement("span");s.style.cssText=`position:absolute;visibility:hidden;color:var(${n})`;pad.appendChild(s);return s};
const P={ink:probe("--ink"),muted:probe("--muted"),line:probe("--line"),acc:probe("--accent"),bg:probe("--bg")};
let C={};const colors=()=>{for(const k in P)C[k]=getComputedStyle(P[k]).color};
const N=140;
const raw=new Array(N).fill(0),filt=new Array(N).fill(0),quant=new Array(N).fill(0);
let f=0,q=0,frame=0,t=0,lastIn=-9,py=0,codes=[],W=0,H=0,dpr=1,vert=false,visible=true;

const L=()=>{const l=PF.lang(),tt=T[l];return[
  [l==="fr"?"Capteur":"Sensor",l==="fr"?"votre geste":"your gesture"],[tt.c1,tt.c1s],[tt.c2,l==="fr"?"échantillonnage, 3 bits":"sampling, 3 bits"],[tt.c3,tt.c3s],[l==="fr"?"Affichage":"Display",l==="fr"?"10 LED":"10 LEDs"]]};

function size(){const r=pad.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;vert=W<620;H=vert?5*120:210;
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";colors()}
const panes=()=>{const g=vert?10:16,out=[];
  for(let i=0;i<5;i++){if(vert)out.push({x:0,y:i*120,w:W,h:120-g});else{const w=(W-g*4)/5;out.push({x:i*(w+g),y:0,w,h:H})}}return out};

pad.addEventListener("pointermove",e=>{const r=pad.getBoundingClientRect();py=Math.max(-1,Math.min(1,((vert?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)-.5)*-2.4));lastIn=t},{passive:true});
pad.addEventListener("pointerdown",e=>{const r=pad.getBoundingClientRect();py=Math.max(-1,Math.min(1,((vert?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)-.5)*-2.4));lastIn=t});

function step(){
  t+=1/60;frame++;
  const live=t-lastIn<1.6;
  const src=live?py:.55*Math.sin(t*2.1)+.25*Math.sin(t*5.3+1)+.12*Math.sin(t*.7);
  const v=Math.max(-1,Math.min(1,src+(Math.random()-.5)*.38));
  f+=(v-f)*.14;
  if(frame%6===0){q=Math.round((f+1)/2*7);codes.unshift(q.toString(2).padStart(3,"0"));codes=codes.slice(0,5)}
  raw.push(v);raw.shift();filt.push(f);filt.shift();quant.push(q/7*2-1);quant.shift();
  return live;
}
function trace(arr,p,col,w,stair){
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineJoin="round";ctx.beginPath();
  const top=p.y+(vert?8:30),h=p.h-(vert?44:62);
  arr.forEach((a,i)=>{const x=p.x+10+i/(N-1)*(p.w-20),y=top+h/2-a*h/2*.9;
    if(!i)ctx.moveTo(x,y);else if(stair){ctx.lineTo(x,ctx._ly);ctx.lineTo(x,y)}else ctx.lineTo(x,y);ctx._ly=y});
  ctx.stroke();
}
function draw(live){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const ps=panes(),lab=L();
  ps.forEach((p,i)=>{
    ctx.fillStyle=C.bg;ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(p.x,p.y,p.w,p.h,12);ctx.fill();ctx.stroke();
    /* grille d'oscilloscope */
    ctx.strokeStyle=C.line;ctx.globalAlpha=.45;ctx.beginPath();
    for(let k=1;k<4;k++){const y=p.y+30+(p.h-62)*k/4;ctx.moveTo(p.x+10,y);ctx.lineTo(p.x+p.w-10,y)}ctx.stroke();ctx.globalAlpha=1;
    ctx.fillStyle=C.ink;ctx.font="600 14px 'Inter Tight',sans-serif";ctx.textBaseline="alphabetic";ctx.fillText(lab[i][0],p.x+12,p.y+p.h-14-(vert?0:14));
    if(!vert){ctx.fillStyle=C.muted;ctx.font="13px 'Inter Tight',sans-serif";ctx.fillText(lab[i][1],p.x+12,p.y+p.h-12)}
    else{ctx.fillStyle=C.muted;ctx.font="13px 'Inter Tight',sans-serif";ctx.fillText(lab[i][1],p.x+12+ctx.measureText(lab[i][0]).width+40,p.y+p.h-14)}
  });
  const [a,b,c,d,e]=ps;
  trace(raw,a,C.acc,1.4);
  trace(filt,b,C.acc,2.6);
  trace(quant,c,C.acc,2.2,true);
  /* points d'échantillonnage */
  ctx.fillStyle=C.ink;for(let i=N-1-(frame%6);i>=0;i-=6){const tp=c.y+(vert?8:30),hh=c.h-(vert?44:62),x=c.x+10+i/(N-1)*(c.w-20),y=tp+hh/2-quant[i]*hh/2*.9;ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill()}
  /* données : les derniers codes binaires qui défilent */
  ctx.textAlign="center";
  codes.forEach((s,i)=>{ctx.globalAlpha=1-i*.18;ctx.fillStyle=i?C.muted:C.acc;ctx.font=`${i?500:700} ${i?15:26}px 'Inter Tight',sans-serif`;
    const yy=vert?d.y+38:d.y+58+i*22+(i?10:0);const xx=vert?d.x+d.w*.3+i*56:d.x+d.w/2;ctx.fillText(s,xx,yy)});
  ctx.globalAlpha=1;ctx.textAlign="start";
  /* affichage : 10 LED, comme le bargraphe LM3914 */
  const lvl=Math.round((filt[N-1]+1)/2*10),n=10,bw=(e.w-40)/n;
  for(let i=0;i<n;i++){const on=i<lvl,hh=(e.h-70)*(.3+.7*(i+1)/n);ctx.fillStyle=on?C.acc:C.line;ctx.globalAlpha=on?1:.6;
    ctx.beginPath();ctx.roundRect(e.x+20+i*bw+2,e.y+(vert?e.h-40:e.h-44)-hh*(vert?.55:1),bw-4,hh*(vert?.55:1),3);ctx.fill()}
  ctx.globalAlpha=1;
  /* liaisons entre les étages, avec un point qui avance */
  for(let i=0;i<4;i++){const p=ps[i],q2=ps[i+1];ctx.strokeStyle=C.acc;ctx.lineWidth=2;ctx.beginPath();
    if(vert){const x=p.x+p.w-28;ctx.moveTo(x,p.y+p.h);ctx.lineTo(x,q2.y)}else{const y=p.y+28;ctx.moveTo(p.x+p.w,y);ctx.lineTo(q2.x,y)}ctx.stroke()}
  /* invite */
  if(!live){ctx.fillStyle=C.muted;ctx.font="500 13px 'Inter Tight',sans-serif";const s=(vert?"↔ ":"↕ ")+(PF.lang()==="fr"?"bougez ici":"move here");ctx.fillText(s,a.x+12,a.y+20)}
  else{ctx.fillStyle=C.acc;ctx.beginPath();ctx.arc(a.x+16,a.y+16,4,0,7);ctx.fill();ctx.fillStyle=C.ink;ctx.font="500 13px 'Inter Tight',sans-serif";ctx.fillText(PF.lang()==="fr"?"en direct":"live",a.x+26,a.y+20)}
}
function loop(){const live=step();draw(live);if(visible&&!RM)requestAnimationFrame(loop)}
new IntersectionObserver(es=>{const was=visible;visible=es[0].isIntersecting;if(visible&&!was&&!RM)requestAnimationFrame(loop)}).observe(pad);
addEventListener("resize",size);matchMedia("(prefers-color-scheme: dark)").addEventListener("change",colors);
new MutationObserver(colors).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
hooks.render.push(()=>{if(RM)draw(false)});
size();for(let i=0;i<N;i++)step();if(RM)draw(false);else requestAnimationFrame(loop);
}
}
