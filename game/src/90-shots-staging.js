/* 90-shots-staging.js — Shot staging (?shot=1..4): exact-4 different systems — race+choice / slide consequence / ledger atlas / numbered end, late-game state race 1,417 of 2,304. v21 shot 1 heroLat -3.4: parallax drops the cut-gate sign below the FINISH banner so the whole word is uncovered (measured against -1.6/0.2/1.8 variants). */
"use strict";
/* ===== SHOT STAGING (?shot=1..4) + BOOT ===== */
function stage(n){
  resetRace(S.circuit,0,1);buildWorld(); /* ?circuit=N stages that biome world */
  if(n===1){S.lap=2;S.heroS=trackLen-52;S.heroLat=-3.4;S.heroV=28.9;S.time=107.2;
    S.anchors=[0,1,4];S.tilt=14;S.chain=["⚓","⚓","✦","⚓"];S.picked=4;S.dumped=1;
    S.stats={maxTilt:19,topKmh:116,slideM:41,lapStart:54,bestLap:53.2,lastLap:53.2};
    /* v24 hierarchy staging: rivals spaced off the hero's silhouette
       (nearest ahead +16, not +10 on his shoulder), no big LAP pill
       competing with headline/gantry (topbar already says LAP 2/3),
       keys line hidden like shots 2-4 — hero first, FINISH second,
       KEEP-vs-DUMP third, HUD frame-bar subordinate. P5 unchanged. */
    S.rivals.forEach((r,i)=>{r.lap=2;r.s=S.heroS+[16,26,-18,-32,38,-46,48][i];
      r.lat=[3.8,-3.4,3.2,-3.8,0.5,2.6,-1.2][i];});
    S.items.forEach(it=>it.taken=true);
    S.items[0]={s:S.heroS+9,lat:3.9,kind:0,taken:false,bob:0};
    S.items[1]={s:S.heroS+21,lat:-3.4,kind:5,taken:false,bob:2};
    $("keys").classList.add("hidden");S.msgT=0;}
  if(n===2){S.lap=3;S.heroS=trackLen*0.42;S.heroLat=4.4;S.heroV=31;S.time=151.6;S.screen="slide";
    S.anchors=[2,4,5,0];S.tilt=23;S.chain=["⚓","⚓","✦","⚓","⚓"];S.picked=6;S.dumped=2;
    S.rivals.forEach((r,i)=>{r.lap=3;r.s=S.heroS+[11,23,-17,-30,37,-44,-56][i];
      r.lat=[3.6,1.0,4.2,-2.5,-0.5,2.2,-3.8][i];});
    $("left").classList.add("hidden");$("right").classList.add("hidden");$("keys").classList.add("hidden");
    flash("FINAL LAP — 23° SLIDE!");}
  if(n===3){S.lap=2;S.heroS=trackLen*0.3;S.heroV=0;S.time=107.2;S.anchors=[0,1,4];S.tilt=9;
    S.screen="ledger";$("ledger").classList.remove("hidden");
    showLedger();
    for(const id of["topbar","left","right","keys"])$(id).classList.add("hidden");}
  if(n===4){S.lap=3;S.heroS=trackLen-6;S.heroLat=-0.8;S.heroV=30;S.time=161.4;
    S.anchors=[5,1];S.tilt=11;S.chain=["⚓","⚓","✦","⚓","✦","⚓","⚓"];S.picked=7;S.dumped=3;
    S.stats={maxTilt:23,topKmh:118,slideM:86,lapStart:109,bestLap:52.4,lastLap:52.4};
    S.rivals.forEach((r,i)=>{r.lap=3;r.s=S.heroS-15-i*13;r.lat=[2.8,-3,0.6,3.4,-1.4,1.6,-3.6][i];});
    S.items.forEach(it=>it.taken=true);S.items[0]={s:S.heroS+26,lat:3.4,kind:5,taken:false,bob:1};
    S.place=1;S.finished=true;showEnd(); /* v25: showEnd hides the top position/lap bar */
    $("left").classList.add("hidden");$("right").classList.add("hidden");$("keys").classList.add("hidden");
    S.msgT=0;}
  refreshKarts();simFrozen=true;
}
