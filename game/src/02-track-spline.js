/* 02-track-spline.js — Track spline: Catmull-Rom circuit centreline + trackAt() placement used by world, karts and sim. */
"use strict";
let ctrl=[],samples=[],trackLen=0;
function buildTrack(){
  const [name,lobes,amp,elong]=CIRCUITS[S.circuit];ctrl=[];
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=58*(1+amp*Math.sin(a*lobes+S.circuit*1.3));
    ctrl.push([Math.cos(a)*r*elong,Math.sin(a)*r]);}
  samples=[];const N=480;
  for(let i=0;i<N;i++){const t=i/N*16,i0=Math.floor(t)%16,f=t-Math.floor(t);
    const p=[ctrl[(i0+15)%16],ctrl[i0],ctrl[(i0+1)%16],ctrl[(i0+2)%16]],pt=[0,0];
    for(let k=0;k<2;k++){const [a,b,c,d]=[p[0][k],p[1][k],p[2][k],p[3][k]];
      pt[k]=0.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f);}
    samples.push(pt);}
  trackLen=0;for(let i=0;i<N;i++){const a=samples[i],b=samples[(i+1)%N];
    trackLen+=Math.hypot(b[0]-a[0],b[1]-a[1]);}
}
function trackAt(s,lat){
  const N=samples.length,u=((s%trackLen)+trackLen)%trackLen/trackLen*N,i=Math.floor(u)%N,f=u-Math.floor(u);
  const a=samples[i],b=samples[(i+1)%N],c=samples[(i+2)%N];
  const x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;
  let dx=c[0]-a[0],dz=c[1]-a[1];const m=Math.hypot(dx,dz);dx/=m;dz/=m;
  return{x:x-dz*lat,z:z+dx*lat,dx,dz,heading:Math.atan2(dx,dz)};
}
