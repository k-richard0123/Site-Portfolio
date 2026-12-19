/* Contact : effet « Venom ». Une goutte suit la souris dans le bloc contact ; près d'un moyen de
   me contacter, elle lance un filament vers lui et le bouton est attiré vers la souris. */
{
const card=document.querySelector(".card-c");
const fine=matchMedia("(hover: hover) and (pointer: fine)").matches,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(card&&fine&&!RM){
const cv=document.createElement("canvas");cv.className="venom";cv.setAttribute("aria-hidden","true");card.prepend(cv);
const ctx=cv.getContext("2d");
const RANGE=440;
let W=0,H=0,dpr=1,m={x:0,y:0,in:false},b={x:0,y:0,r:0},t=0,raf=0;
const size=()=>{const r=card.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px"};
const targets=()=>[...card.querySelectorAll(".btn,.copy")];
card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;if(!m.in){m.in=true;b.x=m.x;b.y=m.y}if(!raf)raf=requestAnimationFrame(loop)});
card.addEventListener("pointerleave",()=>{m.in=false;targets().forEach(el=>{el.style.transform="";el.classList.remove("bit")})});
addEventListener("resize",size);size();

/* un tentacule : une ligne qui ondule comme une vague, épaisse à la base et fine au bout */
function strand(x0,y0,x1,y1,w0,ph,amp){
  const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,N=18;
  let px=x0,py=y0;
  for(let i=1;i<=N;i++){const u=i/N,env=Math.sin(Math.PI*u)*(1-u*.3);
    const off=Math.sin(u*9-t*7+ph)*amp*env+Math.sin(u*4+t*3+ph*2)*amp*.5*env;
    const x=x0+dx*u+nx*off,y=y0+dy*u+ny*off,w=w0*(1-u)+1.2;
    ctx.lineWidth=w;ctx.strokeStyle="#ff3d1f";ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();
    if(w>3){ctx.lineWidth=w*.35;ctx.strokeStyle="#7a1407";ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke()}
    px=x;py=y}
  return[px,py];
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
    const g=a*a;el.style.transform=a?`translate(${((m.x-cx)*.14*g).toFixed(1)}px,${((m.y-cy)*.2*g).toFixed(1)}px)`:"";
    el.classList.toggle("bit",a>.8);
    if(a>0){hits.push({cx,cy,a,k,w:r.width,h:r.height});pull.x+=(cx-m.x)*a**3*.4;pull.y+=(cy-m.y)*a**3*.4}
  });
  /* la goutte suit la souris avec du retard et se laisse tirer vers le bouton le plus proche */
  const tx=m.x+pull.x,ty=m.y+pull.y;
  b.x+=(tx-b.x)*.18;b.y+=(ty-b.y)*.18;b.r+=((m.in?19:0)-b.r)*.15;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.lineCap="round";
  const top=hits.sort((p,q)=>q.a-p.a).slice(0,4);
  /* tentacules vers les boutons : plusieurs brins par bouton, plus il est proche plus ils vont loin */
  top.forEach(h=>{
    const reach=Math.min(1,.25+h.a*1.4);
    for(let j=0;j<3;j++){
      const ox=(j-1)*Math.min(h.w*.3,26),ex=h.cx+ox,ey=h.cy+(j-1)*4;
      const x1=b.x+(ex-b.x)*reach,y1=b.y+(ey-b.y)*reach;
      const [qx,qy]=strand(b.x,b.y,x1,y1,b.r*(.75-j*.12)*(.6+h.a*.6),h.k*1.7+j*2.1,10+18*(1-h.a));
      if(reach>.95){ctx.fillStyle="#ff3d1f";ctx.beginPath();ctx.arc(qx,qy,2.5+3*h.a,0,7);ctx.fill()}
    }
  });
  /* pseudopodes au repos : de petites pointes qui se tortillent autour de la goutte */
  if(b.r>.5)for(let i=0;i<7;i++){const an=i/7*Math.PI*2+t*.6+Math.sin(t*1.3+i)*.4,len=b.r*(1.1+.9*Math.sin(t*2.3+i*1.9));
    strand(b.x,b.y,b.x+Math.cos(an)*len*1.6,b.y+Math.sin(an)*len*1.6,b.r*.45,i*1.3,5)}
  /* corps : contour organique qui gonfle vers les boutons attirés */
  if(b.r>.5){ctx.fillStyle="#ff3d1f";ctx.beginPath();
    for(let i=0;i<=40;i++){const an=i/40*Math.PI*2;let r=b.r*(1+.18*Math.sin(an*3+t*4)+.12*Math.sin(an*5-t*3));
      top.forEach(h=>{const d=Math.cos(an-Math.atan2(h.cy-b.y,h.cx-b.x));if(d>0)r+=b.r*.7*h.a*d**6});
      const x=b.x+Math.cos(an)*r,y=b.y+Math.sin(an)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
    ctx.fill();
    ctx.fillStyle="#7a1407";for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(b.x+Math.cos(t*1.7+i*2.1)*b.r*.4,b.y+Math.sin(t*1.3+i*2.1)*b.r*.4,b.r*(.16+.05*Math.sin(t*3+i)),0,7);ctx.fill()}
    ctx.fillStyle="rgba(255,255,255,.6)";ctx.beginPath();ctx.ellipse(b.x-b.r*.35,b.y-b.r*.4,b.r*.22,b.r*.13,-.6,0,7);ctx.fill()}
  if(m.in||b.r>.5)raf=requestAnimationFrame(loop);else ctx.clearRect(0,0,W,H);
}
}
}
