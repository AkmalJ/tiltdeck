/* 42-world-harbour-density.js — World — harbour density.
   v18: stands/stalls/lanterns/tyres/statues/signs/trees/freight are
   authored terrace districts per biome (56, replacing the i/count
   parametric loops); this file keeps the two cranes and the gantry
   lanterns/collars. Every prop sits on deckY() of the circuit
   geography, so districts follow the tier heights. */
"use strict";
function buildHarbourDensity(N,W,rng,gantry){
  buildAuthoredTerraces(W); /* v18 authored districts (56) */
  /* second crane, lattice-braced, anchor on the hook (inner island, far side) */
  const dy2=isleYAt(Math.hypot(15/1.12,12))+2.2;
  cyl(-15,-0.6+dy2,-12,1.7,2.6,0x46586a,12,"stone");
  tube([-15,0.6+dy2,-12],[-15,12.6+dy2,-12],0.42,0.34,0x0f8a8a,10);
  tube([-15,12.2+dy2,-12],[-5.5,13.4+dy2,-12],0.3,0.22,0x0f8a8a,9);
  tube([-15,12.2+dy2,-12],[-19.5,12.9+dy2,-12],0.26,0.2,0x46586a,9);
  for(let k=0;k<5;k++){tube([-15.55,1.6+dy2+k*2.2,-12],[-14.45,3.6+dy2+k*2.2,-12],0.07,0.07,0x173a4a,6);
    tube([-14.45,1.6+dy2+k*2.2,-12],[-15.55,3.6+dy2+k*2.2,-12],0.07,0.07,0x173a4a,6);}
  tube([-6.4,13.3+dy2,-12],[-6.4,7.6+dy2,-12],0.05,0.05,0x173a4a,6);
  anchorShape(-6.4,6.0+dy2,-12,1.25,0x4a9ae8,0.4);
  /* lattice braces on the first crane + hanging lantern string on gantry towers */
  for(let k=0;k<4;k++){tube([-6.45,3+k*2.4,16],[-5.55,5.2+k*2.4,16],0.07,0.07,0x173a4a,6);
    tube([-5.55,3+k*2.4,16],[-6.45,5.2+k*2.4,16],0.07,0.07,0x173a4a,6);}
  for(const g of[gantry.gL,gantry.gR])for(let k=0;k<4;k++)
    ellip(g.x+(k%2?1.85:-1.85),12.6-k*2.5,g.z,0.34,0.44,0.34,k%2?0xffd23a:0xff8a5a,9);
  for(const g of[gantry.gL,gantry.gR]){torusS(g.x,4.2,g.z,1.72,0.17,0xffc93a,"xz",18,7);
    torusS(g.x,10.6,g.z,1.72,0.17,0x173a4a,"xz",18,7);}       /* gantry tower collars */
}
