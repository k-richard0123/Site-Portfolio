/* Contact : effet « Venom ». Quand la souris approche d'un moyen de me contacter, le bouton se couvre
   d'un liseré visqueux et lance deux ou trois filaments qui viennent attraper le curseur.
   Les formes sont dessinées en cercles sur un canvas ; un filtre SVG (flou + seuil + reflet) les fait
   fusionner en une matière lisse et brillante, dans le rouge du site. */
{
const card=document.querySelector(".card-c");
const fine=matchMedia("(hover: hover) and (pointer: fine)").matches,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(card&&!RM){
const NS="http://www.w3.org/2000/svg";
const svg=document.createElementNS(NS,"svg");svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.position="absolute";
svg.innerHTML=`<filter id="venom-goo" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b"/>
<feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="g"/>
<feGaussianBlur in="g" stdDeviation="2.5" result="h"/>
<feSpecularLighting in="h" surfaceScale="5" specularConstant="1.1" specularExponent="30" lighting-color="#fff4ee" result="s"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="s" in2="g" operator="in" result="si"/>
<feComposite in="g" in2="si" operator="arithmetic" k1="0" k2="1" k3=".85" k4="0"/>
</filter>`;
card.append(svg);
const cv=document.createElement("canvas");cv.className="venom";cv.setAttribute("aria-hidden","true");cv.style.filter="url(#venom-goo)";card.prepend(cv);
const ctx=cv.getContext("2d");
const RANGE=320,LMAX=300,NT=3;
let W=0,H=0,dpr=1,m={x:-999,y:-999,in:false},t=0,raf=0,drop=0;
const size=()=>{const r=card.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px"};
const targets=()=>[...card.querySelectorAll(".btn,.copy")];
/* état par bouton : g = présence du liseré ; chaque tentacule a un bout et un point milieu montés sur ressorts */
const st=new Map();
const S=el=>{if(!st.has(el))st.set(el,{g:0,ten:Array.from({length:NT},(_,j)=>({tx:0,ty:0,vx:0,vy:0,cx:0,cy:0,cvx:0,cvy:0,init:false,ph:j*2.3+Math.random()}))});return st.get(el)};
const wake=()=>{if(!raf)raf=requestAnimationFrame(loop)};
card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;m.in=true;wake()});
card.addEventListener("pointerleave",()=>{m.in=false;wake()});
/* téléphone : le doigt joue le rôle de la souris (la matière le suit tant qu'il touche l'écran, puis se retire),
   et une petite démonstration se lance la première fois que la carte apparaît */
let lift=0,demo=0;
const touchAt=e=>{if(e.pointerType==="mouse")return;cancelAnimationFrame(demo);demo=0;const r=card.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;m.in=true;clearTimeout(lift);wake()};
const release=e=>{if(e.pointerType==="mouse")return;clearTimeout(lift);lift=setTimeout(()=>{m.in=false;wake()},700)};
card.addEventListener("pointerdown",touchAt);
card.addEventListener("pointerup",release);card.addEventListener("pointercancel",release);
if(!fine&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
    const b=card.querySelector(".btn.primary");if(!b)return;
    const t0=performance.now(),D=2600;
    const step=now=>{const u=(now-t0)/D;if(u>=1){demo=0;m.in=false;wake();return}
      const cr=card.getBoundingClientRect(),br=b.getBoundingClientRect();
      /* le point s'approche du bouton « M'écrire », tourne un peu autour, puis s'éloigne */
      const bx=br.left-cr.left+br.width/2,by=br.top-cr.top+br.height/2,ang=u*Math.PI*2.2;
      const rad=40+Math.abs(Math.sin(u*Math.PI))*-30+(u<.2?(1-u/.2)*160:0)+(u>.8?(u-.8)/.2*200:0);
      m.x=bx+Math.cos(ang)*rad*1.6;m.y=by+Math.sin(ang)*rad*.6;m.in=true;wake();demo=requestAnimationFrame(step)};
    demo=requestAnimationFrame(step)},{threshold:.6});
  io.observe(card);
}
addEventListener("resize",()=>{size();wake()});size();

const blob=(x,y,r)=>{if(r<.3)return;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
const near=(R,x,y)=>[Math.max(R.l,Math.min(R.r,x)),Math.max(R.t,Math.min(R.b,y))];

function loop(){
  raf=0;t+=.016;
  const cr=card.getBoundingClientRect();
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.fillStyle="#ff3d1f";
  let busy=false,attached=0;
  /* seul le bouton le plus proche s'anime vraiment (le second un peu), pour rester sobre */
  const list=targets().map(el=>{const r=el.getBoundingClientRect();
    const R={l:r.left-cr.left,t:r.top-cr.top,r:r.right-cr.left,b:r.bottom-cr.top};
    const [nx,ny]=near(R,m.x,m.y);return{el,R,nx,ny,d:Math.hypot(m.x-nx,m.y-ny)}}).sort((p,q)=>p.d-q.d);
  list.forEach((o,rank)=>{
    const s=S(o.el),R=o.R,w=R.r-R.l,h=R.b-R.t,cx=(R.l+R.r)/2,cy=(R.t+R.b)/2;
    const a=m.in&&rank<2?Math.max(0,1-o.d/RANGE)*(rank?.5:1):0;
    s.g+=((a>0?Math.min(1,.35+a):0)-s.g)*.09;
    const pg=a*a;o.el.style.transform=pg>.01?`translate(${((m.x-cx)*.07*pg).toFixed(1)}px,${((m.y-cy)*.1*pg).toFixed(1)}px)`:"";
    o.el.classList.toggle("bit",a>.75);
    if(s.g<.02){s.ten.forEach(T=>T.init=false);return}
    busy=true;
    /* liseré : des gouttes le long du contour, qui bouillonnent et s'épaississent du côté de la souris */
    const per=2*(w+h),n=Math.max(12,Math.round(per/11));
    for(let i=0;i<n;i++){let u=i/n*per,x,y;
      if(u<w){x=R.l+u;y=R.t}else if((u-=w)<h){x=R.r;y=R.t+u}else if((u-=h)<w){x=R.r-u;y=R.b}else{u-=w;x=R.l;y=R.b-u}
      const face=Math.max(0,1-Math.hypot(x-o.nx,y-o.ny)/90);
      blob(x,y,s.g*(2.6+1.1*Math.sin(t*3+i*1.7)+5*face*a))}
    /* tentacules */
    const dx=m.x-o.nx,dy=m.y-o.ny,dist=Math.hypot(dx,dy)||1,ux=dx/dist,uy=dy/dist,px=-uy,py=ux;
    const reach=LMAX*s.g*(rank?.5:1),hold=dist<reach&&a>0;
    if(hold&&!rank)attached=Math.max(attached,s.g);
    s.ten.forEach((T,j)=>{
      const off=(j-(NT-1)/2)*24;
      const rx=Math.max(R.l,Math.min(R.r,o.nx+px*off)),ry=Math.max(R.t,Math.min(R.b,o.ny+py*off));
      /* cible : le curseur s'il est à portée, sinon aussi loin que possible vers lui, en tâtonnant */
      const k=a>0?Math.min(1,reach/Math.max(1,Math.hypot(m.x-rx,m.y-ry))):0,sway=(hold?3:14)*Math.sin(t*2.2+T.ph);
      const gx=rx+(m.x-rx)*k+px*sway*(1-j*.2),gy=ry+(m.y-ry)*k+py*sway*(1-j*.2);
      if(!T.init){T.tx=rx;T.ty=ry;T.cx=rx;T.cy=ry;T.vx=T.vy=T.cvx=T.cvy=0;T.init=true}
      /* ressort amorti sur le bout ; le milieu suit avec retard, ce qui donne l'effet de fouet */
      const kk=hold?.22:.12;T.vx=(T.vx+(gx-T.tx)*kk)*.72;T.vy=(T.vy+(gy-T.ty)*kk)*.72;T.tx+=T.vx;T.ty+=T.vy;
      const mx=(rx+T.tx)/2+px*Math.sin(t*3.1+T.ph)*10,my=(ry+T.ty)/2+py*Math.sin(t*3.1+T.ph)*10;
      T.cvx=(T.cvx+(mx-T.cx)*.06)*.8;T.cvy=(T.cvy+(my-T.cy)*.06)*.8;T.cx+=T.cvx;T.cy+=T.cvy;
      const len=Math.hypot(T.tx-rx,T.ty-ry);if(len<4)return;
      /* épais à la racine, fin au bout ; une impulsion parcourt le filament quand il tient le curseur */
      const r0=(7-j)*s.g,r1=hold?3:2.6,steps=Math.max(8,Math.round(len/5));
      for(let i=0;i<=steps;i++){const u=i/steps,v=1-u;
        const x=v*v*rx+2*v*u*T.cx+u*u*T.tx,y=v*v*ry+2*v*u*T.cy+u*u*T.ty;
        const pulse=hold?2.2*Math.max(0,1-Math.abs(u-((t*1.3+j*.33)%1))*9):0;
        blob(x,y,r0+(r1-r0)*Math.pow(u,.7)+pulse)}
    });
  });
  /* goutte sous le curseur quand il est attrapé */
  drop+=((m.in&&attached>.3?8:0)-drop)*.18;
  if(drop>.3){blob(m.x,m.y,drop);busy=true}
  if(busy||m.in)raf=requestAnimationFrame(loop);
}
}
}
