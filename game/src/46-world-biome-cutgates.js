/* 46-world-biome-cutgates.js — v11/v12 (props sit on deckY/isleYAt of the circuit geography): biome signature props (12 distinct rendered
   worlds, not atlas labels) + 3D cut-lane gates. Gate positions/sides come from
   cutFrac/cutSide (01), the same definition the sim boosts on and the atlas
   ticks draw — the green arch you drive through is the gate that pays. */
"use strict";
/* one signature prop per biome, stamped around both terrace rims */
function biomeProp(kind,x,y,z,hd,i){
  const B=biome(),A=B.accent;
  if(kind==="dock"){ /* mooring posts, crate stack, life ring */
    for(const t of[-1.4,0,1.4])cyl(x+Math.sin(hd)*t,y+1.1,z+Math.cos(hd)*t,0.22,2.2,0x6a3d18,7,"wood");
    box(x,y+0.55,z,1.15,1.1,1.15,0xd99a55,"plank",hd);
    torusS(x,y+2.6,z,0.55,0.16,i%2?0xff5a3a:0xffffff,"xy",14,7);}
  else if(kind==="salt"){ /* white salt pyramids on pink pans */
    box(x,y+0.12,z,3.4,0.24,3.4,0xffc2d4,"sand",hd);
    cone(x,y+0.2,z,1.5,2.2,0xffffff,4,"sand");
    cone(x+1.3,y+0.2,z+0.8,0.9,1.4,0xfff6fa,4,"sand");}
  else if(kind==="lock"){ /* lock gate: twin walls, blue water slab, wheel */
    box(x-1.5,y+2.0,z,0.7,4.0,3.2,0x5a7a8a,"stone",hd);
    box(x+1.5,y+2.0,z,0.7,4.0,3.2,0x5a7a8a,"stone",hd);
    box(x,y+1.1,z,2.4,2.2,2.8,0x3a9ad4,"water",hd);
    torusS(x,y+4.6,z,0.8,0.13,0xffc93a,"xy",16,7);}
  else if(kind==="lantern"){ /* tall night lantern tower, gold lamp */
    tube([x,y,z],[x,y+5.2,z],0.16,0.12,0x1c2a4a,8);
    cone(x,y+5.9,z,0.95,0.8,0x3a2a5e,9,"roof");
    ellip(x,y+5.35,z,0.55,0.68,0.55,0xffd76e,11);
    ellip(x,y+5.35,z,0.85,0.95,0.85,0xffb84d,9);}
  else if(kind==="flats"){ /* cracked salt slab + orange marker cones */
    box(x,y+0.18,z,3.6,0.36,3.6,0xffffff,"sand",hd+0.4);
    cone(x,y+0.3,z,0.85,2.6,0xff8c1a,8);
    cone(x+1.5,y+0.3,z-1.0,0.6,1.7,0xffffff,4,"sand");}
  else if(kind==="crabpot"){ /* stacked crab pots + coral claw */
    for(let k=0;k<3;k++)torusS(x,y+0.45+k*0.62,z,0.95-k*0.14,0.17,
      [0xd99a55,0xff6a4a,0x0fb5b5][k],"xz",14,7);
    cone(x+1.4,y,z+0.6,0.55,1.5,0xff6a4a,8);
    ellip(x-1.3,y+0.5,z-0.5,0.6,0.5,0.6,0xff8fb0,9,"leaf");}
  else if(kind==="foghorn"){ /* foghorn tower with horizontal horn */
    cyl(x,y+2.4,z,0.85,4.8,0xffffff,10,"stripe");
    tube([x,y+5.2,z],[x+Math.sin(hd)*2.6,y+5.5,z+Math.cos(hd)*2.6],0.28,0.95,0xc23a2e,11);
    ellip(x,y+5.2,z,0.5,0.5,0.5,0xffd23a,9);}
  else if(kind==="keel"){ /* upturned hull + keel ribs */
    wedge(x,y,z,2.6,1.7,5.2,0x6a4a8a,"plank",hd);
    for(let k=0;k<3;k++)torusS(x+Math.sin(hd)*(k-1)*1.5,y+1.7,z+Math.cos(hd)*(k-1)*1.5,
      1.25,0.13,0xb88aff,"zy",16,6);}
  else if(kind==="pelican"){ /* nest, white pelican, orange beak */
    torusS(x,y+0.5,z,1.15,0.34,0xd99a55,"xz",14,7);
    ellip(x,y+1.25,z,0.85,0.62,1.1,0xffffff,11);
    ellip(x+Math.sin(hd)*0.9,y+1.95,z+Math.cos(hd)*0.9,0.42,0.42,0.42,0xffffff,10);
    tube([x+Math.sin(hd)*1.2,y+1.9,z+Math.cos(hd)*1.2],
         [x+Math.sin(hd)*2.5,y+1.65,z+Math.cos(hd)*2.5],0.16,0.05,0xffab3a,8);}
  else if(kind==="anchorfall"){ /* fallen giant anchor, rust and gold */
    anchorShape(x,y+1.6,z,1.35,i%2?0xb85a2e:0xffd23a,hd+0.7);
    box(x,y+0.25,z,3.2,0.5,3.2,0x9a6a4a,"stone",hd);}
  else if(kind==="mooring"){ /* mast, buoy balls, rope to a cleat */
    tube([x,y,z],[x,y+5.6,z],0.14,0.09,0x6a3d18,8,"wood");
    ellip(x+1.3,y+0.65,z+0.5,0.65,0.65,0.65,0xff5a7a,11);
    ellip(x-1.2,y+0.55,z-0.6,0.55,0.55,0.55,0xffffff,10);
    tube([x,y+5.4,z],[x+1.3,y+1.1,z+0.5],0.05,0.05,0x173a4a,6);
    tri([x,y+5.5,z],[x,y+4.3,z],[x+Math.sin(hd)*1.6,y+4.9,z+Math.cos(hd)*1.6],
      [Math.cos(hd),0,-Math.sin(hd)],A);}
  else{ /* stormglass: violet spire + cyan crystal cluster */
    cone(x,y,z,1.15,5.6,0x4e468a,7,"stone");
    cone(x+1.2,y,z+0.7,0.55,3.1,0x3ae8dc,6);
    cone(x-1.1,y,z-0.6,0.45,2.3,0x8a5aff,6);
    ellip(x,y+5.85,z,0.42,0.55,0.42,0x3ae8dc,10);}
}
function buildBiomeProps(N,W){
  const kind=biome().prop;
  for(let i=0;i<18;i++){const s=(i+0.5)/18*trackLen,side=i%2?1:-1;
    const p=trackAt(s,side*(W+7.9));
    biomeProp(kind,p.x,deckY(7.9),p.z,p.heading,i);}
  /* inner-island ring of the same signature, smaller — world reads from
     every camera, not only the rim */
  for(let i=0;i<8;i++){const a=i/8*6.283+0.4;
    biomeProp(kind,Math.cos(a)*21.5,isleYAt(20.5),Math.sin(a)*19.5,a,i+18);}
}
/* 3D cut gates: green arch over the outside lane at each sim gate (v12: posts/sign/arrow enlarged so the arch is crisp at shot-1 distance, with the DOF far-deadband + focus pull in 10/80).
   Posts flank the paying lane (|lat|>2.8 on the gate side), chevrons on the
   road point through it, hanging arrow + flags read at speed. */
function buildCutGates(W){
  const cuts=CIRCUITS[S.circuit][6];
  for(let i=0;i<cuts;i++){
    const gs=cutFrac(i,cuts)*trackLen,side=cutSide(i);
    const laneC=side*4.2,postIn=side*2.75,postOut=side*5.45;
    for(const lat of[postIn,postOut]){const p=trackAt(gs,lat);
      cyl(p.x,3.2,p.z,0.5,6.4,0x2ee66b,10,"stripe");
      ellip(p.x,6.8,p.z,0.72,0.72,0.72,0xffd23a,10);
      cyl(p.x,0.35,p.z,0.62,0.7,0x0d5a34,10,"stone");}
    const a=trackAt(gs,postIn),b=trackAt(gs,postOut),c=trackAt(gs,laneC);
    tube([a.x,6.4,a.z],[b.x,6.4,b.z],0.46,0.46,0x17b85a,10);
    box(c.x,7.35,c.z,4.4,1.7,0.45,0x17b85a,"plain",c.heading);
    box(c.x,7.35,c.z,4.6,0.55,0.52,0xffffff,"checker",c.heading);
    cone(c.x,5.15,c.z,1.08,-1.7,0xffd23a,9); /* hanging down-arrow head */
    cyl(c.x,5.85,c.z,0.15,1.1,0xffd23a,8);
    for(const lat of[postIn,postOut]){const p=trackAt(gs,lat);
      tri([p.x,6.4,p.z],[p.x+p.dx*2.2,5.85,p.z+p.dz*2.2],[p.x,5.3,p.z],
        [p.dz,0,-p.dx],0x2ee66b);}
    /* road chevrons through the lane: approach, gate line, exit */
    for(const ds of[-11,-6.5,0,6.5]){const p=trackAt(gs+ds,laneC);
      for(const sg of[-1,1]){
        const q=trackAt(gs+ds+1.5,laneC+sg*1.15),r=trackAt(gs+ds-1.1,laneC+sg*1.15);
        tri([p.x+ p.dx*1.6,0.06,p.z+p.dz*1.6],[q.x,0.06,q.z],[r.x,0.06,r.z],
          [0,1,0],ds===0?0xffd23a:0x2ee66b);}}
    /* lane edge rails of glowing studs so the paying lane is countable */
    for(let k=-3;k<=3;k++){const p=trackAt(gs+k*3.2,side*2.8);
      ellip(p.x,0.32,p.z,0.24,0.24,0.24,0x2ee66b,8);}
  }
}
