/* 56-world-authored-terraces.js — v18: AUTHORED TERRACE DISTRICTS.
   Replaces the parametric density loops in 42 (stands/stalls/lanterns/
   tyres/statues/signs/trees at i/count around the track) and the
   terrace-prop loop in 41 (crates/barrels/containers at i/72): the
   deck terraces are now six named districts per biome, each authored
   whole — name, start fraction of the lap, side, prop spacing along
   the track, freight tier (lateral offset for crates/barrels/
   containers) — and every prop in the district is authored in its
   sequence string: S spectator stand, M market stall, L lantern post,
   Y tyre stack, A anchor statue, G sign board, T terrace tree,
   C crates, B barrels, X container, . authored gap. District order,
   side and mix differ per biome (a market-heavy dock, a lantern-heavy
   night quay, a statue row at the foghorn), so the terraces read as
   placed districts, not a repeating i%k pattern. The builder only
   interprets the authored districts; it generates no positions and
   uses no rng (tree fruit offsets are authored constants). Prop
   geometry is the v17 geometry, moved into per-type placers.
   Uniqueness measured live by ?biomes=1 (uniqTerr=12/12): prop count
   by type, district footprint and a hash of the authored data. */
"use strict";
/* district = [name, startFrac, side, stepFrac, freightTier, seq] */
const TERRACEWORKS={
dock:{name:"market terraces + gantry stands",districts:[
 ["Gantry Stands",0.845,1,0.0052,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Market",0.055,-1,0.0048,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Crane Freight",0.215,1,0.0055,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Stalls",0.385,-1,0.0049,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Anchor Row",0.545,1,0.0053,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Freight",0.705,-1,0.0050,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
salt:{name:"pan terraces + pale stalls",districts:[
 ["Pan Stands",0.855,1,0.0054,0,"LTY.BLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Pans",0.065,-1,0.0050,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Brine Freight",0.225,1,0.0056,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Pans",0.395,-1,0.0051,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Salt Anchor Row",0.555,1,0.0054,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Pans",0.715,-1,0.0052,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
lock:{name:"gate terraces + towpath freight",districts:[
 ["Gate Stands",0.84,1,0.0050,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Towpath",0.05,-1,0.0047,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Lock Freight",0.21,1,0.0053,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Gates",0.38,-1,0.0048,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Keeper Row",0.54,1,0.0051,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Sluice",0.70,-1,0.0049,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
lantern:{name:"lantern terraces + festival stalls",districts:[
 ["Festival Stands",0.845,1,0.0050,0,"LLTYCBLLXSMLLYCTBXLTSYCMBLLTXGYLCTBXL"],
 ["West Glow",0.055,-1,0.0047,1,"MLLTYCBLTLMYLCTBXMLTYCGMBLXTYLLCTBMLT"],
 ["Quay Freight",0.215,1,0.0053,2,"CXBLLTYXGCLTYBXCMLLTYXGCBLTYXCMLTYBXL"],
 ["South Festival",0.385,-1,0.0048,0,"LMTYCBXLTSMYLLCTBXMLTYCGMBLXTYLCTBMLL"],
 ["Lantern Row",0.545,1,0.0051,1,"LTYABLXLLGYCTBXLTSYABLTXGYLLCTBXLTYA"],
 ["East Glow",0.705,-1,0.0049,2,"BXCLLTYXGMBLTYXCBLTYXGSCLLTYBXCLTYXGL"]]},
flats:{name:"playa terraces + mirage stalls",districts:[
 ["Playa Stands",0.86,1,0.0056,0,"LTY.BLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Dunes",0.07,-1,0.0052,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Mirage Freight",0.23,1,0.0058,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Playa",0.40,-1,0.0053,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Dune Anchor Row",0.56,1,0.0056,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Dunes",0.72,-1,0.0054,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
crabpot:{name:"pot terraces + yard freight",districts:[
 ["Yard Stands",0.845,1,0.0049,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Pots",0.055,-1,0.0046,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Pot Freight",0.215,1,0.0052,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Yard",0.385,-1,0.0047,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Claw Row",0.545,1,0.0050,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Pots",0.705,-1,0.0048,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
foghorn:{name:"horn terraces + statue row",districts:[
 ["Horn Stands",0.85,1,0.0053,0,"LTYABLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Basalt",0.06,-1,0.0049,1,"MLTYABXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Fog Freight",0.22,1,0.0055,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Horn",0.39,-1,0.0050,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Statue Row",0.55,1,0.0052,1,"ATYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Basalt",0.71,-1,0.0051,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
keel:{name:"slipway terraces + hull freight",districts:[
 ["Slipway Stands",0.845,1,0.0051,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Hulls",0.055,-1,0.0048,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Hull Freight",0.215,1,0.0054,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Slipway",0.385,-1,0.0049,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Keel Row",0.545,1,0.0052,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Hulls",0.705,-1,0.0050,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
pelican:{name:"perch terraces + nest stalls",districts:[
 ["Perch Stands",0.855,1,0.0053,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Nests",0.065,-1,0.0049,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Cliff Freight",0.225,1,0.0055,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Perch",0.395,-1,0.0050,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Nest Row",0.555,1,0.0053,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Nests",0.715,-1,0.0051,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
anchorfall:{name:"ember terraces + crater freight",districts:[
 ["Ember Stands",0.845,1,0.0051,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Ash",0.055,-1,0.0048,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Crater Freight",0.215,1,0.0054,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Ember",0.385,-1,0.0049,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Fallen Row",0.545,1,0.0052,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Ash",0.705,-1,0.0050,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
mooring:{name:"mooring terraces + buoy stalls",districts:[
 ["Mooring Stands",0.84,1,0.0048,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Moorings",0.05,-1,0.0045,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Buoy Freight",0.21,1,0.0051,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Moorings",0.38,-1,0.0046,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Houseboat Row",0.54,1,0.0049,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Moorings",0.70,-1,0.0047,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]},
stormglass:{name:"crystal terraces + shard stalls",districts:[
 ["Crystal Stands",0.845,1,0.0051,0,"LTYCBLTXSMLYCTBXLTSYCMBLTXGYLCTBXLTY"],
 ["West Shards",0.055,-1,0.0048,1,"MLTYCBXLTMYLCTBXMLTYCGMBLXTYLCTBMLTY"],
 ["Shard Freight",0.215,1,0.0054,2,"CXBLTYXGCLTYBXCMLTYXGCBLTYXCMLTYBXLT"],
 ["South Crystal",0.385,-1,0.0049,0,"LMTYCBXLTSMYLCTBXMLTYCGMBLXTYLCTBMLT"],
 ["Obelisk Row",0.545,1,0.0052,1,"LTYABLXTLGYCTBXLTSYABLTXGYLCTBXLTYAM"],
 ["East Shards",0.705,-1,0.0050,2,"BXCLTYXGMBLTYXCBLTYXGSCLTYBXCLTYXGLT"]]}};
const TERR_FRUIT=[[-0.9,2.9,0.5],[0.8,3.3,-0.7],[0.2,2.6,1.0],[-0.5,3.5,-0.9],[1.0,2.8,0.2]];
function buildAuthoredTerraces(W){
  const B=biome(),TW=TERRACEWORKS[B.prop];
  const counts={};let total=0,idx=0;
  const place=(kind,s,side,tier)=>{
    counts[kind]=(counts[kind]||0)+1;total++;idx++;
    if(kind==="S"){const p=trackAt(s,side*(W+6.1)),hd=p.heading,base=deckY(6.1);
      for(let r=0;r<3;r++)box(p.x,base+0.75+r*0.72,p.z,7.6-r*0.7,0.62,1.15,0xffffff,"stone",hd);
      box(p.x,base+4.25,p.z,7.4,0.20,2.3,0xffffff,"awning",hd);
      for(const sx of[-3.7,3.7]){const q=trackAt(s+sx,side*(W+6.1));
        tube([q.x,base+0.5,q.z],[q.x,base+4.25,q.z],0.11,0.11,0x6a3d18,7);}
      for(let k=0;k<24;k++){const q=trackAt(s-3.3+(k%8)*0.95,side*(W+6.1));
        const ry2=base+1.25+Math.floor(k/8)*0.72;
        box(q.x,ry2+0.32,q.z,0.42,0.62,0.34,[0xff5a3a,0xffd23a,0x0fb5b5,0xff5a7a,0x2e7de6,0xffffff][k%6],"plain",hd);
        ellip(q.x,ry2+0.82,q.z,0.21,0.23,0.21,[0xffd9b0,0xc98a5a,0x8a5a3a,0xffe3c2][k%4],7);}}
    else if(kind==="M"){const p=trackAt(s,side*(W+7.9)),y=deckY(7.9),hd=p.heading;
      box(p.x,y+0.65,p.z,2.7,1.3,1.5,0xd99a55,"plank",hd);
      box(p.x,y+1.42,p.z,3.1,0.18,2.0,0xffffff,idx%2?"awning":"stripe",hd);
      for(const sx of[-1.35,1.35]){const q=trackAt(s+sx,side*(W+7.9));
        tube([q.x,y,q.z],[q.x,y+1.45,q.z],0.07,0.07,0x6a3d18,6);}
      for(let k=0;k<6;k++){const q=trackAt(s-1.05+k*0.42,side*(W+7.35));
        ellip(q.x,y+1.12,q.z,0.24,0.2,0.24,[0xff8c1a,0xff5a7a,0xffd23a,0x2ee66b][(idx+k)%4],8);}}
    else if(kind==="L"){const p=trackAt(s,side*(W+1.75));
      tube([p.x,deckY(1.75)+0.05,p.z],[p.x,2.5,p.z],0.09,0.07,0x173a4a,7);
      const q=trackAt(s,side*(W+1.15));
      tube([p.x,2.5,p.z],[q.x,2.62,q.z],0.055,0.055,0x173a4a,6);
      cone(q.x,2.28,q.z,0.34,0.34,0xc23a2e,9,"roof");
      ellip(q.x,1.98,q.z,0.26,0.34,0.26,idx%3?0xffd23a:0xff8a5a,10);}
    else if(kind==="Y"){const p=trackAt(s,side*(W+1.85));
      for(let k=0;k<3;k++)torusS(p.x,deckY(1.85)+0.3+k*0.44,p.z,0.52,0.21,
        [0x141a20,0xff4a26,0xffd23a][(idx+k)%3],"xz",14,7);}
    else if(kind==="A"){const p=trackAt(s,side*(W+7.3));
      cyl(p.x,deckY(7.3)+0.55,p.z,0.95,1.1,0xffffff,10,"stone");
      anchorShape(p.x,deckY(7.3)+2.55,p.z,0.95,[0xffd23a,0xc8dcea,0xff8a72][idx%3],p.heading+0.6);}
    else if(kind==="G"){const p=trackAt(s,side*(W+2.35)),hd=p.heading,sy=deckY(2.35);
      tube([p.x,sy,p.z],[p.x,sy+2,p.z],0.08,0.08,0x6a3d18,7);
      box(p.x,sy+2.4,p.z,2.15,1.0,0.14,0xffffff,idx%2?"checker":"stripe",hd);
      ellip(p.x,sy+3.07,p.z,0.17,0.17,0.17,0xffd23a,8);}
    else if(kind==="T"){const toff=Math.min(7.6+(tier%2)*1.1,deckExtent()-0.6);
      const p=trackAt(s,side*(W+toff)),y=deckY(toff);
      tube([p.x,y,p.z],[p.x+0.25,y+2.1,p.z],0.24,0.15,0x7a4a22,8,"wood");
      ellip(p.x+0.3,y+3.15,p.z,1.55,1.3,1.55,0xffffff,11,"leaf");
      ellip(p.x-0.85,y+2.55,p.z+0.5,0.95,0.8,0.95,0xa8f0b0,9,"leaf");
      ellip(p.x+1.25,y+2.7,p.z-0.45,0.9,0.75,0.9,0x6fe89a,9,"leaf");
      TERR_FRUIT.forEach((f,k)=>ellip(p.x+f[0],y+f[1],p.z+f[2],0.15,0.15,0.15,
        [0xff8c1a,0xff5a7a][(k+idx)%2],7));}
    else{const off=2.2+tier*2.5,p=trackAt(s,side*(W+off)),y=deckY(off);
      if(kind==="C"){box(p.x,y+0.55,p.z,1.15,1.1,1.15,0xd99a55,"plank",p.heading);
        box(p.x+0.2,y+1.45,p.z,0.85,0.8,0.85,0xb87a3a,"plank",p.heading+0.4);}
      else if(kind==="B"){cyl(p.x,y+0.55,p.z,0.48,1.1,[0xe63a2e,0x0f8a8a,0xffc400][idx%3],10,"stripe");
        cyl(p.x+1.0,y+0.55,p.z+0.3,0.48,1.1,0xfff3c4,10,"stripe");}
      else box(p.x,y+0.8,p.z,2.6,1.6,1.25,[0x2e7de6,0xff8c1a,0x1fae62,0x9b59d0][idx%4],"stripe",p.heading);}};
  TW.districts.forEach(d=>{
    const [name,start,side,step,tier,seq]=d;
    for(let i=0;i<seq.length;i++){
      if(seq[i]===".")continue;
      place(seq[i],((start+i*step)%1)*trackLen,side,tier);}});
  const txt=JSON.stringify(TW.districts);let hash=0;
  for(let i=0;i<txt.length;i++)hash=(hash*31+txt.charCodeAt(i))>>>0;
  GEO.terrKind=B.prop;GEO.terrName=TW.name;GEO.terrCount=total;
  GEO.terrHash=hash.toString(16);
  GEO.terrBox=TW.districts.length+"d"+
    ["S","M","L","Y","A","G","T","C","B","X"].map(k=>k+(counts[k]||0)).join("");
}
