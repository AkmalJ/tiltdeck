/* 52-pickups-spray.js — Pickups + spray: giant anchor pickup meshes per kind, kart refresh, spray/confetti dynamic mesh. */
"use strict";
function anchorPickupMesh(kind){verts=[];
  cyl(0,-1.85,0,1.55,0.34,0xffd23a,18);cyl(0,-1.62,0,1.2,0.3,0xffffff,18,"checker");
  torusS(0,-0.15,0,1.58,0.06,0xffd23a,"xz",24,7);               /* halo ring */
  anchorShape(0,0,0,1.7,ANCHOR_COL[kind]);
  for(let i=0;i<10;i++){const a=i/10*6.283;
    ellip(Math.cos(a)*1.9,-1.15+((i%2)*0.55),Math.sin(a)*1.9,0.24,0.28,0.24,0xfff3b0,9);}
  return upload();}
const pickupMeshes=ANCHOR_KINDS.map((_,i)=>anchorPickupMesh(i));
let heroMesh=null,rivalMeshes=[];
function refreshKarts(){heroMesh=kartMesh(0xe63a2e,S.anchors,true,0);
  rivalMeshes=S.rivals.map(r=>kartMesh(CREWS[r.crew][1],[r.crew%6],false,r.crew));}
/* spray / confetti dynamic mesh — v26 cached: was rebuilt + a fresh
   GL buffer uploaded EVERY frame in slide/end (buffer leak + GC);
   now rebuilt only when the hero has moved >0.6 units, old buffer freed */
let sprayCache=null,sprayKey="";
function sprayMesh(confetti){
  const key=(confetti?1:0)+":"+Math.round(S.heroS/0.6)+":"+Math.round(S.heroLat/0.6);
  if(sprayCache&&key===sprayKey)return sprayCache;
  if(sprayCache)gl.deleteBuffer(sprayCache.buf);
  sprayKey=key;
  verts=[];const hero=trackAt(S.heroS,S.heroLat);
  /* v26 end celebration: confetti 64 -> 150 bigger paper pieces raining
     wider/higher around the hero (slide spray unchanged at 64) */
  const nP=confetti?150:64;
  for(let i=0;i<nP;i++){const back=confetti?-4+i*0.22:2.6+i*0.34,
      side=Math.sin(i*2.7)*(confetti?3.4:1.5),up=Math.abs(Math.sin(i*1.9))*1.7;
    const p=trackAt(S.heroS-back,S.heroLat+side);
    const col=confetti?[0xff5a3a,0xffd23a,0x0fb5b5,0xff5a7a,0x2ee66b][i%5]:0xbfeef8;
    const ps=confetti?0.14:0.075;
    ellip(p.x,0.55+up*(confetti?4.2:1.5),p.z,ps,ps*0.8,ps,col,7,confetti?"plain":"foam");}
  sprayCache=upload();return sprayCache;
}
