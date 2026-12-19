/* Contact : effet « Venom ». Une goutte suit la souris dans le bloc contact ; près d'un moyen de
   me contacter, elle lance un filament vers lui et le bouton est attiré vers la souris. */
{
const card=document.querySelector(".card-c");
const fine=matchMedia("(hover: hover) and (pointer: fine)").matches,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(card&&fine&&!RM){
const cv=document.createElement("canvas");cv.className="venom";cv.setAttribute("aria-hidden","true");card.prepend(cv);
const ctx=cv.getContext("2d");
const RANGE=190;
let W=0,H=0,dpr=1,m={x:0,y:0,in:false},b={x:0,y:0,r:0},t=0,raf=0;
const size=()=>{const r=card.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px"};
const targets=()=>[...card.querySelectorAll(".btn,.copy")];
card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;if(!m.in){m.in=true;b.x=m.x;b.y=m.y}if(!raf)raf=requestAnimationFrame(loop)});
card.addEventListener("pointerleave",()=>{m.in=false;targets().forEach(el=>{el.style.transform="";el.classList.remove("bit")})});
addEventListener("resize",size);size();

function tendril(x0,y0,x1,y1,w0,w1,k){
  const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  const wob=Math.sin(t*3+k)*L*.12,cx=x0+dx*.5+nx*wob,cy=y0+dy*.5+ny*wob;
  ctx.beginPath();
  ctx.moveTo(x0+nx*w0,y0+ny*w0);ctx.quadraticCurveTo(cx+nx*(w0+w1)*.35,cy+ny*(w0+w1)*.35,x1+nx*w1,y1+ny*w1);
  ctx.lineTo(x1-nx*w1,y1-ny*w1);ctx.quadraticCurveTo(cx-nx*(w0+w1)*.35,cy-ny*(w0+w1)*.35,x0-nx*w0,y0-ny*w0);
  ctx.closePath();ctx.fill();
}
function loop(){
  raf=0;t+=.016;
  const cr=card.getBoundingClientRect();
  let pull={x:0,y:0};const hits=[];
  targets().forEach((el,k)=>{
    const r=el.getBoundingClientRect(),cx=r.left-cr.left+r.width/2,cy=r.top-cr.top+r.height/2;
    /* distance au bord du bouton, pas à son centre */
    const ex=Math.max(r.left-cr.left-m.x,0,m.x-(r.right-cr.left)),ey=Math.max(r.top-cr.top-m.y,0,m.y-(r.bottom-cr.top)),d=Math.hypot(ex,ey);
    const a=m.in?Math.max(0,1-d/RANGE):0;
    el.style.transform=a?`translate(${((m.x-cx)*.16*a).toFixed(1)}px,${((m.y-cy)*.22*a).toFixed(1)}px)`:"";
    el.classList.toggle("bit",a>.75);
    if(a>0){hits.push({cx,cy,a,k,w:r.width,h:r.height});pull.x+=(cx-m.x)*a*a*.35;pull.y+=(cy-m.y)*a*a*.35}
  });
  /* la goutte suit la souris avec du retard et se laisse tirer vers le bouton le plus proche */
  const tx=m.x+pull.x,ty=m.y+pull.y;
  b.x+=(tx-b.x)*.18;b.y+=(ty-b.y)*.18;b.r+=((m.in?15:0)-b.r)*.15;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.fillStyle="#ff3d1f";
  hits.sort((p,q)=>q.a-p.a).slice(0,3).forEach(h=>{
    const ang=Math.atan2(h.cy-b.y,h.cx-b.x),ex=h.cx-Math.cos(ang)*Math.min(h.w/2,30),ey=h.cy-Math.sin(ang)*Math.min(h.h/2,14);
    const reach=Math.min(1,h.a*1.6),x1=b.x+(ex-b.x)*reach,y1=b.y+(ey-b.y)*reach;
    tendril(b.x,b.y,x1,y1,b.r*.7,1.5+4*h.a,h.k);
    ctx.beginPath();ctx.arc(x1,y1,2+5*h.a,0,7);ctx.fill();
  });
  if(b.r>.5){const s=1+Math.sin(t*5)*.06;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r*s,b.r/s,t,0,7);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.55)";ctx.beginPath();ctx.arc(b.x-b.r*.35,b.y-b.r*.35,b.r*.22,0,7);ctx.fill()}
  if(m.in||b.r>.5)raf=requestAnimationFrame(loop);else ctx.clearRect(0,0,W,H);
}
}
}
