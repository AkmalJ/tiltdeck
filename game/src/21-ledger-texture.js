/* 21-ledger-texture.js — v22 (v16 chart, all cell text modelled): the atlas
   chart as a TEXTURE on the modelled harbour ledger board. A 2048x1024
   canvas chart is drawn once from the same CIRCUITS/BIOMES data the DOM
   ledger reads (12 cells: the circuit's real spline ring with one
   green tick per cut lane; title, footer totals, the twelve circuit
   names, biomes and turns/cuts/par stats are raised geometry in 22,
   not print — the texture carries only chart ground, rules and rings), uploaded as its
   own GL texture, and mapped onto the board face quad (own mesh, drawn with
   the tilting deck). BOARD layout constants + boardPoint() are shared with
   49, which places the modelled relief rings/ticks exactly over the printed
   cells, so rings + cut ticks + names are legible in-world at 1280x720 and
   the DOM ledger can shrink to a left rail. */
"use strict";
const BOARD={cx:22,cy:10.2,cz:4,w:28.8,h:18,tilt:0.175}; /* face centre/size, easel tilt-back rad */
const BOARD_TEX_W=2048,BOARD_TEX_H=1024,BOARD_RING_R=72;  /* canvas px, POT for WebGL1 mipmaps; chart drawn in 1536x960 space, scaled to fit */
let ledgerTex=null,boardMesh=null,atlasMesh=null; /* v24: board+chart-table geometry in its own mesh, hidden in ledger view */
const BOARD_CELLS=[]; /* per circuit: ring centre + tick points, canvas px */
function boardPoint(px,py,lift=0){ /* canvas px -> world point on the tilted face */
  const dx=(px/BOARD_TEX_W-0.5)*BOARD.w,dy=(0.5-py/BOARD_TEX_H)*BOARD.h;
  const c=Math.cos(BOARD.tilt),s=Math.sin(BOARD.tilt);
  return[BOARD.cx+dx,BOARD.cy+dy*c+lift*s,BOARD.cz-dy*s+lift*c];}
(function(){const c=document.createElement("canvas");c.width=BOARD_TEX_W;c.height=BOARD_TEX_H;
 const x=c.getContext("2d");x.scale(BOARD_TEX_W/1536,BOARD_TEX_H/960);
 const par=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
 const hex=n=>"#"+n.toString(16).padStart(6,"0");
 const totTurns=CIRCUITS.reduce((a,k)=>a+k[1],0),totCuts=CIRCUITS.reduce((a,k)=>a+k[6],0);
 const totPar=CIRCUITS.reduce((a,k)=>a+k[4],0),totStars=CIRCUIT_STARS.reduce((a,s)=>a+s,0);
 /* cream chart face, teal ink, brass rule — reads against sky and sea */
 x.fillStyle="#fff3c4";x.fillRect(0,0,BOARD_TEX_W,BOARD_TEX_H);
 x.fillStyle="#f7e3ac";for(let i=0;i<900;i++)x.fillRect(Math.random()*1536,Math.random()*960,3,3);
 x.strokeStyle="#0f5a5e";x.lineWidth=6;x.strokeRect(14,14,1536-28,960-28);
 x.strokeStyle="#e0aa3e";x.lineWidth=3;x.strokeRect(26,26,1536-52,960-52);
 x.textAlign="center";
 /* v16: title + footer bands left blank in the print — the words there are
    MODELLED raised lettering (22), standing proud of this chart face.
    Only a printed brass rule marks each band. */
 x.fillStyle="#e0aa3e";x.fillRect(60,112,1536-120,5);
 x.fillRect(60,858,1536-120,5);
 const gx=36,gy=126,gap=14,cw=(1536-72-3*gap)/4,ch=(858-gy-2*gap)/3;
 CIRCUITS.forEach((k,i)=>{
  const cx0=gx+(i%4)*(cw+gap),cy0=gy+Math.floor(i/4)*(ch+gap),ccx=cx0+cw/2;
  x.fillStyle=i%2?"rgba(15,90,94,.07)":"rgba(224,170,62,.13)";
  x.fillRect(cx0,cy0,cw,ch);
  x.strokeStyle="#0f5a5e";x.lineWidth=3;x.strokeRect(cx0,cy0,cw,ch);
  x.fillStyle=hex(BIOMES[i].accent);x.fillRect(cx0,cy0,cw,10);
  /* v22: name, biome AND stats are all modelled raised lettering (22)
     — no printed text left in the cell at all, so the relief letters
     are the words, not a shadow of print. Medal stars (22) sit on the
     biome row right of the modelled biome. */
  x.textAlign="center";
  /* the circuit's real spline ring, normalised inside the brass relief ring */
  const ringCy=cy0+142,pts=[];
  let mx=0.001;
  for(let j=0;j<64;j++){const a=j/64*Math.PI*2,r=1+k[2]*Math.sin(a*k[1]+i*1.3);
    const px=Math.cos(a)*r*k[3]*0.92,py=Math.sin(a)*r*0.82;
    pts.push([px,py]);mx=Math.max(mx,Math.abs(px),Math.abs(py));}
  const sc=(54-9)/mx; /* printed spline inside the 54px (1536-space) relief ring */
  x.beginPath();pts.forEach((p,j)=>{const px=ccx+p[0]*sc,py=ringCy+p[1]*sc;
    j?x.lineTo(px,py):x.moveTo(px,py);});
  x.closePath();x.fillStyle="rgba(46,230,107,.20)";x.fill();
  x.strokeStyle=hex(BIOMES[i].accent);x.lineWidth=9;x.lineJoin="round";x.stroke();
  x.strokeStyle="#173a4a";x.lineWidth=2;x.stroke();
  const ticks=[];
  for(let j=0;j<k[6];j++){const a=cutFrac(j,k[6])*Math.PI*2,
      r=1+k[2]*Math.sin(a*k[1]+i*1.3);
    const px=ccx+Math.cos(a)*r*k[3]*0.92*sc,py=ringCy+Math.sin(a)*r*0.82*sc;
    ticks.push([px,py]);
    x.beginPath();x.arc(px,py,10,0,7);x.fillStyle="#2ee66b";x.fill();
    x.lineWidth=3.5;x.strokeStyle="#0d3a44";x.stroke();}
  x.beginPath();x.arc(ccx,ringCy,8,0,7);x.fillStyle="#ff5a3a";x.fill();
  x.lineWidth=3;x.strokeStyle="#0d3a44";x.stroke();
  const SX=BOARD_TEX_W/1536,SY=BOARD_TEX_H/960; /* store in texture px for boardPoint() */
  BOARD_CELLS.push({cx:ccx*SX,cy:ringCy*SY,ticks:ticks.map(t=>[t[0]*SX,t[1]*SY]),
    nx:(cx0+36)*SX,ny:(cy0+142)*SY, /* v17 numeral plate anchor for 22: left of the relief ring */
    nameCx:ccx*SX,nameCy:(cy0+30)*SY, /* v21 modelled-name centre (22) */
    cellCx0:cx0*SX,cellCy0:cy0*SY,cellW:cw*SX,cellH:ch*SY}); /* cell box for 22 star/pip placement */
  /* v22: stats line is modelled lettering in 22, not print */
 });
 /* footer totals are raised lettering (22); totTurns/totPar stay summed
    here for the DOM foot cross-reference, never typed twice */
 ledgerTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ledgerTex);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);})();
/* board face as its own mesh (tex2 = ledgerTex), rebuilt with the world so it
   tips with the deck; vertex sink swapped so it never joins the track mesh */
function buildBoardFaceMesh(){
  const keep=verts;verts=[];
  const n=[0,Math.sin(BOARD.tilt),Math.cos(BOARD.tilt)];
  const corners=[[0,BOARD_TEX_H,0,0],[BOARD_TEX_W,BOARD_TEX_H,1,0],
                 [BOARD_TEX_W,0,1,1],[0,0,0,1]];
  const P=corners.map(k=>boardPoint(k[0],k[1],0.06));
  [0,1,2,0,2,3].forEach(j=>{const p=P[j],k=corners[j];
    verts.push(p[0],p[1],p[2],n[0],n[1],n[2],k[2],k[3],1,1,1);});
  if(boardMesh)gl.deleteBuffer(boardMesh.buf);
  boardMesh=upload();boardMesh.tex2=true;verts=keep;}
