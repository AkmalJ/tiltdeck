/* 50-anchor-shape.js — Anchor shape: sculpted concept object — smooth torus ring, tapered shank/stock, tube-arc crown, bevelled flukes, gold kind band and fluke tips. */
"use strict";
/* ===== KARTS — hero driver readable, anchor stack is the concept object ===== */
const ANCHOR_COL=[0x7fc4e8,0xf0c040,0x9fc8e0,0xff7a52,0x2e8ae0,0xffd23a];
function anchorShape(cx,cy,cz,sc,col,ry=0){
 const c=Math.cos(ry),s=Math.sin(ry);
 const L=(x,y,z)=>[cx+(x*c+z*s)*sc,cy+y*sc,cz+(-x*s+z*c)*sc];
 const B=(x,y,z,w,h,d,rz=0,cc=col)=>box(...L(x,y,z),w*sc,h*sc,d*sc,cc,"plain",ry,rz);
 const E=(x,y,z,rx,ryy,rz,cc=col)=>ellip(...L(x,y,z),rx*sc,ryy*sc,rz*sc,cc,11);
 /* top ring: true smooth torus in the anchor plane */
 for(let i=0;i<16;i++){const a=i/16*6.283,a1=(i+1)/16*6.283;
   tube(L(Math.cos(a)*0.28,1.04+Math.sin(a)*0.28,0),L(Math.cos(a1)*0.28,1.04+Math.sin(a1)*0.28,0),
     0.095*sc,0.095*sc,col,8);}
 tube(L(0,-0.55,0),L(0,0.82,0),0.17*sc,0.14*sc,col,11);        /* tapered shank */
 E(0,-0.48,0,0.24,0.30,0.24);                                  /* crown boss */
 tube(L(-0.74,0.62,0),L(0.74,0.62,0),0.13*sc,0.13*sc,col,10);  /* stock crossbar */
 E(-0.82,0.62,0,0.20,0.20,0.20);E(0.82,0.62,0,0.20,0.20,0.20); /* stock knobs */
 tube(L(0,0.18,0),L(0,0.42,0),0.23*sc,0.23*sc,0xffd23a,12);    /* gold kind band */
 for(let i=0;i<8;i++){const a0=-1.05+i*0.30,a1=a0+0.30;        /* curved crown, tube arc */
   tube(L(Math.sin(a0)*1.08,-0.90+Math.cos(a0)*0.34,0),
        L(Math.sin(a1)*1.08,-0.90+Math.cos(a1)*0.34,0),0.15*sc,0.15*sc,col,9);}
 for(const sg of[-1,1]){                                       /* fluke palms + bevel edge */
   const tip=L(sg*1.24,0.06,0),bas=L(sg*0.74,-0.82,0),inn=L(sg*0.30,-0.32,0);
   tri(tip,bas,inn,[s,0,c],col);tri(tip,inn,bas,[-s,0,-c],col);
   tube(bas,tip,0.10*sc,0.05*sc,col,8);
   tube(inn,tip,0.055*sc,0.04*sc,0xffd23a,7);                   /* gold fluke spine */
   E(sg*1.20,0.02,0,0.15,0.15,0.15,0xffd23a);}                 /* gold fluke tips */
  /* v23 anchor sculpt: rope wraps on the shank, crown rivets, stock
     end caps, gold wear band on the ring — concept object up close */
  for(const wy of[0.44,0.51])for(let i=0;i<8;i++){
    const a0=i/8*6.283,a1=(i+1)/8*6.283;
    tube(L(Math.cos(a0)*0.20,wy,Math.sin(a0)*0.20),
         L(Math.cos(a1)*0.20,wy,Math.sin(a1)*0.20),0.05*sc,0.05*sc,0x8a5a28,6);}
  for(let i=0;i<3;i++){const a=-0.7+i*0.7;
    E(Math.sin(a)*1.08,-0.90+Math.cos(a)*0.34,0.14,0.09,0.09,0.09,0xffd23a);}
  E(-0.82,0.62,0.16,0.11,0.11,0.11,0xffd23a);E(0.82,0.62,0.16,0.11,0.11,0.11,0xffd23a);
  for(let i=0;i<5;i++){const a=0.5+i*0.52,a1=a+0.52;
    tube(L(Math.cos(a)*0.28,1.04+Math.sin(a)*0.28,0.07),
         L(Math.cos(a1)*0.28,1.04+Math.sin(a1)*0.28,0.07),0.05*sc,0.05*sc,0xffd23a,6);}
}
