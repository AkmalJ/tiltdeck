/* 81-hud-panels.js — HUD panels v9: ballast chips + structured costly choice, centre-zero tilt meter, live gaps, standings window that always shows YOU, minimap with finish/legend/direction, compact live chip when side panels hide, depth strip. Frame-bar border whole inside the screen; strip 13.5px / body 14.5px / standings 14px. */
"use strict";
/* ===== HUD ===== */
const $=id=>document.getElementById(id);
const fmtT=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0")+"."+Math.floor((t%1)*10);
/* H toggles the side panels; the compact live chip then carries the costly state */
addEventListener("keydown",e=>{if(e.key.toLowerCase()==="h"&&S.screen!=="ledger"&&S.screen!=="end"){
  $("left").classList.toggle("hidden");$("right").classList.toggle("hidden");$("keys").classList.toggle("hidden");}});
function optGrid(topV,topD,gripV,gripD,deckV,deckD){
  const d=(v,good)=>v?` <small class="${good?"up":"down"}">${v}</small>`:"";
  return `<div class="optgrid"><span class="ogh">TOP</span><span class="ogh">GRIP</span><span class="ogh">DECK</span>`+
    `<span class="ogv">${topV}${d(topD,false)}</span><span class="ogv">${gripV}${d(gripD,true)}</span>`+
    `<span class="ogv">${deckV}${d(deckD,true)}</span></div>`;}
function hud(){
  const b=ballast();
  $("pos").textContent=progress()+" / 8";
  $("lap").textContent="LAP "+Math.min(3,S.lap)+"/3";
  $("circuit").textContent=CIRCUITS[S.circuit][0];
  $("clock").textContent=fmtT(S.time);
  $("speed").textContent=Math.round(S.heroV*3.6);
  $("anchors").textContent=S.anchors.length+" "+"⚓".repeat(S.anchors.length);
  const kindsHTML=S.anchors.length?S.anchors.map(k=>`<span class="kindchip">${ANCHOR_KINDS[k][0]}</span>`).join("")
    :`<span class="kindchip">NONE</span>`;
  if(window.__kindsHTML!==kindsHTML){window.__kindsHTML=kindsHTML;$("kinds").innerHTML=kindsHTML;}
  $("tally").textContent=S.picked+" "+"│".repeat(Math.min(9,S.picked))+" · "+S.dumped+" "+"│".repeat(Math.min(9,S.dumped));
  $("kg").textContent=b.kg+" kg";$("top").textContent=Math.round(b.top)+" km/h";
  $("grip").textContent=Math.round(b.grip)+"%";$("gripbar").style.width=b.grip+"%";
  const nxt=S.items.filter(i=>!i.taken).map(i=>({i,d:(i.s-S.heroS+trackLen)%trackLen}))
    .sort((a,c)=>a.d-c.d)[0];
  $("nextitem").textContent=nxt?Math.round(nxt.d)+" m · "+ANCHOR_KINDS[nxt.i.kind][0]:"—";
  const side=S.tilt>=0?"port":"starboard",tiltAbs=Math.abs(Math.round(S.tilt));
  $("tilt").textContent=tiltAbs+"° to "+side;
  /* centre-zero: port (tilt>=0) fills left of centre, starboard fills right; scale ±30° */
  const frac=Math.min(1,Math.abs(S.tilt)/30)*50,fill=$("tiltfill");
  fill.style.left=(S.tilt>=0?50-frac:50)+"%";fill.style.width=frac+"%";
  fill.style.background=S.tilt>=0?"linear-gradient(90deg,#ff5a3a,#ffd23a)":"linear-gradient(90deg,#ffd23a,#ff5a3a)";
  $("slide").textContent=Math.abs(Math.sin(S.tilt*Math.PI/180)).toFixed(2)+" g sideways";
  $("tofinish").textContent=Math.round((trackLen-S.heroS)%trackLen)+" m ahead";
  /* names whole on one line; grip/swell numbers live in the ledger wxline */
  $("weather").textContent=WEATHERS[S.weather][0];
  $("tiltmood").textContent=TILTMOODS[S.tiltMood][0];
  /* structured costly choice: A keep vs B dump, TOP/GRIP/DECK values with signed deltas */
  const last=S.anchors[S.anchors.length-1];
  const optA=`<div class="opttitle"><b>A · KEEP ${S.anchors.length} ⚓</b><span>sliding ${Math.abs(Math.sin(S.tilt*Math.PI/180)).toFixed(2)} g</span></div>`+
    optGrid(Math.round(b.top),"",Math.round(b.grip)+"%","",tiltAbs+"° "+side,"");
  const optB=last!==undefined?
    `<b>B · DUMP ${ANCHOR_KINDS[last][0]} ⚓ [SPACE]</b>`+
    optGrid(Math.round(b.top-ANCHOR_KINDS[last][2]),"−"+Math.round(ANCHOR_KINDS[last][2]),
      Math.round(b.grip-ANCHOR_KINDS[last][3])+"%","+"+Math.abs(ANCHOR_KINDS[last][3]),
      Math.max(0,Math.abs(S.tilt)-ANCHOR_KINDS[last][4]).toFixed(1)+"°","−"+ANCHOR_KINDS[last][4]+"°"):
    `<b>B · NO IRON ABOARD</b> — grab an anchor pickup to tip the deck`;
  if(window.__optA!==optA){window.__optA=optA;$("optA").innerHTML=optA;}
  if(window.__optB!==optB){window.__optB=optB;$("optB").innerHTML=optB;}
  /* live standings (hero + 7 crews, gap to leader in metres); 6 rows that ALWAYS
     include YOU: leader + window around YOU when P7/P8, real positions shown */
  const entries=[{name:"YOU",prog:(S.lap-1)*trackLen+S.heroS,you:true}]
    .concat(S.rivals.map(r=>({name:CREWS[r.crew][0],
      prog:(r.lap-1)*trackLen+r.s,you:false})))
    .sort((a,c)=>c.prog-a.prog);
  const youIdx=entries.findIndex(e=>e.you);
  let idx;
  if(youIdx<6)idx=[0,1,2,3,4,5];
  else{const start=Math.min(Math.max(youIdx-2,1),entries.length-5);
    idx=[0,start,start+1,start+2,start+3,start+4];}
  const standHTML=idx.map(i=>{const e=entries[i];
    return `<div class="standrow${e.you?" you":""}"><span>${i+1}. ${e.name}</span>`+
    `<em>${i===0?"LEADER":"+"+Math.round(entries[0].prog-e.prog)+" m"}</em></div>`;}).join("");
  if(window.__standHTML!==standHTML){window.__standHTML=standHTML;$("stand").innerHTML=standHTML;}
  /* live gaps to the karts immediately ahead / behind (real entries, metres) */
  const short=n=>n.split(" ")[0];
  const ahead=youIdx>0?entries[youIdx-1]:null,behind=youIdx<entries.length-1?entries[youIdx+1]:null;
  const gapAheadTxt=ahead?short(ahead.name)+" · +"+Math.round(ahead.prog-entries[youIdx].prog)+" m":"YOU LEAD 🏁";
  const gapBehindTxt=behind?short(behind.name)+" · −"+Math.round(entries[youIdx].prog-behind.prog)+" m":"CLEAR ASTERN";
  $("gapahead").textContent=gapAheadTxt;
  $("gapbehind").textContent=gapBehindTxt;
  /* circuit minimap: real spline, finish marker, direction arrow, hero gold / crews white */
  if(window.__mmC!==S.circuit){window.__mmC=S.circuit;
    const xs=samples.map(p=>p[0]),zs=samples.map(p=>p[1]);
    window.__mmB=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)];
    const B=window.__mmB,nx=v=>16+(v-B[0])/(B[1]-B[0])*204,nz=v=>9+(v-B[2])/(B[3]-B[2])*68;
    window.__mmN=[nx,nz];
    let pts="";for(let i=0;i<samples.length;i+=10)pts+=nx(samples[i][0]).toFixed(1)+","+nz(samples[i][1]).toFixed(1)+" ";
    const fp=samples[0],fx=nx(fp[0]),fz=nz(fp[1]);
    /* direction arrow a quarter-lap in, along the spline tangent */
    const ai=Math.floor(samples.length/4),ap=samples[ai],bp=samples[ai+6];
    const ax=nx(ap[0]),az=nz(ap[1]),ang=Math.atan2(nz(bp[1])-az,nx(bp[0])-ax)*180/Math.PI;
    $("minimap").innerHTML=`<svg viewBox="0 0 236 86"><polygon points="${pts}" fill="rgba(46,230,107,.18)"
      stroke="#ffd23a" stroke-width="3.5" stroke-linejoin="round"/>`+
      `<g transform="translate(${ax.toFixed(1)} ${az.toFixed(1)}) rotate(${ang.toFixed(0)})">`+
      `<polygon points="9,0 -6,-6 -2,0 -6,6" fill="#fff" stroke="#0d3a44" stroke-width="1.6"/></g>`+
      S.rivals.map((r,i)=>`<circle id="mmr${i}" r="3.6" fill="#fff" stroke="#0d3a44" stroke-width="1.2"/>`).join("")+
      `<g><rect x="${(fx-6).toFixed(1)}" y="${(fz-6).toFixed(1)}" width="12" height="12" fill="#fff" stroke="#0d3a44" stroke-width="1.6"/>`+
      `<rect x="${(fx-6).toFixed(1)}" y="${(fz-6).toFixed(1)}" width="6" height="6" fill="#0d3a44"/>`+
      `<rect x="${fx.toFixed(1)}" y="${fz.toFixed(1)}" width="6" height="6" fill="#0d3a44"/>`+
      `<text x="${(fx>170?fx-9:fx+9).toFixed(1)}" y="${(fz+4).toFixed(1)}" text-anchor="${fx>170?"end":"start"}" font-size="13" font-weight="900" fill="#fff"
        stroke="#0d3a44" stroke-width="3" paint-order="stroke">FINISH</text></g>`+
      `<circle id="mmhero" r="6" fill="#ffd23a" stroke="#c23a1e" stroke-width="2.4"/></svg>`+
      `<div id="mmlegend"><span class="gold">● YOU</span><span>● CREWS</span><span>🏁 FINISH</span><span>➤ DIRECTION</span></div>`;}
  const [nx,nz]=window.__mmN,hp=trackAt(S.heroS,S.heroLat),mh=$("mmhero");
  if(mh){mh.setAttribute("cx",nx(hp.x));mh.setAttribute("cy",nz(hp.z));
    S.rivals.forEach((r,i)=>{const d=$("mmr"+i),rp=trackAt(r.s,r.lat);
      if(d){d.setAttribute("cx",nx(rp.x));d.setAttribute("cy",nz(rp.z));}});}
  /* compact live chip: only when side panels are hidden in a race/slide view,
     so the consequence shot still carries anchors / tilt / gap ahead */
  const chip=$("livechip"),panelsHidden=$("left").classList.contains("hidden");
  const showChip=panelsHidden&&(S.screen==="race"||S.screen==="slide");
  chip.style.display=showChip?"block":"none";
  if(showChip){const chipHTML=`⚓ <b>${S.anchors.length} aboard</b> · deck <b>${tiltAbs}° ${side}</b> · ahead <b>${gapAheadTxt}</b>`+
      ` · <b>${WEATHERS[S.weather][0]}</b> · <b>${TILTMOODS[S.tiltMood][0]}</b>`;
    if(window.__chipHTML!==chipHTML){window.__chipHTML=chipHTML;chip.innerHTML=chipHTML;}}
  $("bigmsg").textContent=S.msgT>0?S.msg:"";
  $("strip").innerHTML="<b>2,304 races</b> · 12 circuits · 8 crews · 6 weathers · 4 tilt moods · "+
    "6 anchor kinds · 36 medals · 3 laps · 8 karts on the grid · race "+
    raceNo.toLocaleString("en-US")+" of 2,304";
}
function toggleLedger(){S.screen=S.screen==="ledger"?"race":"ledger";
  const inLedger=S.screen==="ledger";
  $("ledger").classList.toggle("hidden",!inLedger);
  /* v24: ledger view is ONE centred atlas over the world — race HUD
     (topbar incl. current circuit name, side panels, keys) hides so no
     name/number is duplicated and nothing competes with the chooser */
  for(const id of["topbar","left","right","keys"])
    $(id).classList.toggle("hidden",inLedger);
  if(inLedger){$("endcard").style.display="none";S.msgT=0;showLedger();}}
