/* 92-touch-fit-start.js — v19 playability: stage fit-to-screen scaling,
   touch controls (GAS/steer/DUMP wired to the same keys object the sim
   reads), and a start hint until first drive input. Desktop exact-4
   unchanged: scale is exactly 1 at 1280x720, touch layer stays hidden
   without a coarse pointer, hint hidden in ?shot staging. */
"use strict";
(function(){
  const stage=document.getElementById("stage");
  function fit(){
    const s=Math.min(innerWidth/1280,innerHeight/720);
    stage.style.transform="translate(-50%,-50%) scale("+s+")";
    window.__TDfit=s;
  }
  addEventListener("resize",fit);addEventListener("orientationchange",fit);fit();

  const touch=document.getElementById("touch");
  function checkCoarse(){
    if(matchMedia("(pointer:coarse)").matches||"ontouchstart" in window)
      touch.classList.add("on");}
  checkCoarse();
  addEventListener("resize",checkCoarse);
  addEventListener("touchstart",()=>touch.classList.add("on"),{once:true,passive:true});
  addEventListener("pointerdown",e=>{
    if(e.pointerType==="touch")touch.classList.add("on");},{passive:true});

  /* hold-to-drive buttons drive the exact same keys the keyboard sets */
  function hold(id,key){
    const el=document.getElementById(id);
    const on=e=>{e.preventDefault();keys[key]=true;audio();hideHint();};
    const off=e=>{e.preventDefault();keys[key]=false;};
    el.addEventListener("pointerdown",on);
    el.addEventListener("pointerup",off);
    el.addEventListener("pointercancel",off);
    el.addEventListener("pointerleave",off);
    el.addEventListener("contextmenu",e=>e.preventDefault());
  }
  hold("t-gas","w");hold("t-left","a");hold("t-right","d");
  document.getElementById("t-dump").addEventListener("pointerdown",
    e=>{e.preventDefault();audio();dumpAnchor();});

  const hint=document.getElementById("starthint");
  const staged=new URLSearchParams(location.search).has("shot")||
               new URLSearchParams(location.search).has("auto");
  let hintGone=staged;
  function hideHint(){if(!hintGone){hintGone=true;hint.style.display="none";}}
  if(!staged)hint.style.display="block";
  addEventListener("keydown",e=>{
    if(["w","arrowup"].includes(e.key.toLowerCase()))hideHint();});
  /* also retire the hint once the kart is plainly moving */
  (function watch(){
    if(!hintGone&&typeof S!=="undefined"&&S.heroV>2)hideHint();
    if(!hintGone)requestAnimationFrame(watch);
  })();
})();
