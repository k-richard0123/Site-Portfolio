/* Compétences : une bibliothèque. Chaque partie est un domaine, chaque livre une compétence (le nom est
   écrit sur la tranche). Au survol, au clavier ou au toucher, les livres bougent et le détail s'ouvre. */
{
const {esc,hooks}=window.PF;
const box=document.getElementById("shelf");
if(box){
const det=document.getElementById("sh-detail");
const COLORS=["#111","#f4f1ec","#3b3a37","#8e8a82","#ff3d1f","#d8d3ca","#1e1e1e","#5c5a55"];
const ANIM=["lift","lean","pull"];
let open=-1;
const split=(x,l)=>{const s=(l==="en"&&x.split("|")[1])||x.split("|")[0];const i=s.indexOf(" : ")>-1?s.indexOf(" : "):s.indexOf(": ");
  if(i<0)return[s,""];const rest=s.slice(i).replace(/^\s*:\s*/,"");return[s.slice(0,i),rest.split(",")[0]]};
const full=(x,l)=>(l==="en"&&x.split("|")[1])||x.split("|")[0];

function bookHTML(x,gi,i,l){
  const [a,b]=split(x,l),len=a.length+(b?b.length*.75:0);
  const h=Math.round(170+((gi*7+i*13)%5)*13),two=len*8.4>h-36||b;
  const w=two?60:Math.round(40+Math.min(12,a.length*.6));
  const c=COLORS[(gi*3+i*5)%COLORS.length],dark=["#111","#3b3a37","#1e1e1e","#5c5a55","#ff3d1f","#8e8a82"].includes(c);
  return `<span class="book" style="--h:${h}px;--w:${w}px;--c:${c};--t:${dark?"#f4f1ec":"#111"};--i:${i}"><span class="sp"><b>${esc(a)}</b>${b?`<small>${esc(b)}</small>`:""}</span></span>`;
}
function detailHTML(k,l){
  if(k<0)return `<p class="sh-hint">${esc(l==="fr"?"Survolez ou touchez une partie de la bibliothèque pour ouvrir le détail.":"Hover over or tap a part of the bookcase to open the details.")}</p>`;
  const g=SKILLS[k];
  return `<p class="sh-k">${esc(l==="fr"?"Étagère":"Shelf")} ${k+1} / ${SKILLS.length}</p><h3>${esc(g[l])}</h3><p>${esc(SKILL_INFO[k][l])}</p><ul>${g.i.map(x=>`<li>${esc(full(x,l))}</li>`).join("")}</ul>`;
}
function show(k){
  if(k===open)return;open=k;
  box.querySelectorAll(".bay").forEach((b,i)=>{b.classList.toggle("open",i===k);b.setAttribute("aria-expanded",i===k)});
  /* sur téléphone, le détail s'ouvre juste sous l'étagère touchée */
  const lib=box.parentElement,bay=box.querySelector(`.bay[data-k="${k}"]`);
  if(innerWidth<1000&&bay)bay.after(det);else if(det.parentElement!==lib)lib.appendChild(det);
  det.innerHTML=detailHTML(k,PF.lang());det.classList.remove("flip");void det.offsetWidth;det.classList.add("flip");
}
function render(){
  const l=PF.lang();
  box.innerHTML=SKILLS.map((g,gi)=>`<button type="button" class="bay" data-k="${gi}" data-a="${ANIM[gi%3]}" aria-expanded="false" aria-controls="sh-detail">
     <span class="books">${g.i.map((x,i)=>bookHTML(x,gi,i,l)).join("")}<span class="end"></span></span>
     <span class="plank"><span>${esc(g[l])}</span></span></button>`).join("");
  const k=open;open=-2;if(det.parentElement===box)box.parentElement.appendChild(det);show(k);
}
box.addEventListener("pointerover",e=>{if(e.pointerType==="mouse"){const b=e.target.closest(".bay");if(b)show(+b.dataset.k)}});
box.addEventListener("click",e=>{const b=e.target.closest(".bay");if(b)show(+b.dataset.k)});
box.addEventListener("focusin",e=>{const b=e.target.closest(".bay");if(b)show(+b.dataset.k)});
hooks.render.push(render);
render();
}
}
