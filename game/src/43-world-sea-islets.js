/* 43-world-sea-islets.js — World — sea (stays level, never tilts):
   deep teal water, v17 authored base archipelago (54), v18 authored
   sea traffic (57: sailboats + wakes, fishing boats, buoys, rocks,
   docks), foam patches + wave crests + fogged horizon harbour
   (parametric texture, stated honestly in 57). */
"use strict";
function buildSea(rng){const B=biome(),G=B.geo;
  verts=[];
  quad([-460,-8.6,-460],[460,-8.6,-460],[460,-8.6,460],[-460,-8.6,460],[0,1,0],B.water,"water",30,30);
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
