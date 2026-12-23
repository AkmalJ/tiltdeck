/* 31-geometry-sculpted.js — Geometry sculpted: superellipsoid sculpt()/ellip(), tapered tube()/limb(), true smooth torusS(), v8 noise-displaced puff()/rockStrata()/pine() — procedural mesh richness, no imported assets. */
"use strict";
/* sculpted superellipsoid: exp 1 = ellipsoid, ~0.55 = bevelled rounded body.
   Smooth radial normals are what lift driver/kart/clouds out of box-primitive class. */
function sculpt(cx,cy,cz,rx,ry,rz,col,tile="plain",seg=14,exp=0.62,yaw=0){
 const LAT=8,f=v=>Math.sign(v)*Math.pow(Math.abs(v),exp);
 const P=(a,ph)=>{let x=f(Math.cos(ph)*Math.cos(a))*rx,y=f(Math.sin(ph))*ry,
   z=f(Math.cos(ph)*Math.sin(a))*rz;const c=Math.cos(yaw),sn=Math.sin(yaw);
   return[cx+x*c+z*sn,cy+y,cz-x*sn+z*c];};
 for(let j=0;j<LAT;j++){const p0=-1.5708+j/LAT*3.1416,p1=-1.5708+(j+1)/LAT*3.1416,pm=(p0+p1)/2;
  for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283,am=(a+b)/2;
   quad(P(a,p0),P(b,p0),P(b,p1),P(a,p1),
    [Math.cos(am)*Math.cos(pm)/rx,Math.sin(pm)/ry,Math.sin(am)*Math.cos(pm)/rz],col,tile,1.3,1.3);}}}
function ellip(cx,cy,cz,rx,ry,rz,col,seg=13,tile="plain"){sculpt(cx,cy,cz,rx,ry,rz,col,tile,seg,1);}
/* tapered tube between two points: arms, legs, cables, crane lattice, scarf */
function tube(a,b,r1,r2,col,seg=10,tile="plain"){
 let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...d)||1;d=d.map(v=>v/m);
 const ref=Math.abs(d[1])>0.9?[1,0,0]:[0,1,0];
 let u=[ref[1]*d[2]-ref[2]*d[1],ref[2]*d[0]-ref[0]*d[2],ref[0]*d[1]-ref[1]*d[0]];
 const mu=Math.hypot(...u)||1;u=u.map(v=>v/mu);
 const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
 const P=(t,ang)=>{const r=r1+(r2-r1)*t,c=Math.cos(ang),sn=Math.sin(ang);
  return[a[0]+(b[0]-a[0])*t+(u[0]*c+v[0]*sn)*r,a[1]+(b[1]-a[1])*t+(u[1]*c+v[1]*sn)*r,
         a[2]+(b[2]-a[2])*t+(u[2]*c+v[2]*sn)*r];};
 const N=ang=>{const c=Math.cos(ang),sn=Math.sin(ang);
  return[u[0]*c+v[0]*sn,u[1]*c+v[1]*sn,u[2]*c+v[2]*sn];};
 for(let i=0;i<seg;i++){const a0=i/seg*6.283,a1=(i+1)/seg*6.283;
  quad(P(0,a0),P(0,a1),P(1,a1),P(1,a0),N((a0+a1)/2),col,tile,1,1);}}
function limb(a,b,r,col){tube(a,b,r,r*0.8,col,11);
 ellip(a[0],a[1],a[2],r,r,r,col,10);ellip(b[0],b[1],b[2],r*0.86,r*0.86,r*0.86,col,10);}
/* true smooth torus (wheel, anchor ring, chain, tyre stack, helmet rim) */
function torusS(cx,cy,cz,R,r,col,plane="xy",seg=18,tseg=9){
 const C=a=>plane==="xy"?[cx+Math.cos(a)*R,cy+Math.sin(a)*R,cz]
   :plane==="zy"?[cx,cy+Math.sin(a)*R,cz+Math.cos(a)*R]
   :[cx+Math.cos(a)*R,cy,cz+Math.sin(a)*R];
 const RAD=a=>plane==="xy"?[Math.cos(a),Math.sin(a),0]
   :plane==="zy"?[0,Math.sin(a),Math.cos(a)]:[Math.cos(a),0,Math.sin(a)];
 const AX=plane==="xy"?[0,0,1]:plane==="zy"?[1,0,0]:[0,1,0];
 const P=(a,b)=>{const c=C(a),rd=RAD(a),cb=Math.cos(b),sb=Math.sin(b);
  return[c[0]+r*(cb*rd[0]+sb*AX[0]),c[1]+r*(cb*rd[1]+sb*AX[1]),c[2]+r*(cb*rd[2]+sb*AX[2])];};
 const N=(a,b)=>{const rd=RAD(a),cb=Math.cos(b),sb=Math.sin(b);
  return[cb*rd[0]+sb*AX[0],cb*rd[1]+sb*AX[1],cb*rd[2]+sb*AX[2]];};
 for(let i=0;i<seg;i++){const a=i/seg*6.283,a1=(i+1)/seg*6.283;
  for(let j=0;j<tseg;j++){const b=j/tseg*6.283,b1=(j+1)/tseg*6.283;
   quad(P(a,b),P(a1,b),P(a1,b1),P(a,b1),N((a+a1)/2,(b+b1)/2),col,"plain",1,1);}}}
/* v8: noise-displaced ellipsoid — deterministic radial hash noise breaks the
   perfect-ellipsoid silhouette (cloud puffs, rock crowns, tree canopies).
   amp 0 = smooth ellip; 0.10-0.18 = sculpted cumulus/rock read. No rng use,
   so world-build rng sequence and sim stay byte-identical. */
function puff(cx,cy,cz,rx,ry,rz,col,seed=0,amp=0.13,seg=12,tile="plain"){
 const LAT=8,H=(i,j)=>{const s=Math.sin((i*12.9898+j*78.233+seed*37.719))*43758.5453;
   return 1+amp*((s-Math.floor(s))*2-1);};
 const P=(i,j)=>{const a=i/seg*6.283,ph=-1.5708+j/LAT*3.1416,k=H(i%seg,j);
  return[cx+Math.cos(a)*Math.cos(ph)*rx*k,cy+Math.sin(ph)*ry*(1+(k-1)*0.55),
         cz+Math.sin(a)*Math.cos(ph)*rz*k];};
 for(let j=0;j<LAT;j++)for(let i=0;i<seg;i++){
  const am=(i+0.5)/seg*6.283,pm=-1.5708+(j+0.5)/LAT*3.1416;
  quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),
   [Math.cos(am)*Math.cos(pm)/rx,Math.sin(pm)/ry,Math.sin(am)*Math.cos(pm)/rz],col,tile,1.3,1.3);}}
/* v8: stacked rock strata — offset irregular ledges with alternating stone
   tones, a displaced crown; islet cliffs read layered, not cone-smooth. */
function rockStrata(cx,cy,cz,r,h,seed=0){
 const tones=[0x8a9aa8,0x7d8f9e,0x99aab6,0x71828f];
 for(let k=0;k<4;k++){const t=k/4,rr=r*(1-t*0.62),ox=Math.sin(seed*3.1+k*2.4)*r*0.10,
    oz=Math.cos(seed*2.3+k*1.9)*r*0.10;
  cyl(cx+ox,cy+h*(t+0.125),cz+oz,rr,h*0.27,tones[(k+seed)%4],9+k%3,"stone");}
 puff(cx,cy+h*0.98,cz,r*0.42,h*0.20,r*0.42,0x8a9aa8,seed+5,0.20,10,"stone");}
/* v8: tiered pine — tapered trunk, 3 displaced canopy tiers + crown puff;
   varied by seed so islet/harbour trees stop reading as one lollipop. */
function pine(cx,cy,cz,s,seed=0){
 tube([cx,cy,cz],[cx+Math.sin(seed)*0.3*s,cy+2.2*s,cz],0.20*s,0.13*s,0x7a4a22,7,"wood");
 const greens=[0x1e9e4e,0x28b858,0x35c965];
 for(let k=0;k<3;k++)puff(cx+Math.sin(seed+k*2.1)*0.35*s,cy+(2.3+k*1.05)*s,cz+Math.cos(seed+k)*0.3*s,
   (1.55-k*0.36)*s,(0.85-k*0.13)*s,(1.55-k*0.36)*s,greens[(k+seed)%3],seed+k*7,0.16,10,"leaf");
 puff(cx,cy+5.35*s,cz,0.55*s,0.62*s,0.55*s,0xb8f8c0,seed+21,0.14,9,"leaf");}
