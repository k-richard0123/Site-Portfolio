/* Rendu commun aux trois propositions de style : textes FR/EN, galerie spirale des projets,
   parcours, engagement, compétences, loisirs, contact et fiche détaillée d'un projet.
   Chaque page fournit son propre HTML et son propre CSS ; ce script remplit les blocs qui existent. */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pick=(s,l)=>{const p=s.split("|");return l==="en"&&p[1]?p[1]:p[0]};
const $=id=>document.getElementById(id);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang="fr";
/* points d'accroche pour les modules propres à une page (carte électronique, bibliothèque…) */
const hooks={render:[],scroll:[],resize:[]};
try{const s=localStorage.getItem("lang");if(s==="en"||s==="fr")lang=s}catch(e){}

const imgHTML=ph=>`<figure class="ph"><img src="${esc(ph.src)}" alt="${esc(ph[lang]||"")}" loading="lazy">${ph[lang]?`<figcaption>${esc(ph[lang])}</figcaption>`:""}</figure>`;
const gallery=key=>{const p=PHOTOS[key]||[];return p.length?`<div class="gal">${p.map(imgHTML).join("")}</div>`:""};
const ext=`<svg class="ext" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3L6.5 9.5M11 9.5V13H3V5h3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;

/* ---------- galerie spirale ---------- */
/* Une carte par projet, puis une carte par photo du projet : les cartes tournent autour d'un axe
   vertical en montant, au rythme du défilement. Le panneau latéral affiche toujours le projet de face. */
const items=[];
PROJECTS.forEach((p,k)=>{items.push({p,k});(PHOTOS[p.id]||[]).forEach(ph=>items.push({p,k,ph}))});
const N=items.length;
const sp={sec:document.querySelector(".spiral"),ring:null,cur:-1,proj:-1};
const STEP=+(sp.sec?.dataset.step||40),RISE=+(sp.sec?.dataset.rise||58);

function spiralHTML(){
  const t=T[lang];
  return items.map((it,i)=>{const c=it.p[lang];
    const face=it.ph?`<img src="${esc(it.ph.src)}" alt="" loading="lazy">`:`<div class="art in">${ART[it.p.art]||""}</div>`;
    return `<button class="sc${it.ph?" photo":""}" type="button" data-i="${i}" aria-label="${esc(c.t)}${it.ph?" : "+esc(it.ph[lang]):""}">${face}<span class="sl">${esc(it.ph?it.ph[lang]:c.t)}</span></button>`}).join("");
}
function infoHTML(k){
  const p=PROJECTS[k],c=p[lang],t=T[lang],tags=(lang==="en"&&p.tagsEn)||p.tags;
  return `<p class="si-n">${esc(lang==="fr"?`Projet ${k+1} sur ${PROJECTS.length}`:`Project ${k+1} of ${PROJECTS.length}`)}${p.status==="wip"?` · <span class="wip">${esc(t.wip)}</span>`:""}</p>
   <h3>${esc(c.t)}</h3><p class="si-ctx">${esc(c.ctx)}</p><p class="si-s">${esc(c.s)}</p>
   <div class="tags">${tags.map(x=>`<span>${esc(x)}</span>`).join("")}</div>
   <button class="btn primary" type="button" data-open="${esc(p.id)}">${esc(t.details)}</button>`;
}
function progress(){
  const r=sp.sec.getBoundingClientRect(),run=sp.sec.offsetHeight-innerHeight;
  return run>0?Math.min(1,Math.max(0,-r.top/run)):0;
}
function drawSpiral(){
  if(!sp.ring)return;
  const flat=sp.sec.classList.contains("flat");
  const f=flat?0:progress()*(N-1);
  const w=sp.ring.clientWidth,R=Math.min(Math.max(w*.34,150),430);
  sp.ring.querySelectorAll(".sc").forEach((el,i)=>{
    if(flat){el.style.transform="";el.style.opacity="";return}
    const d=i-f,a=d*STEP,cos=Math.cos(a*Math.PI/180);
    el.style.transform=`translate(-50%,-50%) translateY(${(d*RISE).toFixed(1)}px) rotateY(${a.toFixed(2)}deg) translateZ(${R.toFixed(0)}px)`;
    el.style.opacity=Math.abs(d)>4.2?0:(.18+.82*Math.max(0,cos)**1.4).toFixed(3);
    el.style.zIndex=Math.round(100+cos*100);
    el.classList.toggle("front",Math.abs(d)<.5);
  });
  const cur=Math.round(f);
  if(cur!==sp.cur){sp.cur=cur;const k=items[cur].k;if(k!==sp.proj){sp.proj=k;const box=$("sp-info");if(box){box.innerHTML=infoHTML(k);box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap")}}
    document.querySelectorAll("[data-goto]").forEach(b=>b.disabled=(+b.dataset.goto<0?sp.proj===0:sp.proj===PROJECTS.length-1))}
}
function goItem(i){
  if(sp.sec.classList.contains("flat")){openProject(items[i].p.id);return}
  const run=sp.sec.offsetHeight-innerHeight;
  scrollTo({top:sp.sec.getBoundingClientRect().top+scrollY+run*(i/(N-1))+1,behavior:RM?"auto":"smooth"});
}
function setupSpiral(){
  if(!sp.sec)return;
  sp.ring=$("sp-ring");
  sp.sec.classList.toggle("flat",RM);
  sp.sec.style.setProperty("--n",N);
  sp.ring.addEventListener("click",e=>{const b=e.target.closest(".sc");if(!b)return;const i=+b.dataset.i;
    if(sp.sec.classList.contains("flat")||Math.abs(i-sp.cur)<1)openProject(items[i].p.id);else goItem(i)});
  sp.ring.addEventListener("focusin",e=>{const b=e.target.closest(".sc");if(b&&!sp.sec.classList.contains("flat")&&+b.dataset.i!==sp.cur)goItem(+b.dataset.i)});
  sp.sec.addEventListener("click",e=>{
    const o=e.target.closest("[data-open]");if(o)openProject(o.dataset.open);
    const g=e.target.closest("[data-goto]");if(g){const k=Math.min(PROJECTS.length-1,Math.max(0,sp.proj+ +g.dataset.goto));goItem(items.findIndex(x=>x.k===k))}
  });
}

function fillWords(){
  document.querySelectorAll(".fill").forEach(box=>{const ws=box.querySelectorAll(".w");if(!ws.length)return;
    const r=box.getBoundingClientRect(),k=RM?1:Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(r.height+innerHeight*.35)));
    const n=Math.round(k*ws.length);ws.forEach((w,i)=>w.classList.toggle("on",i<n))});
}

/* section qui défile à l'horizontale pendant qu'on fait défiler la page */
function hsMeasure(){document.querySelectorAll(".hs").forEach(sec=>{const tr=sec.querySelector(".hs-track");const off=RM||innerWidth<760;sec.classList.toggle("off",off);
  if(off){sec.style.height="";tr.style.transform="";return}const extra=Math.max(0,tr.scrollWidth-sec.querySelector(".hs-pin").clientWidth);sec.dataset.extra=extra;sec.style.height=(innerHeight+extra)+"px"})}
function hsMove(){document.querySelectorAll(".hs:not(.off)").forEach(sec=>{const extra=+sec.dataset.extra||0,r=sec.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/Math.max(1,extra)));sec.querySelector(".hs-track").style.transform=`translateX(${(-k*extra).toFixed(1)}px)`;sec.style.setProperty("--k",k.toFixed(3))})}

/* ---------- rendu ---------- */
function render(){
  const t=T[lang];
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(el=>{const v=t[el.dataset.t];if(typeof v==="string")el.textContent=v});
  document.querySelectorAll("[data-l]").forEach(s=>s.classList.toggle("on",s.dataset.l===lang));
  const set=(id,h)=>{const el=$(id);if(el)el.innerHTML=h};

  set("about",t.about.map(x=>`<p>${esc(x)}</p>`).join(""));
  set("facts",t.facts.map(f=>`<div class="fact"><strong>${esc(f[0])}</strong><span>${esc(f[1])}</span></div>`).join(""));
  set("chain",[["",lang==="fr"?"Capteur":"Sensor"],[t.c1,t.c1s],[t.c2,t.c2s],[t.c3,t.c3s],["",lang==="fr"?"Affichage":"Display"]].map(([a,b],i)=>`<li class="${a?"":"end"}"><b>${esc(a||b)}</b>${a?`<span>${esc(b)}</span>`:""}</li>`).join(""));
  if(sp.ring){sp.ring.innerHTML=spiralHTML();sp.cur=-1;sp.proj=-1}
  set("plist",PROJECTS.map((p,k)=>`<li><button type="button" data-open="${esc(p.id)}"><b>${esc(p[lang].t)}</b><span>${esc(p[lang].ctx)}</span></button></li>`).join(""));
  set("tl",PATH.map(e=>{const c=e[lang];return `<li><div class="when">${esc(e.when[lang])}</div><h3>${esc(c.t)}</h3><div class="where">${e.url?`<a href="${esc(e.url)}" target="_blank" rel="noopener">`:""}${e.logo?`<img class="logo" src="${esc(e.logo)}" alt="">`:""}<span>${esc(c.w)}</span>${e.url?ext+"</a>":""}</div><ul>${c.d.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${e.img?gallery(e.img):""}</li>`}).join(""));
  set("lead",LEAD.map(l=>`<div class="lead-item">${l.poster?`<a class="poster" href="${esc(l.poster.full)}" target="_blank" rel="noopener"><img src="${esc(l.poster.mini)}" alt="${esc(l.poster[lang])}" loading="lazy"><span>${esc(lang==="fr"?"Voir le poster":"View the poster")}</span></a>`:""}<h3>${esc(l[lang][0])}</h3><p>${esc(l[lang][1])}</p></div>`).join(""));
  set("skills",SKILLS.map(g=>`<div class="sk"><h3>${esc(g[lang])}</h3><ul>${g.i.map(x=>`<li>${esc(pick(x,lang))}</li>`).join("")}</ul></div>`).join(""));
  set("hob",HOBBIES.map(h=>{const c=h[lang];return `<article class="hcard"><div class="art in">${HOBBY_ART[h.art]}</div><div class="hb"><h3>${esc(c.t)}</h3><p>${esc(c.p)}</p>${c.l.length?`<ul class="races">${c.l.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`:""}</div></article>`}).join(""));

  const L=[["mailto:"+LINKS.email,t.email,1],[LINKS.linkedin,"LinkedIn"],[LINKS.github,"GitHub"],[LINKS.cv_fr,t.cv_fr],[LINKS.cv_en,t.cv_en]];
  set("links",L.map(([h,lab,pr])=>`<a class="btn${pr?" primary":""}" href="${esc(h)}"${h.startsWith("mailto")?"":' target="_blank" rel="noopener"'}>${esc(lab)}</a>`).join(""));
  const m=$("mail");
  if(m){m.innerHTML=`<span>${esc(LINKS.email)}</span><button type="button" class="copy">${esc(t.copy)}</button>`;
    m.querySelector(".copy").addEventListener("click",ev=>{const b=ev.currentTarget;try{navigator.clipboard.writeText(LINKS.email).then(()=>{b.textContent=t.copied;setTimeout(()=>b.textContent=t.copy,1800)},()=>{})}catch(e){}})}
  $("close")?.setAttribute("aria-label",t.close);
  /* texte qui se « remplit » mot à mot au défilement */
  document.querySelectorAll(".fill").forEach(box=>{(box.querySelector("p")?box.querySelectorAll("p"):[box]).forEach(p=>{if(p.dataset.split===p.textContent)return;const w=p.textContent.split(/(\s+)/);p.innerHTML=w.map(x=>/^\s+$/.test(x)?x:`<span class="w">${esc(x)}</span>`).join("");p.dataset.split=p.textContent})});
  hsMeasure();drawSpiral();fillWords();hsMove();hooks.render.forEach(f=>f());
}

/* ---------- fiche projet ---------- */
const dlg=$("dlg");
function openProject(id){
  const p=PROJECTS.find(x=>x.id===id);if(!p||!dlg)return;const c=p[lang],t=T[lang],tags=(lang==="en"&&p.tagsEn)||p.tags;
  $("dlg-content").innerHTML=`<div class="art dlg-art in">${ART[p.art]||""}</div>
   <div class="dlg-body"><h2 id="dlg-title">${esc(c.t)}</h2><p class="ctx">${esc(c.ctx)}${p.status==="wip"?` · ${esc(t.wip)}`:""}</p><p>${esc(c.s)}</p>
   <ul>${c.d.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${gallery(p.id)}<div class="tags">${tags.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`;
  dlg.showModal();
}
if(dlg){$("close").addEventListener("click",()=>dlg.close());dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()})}
document.addEventListener("click",e=>{const o=e.target.closest("#plist [data-open]");if(o)openProject(o.dataset.open)});

/* ---------- langue, en-tête, défilement ---------- */
$("lang")?.addEventListener("click",()=>{lang=lang==="fr"?"en":"fr";try{localStorage.setItem("lang",lang)}catch(e){}render()});
const hdr=document.querySelector("header"),prog=$("prog");
let ticking=false;
function onScroll(){
  hdr?.classList.toggle("scrolled",scrollY>8);
  if(prog){const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?scrollY/h:0})`}
  if(!RM)document.querySelectorAll(".pband img").forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform=`translateY(${(k*-12).toFixed(2)}%)`});
  drawSpiral();fillWords();hsMove();hooks.scroll.forEach(f=>f());ticking=false;
}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener("resize",()=>{hsMeasure();hooks.resize.forEach(f=>f());onScroll()});addEventListener("load",()=>{hsMeasure();onScroll()});
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>navIO.observe(s));
if(RM)document.querySelectorAll("animateMotion").forEach(a=>a.remove());

window.PF={esc,openProject,RM,hooks,lang:()=>lang,refresh:onScroll};
setupSpiral();render();onScroll();
}

/* téléphone : toucher le portrait le met en couleur */
document.querySelector(".me")?.addEventListener("click",e=>e.currentTarget.classList.toggle("on"));
