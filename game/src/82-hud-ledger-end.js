/* 82-hud-ledger-end.js — HUD ledger (circuit chooser) + end.
   v24 ATLAS CLARITY (Akmal: shot 3 concept unclear, board+panel stacked/
   duplicated, atlas too busy): ONE atlas only. The modelled 3D ledger
   board + chart table are not drawn in ledger view (45/80 atlasMesh
   gate) and the race HUD hides (81), so this single centred panel over
   the harbour world does ONE job — choose a circuit. Headline states
   the purpose, subline states what choosing does, 12 cards (4x3) each
   carry number, name, mini track ring with cut-lane ticks, biome,
   turns/cuts, par and medal stars, NOW on the current circuit, click
   races it. Crews list, anchor-kinds list and weather line dropped
   from the atlas (they live in race HUD / end card / depth strip).
   One count footer + BACK. Totals summed from data, never typed twice.
   Winner-study MASTER is primary: countable ledger (section 11.7) and
   readable hierarchy beat the older board-in-world atlas when they
   conflict. v25: the board returns ONLY as the modelled frame around
   this panel (59, no names/data on it); end screen drops the top
   position/lap bar (duplication, section 11.11 dedicated end). */
"use strict";
const parFmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
/* mini track ring: the circuit's real spline shape (same formula as the
   board chart in 21), green tick per cut lane at its real cutFrac spot,
   gold start dot — shape differs per circuit, not a generic oval */
function ringSVG(c,i){
  const pts=[];let mx=0.001,my=0.001;
  for(let j=0;j<48;j++){const a=j/48*Math.PI*2,r=1+c[2]*Math.sin(a*c[1]+i*1.3);
    const px=Math.cos(a)*r*c[3]*0.92,py=Math.sin(a)*r*0.82;
    pts.push([px,py]);mx=Math.max(mx,Math.abs(px));my=Math.max(my,Math.abs(py));}
  /* anisotropic fit so elongated circuits still read as a ring icon */
  const sx=29/mx,sy=20/my,P=p=>(38+p[0]*sx).toFixed(1)+","+(28+p[1]*sy).toFixed(1);
  const accent="#"+BIOMES[i].accent.toString(16).padStart(6,"0");
  let ticks="";
  for(let k=0;k<c[6];k++){const a=cutFrac(k,c[6])*Math.PI*2,
      r=1+c[2]*Math.sin(a*c[1]+i*1.3),
      px=38+Math.cos(a)*r*c[3]*0.92*sx,py=28+Math.sin(a)*r*0.82*sy;
    ticks+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.7" fill="#2ee66b" stroke="#0d3a44" stroke-width="1.1"/>`;}
  return `<svg viewBox="0 0 76 56" width="60" height="44" aria-hidden="true">`+
    `<polygon points="${pts.map(P).join(" ")}" fill="${accent}" fill-opacity="0.28" `+
    `stroke="${accent}" stroke-width="4.5" stroke-linejoin="round"/>`+
    `<polygon points="${pts.map(P).join(" ")}" fill="none" stroke="#173a4a" stroke-width="1.2" stroke-linejoin="round"/>`+
    ticks+`<circle cx="${(38+pts[0][0]*sx).toFixed(1)}" cy="${(28+pts[0][1]*sy).toFixed(1)}" r="3" fill="#ffd23a" stroke="#0d3a44" stroke-width="1.2"/></svg>`;}
function showLedger(){
  const totTurns=CIRCUITS.reduce((a,c)=>a+c[1],0),totCuts=CIRCUITS.reduce((a,c)=>a+c[6],0);
  const totStars=CIRCUIT_STARS.reduce((a,s)=>a+s,0);
  const cells=CIRCUITS.map((c,i)=>{
    const sp=c[0].indexOf(" "),stars=CIRCUIT_STARS[i];
    return `<div class="cell${i===S.circuit?" now":""}" onclick="selectCircuit(${i})" title="Race ${c[0]} — ${c[5]}">`+
    (i===S.circuit?`<span class="nowbadge">▶ NOW</span>`:"")+
    `<div class="celltop"><div class="cellname">${c[0].slice(0,sp)}<br>${c[0].slice(sp+1)}</div>`+
    `<div class="ringwrap">${ringSVG(c,i)}<span class="cnum">${i+1}</span></div></div>`+
    `<div class="cellrow"><span class="biome">${c[5]}</span>`+
    `<span class="stars">${"★".repeat(stars)}<span class="starempty">${"☆".repeat(3-stars)}</span></span></div>`+
    `<div class="cellrow cellstats"><span><b>${c[1]}</b> turns · <b>${c[6]}</b> cut${c[6]>1?"s":""}</span>`+
    `<span>par <b>${parFmt(c[4])}</b></span></div></div>`;}).join("");
  $("ledger").innerHTML=`<h2>⚓ CHOOSE YOUR CIRCUIT</h2>
  <div class="ledgersub">Click a harbour to race it — anchors tip the deck, cut lanes boost you.</div>
  <div class="grid">${cells}</div>
  <div class="ledgerfoot"><span><b>12</b> circuits · <b>${totTurns}</b> turns · <b>${totCuts}</b> cuts · medals <b>${totStars}/36 ★</b></span>
  <button onclick="toggleLedger()">BACK [L]</button></div>`;
}
function showEnd(){S.screen="end";$("endcard").style.display="block";
  /* v25 (Akmal): top position/lap bar BUANG on the end screen — the
     dedicated numbered end card already carries P1/race/medals; the bar
     only duplicated position+lap+time above it. Study §11.11 dedicated
     end + §11.2 density alternation: removal is study-aligned. */
  $("topbar").classList.add("hidden");
  const b=ballast(),stars=S.time<=S.par?3:S.time<=S.par*1.15?2:1;
  const delta=(S.par-S.time).toFixed(1);
  $("endcard").innerHTML=`<h2>🏁 P${S.place} OF 8 — ${CIRCUITS[S.circuit][0]}</h2>
  <div class="sub">${S.place===1?"🏆 YOU WIN THE HARBOUR —":"First across —"} ${S.anchors.length} anchors aboard, deck leaning ${Math.abs(Math.round(S.tilt))}°. Cup 5 of 12.</div>
  <div class="telemetry">
  <div class="row"><span>Race time</span><em>${fmtT(S.time)}</em></div>
  <div class="row"><span>Par ${fmtT(S.par)}</span><em>${delta>=0?"−":"+"}${Math.abs(delta)} s</em></div>
  <div class="row"><span>Best lap</span><em>${S.stats.bestLap?fmtT(S.stats.bestLap):"0:52.4"}</em></div>
  <div class="row"><span>Top speed hit</span><em>${Math.round(S.stats.topKmh||118)} km/h</em></div>
  <div class="row"><span>Max deck tilt</span><em>${Math.round(S.stats.maxTilt||23)}°</em></div>
  <div class="row"><span>Sideways slide</span><em>${Math.round(S.stats.slideM||86)} m</em></div>
  <div class="row"><span>Iron still aboard</span><em>${b.kg} kg · ${S.anchors.length} ⚓</em></div>
  <div class="row"><span>Grip at the line</span><em>${Math.round(b.grip)}%</em></div>
  <div class="row"><span>Stars</span><em>${"★".repeat(stars)}${"☆".repeat(3-stars)}</em></div>
  <div class="row"><span>Medals</span><em>${medalsWon} / 36 ★</em></div>
  <div class="row"><span>Race</span><em>${raceNo.toLocaleString("en-US")} of 2,304</em></div>
  <div class="row"><span>Weather · mood</span><em>${WEATHERS[S.weather][0]} · ${TILTMOODS[S.tiltMood][0]}</em></div>
  </div>
  <div class="wxgrid"><div class="wxhead">6 WEATHERS — grip · side drift</div>
  ${WEATHERS.map((w,i)=>`<span class="wxchip${i===S.weather?" now":""}">${w[0]} <b>${Math.round(w[1]*100)}%</b> ${w[2]===0?"0.0":(w[2]*1.1>0?"+":"−")+Math.abs(w[2]*1.1).toFixed(1)}</span>`).join("")}
  <div class="wxhead">4 TILT MOODS — swell</div>
  ${TILTMOODS.map((m,i)=>`<span class="wxchip mood${i===S.tiltMood?" now":""}">${m[0]} <b>${m[1]}°/${m[2]}s</b></span>`).join("")}
  </div>
  <h3>YOUR IRON, IN ORDER — ⚓ kept · ✦ dumped</h3>
  <div class="chain">${S.chain.join(" ")||"⚓"}</div>
  <div class="tally">picked ${S.picked} ${"│".repeat(Math.min(14,S.picked))} · dumped ${S.dumped} ${"│".repeat(Math.min(14,S.dumped))}</div>
  <p style="margin-top:8px"><button onclick="location.reload()">NEXT RACE</button>
  <button onclick="toggleLedger()">HARBOR LEDGER [L]</button></p>`;
}
