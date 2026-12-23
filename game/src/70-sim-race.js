/* 70-sim-race.js — Sim: race reset, ballast maths, costly KEEP-vs-DUMP anchor choice, tilt/slide physics, pickups, atlas cut lanes, rivals, finish. Every depth axis runs here. */
"use strict";
function resetRace(circuit,weather,mood){
  S.circuit=circuit;S.weather=weather;S.tiltMood=mood;S.par=CIRCUITS[circuit][4];S.heroS=0;S.heroLat=-1.6;S.heroV=0;S.lap=1;
  S.anchors=[];S.tilt=0;S.tiltVel=0;S.time=0;S.finished=false;S.chain=[];S.dumped=0;S.picked=0;S.screen="race";
  S.cutNext=0; /* next atlas cut lane this lap (CIRCUITS[circuit][6] per lap) */
  S.stats={maxTilt:0,topKmh:0,slideM:0,lapStart:0,bestLap:0,lastLap:0,cutsTaken:0};
  buildTrack();S.rivals=CREWS.slice(0,7).map((c,i)=>({crew:i,s:14+i*7+(i%2)*3,lat:(i%2?2.4:-2.4),lap:1,v:0,phase:i*1.7}));
  S.items=[];for(let i=0;i<14;i++)S.items.push({s:(i+0.5)/14*trackLen,lat:[-3,0,3][i%3],kind:i%6,taken:false,bob:i});
}
/* ===== SIM ===== */
const keys={};
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;audio();
  if(e.key===" "){e.preventDefault();dumpAnchor();}
  if(e.key.toLowerCase()==="l")toggleLedger();
  if(e.key.toLowerCase()==="m"){S.muted=!S.muted;if(master)master.gain.value=S.muted?0:0.5;
    flash(S.muted?"MUTED — gain 0":"SOUND ON");}
  if(e.key.toLowerCase()==="r"&&S.finished){resetRace(S.circuit,S.weather,S.tiltMood);refreshKarts();}
  if(e.key.toLowerCase()==="c")selectCircuit((S.circuit+1)%CIRCUITS.length);});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
function ballast(){return S.anchors.reduce((a,k)=>({kg:a.kg+ANCHOR_KINDS[k][1],
  top:a.top+ANCHOR_KINDS[k][2],grip:a.grip+ANCHOR_KINDS[k][3],tilt:a.tilt+ANCHOR_KINDS[k][4]}),
  {kg:0,top:104,grip:92,tilt:0});}
function dumpAnchor(){if(!S.anchors.length||S.finished)return;const k=S.anchors.pop();
  S.dumped++;S.chain.push("✦");S.tiltVel-=ANCHOR_KINDS[k][4]*1.6;S.heroV+=2.2;clank(180);
  flash("DUMPED "+ANCHOR_KINDS[k][0]+" ⚓ — deck swings back!");refreshKarts();}
function flash(m){S.msg=m;S.msgT=2.4;}
let lastT=performance.now(),simFrozen=false;
function step(dt){
  if(S.screen!=="race"||S.finished)return;
  const b=ballast(),wx=WEATHERS[S.weather],mood=TILTMOODS[S.tiltMood];
  const drive=(keys.w||keys.arrowup)?1:0,brake=(keys.s||keys.arrowdown)?1:0;
  const steer=((keys.a||keys.arrowleft)?-1:0)+((keys.d||keys.arrowright)?1:0);
  S.steerVis+=(steer-S.steerVis)*Math.min(1,dt*7);
  const topMS=b.top/3.6,offTrack=Math.abs(S.heroLat)>5.6;
  S.heroV+=(drive?13:0)*dt-(brake?20:0)*dt-S.heroV*0.22*dt;
  S.heroV=Math.max(0,Math.min(topMS*(offTrack?0.45:1),S.heroV));
  const target=Math.sin(S.time*6.283/mood[2])*mood[1]*0.55+b.tilt*1.15;
  S.tiltVel+=(target-S.tilt)*dt*1.4;S.tiltVel*=Math.pow(0.4,dt);S.tilt+=S.tiltVel*dt*3;
  S.tilt=Math.max(-30,Math.min(30,S.tilt));
  const grip=(b.grip/100)*wx[1];
  const slideV=Math.sin(S.tilt*Math.PI/180)*5.5;
  S.heroLat+=steer*dt*(4.5+9*grip)*(0.35+S.heroV/topMS);
  S.heroLat+=slideV*dt;S.stats.slideM+=Math.abs(slideV)*dt;
  S.heroLat+=wx[2]*dt*1.1;
  S.heroLat=Math.max(-8.5,Math.min(8.5,S.heroLat));
  S.stats.maxTilt=Math.max(S.stats.maxTilt,Math.abs(S.tilt));
  S.stats.topKmh=Math.max(S.stats.topKmh,S.heroV*3.6);
  const prevS=S.heroS;S.heroS+=S.heroV*dt;S.time+=dt;
  /* atlas cut lanes: CIRCUITS[..][6] gates a lap, alternating sides; cross one
     in its outside lane (|lat|>2.8 on that side) for a real speed boost —
     the ledger's "cuts" are driven, not printed dressing */
  const cutTotal=CIRCUITS[S.circuit][6];
  if(S.cutNext<cutTotal){const gate=cutFrac(S.cutNext,cutTotal)*trackLen,side=cutSide(S.cutNext);
    if(prevS<gate&&S.heroS>=gate){S.cutNext++;
      if(S.heroLat*side>2.8){S.stats.cutsTaken=(S.stats.cutsTaken||0)+1;
        S.heroV=Math.min(topMS,S.heroV+2.2);clank(520);
        flash("CUT LANE "+S.cutNext+"/"+cutTotal+" — deck shortcut, speed up!");}}}
  if(prevS<trackLen&&S.heroS>=trackLen){S.heroS-=trackLen;S.lap++;S.cutNext=0;
    S.stats.lastLap=S.time-S.stats.lapStart;S.stats.lapStart=S.time;
    if(!S.stats.bestLap||S.stats.lastLap<S.stats.bestLap)S.stats.bestLap=S.stats.lastLap;
    S.items.forEach(i=>i.taken=false);
    if(S.lap>3)finishRace();else flash("LAP "+S.lap+" / 3 — deck at "+Math.round(S.tilt)+"°");}
  for(const it of S.items){if(it.taken)continue;
    let ds=Math.abs(it.s-S.heroS);ds=Math.min(ds,trackLen-ds);
    if(ds<2.6&&Math.abs(it.lat-S.heroLat)<1.7){it.taken=true;S.picked++;
      if(S.anchors.length<5){S.anchors.push(it.kind);S.chain.push("⚓");
        flash("⚓ "+ANCHOR_KINDS[it.kind][0]+" aboard — +"+ANCHOR_KINDS[it.kind][1]+" kg, deck tips!");
        clank(660);refreshKarts();}else flash("RACK FULL — dump one [SPACE]!");}}
  for(const r of S.rivals){const crew=CREWS[r.crew];
    const targetV=(21+crew[3]*5)*(1-Math.abs(Math.sin(S.time*0.3+r.phase))*0.08*crew[2]);
    r.v+=(targetV-r.v)*dt*0.8;r.s+=r.v*dt;
    r.lat=Math.sin(S.time*0.45+r.phase)*3.4+Math.sin(S.tilt*Math.PI/180)*2.2;
    if(r.s>=trackLen){r.s-=trackLen;r.lap++;}}
  if(engineOsc)engineOsc.frequency.value=55+S.heroV*4.2;
  if(S.msgT>0)S.msgT-=dt;
}
function progress(){const mine=(S.lap-1)*trackLen+S.heroS;
  return 1+S.rivals.filter(r=>(r.lap-1)*trackLen+r.s>mine).length;}
function finishRace(){S.finished=true;S.place=progress();
  if(S.place<=3)medalsWon=Math.min(MEDALS_TOTAL,medalsWon+1);
  flash("FINISH — P"+S.place+" of 8");clank(880);showEnd();}

/* circuit select: rebuilds the whole biome world for the chosen circuit */
function selectCircuit(i){
  resetRace(i,S.weather,S.tiltMood);buildWorld();refreshKarts();
  $("ledger").classList.add("hidden");
  for(const id of["topbar","left","right","keys"])$(id).classList.remove("hidden");
  $("endcard").style.display="none";
  flash(CIRCUITS[i][0]+" — "+CIRCUITS[i][5]+" · "+CIRCUITS[i][6]+" cut lanes");
}
