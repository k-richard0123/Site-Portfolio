/* Défilement rapide : avec la souris tout près du bord gauche ou droit de l'écran, la molette fait
   défiler la page beaucoup plus vite, pour traverser les animations sans s'y arrêter. */
{
const ZONE=.09,SPEED=7;
const L=document.createElement("div"),R=document.createElement("div");
L.className="fast l";R.className="fast r";
document.body.append(L,R);
const label=()=>document.documentElement.lang==="en"?"Fast scroll":"Défilement rapide";
let side="";
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const x=e.clientX/innerWidth;
  const s=x<ZONE?"l":x>1-ZONE?"r":"";if(s===side)return;side=s;
  L.classList.toggle("on",s==="l");R.classList.toggle("on",s==="r");L.dataset.t=R.dataset.t=label()},{passive:true});
document.addEventListener("pointerleave",()=>{side="";L.classList.remove("on");R.classList.remove("on")});
addEventListener("wheel",e=>{
  if(!side||e.ctrlKey||document.querySelector("dialog[open]"))return;
  e.preventDefault();
  const dy=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
  scrollBy(0,dy*SPEED);
},{passive:false});
}
