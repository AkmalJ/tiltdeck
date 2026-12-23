/* 40-world-track-deck.js — World — track deck: road, gold edge lines, coral/gold kerbs, BIOME-GEOGRAPHY terraces (v12: tier count/widths/drops from BIOMES geo — 2 wide flat tiers on the salt flats, 5 narrow steps in the mooring maze), planting, pillars. deckY(off) is the one surface-height truth every later builder (41/42/46/47) sits props on. Returns the seeded rng. */
"use strict";
/* ===== WORLD — terraced jade harbour deck (own identity, bright class) ===== */
let trackMesh=null,waterMesh=null,skyMesh=null;
let DECK_TIERS=[];                 /* [{off0,off1,y}] beyond the kerb, v12 geo */
let GEO={houses:0,trees:0,islets:0,pines:0,water:0}; /* live build counters, ?biomes probe */
function deckY(off){for(const t of DECK_TIERS)if(off<t.off1)return t.y;
  return DECK_TIERS.length?DECK_TIERS[DECK_TIERS.length-1].y-2.3:-6.4;}
function deckExtent(){return DECK_TIERS.length?DECK_TIERS[DECK_TIERS.length-1].off1:10.4;}
function ribbon(lat0,lat1,y,col,tile,us=1,step=2){
 const N=samples.length;
 for(let i=0;i<N;i+=step){const s0=i/N*trackLen,s1=(i+step)/N*trackLen;
  const a=trackAt(s0,lat0),b=trackAt(s0,lat1),c=trackAt(s1,lat1),d=trackAt(s1,lat0);
  quad([a.x,y,a.z],[b.x,y,b.z],[c.x,y,c.z],[d.x,y,d.z],[0,1,0],col,tile,us,0.5);}}
function wallRibbon(lat,y0,y1,col,tile,step=2){
 const N=samples.length,side=Math.sign(lat)||1;
 for(let i=0;i<N;i+=step){const s0=i/N*trackLen,s1=(i+step)/N*trackLen;
  const a=trackAt(s0,lat),b=trackAt(s1,lat);
  quad([a.x,y1,a.z],[b.x,y1,b.z],[b.x,y0,b.z],[a.x,y0,a.z],
   [a.dz*side,0,-a.dx*side],col,tile,2,1);}}
function buildTrackDeck(N,W){const B=biome();
  /* road: light slate, checker finish band, gold centre dashes, cream edge lines */
  for(let i=0;i<N;i+=2){const s0=i/N*trackLen,s1=(i+2)/N*trackLen;
    const a=trackAt(s0,-W),b=trackAt(s0,W),c=trackAt(s1,W),d=trackAt(s1,-W);
    const finish=(s0<7);
    quad([a.x,0,a.z],[b.x,0,b.z],[c.x,0,c.z],[d.x,0,d.z],[0,1,0],
      finish?0xffffff:B.road,finish?"checker":"road",3.7,0.45);}
  ribbon(-W-0.55,-W,0.02,B.accent,"plain",1);ribbon(W,W+0.55,0.02,B.accent,"plain",1);
  for(let i=0;i<N;i+=4){const s0=i/N*trackLen,s1=(i+2)/N*trackLen;
    const a=trackAt(s0,-0.28),b=trackAt(s0,0.28),c=trackAt(s1,0.28),d=trackAt(s1,-0.28);
    quad([a.x,0.03,a.z],[b.x,0.03,b.z],[c.x,0.03,c.z],[d.x,0.03,d.z],[0,1,0],0xffd23a,"plain",1,1);}
  /* kerb blocks coral/cream, chunky */
  for(let i=0;i<N;i+=2){const s0=i/N*trackLen,s1=(i+2)/N*trackLen,seg=(i/2)%2;
    for(const side of[-1,1]){const e0=trackAt(s0,side*(W+1.05)),e1=trackAt(s1,side*(W+1.05));
      const i0=trackAt(s0,side*(W+0.55)),i1=trackAt(s1,side*(W+0.55));
      const col=seg?B.kerb[0]:B.kerb[1];
      quad([e0.x,0.62,e0.z],[e1.x,0.62,e1.z],[e1.x,0,e1.z],[e0.x,0,e0.z],[e0.dz*side,0,-e0.dx*side],col,"plain",1,1);
      quad([i0.x,0.62,i0.z],[e0.x,0.62,e0.z],[e1.x,0.62,e1.z],[i1.x,0.62,i1.z],[0,1,0],col,"plain",1,1);}}
  /* BIOME TERRACES stepping down both sides — tier count, widths and drops
     are the circuit's geography (01 geo): salt flats get 2 wide shallow
     tiers, crabpot/mooring 5 narrow steps, cliffs 3 deep drops. Circuit 0
     geo = the v11 3-tier skeleton, so approved frames do not move. */
  DECK_TIERS=[];{let off=1.05,y=0;const G=B.geo;
    G.tierW.forEach((tw,k)=>{y-=G.tierDrop[k];
      DECK_TIERS.push({off0:off,off1:off+tw,y});off+=tw;});}
  for(const side of[-1,1]){
    DECK_TIERS.forEach((t,k)=>{
      ribbon(side*(W+t.off0),side*(W+t.off1),t.y,B.terr[k%3],B.terrTile,2.2);
      const below=k+1<DECK_TIERS.length?DECK_TIERS[k+1].y:t.y-2.3;
      wallRibbon(side*(W+t.off1),below,t.y,B.wall,"stone");});
    const last=DECK_TIERS[DECK_TIERS.length-1];
    ribbon(side*(W+last.off1),side*(W+last.off1+1.8),last.y-2.3,0x9fe0f0,"foam",2.4);
  }
  /* terrace planting: flower beds + shrubs + lamps along both rims */
  const rng=(seed=>()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;})(S.circuit*977+13);
  for(let i=0;i<168;i++){const s=i/168*trackLen,side=i%2?1:-1;
    const p=trackAt(s,side*(W+2.1+(i%3)*2.4)),y=deckY(2.1+(i%3)*2.4);
    if(i%4===0){box(p.x,y+0.35,p.z,1.5,0.7,1.5,[0xff5a7a,0xffd23a,0xff8c1a,0xc77dff][i%4],"leaf",rng()*3);}
    else if(i%4===1){blob(p.x,y+0.85,p.z,0.85,0xffffff,"leaf");box(p.x,y+0.25,p.z,0.3,0.6,0.3,0x7a4a22,"wood");}
    else if(i%4===2){box(p.x,y+0.3,p.z,1.9,0.6,0.9,0xffe08a,"stone",p.heading);}
    else{box(p.x,y+1.5,p.z,0.24,3.0,0.24,0x173a4a);blob(p.x,y+3.3,p.z,0.55,0xffd23a);}}
  /* support pillars down to the sea */
  for(let i=0;i<48;i++){const s=i/48*trackLen;
    for(const side of[-1,1]){const p=trackAt(s,side*(W+5.2));
      cyl(p.x,deckY(5.2)-3.9,p.z,0.85,7.5,B.wall,8,"stone");}}
  return rng;
}
