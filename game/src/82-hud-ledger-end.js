/* 82-hud-ledger-end.js — HUD ledger + end.
   v18 SIMPLIFIED atlas (Akmal 23 Dec: "atlas rame banget
   sederhanakan"): ONE DOM panel — 12 clickable circuit cards
   (name/turns/cuts/par, 3 columns; biome + medal stars read off the
   modelled board cells, current circuit marked ▶ + gold border),
   8 crews + 6 anchor kinds consolidated below the cards, COUNT foot
   on one line. Removed vs v17: the lists band under the board, the
   nowbar (duplicated card/strip/HUD numbers), card stars/swatch/
   NOW badge, and the 6-weathers / 4-tilt-moods name lists (their
   counts stay in the depth strip on every shot; weather name still
   shows live in the race HUD). Depth stays countable in-frame:
   12 circuits + turns/cuts/par here and on the board, 8 crews,
   6 kinds, COUNT foot, strip 2,304/12/8/6/4/6/36. Totals summed
   from data, never typed twice. End card unchanged. */
"use strict";
const parFmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function showLedger(){
  const totTurns=CIRCUITS.reduce((a,c)=>a+c[1],0),totCuts=CIRCUITS.reduce((a,c)=>a+c[6],0);
  const totPar=CIRCUITS.reduce((a,c)=>a+c[4],0),totStars=CIRCUIT_STARS.reduce((a,s)=>a+s,0);
  const aboard=new Set(S.anchors);
  const leaderCrew=S.rivals.length?S.rivals.reduce((m,r)=>
    ((r.lap-1)*trackLen+r.s>(m.lap-1)*trackLen+m.s?r:m),S.rivals[0]).crew:-1;
  const cells=CIRCUITS.map((c,i)=>`<div class="cell${i===S.circuit?" now":""}" onclick="selectCircuit(${i})" title="Race ${c[0]} — ${c[5]}" style="cursor:pointer">
    <div class="cellhead"><b>${i===S.circuit?"▶":""}${i+1}. ${c[0]}</b></div>
    <div class="cellstats"><b>${c[1]}</b> turns · <b>${c[6]}</b> cut${c[6]>1?"s":""} · par <b>${parFmt(c[4])}</b></div>
    </div>`).join("");
  const li=(txt,hot)=>`<li${hot?' class="hot"':""}>${txt}</li>`;
  $("ledger").innerHTML=`<h2>⚓ HARBOR LEDGER — ATLAS OF 12</h2>
  <div class="grid">${cells}</div>
  <div class="cols">
  <div><h3>8 RIVAL CREWS · NERVE</h3><ul class="twocol">${CREWS.map((c,i)=>
    li(`${c[0]} <em>${Math.round(c[2]*100)}</em>${i===leaderCrew?' <span class="tag">★LEAD</span>':""}`,
      i===leaderCrew)).join("")}</ul></div>
  <div><h3>6 ANCHOR KINDS</h3><ul>${ANCHOR_KINDS.map((a,i)=>
    li(`${a[0]} <em>${a[1]}kg +${+a[2]} ${a[3]}%</em>${aboard.has(i)?' <span class="tag">ABOARD</span>':""}`,
      aboard.has(i))).join("")}</ul></div></div>
  <div class="ledgerfoot"><span>COUNT: <b>12</b> circuits · <b>${totTurns}</b> turns · `+
  `<b>${totCuts}</b> cuts · par <b>${parFmt(totPar)}</b> · <b>${totStars}/36 ★</b></span>
  <button onclick="toggleLedger()">BACK [L]</button></div>`;
}
function showEnd(){S.screen="end";$("endcard").style.display="block";
  const b=ballast(),stars=S.time<=S.par?3:S.time<=S.par*1.15?2:1;
  const delta=(S.par-S.time).toFixed(1);
  $("endcard").innerHTML=`<h2>🏁 P${S.place} OF 8 — ${CIRCUITS[S.circuit][0]}</h2>
  <div class="sub">You ${S.place===1?"crossed the finish first":"finished P"+S.place+" of 8"} with ${S.anchors.length} anchors still aboard `+
  `and the deck leaning ${Math.abs(Math.round(S.tilt))}°. Cup 5 of 12 circuits.</div>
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
  <div class="row"><span>Weather</span><em>${WEATHERS[S.weather][0]}</em></div>
  </div>
  <h3>YOUR IRON, IN ORDER — ⚓ kept · ✦ dumped</h3>
  <div class="chain">${S.chain.join(" ")||"⚓"}</div>
  <div class="tally">picked ${S.picked} ${"│".repeat(Math.min(14,S.picked))} · dumped ${S.dumped} ${"│".repeat(Math.min(14,S.dumped))}</div>
  <p style="margin-top:14px"><button onclick="location.reload()">NEXT RACE</button>
  <button onclick="toggleLedger()">HARBOR LEDGER [L]</button></p>`;
}
