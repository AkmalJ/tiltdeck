/* 91-boot-auto-probe.js — Boot + auto probe: reset/build/refresh, ?auto=1 headless drive (finishes P1), ?mute=1 gain probe, frame loop. */
"use strict";
const shot=new URLSearchParams(location.search).get("shot");
const circParam=new URLSearchParams(location.search).get("circuit");
resetRace(circParam===null?0:Math.max(0,Math.min(11,+circParam||0)),0,1);buildWorld();refreshKarts();
if(shot)stage(+shot);
if(new URLSearchParams(location.search).get("auto")){keys.w=true;
 for(let i=0;i<5400;i++){const nx=S.items.filter(x=>!x.taken)
   .sort((a,b)=>((a.s-S.heroS+trackLen)%trackLen)-((b.s-S.heroS+trackLen)%trackLen))[0];
  const tgt=nx?nx.lat:0;keys.a=S.heroLat>tgt+0.4;keys.d=S.heroLat<tgt-0.4;
  if(i===1200)dumpAnchor();step(1/60);}
 document.title="AUTO lap="+S.lap+" pos="+progress()+" anchors="+S.anchors.length+
  " picked="+S.picked+" dumped="+S.dumped+" tilt="+S.tilt.toFixed(1)+
  " maxTilt="+S.stats.maxTilt.toFixed(1)+" slideM="+Math.round(S.stats.slideM)+
  " cutsTaken="+(S.stats.cutsTaken||0)+"/"+(CIRCUITS[S.circuit][6]*3)+
  " finished="+S.finished+" place="+S.place+" races="+TOTAL_RACES+" verts="+(trackMesh.n+(atlasMesh?atlasMesh.n:0)+waterMesh.n+skyMesh.n+(heroMesh?heroMesh.n:0))+" heroVerts="+(heroMesh?heroMesh.n:0);}
if(new URLSearchParams(location.search).get("biomes")){
  /* prove all 12 biome worlds build + gates exist, then restore circuit 0 */
  const seen=[];
  const sigs=[];const handSigs=[];const baseSigs=[];
  const townSigs=[];const terrSigs=[];const seaSigs=[];
  for(let i=0;i<12;i++){resetRace(i,0,1);buildWorld();
    const G=BIOMES[i].geo;
    const sig="t"+G.tierW.length+"h"+GEO.houses+"/"+GEO.trees+G.roof+
      "i"+GEO.islets+"p"+GEO.pines+"w"+G.water+GEO.water+"lh"+G.light+"lm"+GEO.landmark+"ct"+(GEO.chartTable||0)+"lb"+(GEO.ledgerBoard||0)+"/"+(GEO.ledgerTicks||0)+"gb"+GEO.geoKind+GEO.geoCount+
      "hw"+GEO.handCount+"@"+GEO.handBox+"#"+GEO.handHash+"ab"+GEO.baseCount+"@"+GEO.baseBox+"#"+GEO.baseHash+
      "tw"+GEO.townCount+"@"+GEO.townBox+"#"+GEO.townHash+"sk"+GEO.townSkipped+
      "tr"+GEO.terrCount+"@"+GEO.terrBox+"#"+GEO.terrHash+
      "se"+GEO.seaCount+"@"+GEO.seaBox+"#"+GEO.seaHash+"wx"+(GEO.weatherStations||0)+"lt"+GEO.letters+"/"+GEO.letterStrokes;
    handSigs.push(GEO.handKind+GEO.handCount+"@"+GEO.handBox+"#"+GEO.handHash);
    baseSigs.push(GEO.baseKind+GEO.baseCount+"@"+GEO.baseBox+"#"+GEO.baseHash);
    townSigs.push(GEO.townKind+GEO.townCount+"@"+GEO.townBox+"#"+GEO.townHash);
    terrSigs.push(GEO.terrKind+GEO.terrCount+"@"+GEO.terrBox+"#"+GEO.terrHash);
    seaSigs.push(GEO.seaKind+GEO.seaCount+"@"+GEO.seaBox+"#"+GEO.seaHash);
    sigs.push(sig);
    seen.push(i+":"+BIOMES[i].prop+":"+(trackMesh.n+waterMesh.n+skyMesh.n)+
      ":gates"+CIRCUITS[i][6]+":sky"+BIOMES[i].sky[0]+":"+sig);}
  resetRace(0,0,1);buildWorld();refreshKarts();
  document.title="BIOMES "+seen.join(" | ")+" uniqGeo="+new Set(sigs).size+"/12 uniqHand="+
    new Set(handSigs).size+"/12 uniqBase="+new Set(baseSigs).size+"/12 uniqTown="+
    new Set(townSigs).size+"/12 uniqTerr="+new Set(terrSigs).size+"/12 uniqSea="+
    new Set(seaSigs).size+"/12 races="+TOTAL_RACES;}
if(new URLSearchParams(location.search).get("cutprobe")){
  /* drive through gate 0 in its paying lane, then gate 1 centre-line */
  const g0=cutFrac(0,CIRCUITS[0][6])*trackLen;
  S.heroS=g0-3;S.heroLat=cutSide(0)*4.2;S.heroV=20;S.cutNext=0;keys.w=true;
  for(let i=0;i<40&&S.cutNext<1;i++)step(1/60);
  const inLane=S.stats.cutsTaken,vAfter=S.heroV;
  const g1=cutFrac(1,CIRCUITS[0][6])*trackLen;
  S.heroS=g1-3;S.heroLat=0;S.heroV=20;
  for(let i=0;i<40&&S.cutNext<2;i++)step(1/60);
  document.title="CUTPROBE gate0s="+g0.toFixed(1)+" side="+cutSide(0)+
    " inLaneCuts="+inLane+" v="+vAfter.toFixed(2)+
    " centreCuts="+S.stats.cutsTaken+" cutNext="+S.cutNext;}
if(new URLSearchParams(location.search).get("ledgerprobe")){
  /* v24: ONE atlas — panel geometry/fonts/overflow + duplication audit:
     every circuit name must occur exactly once in the visible DOM
     (ledger panel + topbar + strip), board/chart not drawn in ledger */
  const L=$("ledger"),r=L.getBoundingClientRect();
  let minF=99,overflow=0;
  L.querySelectorAll("*").forEach(el=>{
    const f=parseFloat(getComputedStyle(el).fontSize);
    if(el.textContent.trim()&&f<minF)minF=f;
    if(el.scrollWidth>el.clientWidth+1){overflow++;window.__ov=(window.__ov||"")+el.className+":"+el.scrollWidth+">"+el.clientWidth+" ";}});
  const nameEl=L.querySelector(".cellname"),headEl=L.querySelector("h2");
  const visText=[L,$("topbar"),$("strip")].filter(el=>!el.classList.contains("hidden"))
    .map(el=>el.textContent).join(" ");
  const flat=visText.replace(/\s+/g,"");
  const dup=CIRCUITS.map(c=>flat.split(c[0].replace(/\s+/g,"")).length-1);
  document.title="LEDGER "+Math.round(r.width)+"x"+Math.round(r.height)+
    " left="+Math.round(r.left)+" top="+Math.round(r.top)+" bottom="+Math.round(r.bottom)+
    " widthPct="+(r.width/1280*100).toFixed(1)+
    " domPct="+(r.width*r.height/(1280*720)*100).toFixed(1)+
    " minFont="+minF+" headFont="+parseFloat(getComputedStyle(headEl).fontSize)+
    " nameFont="+parseFloat(getComputedStyle(nameEl).fontSize)+
    " overflowEls="+overflow+" ["+(window.__ov||"")+"]"+" cards="+L.querySelectorAll(".cell").length+
    " nameOccurrences="+dup.join(",")+" atlasVerts="+(atlasMesh?atlasMesh.n:0)+
    " frameVerts="+(frameMesh?frameMesh.n:0)+" frameSideWorld="+FRAME_PX.sideWorld+
    " screen="+S.screen;}
if(new URLSearchParams(location.search).get("endprobe")){
  /* v25: end screen carries NO top position/lap bar; numbered card whole */
  const E=$("endcard");
  document.title="ENDPROBE screen="+S.screen+" topbarHidden="+$("topbar").classList.contains("hidden")+
    " topbarVisible="+($("topbar").offsetParent!==null)+
    " endVisible="+(E.style.display==="block")+
    " hasP1="+E.textContent.includes("P1 OF 8")+
    " hasRace1417="+E.textContent.includes("1,417 of 2,304")+
    " hasMedals="+E.textContent.includes("17 / 36");}
if(new URLSearchParams(location.search).get("clickprobe")){
  /* v18: prove a DOM card click still races that biome (card 6 -> circuit 5) */
  const card=$("ledger").querySelectorAll(".cell")[5];
  if(card)card.click();
  document.title="CLICKPROBE circuit="+S.circuit+" screen="+S.screen+
    " name="+CIRCUITS[S.circuit][0];}
if(new URLSearchParams(location.search).get("glprobe")){
  /* DOF evidence: is the depth-texture post actually live in this browser? */
  document.title="GLPROBE depthTex="+!!depthExt+" sceneFBO="+!!sceneFBO+
    " shadowFBO="+!!shadowFBO;}
window.__TD={S,biome,cutFrac,selectCircuit,get gain(){return master?master.gain.value:null;},get races(){return TOTAL_RACES;},get verts(){return{track:trackMesh.n,atlas:atlasMesh?atlasMesh.n:0,water:waterMesh.n,sky:skyMesh.n,hero:heroMesh?heroMesh.n:0};}};
if(new URLSearchParams(location.search).get("mute")){
  dispatchEvent(new KeyboardEvent("keydown",{key:"m"}));
  document.title+=" muted="+S.muted+" gain="+(master?master.gain.value:"none");}
/* v26 adaptive render scale (freeze fix): canvas is fixed 1280x720
   (devicePixelRatio never multiplies it, so DPR was not the cause);
   if frame time stays high on a weak GPU, step the INTERNAL canvas
   down (1 -> 0.85 -> 0.7 -> 0.55, CSS stage/layout unchanged) and
   step back up when frames are fast again. Disabled in ?shot staging
   so exact-4 screenshots are always native 1280x720. */
const RSCALE=[1,0.85,0.7,0.55];let rsIdx=0,rsEma=16,rsFrames=0;
window.__TDscale=()=>RSCALE[rsIdx];
function frame(now){const rawMs=now-lastT;const dt=Math.min(0.05,rawMs/1000);lastT=now;
  if(!shot&&rawMs>0&&rawMs<250){rsEma=rsEma*0.92+rawMs*0.08;rsFrames++;
    if(rsFrames>90){rsFrames=0;
      if(rsEma>30&&rsIdx<RSCALE.length-1)rsIdx++;
      else if(rsEma<13&&rsIdx>0)rsIdx--;
      else rsIdx=rsIdx;
      const w=Math.round(1280*RSCALE[rsIdx]),h=Math.round(720*RSCALE[rsIdx]);
      if(cv.width!==w){cv.width=w;cv.height=h;}}}
  if(!simFrozen)step(dt);render();hud();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
