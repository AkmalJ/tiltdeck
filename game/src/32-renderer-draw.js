/* 32-renderer-draw.js — Renderer draw: mesh upload, projection/look/TRS/ortho matrices, single draw() entry for every mesh in scene and shadow passes. */
"use strict";
function upload(){const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 const n=verts.length/11;verts=[];return{buf,n};}
function persp(fov,asp,n,f){const t=1/Math.tan(fov/2);return[t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0];}
function ortho(l,r,b,t,n,f){return[2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,
 -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1];}
function mul(a,b){const o=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o;}
function look(e,c,up){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];const m=Math.hypot(...z);z=z.map(v=>v/m);
 let x=[up[1]*z[2]-up[2]*z[1],up[2]*z[0]-up[0]*z[2],up[0]*z[1]-up[1]*z[0]];const mx=Math.hypot(...x);x=x.map(v=>v/mx);
 const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,
  -(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1];}
function trs(x,y,z,ry=0,rz=0,rx=0){const cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz),
 cx=Math.cos(rx),sx=Math.sin(rx);
 const RY=[cy,0,-sy,0,0,1,0,0,sy,0,cy,0,0,0,0,1],RZ=[cz,sz,0,0,-sz,cz,0,0,0,0,1,0,0,0,0,1],
 RX=[1,0,0,0,0,cx,sx,0,0,-sx,cx,0,0,0,0,1];
 let m=mul(RY,mul(RZ,RX));m[12]=x;m[13]=y;m[14]=z;return m;}
const IDENT=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
let VP=IDENT,EYE=[0,10,30],LIGHT_VP=IDENT,LIGHT_VP2=IDENT,PASS="scene";
/* v26: uniform/attrib locations cached once (was getUniformLocation
   string lookups on every draw call, 3 passes x every mesh/frame) */
let LOC=null;
function locs(){if(!LOC)LOC={smvp:gl.getUniformLocation(shadowProg,"mvp"),
  sp:gl.getAttribLocation(shadowProg,"p"),mvp:gl.getUniformLocation(prog,"mvp"),
  model:gl.getUniformLocation(prog,"model"),lvp:gl.getUniformLocation(prog,"lightVP"),
  lvp2:gl.getUniformLocation(prog,"lightVP2"),eye:gl.getUniformLocation(prog,"eye"),
  time:gl.getUniformLocation(prog,"time"),usePbr:gl.getUniformLocation(prog,"usePbr"),
  p:gl.getAttribLocation(prog,"p"),
  n:gl.getAttribLocation(prog,"n"),uv:gl.getAttribLocation(prog,"uv"),
  c:gl.getAttribLocation(prog,"c")};return LOC;}
function draw(mesh,model){if(!mesh)return;const L=locs();
 if(PASS==="shadow"){
  gl.uniformMatrix4fv(L.smvp,false,mul(LIGHT_VP,model));
  gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);
  const lp=L.sp;
  gl.enableVertexAttribArray(lp);
  gl.vertexAttribPointer(lp,3,gl.FLOAT,false,44,0);
  gl.drawArrays(gl.TRIANGLES,0,mesh.n);return;}
 if(mesh.tex2)gl.bindTexture(gl.TEXTURE_2D,ledgerTex); /* v15 board chart face */
 gl.uniform1f(L.usePbr,mesh.tex2?0:1); /* v27: printed ledger face stays non-PBR */
 gl.uniformMatrix4fv(L.mvp,false,mul(VP,model));
 gl.uniformMatrix4fv(L.model,false,model);
 gl.uniformMatrix4fv(L.lvp,false,LIGHT_VP);
 gl.uniformMatrix4fv(L.lvp2,false,LIGHT_VP2);
 gl.uniform3fv(L.eye,EYE);
 gl.uniform1f(L.time,performance.now()/1000);
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);
 const loc=L;
 gl.enableVertexAttribArray(loc.p);gl.enableVertexAttribArray(loc.n);
 gl.enableVertexAttribArray(loc.uv);gl.enableVertexAttribArray(loc.c);
 gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,44,0);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,44,12);
 gl.vertexAttribPointer(loc.uv,2,gl.FLOAT,false,44,24);gl.vertexAttribPointer(loc.c,3,gl.FLOAT,false,44,32);
 gl.drawArrays(gl.TRIANGLES,0,mesh.n);
 if(mesh.tex2)gl.bindTexture(gl.TEXTURE_2D,atlasTex);}
