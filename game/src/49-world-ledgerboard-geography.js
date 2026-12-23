/* 49-world-ledgerboard-geography.js — v15: (1) the harbour LEDGER BOARD as a
   big modelled easel on the east shore (face 28.8x18 world units, v14 was
   16.6x8.7): twin stilt posts with lanterns, crossbeam with gold anchor
   crest, timber rails, and the atlas chart TEXTURE-MAPPED on the face (21)
   with TWELVE modelled relief rings (4x3, biome accent) and one green tick
   sphere per cut lane (30 ticks, summed from CIRCUITS) placed exactly over
   the printed spline ticks via boardPoint() — rings, cut ticks and circuit
   names are legible in the ledger shot itself, not only in the DOM.
   (2) BESPOKE hand-placed GEOGRAPHY per biome, two layers: the v14 shore
   landform per circuit in its own sector (breakwater crescent, salt-pan
   staircase, converging lock walls, quay amphitheatre, cracked playa,
   crab-pot yard, basalt columns, dry-dock slipway, cliff pinnacles, crater
   rim, mooring grid, crystal shard field) PLUS a v15 second silhouette per
   kind (harbour crane + warehouses, salt windmill + brine channel, lock
   gate towers + bridge, festival arch + floating lanterns, mirage obelisks,
   pot-crane + buoy line, foghorn tower + wave breakers, hull on slipway +
   scaffold, pelican arch, fallen giant anchor, houseboat row, obelisk ring
   + floating shards). Layout, footprint and height profile differ per kind.
   Counted live by ?biomes=1 (GEO.geoKind/geoCount/ledgerBoard/ledgerTicks). */
"use strict";
function buildLedgerBoard(){
  const x=BOARD.cx,z=BOARD.cz;
  for(const sg of[-1,1]){ /* stilt posts into the shore + lanterns + braces */
    box(x+sg*15.8,-6.4,z-0.8,3.0,1.6,3.0,0xf2d8a0,"stone");
    tube([x+sg*15.8,-7.2,z-0.8],[x+sg*15.8,20.6,z-0.8],0.72,0.58,0x6a3d18,9,"wood");
    tube([x+sg*15.8,2.0,z-0.8],[x+sg*10.5,8.6,z-2.6],0.30,0.24,0x8a5a2e,8,"wood");
    ellip(x+sg*15.8,21.3,z+0.6,0.78,0.95,0.78,0xffd76e,11);
    cone(x+sg*15.8,22.1,z+0.6,1.2,1.25,0xc23a2e,9,"roof");}
  box(x,20.9,z-0.8,34.4,1.35,1.15,0x8a5a2e,"plank");       /* crossbeam */
  anchorShape(x,22.9,z-0.5,1.7,0xffd23a,0);                /* crest */
  box(x,BOARD.cy,z-2.4,30.4,19.6,0.6,0x6a3d18,"plank");    /* backing board */
  const rail=(px,py,w,h,d)=>{const p=boardPoint(px,py,-0.1);
    box(p[0],p[1],p[2],w,h,d,0x6a3d18,"plank");};
  rail(BOARD_TEX_W/2,4,30.4,1.15,1.5);                     /* timber rails */
  rail(BOARD_TEX_W/2,BOARD_TEX_H-4,30.4,1.15,1.5);
  rail(4,BOARD_TEX_H/2,1.15,19.6,3.8);
  rail(BOARD_TEX_W-4,BOARD_TEX_H/2,1.15,19.6,3.8);
  for(const sg of[-1,1])for(const t of[-1,1]){             /* brass corner studs */
    const p=boardPoint(sg<0?26:BOARD_TEX_W-26,t<0?26:BOARD_TEX_H-26,0.35);
    ellip(p[0],p[1],p[2],0.42,0.42,0.3,0xffd23a,9);}
  let ticks=0;
  CIRCUITS.forEach((c,i)=>{ /* 12 relief rings + tick spheres over the print */
    const cell=BOARD_CELLS[i],p=boardPoint(cell.cx,cell.cy,0.30);
    torusS(p[0],p[1],p[2],BOARD_RING_R/BOARD_TEX_W*BOARD.w,0.17,BIOMES[i].accent,"xy",26,7);
    ellip(p[0],p[1],p[2]+0.1,0.34,0.34,0.24,i===S.circuit?0xffd23a:0xff5a3a,9);
    cell.ticks.forEach(t=>{const q=boardPoint(t[0],t[1],0.42);ticks++;
      ellip(q[0],q[1],q[2],0.24,0.24,0.24,0x2ee66b,9);});
  });
  for(const sg of[-1,1]){ /* rolled charts + anchor weights at the feet */
    cyl(x+sg*9.5,-0.4,z+4.6,0.72,6.4,0xfff3c4,11,"sand","x");
    anchorShape(x+sg*5.2,0.2,z+5.2,0.95,sg<0?0xffd23a:0x7fc4e8,sg*0.5);}
  buildBoardLettering(); /* v16 raised title/footer/numerals (22) */
  buildBoardFaceMesh();
  GEO.ledgerBoard=12;GEO.ledgerTicks=ticks;
}
function buildBiomeGeography(){
  const B=biome(),kind=B.prop,A=B.accent;
  const ang=S.circuit*0.52+0.7;                 /* own sector per circuit */
  const ca=Math.cos(ang),sa=Math.sin(ang);
  const cx=ca*30*1.12,cz=sa*30;                 /* straddling the island shore */
  const base=-8.4;                              /* sea floor of the sector */
  /* local frame: lx = tangent along shore, lz = radial outward, ly up */
  const P=(lx,ly,lz)=>[cx+(-sa*lx+ca*lz)*1.0,ly,cz+(ca*lx+sa*lz)];
  const ry=Math.atan2(ca,sa);                   /* box yaw facing outward */
  let n=0;const mark=()=>{n++;};
  if(kind==="dock"){ /* breakwater crescent + 3 finger piers */
    for(let k=0;k<13;k++){const a=-1.15+k/12*2.3;
      const p=P(Math.sin(a)*13,0,4.5-Math.cos(a)*3.2+4);
      rockStrata(p[0],base,p[2],2.5,5.6+Math.cos(a)*1.6,k+3);mark();}
    for(const t of[-7,0,7]){const p=P(t,-3.4,1.5);
      box(p[0],p[1],p[2],2.4,0.5,11,0xd99a55,"plank",ry);
      for(const d of[-4,0,4]){const q=P(t,-6.2,1.5+d);
        cyl(q[0],q[1],q[2],0.3,5.6,0x6a3d18,7,"wood");}
      const e=P(t,-1.6,6.4);ellip(e[0],e[1],e[2],0.55,0.7,0.55,0xffd76e,9);mark();}
  }else if(kind==="salt"){ /* salt-pan staircase descending to the sea */
    for(let r=0;r<4;r++)for(let cI=0;cI<3;cI++){
      const p=P(-8+cI*8,-2.2-r*1.55,-4+r*3.4);
      box(p[0],p[1],p[2],7.2,0.55,3.1,0xffffff,"sand",ry);
      box(p[0],p[1]+0.36,p[2],6.5,0.22,2.5,r%2?0xffb8d4:B.water,"water",ry);mark();}
    for(let k=0;k<5;k++){const p=P(-10+k*5,-1.2,-6.5);
      cone(p[0],p[1],p[2],1.7,3.6,0xffffff,5,"sand");mark();}
  }else if(kind==="lock"){ /* converging lock walls + stepped gates */
    for(const sg of[-1,1])for(let k=0;k<5;k++){
      const p=P(sg*(9.5-k*1.55),-4.6+k*0.55,-5+k*3.1);
      box(p[0],p[1],p[2],2.2,7.6,3.4,0x5a7a8a,"stone",ry+sg*0.16);mark();}
    for(let k=0;k<3;k++){const p=P(0,-5.4+k*1.7,-2.5+k*4.6);
      box(p[0],p[1],p[2],8.6-k*2.4,0.6,1.1,0x3a9ad4,"water",ry);
      box(p[0],p[1]+1.15,p[2],8.6-k*2.4,0.4,0.5,0xffc93a,"plain",ry);mark();}
  }else if(kind==="lantern"){ /* quay amphitheatre: semicircle tiers */
    for(let r=0;r<4;r++)for(let k=0;k<9;k++){const a=-1.25+k/8*2.5;
      const p=P(Math.sin(a)*(7+r*2.6),-3.1+r*1.25,Math.cos(a)*(7+r*2.6)-9);
      box(p[0],p[1],p[2],3.1,1.15,2.4,B.isle[r%4],B.terrTile,ry+a);mark();}
    for(let k=0;k<7;k++){const a=-1.2+k/6*2.4;
      const p=P(Math.sin(a)*14.5,0,Math.cos(a)*14.5-9);
      tube([p[0],-2.6,p[2]],[p[0],2.6,p[2]],0.16,0.12,0x1c2a4a,7);
      ellip(p[0],3.3,p[2],0.72,0.9,0.72,k%2?0xffb84d:0xff8fb0,10);mark();}
  }else if(kind==="flats"){ /* cracked playa plates + dune ridge */
    for(let r=0;r<3;r++)for(let cI=0;cI<4;cI++){
      const p=P(-10.5+cI*7,-4.9+r*0.35,-4.5+r*4.6);
      cyl(p[0],p[1],p[2],3.3,0.5,(r+cI)%2?0xfff2dc:0xffe0b8,6,"sand");mark();}
    for(let k=0;k<6;k++){const p=P(-11+k*4.4,-4.4,7.5);
      ellip(p[0],p[1],p[2],3.4,1.5+((k*7)%3)*0.55,2.2,0xffd9a0,10,"sand");mark();}
  }else if(kind==="crabpot"){ /* crab-pot yard: stacked pot pyramids in rows */
    for(let r=0;r<3;r++)for(let cI=0;cI<4;cI++){
      const bx=-10.5+cI*7,bz=-4.5+r*4.8,lv=3-((r+cI)%2);
      const p0=P(bx,-4.6,bz);box(p0[0],p0[1],p0[2],5.6,0.5,4.0,0xd99a55,"plank",ry);
      for(let l=0;l<lv;l++){const p=P(bx,-3.7+l*1.35,bz);
        torusS(p[0],p[1],p[2],1.85-l*0.42,0.30,l%2?0xd99a55:0xff6a4a,"xz",16,7);}
      mark();}
  }else if(kind==="foghorn"){ /* basalt column cliff */
    for(let k=0;k<17;k++){const lx=-11+(k%6)*4.4+((k*13)%3),lz=-5+Math.floor(k/6)*4.6;
      const h=6.5+((k*29)%7)*1.35,p=P(lx,0,lz);
      cyl(p[0],base+h/2,p[2],1.55,h,[0x5a6a72,0x6a7a82,0x4e5e68][k%3],6,"stone");mark();}
    const t=P(0,6.8,6.8);ellip(t[0],t[1],t[2],1.1,1.1,1.1,0xffd23a,10);
  }else if(kind==="keel"){ /* dry-dock slipway: rails + keel blocks */
    for(const sg of[-1,1]){const a=P(sg*3.4,-1.2,-7),b=P(sg*3.4,-6.8,8);
      tube(a,b,0.34,0.34,0x8a9aa8,8,"stone");mark();}
    for(let k=0;k<6;k++){const p=P(0,-2.1-k*0.85,-5.5+k*2.5);
      box(p[0],p[1],p[2],5.4,0.85,1.3,0x6a4a8a,"plank",ry);mark();}
    for(const sg of[-1,1]){const p=P(sg*7.6,-3.4,0);
      box(p[0],p[1],p[2],2.0,6.4,13,0x5e549a,"stone",ry);mark();}
  }else if(kind==="pelican"){ /* cliff pinnacles + nest platforms */
    const hs=[13,9.5,16,11,7.5];
    hs.forEach((h,k)=>{const p=P(-11+k*5.5,0,-1+((k*7)%3)*2.6);
      rockStrata(p[0],base,p[2],3.1,h,k+11);
      cyl(p[0],base+h+0.55,p[2],2.15,0.55,0xd99a55,11,"plank");
      torusS(p[0],base+h+1.05,p[2],1.45,0.34,0xb87a3a,"xz",16,7);mark();});
  }else if(kind==="anchorfall"){ /* crater rim + radial crack wedges */
    for(let k=0;k<14;k++){const a=k/14*6.283;
      const p=P(Math.cos(a)*10.5,0,Math.sin(a)*7.6);
      rockStrata(p[0],base,p[2],2.7,5.2+((k*17)%4)*1.1,k+5);mark();}
    const c=P(0,-4.7,0);cyl(c[0],c[1],c[2],6.4,0.55,0x8a4a2e,13,"sand");
    for(let k=0;k<6;k++){const a=k/6*6.283+0.4;
      const p=P(Math.cos(a)*4.6,-4.25,Math.sin(a)*3.4);
      wedge(p[0],p[1],p[2],1.1,0.8,4.6,0x5e3418,"stone",ry+a);mark();}
  }else if(kind==="mooring"){ /* mooring grid: posts + buoys in open water */
    for(let r=0;r<4;r++)for(let cI=0;cI<5;cI++){
      const p=P(-11+cI*5.5,0,-6+r*4.2);
      tube([p[0],base,p[2]],[p[0],-3.6,p[2]],0.24,0.18,0x6a3d18,7,"wood");
      ellip(p[0],-3.05,p[2],0.78,0.78,0.78,(r+cI)%2?0xff5a7a:0xffffff,10);
      cyl(p[0],-8.45,p[2],1.55,0.2,0x9fe0f0,10,"foam");mark();}
  }else{ /* stormglass: crystal shard field, radial falloff */
    for(let k=0;k<15;k++){const a=k/15*6.283,rr=3.5+(k%3)*3.6;
      const p=P(Math.cos(a)*rr,0,Math.sin(a)*rr*0.78);
      cone(p[0],base+2.2,p[2],1.35,7.5-rr*0.32+((k*11)%3)*1.6,
        k%3?0x3ae8dc:0x8a5aff,6,"stone");mark();}
    const c=P(0,3.4,0);cone(c[0],base+2.4,c[2],2.3,13.5,0x4e468a,7,"stone");
    ellip(c[0],base+16.6,c[2],0.85,1.1,0.85,A,11);mark();
  }
  /* v15 second silhouette per kind: a vertical/structural landmark group on
     the same sector, distinct layout per biome (not a re-palette) */
  const L2=(lx,ly,lz)=>P(lx,ly,lz);
  if(kind==="dock"){ /* harbour crane seaward east of the ledger board + warehouses */
    const b=L2(-20,0,10);
    tube([b[0],-4.5,b[2]],[b[0],9.5,b[2]],0.55,0.45,0xc23a2e,8,"wood");
    const tip=L2(-20,11.4,16.5),back=L2(-20,10.4,5.5);
    tube([b[0],9.5,b[2]],tip,0.34,0.26,0xc23a2e,8,"wood");
    tube([b[0],9.5,b[2]],back,0.30,0.24,0x8a5a2e,8,"wood");
    tube(tip,[tip[0],4.2,tip[2]],0.09,0.09,0x1c2a4a,6);
    anchorShape(tip[0],2.6,tip[2],1.15,0xffd23a,ry);mark();
    /* v18: warehouses lowered + shifted north (lz -8.5 -> -12.5, centre
       y -2.6 -> -4.4, roof top ~1.9 -> ~-0.6) so their roofs no longer
       clip the ledger board's bottom cells / footer band in shot 3 */
    for(let k=0;k<3;k++){const p=L2(-4+k*7.5,-4.4,-12.5);
      box(p[0],p[1],p[2],6.2,3.6,4.6,[0xffe08a,0xffab7a,0x6fd0f2][k],"stone",ry);
      cone(p[0],p[1]+1.8,p[2],3.6,1.8,0xc23a2e,4,"roof");mark();}
  }else if(kind==="salt"){ /* salt windmill + brine channel to the pans */
    const b=L2(11,0,-7);
    cyl(b[0],0.6,b[2],2.5,9.6,0xffffff,10,"stone");
    cone(b[0],5.4,b[2],3.1,2.6,0xff5a8a,10,"roof");
    for(let k=0;k<4;k++){const a=k*Math.PI/2+0.4;
      const e=L2(11+Math.cos(a)*4.6,6.4+Math.sin(a)*4.6,-4.6);
      tube([b[0],6.4,b[2]+2.4],e,0.30,0.20,0xfff3c4,6,"sand");}
    ellip(b[0],6.4,b[2]+2.5,0.62,0.62,0.5,0xffd23a,9);mark();
    for(let k=0;k<4;k++){const p=L2(6.5-k*1.8,-4.9,-3+k*3.2);
      box(p[0],p[1],p[2],2.0,0.4,3.6,B.water,"water",ry+0.5);mark();}
  }else if(kind==="lock"){ /* gate towers + arched bridge over the lock */
    for(const sg of[-1,1]){const p=L2(sg*6.8,0,2.5);
      cyl(p[0],-0.6,p[2],1.9,11.6,0x5a7a8a,10,"stone");
      cone(p[0],5.2,p[2],2.5,2.8,0x1a4a6a,10,"roof");
      ellip(p[0],8.5,p[2],0.5,0.62,0.5,0xffd76e,9);mark();}
    for(let k=0;k<7;k++){const t=k/6,p=L2(-6.8+t*13.6,3.4+Math.sin(t*Math.PI)*2.2,2.5);
      box(p[0],p[1],p[2],2.3,0.55,2.6,0xd99a55,"plank",ry);mark();}
  }else if(kind==="lantern"){ /* festival arch + floating lanterns on the quay */
    for(const sg of[-1,1]){const p=L2(sg*8.5,0,4.5);
      tube([p[0],-4.6,p[2]],[p[0],7.6,p[2]],0.42,0.36,0xc23a2e,8,"wood");mark();}
    for(let k=0;k<9;k++){const t=k/8,p=L2(-8.5+t*17,7.6+Math.sin(t*Math.PI)*2.4,4.5);
      ellip(p[0],p[1],p[2],0.72,0.88,0.72,[0xffb84d,0xff8fb0,0xffd76e][k%3],10);mark();}
    for(let k=0;k<6;k++){const p=L2(-10+k*4,-7.6,8.5+(k%2)*2.4);
      ellip(p[0],p[1],p[2],0.85,0.7,0.85,k%2?0xffb84d:0xff8fb0,10);
      cyl(p[0],-8.5,p[2],1.5,0.18,0x9fe0f0,10,"foam");mark();}
  }else if(kind==="flats"){ /* mirage obelisks + radial crack spokes */
    const hs=[9.5,13,7.5,11];
    hs.forEach((h,k)=>{const p=L2(-10.5+k*7,0,3.5);
      cone(p[0],-5.2,p[2],1.7,h,0xfff2dc,4,"sand");
      ellip(p[0],-5.2+h+0.7,p[2],0.55,0.7,0.55,0xff8c1a,9);mark();});
    for(let k=0;k<6;k++){const a=k/6*6.283,p=L2(Math.cos(a)*6,-4.55,Math.sin(a)*4.4-1);
      wedge(p[0],p[1],p[2],0.9,0.7,5.2,0xd8a86a,"sand",ry+a);mark();}
  }else if(kind==="crabpot"){ /* pot crane + buoy line into the water */
    const b=L2(12,0,-5);
    tube([b[0],-4.8,b[2]],[b[0],8.6,b[2]],0.48,0.40,0x0f8a8a,8,"wood");
    const tip=L2(12,10.2,2.5);
    tube([b[0],8.6,b[2]],tip,0.30,0.22,0x0f8a8a,8,"wood");
    tube(tip,[tip[0],3.4,tip[2]],0.09,0.09,0x1c2a4a,6);
    torusS(tip[0],2.2,tip[2],1.5,0.32,0xff6a4a,"xz",16,7);mark();
    for(let k=0;k<5;k++){const p=L2(-9+k*4.5,-7.4,8.8);
      ellip(p[0],p[1],p[2],0.8,0.8,0.8,k%2?0xff6a4a:0xffffff,10);
      cyl(p[0],-8.5,p[2],1.45,0.18,0x9fe0f0,10,"foam");mark();}
  }else if(kind==="foghorn"){ /* foghorn tower + wave-breaker teeth */
    const b=L2(10.5,0,-4);
    cyl(b[0],1.4,b[2],2.3,13.6,0xe8e0d0,11,"stone");
    cyl(b[0],4.6,b[2],2.42,2.2,0xc23a2e,11,"stripe");
    cone(b[0],8.2,b[2],3.0,2.8,0x6a4a3a,11,"roof");
    const horn=L2(10.5,7.2,0.5);
    cone(horn[0],horn[1]-1.1,horn[2],1.35,2.6,0xffd23a,11,"plain");mark();
    for(let k=0;k<5;k++){const p=L2(-10+k*4.6,0,7.8);
      wedge(p[0],-8.4,p[2],2.6,5.4,2.2,0x5a6a72,"stone",ry);mark();}
  }else if(kind==="keel"){ /* hull on the slipway + scaffold towers */
    const h1=L2(0,-0.6,1.5);
    sculpt(h1[0],h1[1],h1[2],3.1,2.2,7.6,0x7a4ad0,"plank",13,0.8,ry);
    box(h1[0],h1[1]+2.0,h1[2],4.6,0.7,12.6,0xd99a55,"plank",ry);
    tube([h1[0],h1[1]+2.2,h1[2]],[h1[0],h1[1]+10.6,h1[2]],0.30,0.22,0x6a3d18,8,"wood");
    ellip(h1[0],h1[1]+11.2,h1[2],0.55,0.68,0.55,0xffd76e,9);mark();
    for(const sg of[-1,1]){const p=L2(sg*6.2,0,-3.5);
      for(const t of[-1,1])tube([p[0],-4.6,p[2]+t*1.6],[p[0],5.4,p[2]+t*1.6],0.22,0.18,0xd99a55,7,"wood");
      box(p[0],2.6,p[2],2.6,0.4,4.2,0xd99a55,"plank",ry);
      box(p[0],5.6,p[2],2.6,0.4,4.2,0xd99a55,"plank",ry);mark();}
  }else if(kind==="pelican"){ /* sea arch between pinnacles + guano stacks */
    for(let k=0;k<7;k++){const t=k/6,p=L2(-8.25+t*16.5,6.4+Math.sin(t*Math.PI)*3.4,1.2);
      rockStrata(p[0],p[1]-2.6,p[2],2.0,2.8,k+21);mark();}
    for(let k=0;k<4;k++){const p=L2(-9+k*6,0,7.6);
      cone(p[0],-8.4,p[2],2.2,4.6+k*0.8,0xffffff,8,"sand");mark();}
  }else if(kind==="anchorfall"){ /* the fallen giant anchor + ember cracks */
    const a=L2(0,0,6.5);
    anchorShape(a[0],-3.4,a[2],3.4,0xffd23a,ry+0.5);mark();
    for(let k=0;k<5;k++){const p=L2(-8+k*4,-4.35,2.5+(k%2)*2.6);
      box(p[0],p[1],p[2],3.0,0.35,0.8,0xff6a2e,"plain",ry+k*0.5);mark();}
    for(const sg of[-1,1]){const p=L2(sg*11.5,0,-3);
      rockStrata(p[0],base,p[2],2.6,10.5,sg<0?31:37);
      ellip(p[0],base+11.4,p[2],0.6,0.75,0.6,0xffb84d,9);mark();}
  }else if(kind==="mooring"){ /* houseboat row along the mooring field */
    for(let k=0;k<3;k++){const p=L2(-8+k*8,0,7.2);
      box(p[0],-7.5,p[2],6.4,1.5,3.4,0x8a5a2e,"plank",ry);
      box(p[0],-5.6,p[2],4.6,2.4,2.8,[0xe8fff4,0xffc8d8,0xffe08a][k],"stone",ry);
      cone(p[0],-4.4,p[2],3.1,1.7,0x0f8a8a,4,"roof");
      tube([p[0],-6.8,p[2]],[p[0],-0.8,p[2]],0.16,0.12,0x6a3d18,7,"wood");mark();}
  }else{ /* stormglass obelisk ring + floating shards */
    for(let k=0;k<8;k++){const a=k/8*6.283,p=L2(Math.cos(a)*12.5,0,Math.sin(a)*9.5);
      cone(p[0],base+1.6,p[2],1.15,8.6,k%2?0x8a5aff:0x3ae8dc,6,"stone");mark();}
    for(let k=0;k<5;k++){const a=k/5*6.283+0.6,p=L2(Math.cos(a)*7.5,4.6+(k%3)*1.8,Math.sin(a)*5.8);
      cone(p[0],p[1],p[2],0.85,2.8,k%2?0x3ae8dc:0x8a5aff,6,"stone");mark();}
  }
  GEO.geoKind=kind;GEO.geoCount=n;
}
