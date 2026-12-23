/* 30-geometry-primitives.js — Geometry primitives: quad/tri/box/wedge/cone/cyl/blob/torus — the vertex sink every mesh builder writes into. */
"use strict";
let verts=[];
function quad(a,b,c,d,n,col,tile="plain",us=1,vs=1){const [tu,tv]=TILE[tile];
 if(tile==="plain"){us=0.02;vs=0.02;}us=Math.min(us,0.99);vs=Math.min(vs,0.99);
 let uv=[[tu,tv],[tu+0.25*us,tv],[tu+0.25*us,tv+0.25*vs],[tu,tv+0.25*vs]];
 if(tile==="banner"||tile==="num7")uv=[[tu+0.25,tv],[tu,tv],[tu,tv+0.25],[tu+0.25,tv+0.25]];
 const rgb=[((col>>16)&255)/255,((col>>8)&255)/255,(col&255)/255];
 [a,b,c,a,c,d].forEach((p,i)=>{const u=uv[[0,1,2,0,2,3][i]];
  verts.push(p[0],p[1],p[2],n[0],n[1],n[2],u[0],u[1],rgb[0],rgb[1],rgb[2]);});}
function tri(a,b,c,n,col,tile="plain"){quad(a,b,c,c,n,col,tile,1,1);}
function box(cx,cy,cz,w,h,d,col,tile="plain",ry=0,rz=0){
 const c=Math.cos(ry),s=Math.sin(ry),cz2=Math.cos(rz),sz=Math.sin(rz);
 const P=(x,y,z)=>{const x1=x*cz2-y*sz,y1=x*sz+y*cz2;return[cx+x1*c+z*s,cy+y1,cz-x1*s+z*c];};
 const x=w/2,y=h/2,z=d/2;
 quad(P(-x,y,-z),P(x,y,-z),P(x,y,z),P(-x,y,z),[0,1,0],col,tile,w/3,d/3);
 quad(P(-x,-y,z),P(x,-y,z),P(x,-y,-z),P(-x,-y,-z),[0,-1,0],col,tile,1,1);
 quad(P(-x,-y,z),P(-x,y,z),P(x,y,z),P(x,-y,z),[s,0,c],col,tile,w/3,h/3);
 quad(P(x,-y,-z),P(x,y,-z),P(-x,y,-z),P(-x,-y,-z),[-s,0,-c],col,tile,w/3,h/3);
 quad(P(x,-y,z),P(x,y,z),P(x,y,-z),P(x,-y,-z),[c,0,-s],col,tile,d/3,h/3);
 quad(P(-x,-y,-z),P(-x,y,-z),P(-x,y,z),P(-x,-y,z),[-c,0,s],col,tile,d/3,h/3);}
/* wedge: low front (+z), high back */
function wedge(cx,cy,cz,w,h,d,col,tile="plain",ry=0){
 const c=Math.cos(ry),s=Math.sin(ry),P=(x,y,z)=>[cx+x*c+z*s,cy+y,cz-x*s+z*c];
 const x=w/2,z=d/2;
 quad(P(-x,0,z),P(x,0,z),P(x,h,-z),P(-x,h,-z),[0,0.7,0.7],col,tile,w/2,d/2);
 quad(P(-x,0,-z),P(x,0,-z),P(x,h,-z),P(-x,h,-z),[0,0,-1],col,tile,1,1);
 tri(P(-x,0,z),P(-x,h,-z),P(-x,0,-z),[-1,0,0],col,tile);
 tri(P(x,0,-z),P(x,h,-z),P(x,0,z),[1,0,0],col,tile);
 quad(P(-x,0,z),P(-x,0,-z),P(x,0,-z),P(x,0,z),[0,-1,0],col,tile,1,1);}
function cone(cx,cy,cz,r,h,col,seg=9,tile="plain"){for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283;
 quad([cx+Math.cos(a)*r,cy,cz+Math.sin(a)*r],[cx+Math.cos(b)*r,cy,cz+Math.sin(b)*r],
 [cx,cy+h,cz],[cx,cy+h,cz],[Math.cos(a),0.55,Math.sin(a)],col,tile,1.6,1.6);}}
function cyl(cx,cy,cz,r,h,col,seg=10,tile="plain",axis="y"){
 for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283;
  const P=(ang,t)=>axis==="y"?[cx+Math.cos(ang)*r,cy+t,cz+Math.sin(ang)*r]
    :axis==="x"?[cx+t,cy+Math.cos(ang)*r,cz+Math.sin(ang)*r]
    :[cx+Math.cos(ang)*r,cy+Math.sin(ang)*r,cz+t];
  const N=axis==="y"?[Math.cos(a),0,Math.sin(a)]:axis==="x"?[0,Math.cos(a),Math.sin(a)]:[Math.cos(a),Math.sin(a),0];
  quad(P(a,-h/2),P(b,-h/2),P(b,h/2),P(a,h/2),N,col,tile,1,1);}
 /* caps */
 const C1=axis==="y"?[cx,cy-h/2,cz]:axis==="x"?[cx-h/2,cy,cz]:[cx,cy,cz-h/2];
 const C2=axis==="y"?[cx,cy+h/2,cz]:axis==="x"?[cx+h/2,cy,cz]:[cx,cy,cz+h/2];
 for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283;
  const P=(ang,t)=>axis==="y"?[cx+Math.cos(ang)*r,cy+t,cz+Math.sin(ang)*r]
    :axis==="x"?[cx+t,cy+Math.cos(ang)*r,cz+Math.sin(ang)*r]
    :[cx+Math.cos(ang)*r,cy+Math.sin(ang)*r,cz+t];
  tri(C2,P(a,h/2),P(b,h/2),[0,1,0],col,tile);tri(C1,P(b,-h/2),P(a,-h/2),[0,-1,0],col,tile);}}
/* smooth lathe sphere (helmet / canopy / cloud): radial normals catch the sun */
function blob(cx,cy,cz,r,col,tile="plain"){
 const SEG=13,LAT=[-1.25,-0.85,-0.45,0,0.45,0.85,1.25];
 for(let j=0;j<LAT.length-1;j++)for(let i=0;i<SEG;i++){
  const a=i/SEG*6.283,b=(i+1)/SEG*6.283,p0=LAT[j],p1=LAT[j+1],am=(a+b)/2,pm=(p0+p1)/2;
  const P=(ang,ph)=>[cx+Math.cos(ang)*Math.cos(ph)*r,cy+Math.sin(ph)*r,cz+Math.sin(ang)*Math.cos(ph)*r];
  quad(P(a,p0),P(b,p0),P(b,p1),P(a,p1),
   [Math.cos(am)*Math.cos(pm),Math.sin(pm),Math.sin(am)*Math.cos(pm)],col,tile,1.4,1.4);}
 cone(cx,cy+r*0.92,cz,r*0.34,r*0.24,col,SEG,tile);
 cyl(cx,cy-r*0.97,cz,r*0.34,r*0.1,col,SEG,tile);}
/* chunky torus from boxes: steering wheel, anchor rings, chain links */
function torus(cx,cy,cz,R,r,col,plane="xy"){
 const SEG=12;for(let i=0;i<SEG;i++){const a=i/SEG*6.283;
  if(plane==="xy")box(cx+Math.cos(a)*R,cy+Math.sin(a)*R,cz,r*2.4,r*2.4,r*1.7,col,"plain",0,a);
  else box(cx,cy+Math.sin(a)*R,cz+Math.cos(a)*R,r*1.7,r*2.4,r*2.4,col,"plain",0,0);}}
