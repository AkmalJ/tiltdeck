/* 43-world-sea-islets.js — World — sea (stays level, never tilts):
   deep teal water, v17 authored base archipelago (54), v18 authored
   sea traffic (57: sailboats + wakes, fishing boats, buoys, rocks,
   docks), foam patches + wave crests + fogged horizon harbour
   (parametric texture, stated honestly in 57). */
"use strict";
function buildSea(rng){const B=biome(),G=B.geo;
  verts=[];
  /* v26 (Akmal: air cuma biru flat, timbulkan): the sea was ONE flat
     quad with the water tile stretched over 920 units. Now a 56x56
     vertex-wave grid (~18.8k verts, <1% of the scene): sine swell
     height, per-cell normal from the wave gradient, crest cells
     lighter turquoise / trough cells deeper teal, water tile repeated
     per cell so the ripple pattern reads at 720p. */
  const WN=56,WS=920/WN,waveH=(x,z)=>-8.6+Math.sin(x*0.055+z*0.021)*0.42
    +Math.sin(z*0.073-x*0.017)*0.34+Math.sin((x+z)*0.11)*0.16;
  const shade=(col,f)=>{const r=Math.min(255,((col>>16)&255)*f),
    g=Math.min(255,((col>>8)&255)*f),b=Math.min(255,(col&255)*f);
    return (r<<16)|(g<<8)|b;};
  for(let i=0;i<WN;i++)for(let j=0;j<WN;j++){
    const x0=-460+i*WS,z0=-460+j*WS,x1=x0+WS,z1=z0+WS;
    const h00=waveH(x0,z0),h10=waveH(x1,z0),h11=waveH(x1,z1),h01=waveH(x0,z1);
    const hc=(h00+h10+h11+h01)/4;
    let nx=-((h10+h11)-(h00+h01))/(2*WS)*6,nz=-((h01+h11)-(h00+h10))/(2*WS)*6;
    const nm=Math.hypot(nx,1,nz);
    quad([x0,h00,z0],[x1,h10,z0],[x1,h11,z1],[x0,h01,z1],
      [nx/nm,1/nm,nz/nm],shade(B.water,0.72+Math.max(0,Math.min(1,(hc+9.3)/1.4))*0.55),
      "water",1,1);}
  buildAuthoredBase(); /* v17 authored base geography (54) */
  buildAuthoredSea();  /* v18 authored traffic (57) replaces the i*step loops */
  for(let i=0;i<90;i++){const a=rng()*6.283,r=88+rng()*230;    /* foam patches on the sea */
    ellip(Math.cos(a)*r,-8.48,Math.sin(a)*r,1.1+rng()*1.9,0.12,0.55+rng()*0.7,0x8fd8f0,9,"foam");}
  for(let i=0;i<70;i++){const a=rng()*6.283,r=92+rng()*210;    /* wave crests */
    ellip(Math.cos(a)*r,-8.42,Math.sin(a)*r,1.5+rng()*1.8,0.2,0.34,0xc8f2ff,8,"foam");}
  for(let i=0;i<24;i++){const a=i/24*6.283+0.2,r=330+(i%3)*48, /* fogged horizon harbour */
      x=Math.cos(a)*r,z=Math.sin(a)*r;
    ellip(x,-6.2,z,22+(i%4)*7,4.6+(i%3)*1.8,17,B.isle[0],9,"leaf");
    box(x+8,3.5,z,7,9+(i%4)*3,7,B.house[i%5],"stone",a);
    cone(x+8,8+(i%4)*3,z,5.6,4.5,B.roof[i%3],4,"roof");}
  waterMesh=upload();
}
