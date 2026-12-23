/* 41-world-harbour-town.js — World — harbour town on the inner island.
   v18: the town itself is an authored street composition per biome
   (55, replacing the v12 scatter/ring/grid/arc rng loops); island tier
   radii/tops/heights, house height scale and roof kind (pyramid/flat/
   spire/dome/gable/pagoda) still come from BIOMES geo (01).
   Also: striped lighthouse (height per geo), FINISH gantry (concept
   object), bunting, crane, gold anchor crest. Terrace freight props
   moved to the authored terrace districts (56). */
"use strict";
let ISLE_TIERS=[];                 /* [{r,top}] descending radius, v12 geo */
function isleYAt(r){for(let k=ISLE_TIERS.length-1;k>=0;k--)
    if(r<=ISLE_TIERS[k].r)return ISLE_TIERS[k].top;
  return ISLE_TIERS.length?ISLE_TIERS[0].top:-4;}
function roofAt(x,yTop,z,w,col,ry,kind){
  if(kind==="flat"){box(x,yTop+0.18,z,w*1.14,0.36,w*1.14,col,"roof",ry);
    box(x,yTop+0.62,z,w*0.55,0.55,w*0.55,col,"stone",ry);}
  else if(kind==="spire"){cone(x,yTop,z,w*0.58,3.6,col,6,"roof");
    ellip(x,yTop+3.75,z,0.3,0.38,0.3,0xffd23a,8);}
  else if(kind==="dome"){ellip(x,yTop+0.5,z,w*0.64,1.05,w*0.64,12,"roof");
    ellip(x,yTop+1.65,z,0.26,0.34,0.26,0xffd23a,8);}
  else if(kind==="gable"){wedge(x,yTop,z,w*1.08,1.8,w*1.08,col,"roof",ry);
    box(x,yTop+1.82,z,w*1.1,0.16,0.3,col,"roof",ry);}
  else if(kind==="pagoda"){cone(x,yTop,z,w*0.98,1.1,col,4,"roof");
    box(x,yTop+1.35,z,w*0.6,0.7,w*0.6,col,"stone",ry);
    cone(x,yTop+1.7,z,w*0.72,1.25,col,4,"roof");}
  else cone(x,yTop,z,w*0.78,2.1,col,4,"roof");}   /* pyramid: the v11 roof */
function buildHarbourTown(N,W,rng){const B=biome(),G=B.geo;
  /* inner island: tiered hill, radii/tops/heights per circuit geography */
  ISLE_TIERS=G.isleR.map((r,k)=>({r,top:G.isleTop[k]}));
  G.isleR.forEach((r,k)=>{const top=G.isleTop[k],h=G.isleHgt[k];
    cyl(0,top-h/2,0,r,h,B.isle[k%4],[14,14,13,12,11][k]||11,B.terrTile);});
  cyl(0,-6.6,0,G.isleR[0]+3,1.2,0x9fe0f0,14,"foam");
  buildAuthoredTown(); /* v18 authored streets (55) replace the rng town loops */
  /* lighthouse — tall, striped, gold lamp; height is geography (geo.light) */
  const LH=G.light;
  cyl(0,4.5*LH,0,3.1,9*LH,0xffffff,12,"stripe");cyl(0,9.6*LH,0,3.5,1.1,0x173a4a,12);
  cyl(0,11.2*LH,0,2.2,2.4,0xffd23a,14);ellip(0,11.2*LH,0,1.25,1.15,1.25,0xfff3b0,12);
  torusS(0,10.15*LH,0,3.35,0.09,0x173a4a,"xz",22,6);
  for(let i=0;i<12;i++){const a=i/12*6.283;tube([Math.cos(a)*3.35,9.6*LH,Math.sin(a)*3.35],
   [Math.cos(a)*3.35,10.15*LH,Math.sin(a)*3.35],0.05,0.05,0x173a4a,6);}
  cone(0,12.4*LH,0,3.0,3.2,B.roof[0],14,"roof");ellip(0,(12.4*LH+3.45),0,0.42,0.42,0.42,0xffd23a,10);
  box(0,6.5*LH,3.15,1.5,2.2,0.2,0x173a4a);box(0,2.2,3.15,1.4,2.6,0.2,0x7a4a22,"wood");
  /* FINISH GANTRY — concept object: twin striped towers, banner, flags, anchor crest */
  const gL=trackAt(0,-W-3.1),gR=trackAt(0,W+3.1),gC=trackAt(0,0),gh=gC.heading;
  for(const [g,col] of [[gL,0xe63a2e],[gR,0x0f8a8a]]){
    cyl(g.x,7.5,g.z,1.55,15,0xffffff,10,"stripe");
    cyl(g.x,15.4,g.z,2.0,1.0,col,10);cone(g.x,15.9,g.z,2.3,3.4,col,9,"roof");
    blob(g.x,20.1,g.z,0.75,0xffd23a);
    box(g.x,1.2,g.z,3.6,2.4,3.6,0xffffff,"stone",gh);}
  box(gC.x,13.6,gC.z,19.6,3.6,0.8,B.accent,"plain",gh);
  for(const sg of[-1,1]){const bl=trackAt(sg*1.75,-6.4),br=trackAt(sg*1.75,6.4);
    if(sg<0)quad([br.x,11.85,br.z],[bl.x,11.85,bl.z],[bl.x,15.35,bl.z],[br.x,15.35,br.z],
      [-gC.dx,0,-gC.dz],0xffffff,"banner",1,1);
    else quad([bl.x,11.85,bl.z],[br.x,11.85,br.z],[br.x,15.35,br.z],[bl.x,15.35,bl.z],
      [gC.dx,0,gC.dz],0xffffff,"banner",1,1);}
  box(gC.x,11.2,gC.z,19.6,1.15,0.7,0xffffff,"checker",gh);
  box(gC.x,15.9,gC.z,19.6,0.9,0.9,0xffc93a,"plain",gh);
  for(let i=-3;i<=3;i++){const p=trackAt(0,i*2.6);
    box(p.x,17.0,p.z,0.14,1.9,0.14,0x7a4a22,"wood");
    tri([p.x,17.9,p.z],[p.x+Math.cos(gh)*1.7,17.45,p.z-Math.sin(gh)*1.7],[p.x,17.0,p.z],
      [Math.sin(gh),0,Math.cos(gh)],[0xff5a3a,0xffd23a,0x0fb5b5,0xff5a7a][(i+3)%4]);}
  /* festival bunting strung pole-to-pole along both rims (sits on tier 1) */
  const buntY=deckY(2.0);
  for(let i=0;i<96;i++){const side=i%2?1:-1,s0=i/96*trackLen,s1=(i+2)/96*trackLen;
    const a=trackAt(s0,side*(W+2.0)),b=trackAt(s1,side*(W+2.0));
    cyl(a.x,buntY+1.7,a.z,0.09,3.5,0x6a3d18,7,"wood");blob(a.x,buntY+3.6,a.z,0.17,0xffd23a);
    for(let k=0;k<5;k++){const t0=k/5,t1=(k+1)/5;
      const sag=t=>buntY+3.47-Math.sin(t*Math.PI)*0.55;
      const p0=[a.x+(b.x-a.x)*t0,sag(t0),a.z+(b.z-a.z)*t0];
      const p1=[a.x+(b.x-a.x)*t1,sag(t1),a.z+(b.z-a.z)*t1];
      const pm=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2-0.46,(p0[2]+p1[2])/2];
      const col=[0xff5a3a,0xffd23a,0x0fb5b5,0xff5a7a,0x2ee66b][(i+k)%5];
      tri(p0,p1,pm,[a.dz,0,-a.dx],col);tri(p1,p0,pm,[-a.dz,0,a.dx],col);}}
  /* harbour crane on the inner island, crate on the hook (base follows tier);
     v15 moved west so its jib no longer crosses the ledger board face */
  const dy=isleYAt(Math.hypot(6/1.12,16))+0.5;
  cyl(-6,1.2+dy,16,1.6,2.4,0x46586a,10,"stone");
  box(-6,7.5+dy,16,0.7,11,0.7,0xff8c1a);box(-6,12.8+dy,16,0.6,1.6,0.6,0x173a4a);
  box(-2,12.4+dy,16,9,0.55,0.55,0xff8c1a);box(-8.9,12.4+dy,16,3.4,0.55,0.55,0x46586a);
  box(1.1,9.2+dy,16,0.1,6,0.1,0x173a4a);box(1.1,5.6+dy,16,1.7,1.5,1.7,0xd99a55,"plank",0.3);
  /* gantry crest: giant gold anchor over the banner + start grid slots */
  anchorShape(gC.x,18.6,gC.z,1.5,0xffd23a,gh+Math.PI/2);
  for(let r=0;r<4;r++)for(const lat of[-2.7,2.7]){const p=trackAt(11+r*6,lat);
    box(p.x,0.05,p.z,2.3,0.06,3.4,0xffffff,"plain",p.heading);}
  return{gL,gR,gC,gh};
}
