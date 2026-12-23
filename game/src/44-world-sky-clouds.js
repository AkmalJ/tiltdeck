/* 44-world-sky-clouds.js — World — sky: v8 noise-displaced cumulus clusters (9-11 puffs each: shaded belly row, core, rim tops), high wisps, gulls. Procedural, no imported meshes. */
"use strict";
function buildSky(){const B=biome();
  /* clouds: displaced-puff cumulus — belly row shaded, core + shoulders + rim */
  for(let i=0;i<30;i++){const a=i*2.39,r=195+(i%5)*52,x=Math.cos(a)*r,z=Math.sin(a)*r,y=64+(i%4)*13;
    const ca=Math.cos(a+1.2),sa=Math.sin(a+1.2);                 /* cluster long axis */
    for(let k=-1;k<=1;k++)puff(x+ca*k*6.4,y-2.3-Math.abs(k)*0.5,z+sa*k*6.4,
      5.6-Math.abs(k)*1.1,2.2,4.4,0x8fc8ec,i*3+k+9,0.12,11);    /* shaded belly row */
    puff(x,y,z,8.2+(i%3)*1.8,3.7,5.6,B.cloud,i,0.13,13);       /* core */
    puff(x+ca*7.5,y-0.9,z+sa*7.5,5.4,2.8,4.2,B.cloud,i+31,0.14,11);
    puff(x-ca*7.5,y-1.2,z-sa*7.5,4.8,2.5,3.9,B.cloud,i+47,0.14,11);
    puff(x+ca*1.5,y+2.7,z+sa*1.5,4.6,2.5,3.8,B.cloud,i+61,0.15,11); /* rim top */
    puff(x-ca*3.4,y+2.0,z-sa*3.4,3.4,1.9,2.9,B.cloud,i+73,0.15,10);
    puff(x+ca*4.6,y+1.7,z+sa*4.6,3.0,1.7,2.6,0xffffff,i+83,0.15,10);
    puff(x-sa*3.8,y+0.4,z+ca*3.8,3.6,2.0,3.0,B.cloud,i+97,0.14,10);} /* side shoulder */
  for(let i=0;i<18;i++){const a=i*1.93+0.6,r=150+(i%5)*58,x=Math.cos(a)*r,z=Math.sin(a)*r,y=88+(i%3)*16;
    puff(x,y,z,9+(i%3)*3,1.7,3.4,B.cloud,i+120,0.10,11);
    puff(x+6,y-0.7,z+1,5.5,1.3,2.8,B.cloud,i+140,0.10,10);
    puff(x-6.5,y-0.4,z-1,4.2,1.1,2.4,B.cloud,i+160,0.10,10);} /* wisps */
  for(let i=0;i<28;i++){const a=i*1.37+0.7,r=105+(i%5)*36,x=Math.cos(a)*r,z=Math.sin(a)*r,y=32+(i%4)*7;
    ellip(x,y,z,0.55,0.24,0.3,0xffffff,8);                       /* gull body */
    tri([x-2.4,y+0.25,z],[x,y+0.85,z],[x,y,z],[0,0,1],0xffffff);
    tri([x,y+0.85,z],[x+2.4,y+0.25,z],[x,y,z],[0,0,1],B.cloud);}
  skyMesh=upload();
}
