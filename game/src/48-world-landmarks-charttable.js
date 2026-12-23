/* 48-world-landmarks-charttable.js — v13: one bespoke signature LANDMARK per
   biome on the lighthouse plaza (distinct silhouette per circuit, not a
   palette/prop swap: gull wings / salt pyramid / lock towers / lantern halo /
   windsock / giant crab / foghorns / keel hull / pelican / fallen anchor /
   sail masts / stormglass crystals), plus the physical harbour CHART TABLE
   (tilted chart board on legs, compass ring, rolled charts, anchor weights)
   that the atlas ledger is read from. Both built into the tilting deck mesh,
   counted live by the ?biomes=1 probe (GEO.landmark). */
"use strict";
function buildLandmark(){
  const B=biome(),kind=B.prop,A=B.accent;
  const y=isleYAt(6),x=-11,z=-7;               /* plaza, clear of the lighthouse */
  GEO.landmark=kind;
  cyl(x,y+0.35,z,5.6,0.7,0xf2d8a0,12,"stone"); /* shared plinth only */
  if(kind==="dock"){ /* GULLWING: twin feathered wing arcs over a gold anchor */
    for(const sg of[-1,1])for(let k=0;k<7;k++){const t=k/6,a=t*1.25;
      const px=x+sg*(1.2+Math.sin(a)*7.5),py=y+3.4+Math.sin(t*Math.PI)*5.6-t*1.6;
      box(px,py,z,3.4-t*1.5,0.34,1.5-t*0.6,k%2?0xffffff:0xdff4ff,"plain",0,sg*(0.55-t*0.5));}
    anchorShape(x,y+4.6,z,2.6,0xffd23a,0.5);
    cyl(x,y+1.6,z,0.55,3.2,0x0f8a8a,9,"stripe");}
  else if(kind==="salt"){ /* BRINEWORKS: stepped salt pyramid + pink pan ring */
    cone(x,y+0.6,z,6.4,8.5,0xffffff,4,"sand");
    cone(x,y+5.2,z,3.6,5.4,0xfff6fa,4,"sand");
    ellip(x,y+11.2,z,0.85,1.05,0.85,0xff5a8a,11);
    torusS(x,y+0.85,z,7.4,0.42,0xffc2d4,"xz",26,7);
    for(let k=0;k<6;k++){const a=k/6*6.283;
      cone(x+Math.cos(a)*7.4,y+0.7,z+Math.sin(a)*7.4,1.15,2.3,0xffffff,4,"sand");}}
  else if(kind==="lock"){ /* TIDEGATE: twin lock towers, gate beam, great wheel */
    for(const sg of[-1,1]){box(x+sg*4.4,y+5.2,z,2.6,10.4,3.4,0x5a7a8a,"stone");
      cone(x+sg*4.4,y+10.4,z,2.3,2.6,0x1a4a6a,4,"roof");
      box(x+sg*4.4,y+7.6,z+1.78,1.3,2.0,0.18,0xffe9a0);}
    box(x,y+9.6,z,11.6,1.5,1.1,0x2e6a8a,"plank");
    box(x,y+3.4,z,6.2,6.8,0.7,0x3a9ad4,"water");
    torusS(x,y+13.4,z,2.7,0.34,0xffc93a,"xy",22,8);
    for(let k=0;k<4;k++){const a=k/4*6.283;
      tube([x,y+13.4,z],[x+Math.cos(a)*2.7,y+13.4+Math.sin(a)*2.7,z],0.17,0.17,0xffc93a,7);}}
  else if(kind==="lantern"){ /* LANTERN QUAY: halo ring + hanging paper lanterns */
    cyl(x,y+5.4,z,0.42,10.8,0x1c2a4a,9);
    torusS(x,y+12.6,z,4.6,0.30,0xffc93a,"xy",30,8);
    ellip(x,y+12.6,z,1.5,1.8,1.5,0xffd76e,13);
    for(let k=0;k<8;k++){const a=k/8*6.283,px=x+Math.cos(a)*4.6,py=y+12.6+Math.sin(a)*4.6;
      tube([px,py,z],[px,py-1.5,z],0.05,0.05,0xffe9a8,5);
      ellip(px,py-2.15,z,0.62,0.78,0.62,k%2?0xffb84d:0xff8fb0,11);}
    cone(x,y+16.2,z,1.7,1.8,0x3a2a5e,9,"roof");}
  else if(kind==="flats"){ /* SALTWIND: giant windsock + cracked sun disc */
    cyl(x,y+6.4,z,0.4,12.8,0x8a5a2e,9,"wood");
    tube([x,y+12.6,z],[x+8.6,y+11.4,z],1.55,0.42,0xff8c1a,13);
    tube([x+2.6,y+12.24,z],[x+5.2,y+11.88,z],1.16,0.82,0xffffff,13);
    torusS(x,y+12.6,z,1.62,0.20,0xc25a1e,"zy",18,7);
    cyl(x-4.6,y+3.2,z,3.1,0.55,0xffffff,9,"sand");
    cone(x-4.6,y+3.5,z,1.5,3.4,0xff8c1a,8);}
  else if(kind==="crabpot"){ /* CRABPOT: the giant harbour crab */
    ellip(x,y+3.6,z,4.6,2.5,3.4,0xff6a4a,14,"stone");
    for(const sg of[-1,1]){
      ellip(x+sg*5.6,y+6.4,z+2.2,1.9,1.6,1.9,0xff8a5a,12);
      cone(x+sg*6.6,y+7.4,z+3.0,1.05,2.9,0xffffff,8);
      tube([x+sg*3.6,y+4.4,z+1.6],[x+sg*5.4,y+6.0,z+2.1],0.62,0.5,0xe65a3a,9);
      for(let k=0;k<3;k++)tube([x+sg*4.0,y+2.6,z-1.8+k*1.7],
        [x+sg*7.6,y+0.4,z-3.2+k*2.4],0.42,0.22,0xe65a3a,8);
      tube([x+sg*1.5,y+5.6,z+2.6],[x+sg*1.9,y+8.0,z+3.1],0.24,0.2,0xe65a3a,7);
      ellip(x+sg*1.95,y+8.35,z+3.15,0.55,0.55,0.55,0x173a4a,10);}
    torusS(x,y+1.1,z,5.2,0.4,0xd99a55,"xz",22,7);}
  else if(kind==="foghorn"){ /* FOGHORN: twin great horns on a rock tower */
    rockStrata(x,y+0.4,z,4.6,6.4,3);
    cyl(x,y+8.6,z,1.5,4.6,0xffffff,11,"stripe");
    for(const sg of[-1,1]){
      tube([x+sg*0.8,y+11.6,z],[x+sg*7.4,y+13.0,z],0.55,2.15,0xc23a2e,14);
      torusS(x+sg*7.4,y+13.0,z,2.2,0.30,0xffd23a,"zy",20,7);}
    ellip(x,y+11.6,z,0.95,0.95,0.95,0xffd23a,11);}
  else if(kind==="keel"){ /* KEELHAUL: upturned hull with rib arcs */
    wedge(x,y+0.7,z,7.6,4.6,12.5,0x6a4a8a,"plank",0.35);
    for(let k=0;k<5;k++){const t=(k-2)*2.5;
      torusS(x+Math.sin(0.35)*t,y+5.0,z+Math.cos(0.35)*t,3.5-Math.abs(k-2)*0.55,
        0.30,0xb88aff,"zy",20,7);}
    tube([x,y+5.4,z-6.4],[x,y+12.6,z-6.4],0.34,0.22,0x4a2a7a,8,"wood");
    tri([x,y+12.4,z-6.4],[x,y+9.4,z-6.4],[x+3.6,y+10.9,z-6.4],[0,0,1],0xffc93a);}
  else if(kind==="pelican"){ /* PELICAN PERCH: the great pelican on its nest */
    torusS(x,y+1.2,z,4.9,1.15,0xd99a55,"xz",20,8);
    ellip(x,y+4.4,z,3.5,2.6,4.4,0xffffff,14,"leaf");
    for(const sg of[-1,1])ellip(x+sg*3.7,y+5.2,z-0.6,1.15,2.5,3.6,0xe8f6ff,12,"leaf");
    tube([x,y+6.2,z+3.2],[x,y+9.8,z+4.4],0.95,0.72,0xffffff,11);
    ellip(x,y+10.5,z+4.7,1.25,1.2,1.35,0xffffff,12);
    tube([x,y+10.2,z+5.7],[x,y+8.9,z+11.6],0.52,0.13,0xffab3a,10);
    ellip(x,y+9.45,z+8.4,0.62,0.85,2.3,0xffc98a,11);
    for(const sg of[-1,1])ellip(x+sg*0.95,y+10.9,z+5.45,0.26,0.26,0.26,0x173a4a,8);}
  else if(kind==="anchorfall"){ /* ANCHORFALL: the fallen giant anchor + chain */
    box(x,y+0.9,z,10.5,1.1,7.5,0x9a6a4a,"stone",0.3);
    anchorShape(x,y+6.4,z,4.1,0xb85a2e,0.85);
    for(let k=0;k<5;k++)torusS(x-5.5+k*2.5,y+1.9,z+4.6,1.05,0.30,
      k%2?0x8a5a3a:0xffd23a,k%2?"xy":"zy",14,7);}
  else if(kind==="mooring"){ /* MOORING MAZE: sail-mast forest + buoy ring */
    for(let k=0;k<5;k++){const mx=x+(k-2)*3.1,mh=10.5-Math.abs(k-2)*1.7;
      tube([mx,y+0.6,z],[mx,y+mh,z],0.30,0.18,0x6a3d18,8,"wood");
      tri([mx,y+mh-0.4,z],[mx,y+2.2,z],[mx+2.7,y+2.4,z],[0,0,1],
        [0xffffff,0xff5a7a,0x8fe8d8,0xffd23a,0xffffff][k]);
      tri([mx,y+mh-0.4,z],[mx+2.7,y+2.4,z],[mx,y+2.2,z],[0,0,-1],
        [0xffffff,0xff5a7a,0x8fe8d8,0xffd23a,0xffffff][k]);}
    for(let k=0;k<7;k++){const a=k/7*6.283;
      ellip(x+Math.cos(a)*7.0,y+1.0,z+Math.sin(a)*5.6,0.85,0.85,0.85,
        k%2?0xff5a7a:0xffffff,11);}}
  else{ /* STORMGLASS: crystal spire cluster + orbiting orb ring */
    cone(x,y+0.5,z,3.4,15.5,0x4e468a,7,"stone");
    cone(x+3.8,y+0.5,z+1.6,1.9,10.5,0x3ae8dc,6);
    cone(x-3.6,y+0.5,z-1.2,1.6,8.6,0x8a5aff,6);
    cone(x+1.8,y+0.5,z-3.4,1.2,6.4,0x3ae8dc,6);
    torusS(x,y+13.8,z,4.4,0.26,0x3ae8dc,"xz",28,7);
    for(let k=0;k<6;k++){const a=k/6*6.283;
      ellip(x+Math.cos(a)*4.4,y+13.8,z+Math.sin(a)*4.4,0.58,0.72,0.58,0x9fe8dc,10);}
    ellip(x,y+16.9,z,0.95,1.25,0.95,0x3ae8dc,12);}
  /* accent pennant on every landmark: one motivated gold read at distance */
  tube([x,y+0.6,z-4.9],[x,y+7.8,z-4.9],0.14,0.10,0x6a3d18,7,"wood");
  tri([x,y+7.7,z-4.9],[x,y+6.5,z-4.9],[x+2.4,y+7.1,z-4.9],[0,0,1],A);
}
function buildChartTable(){
  /* the atlas as a physical object: tilted chart board on harbour legs,
     compass ring, rolled charts and anchor paperweights, on the plaza */
  const y=isleYAt(10),x=1.5,z=11.5,ry=-0.55; /* v15 west, clear of the ledger board face */
  const c=Math.cos(ry),s=Math.sin(ry);
  const L=(lx,ly,lz)=>[x+lx*c+lz*s,y+ly,z-lx*s+lz*c];
  for(const sg of[-1,1])for(const t of[-1,1]){
    const p=L(sg*4.6,0,t*2.7);
    tube([p[0],y,p[2]],[p[0],y+3.1,p[2]],0.34,0.28,0x6a3d18,8,"wood");}
  const top=L(0,3.55,0);
  box(top[0],top[1],top[2],11.4,0.55,7.4,0x8a5a2e,"plank",ry,0.10);
  const chart=L(0,3.92,0);
  box(chart[0],chart[1],chart[2],10.5,0.22,6.6,0xfff3c4,"sand",ry,0.10);
  for(let k=0;k<4;k++){const p=L(-3.9+k*2.6,4.12,-1.5);   /* charted circuits */
    torusS(p[0],p[1],p[2],0.95,0.13,k%2?0x0f8a8a:0xc23a2e,"xz",16,6);}
  for(let k=0;k<3;k++){const p=L(-2.6+k*2.6,4.12,1.7);
    torusS(p[0],p[1],p[2],0.8,0.12,0x2e7de6,"xz",16,6);}
  const comp=L(4.3,4.25,2.2);                              /* brass compass */
  cyl(comp[0],comp[1],comp[2],1.05,0.3,0xffd23a,16);
  tri([comp[0],comp[1]+0.2,comp[2]-0.85],[comp[0]-0.24,comp[1]+0.2,comp[2]],
      [comp[0]+0.24,comp[1]+0.2,comp[2]],[0,1,0],0xc23a2e);
  for(let k=0;k<3;k++){const p=L(-5.9,0.75,-2.2+k*2.2);   /* rolled charts */
    cyl(p[0],p[1],p[2],0.62,4.6,0xfff3c4,11,"sand","z");}
  const w1=L(-4.4,4.55,2.5),w2=L(4.6,4.55,-2.5);           /* anchor weights */
  anchorShape(w1[0],w1[1],w1[2],0.85,0xffd23a,ry);
  anchorShape(w2[0],w2[1],w2[2],0.85,0x7fc4e8,ry+0.7);
  GEO.chartTable=1;
}
