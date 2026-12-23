/* 59-atlas-frame.js — v25 ATLAS FRAME (Akmal approved trying it): the 3D
   harbour ledger board returns ONLY as a physical frame around the single
   CHOOSE YOUR CIRCUIT panel — timber posts/rails, brass inner lip, corner
   brackets + rivets, lantern finials, sled feet + back stays, gold anchor
   crest on a medallion. NO circuit names/data on the frame (names stay
   exactly once, on the 12 DOM cards), no chart face, no second list.
   Winner-study MASTER §11 stays primary: §11.7 one countable ledger and
   §11.8 readable hierarchy outrank the older modelled-board atlas; the
   frame is presentation class (§11.3/§11.4 volumetric, motivated sun,
   real shadow) without duplicating information. Geometry is authored in
   screen px at the ledger camera plane (46 units out) so the frame hugs
   the 792x481 DOM panel (left 244, top 112) exactly, leaning back like a
   harbour chart easel; world stays visible ~186px each side. Drawn only
   in ledger view (80), casts into both shadow cascades. */
"use strict";
let frameMesh=null;
const LEDGER_EYE=[34,26,52],LEDGER_LOOK=[-4,2,-6];
const FRAME_PX={outerHalfW:454,railTop:294,crestTop:336,sillBottom:-299,footBottom:-322,sideWorld:186};
function buildAtlasFrame(){
  /* camera basis at the ledger vista: r = screen right, u = screen up,
     n = toward camera. (r,u,n) right-handed, so box() windings hold. */
  const f0=[LEDGER_LOOK[0]-LEDGER_EYE[0],LEDGER_LOOK[1]-LEDGER_EYE[1],LEDGER_LOOK[2]-LEDGER_EYE[2]];
  const fm=Math.hypot(...f0),f=f0.map(v=>v/fm);
  let r=[f[2]*-1,0,f[0]]; /* cross(f,up) flipped to screen-right */
  r=[-f[2],0,f[0]];const rm=Math.hypot(...r);r=r.map(v=>v/rm);
  const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]; /* cross(r,f) = screen up */
  const n=f.map(v=>-v);
  const D=46,S=2*D*Math.tan(0.49)/720; /* world units per screen px at the frame plane */
  /* frame centre = panel centre (640,352.5): 7.5px above screen centre */
  const C=[LEDGER_EYE[0]+f[0]*D+u[0]*7.5*S,LEDGER_EYE[1]+f[1]*D+u[1]*7.5*S,
           LEDGER_EYE[2]+f[2]*D+u[2]*7.5*S];
  const P=(x,y,z)=>[C[0]+(r[0]*x+u[0]*y+n[0]*z)*S,C[1]+(r[1]*x+u[1]*y+n[1]*z)*S,
                    C[2]+(r[2]*x+u[2]*y+n[2]*z)*S];
  const N=(x,y,z)=>[r[0]*x+u[0]*y+n[0]*z,r[1]*x+u[1]*y+n[1]*z,r[2]*x+u[2]*y+n[2]*z];
  /* oriented box in frame px coords, optional in-plane rotation rz */
  function obox(cx,cy,cz,w,h,d,col,tile="plank",rz=0){
    const cs=Math.cos(rz),sn=Math.sin(rz),x=w/2,y=h/2,z=d/2;
    const Q=(lx,ly,lz)=>P(cx+lx*cs-ly*sn,cy+lx*sn+ly*cs,cz+lz);
    const NN=(lx,ly,lz)=>N(lx*cs-ly*sn,lx*sn+ly*cs,lz);
    quad(Q(-x,y,-z),Q(x,y,-z),Q(x,y,z),Q(-x,y,z),NN(0,1,0),col,tile,w/90,d/90);
    quad(Q(-x,-y,z),Q(x,-y,z),Q(x,-y,-z),Q(-x,-y,-z),NN(0,-1,0),col,tile,1,1);
    quad(Q(-x,-y,z),Q(-x,y,z),Q(x,y,z),Q(x,-y,z),NN(0,0,1),col,tile,w/90,h/90);
    quad(Q(x,-y,-z),Q(x,y,-z),Q(-x,y,-z),Q(-x,-y,-z),NN(0,0,-1),col,tile,1,1);
    quad(Q(x,-y,z),Q(x,y,z),Q(x,y,-z),Q(x,-y,-z),NN(1,0,0),col,tile,d/90,h/90);
    quad(Q(-x,-y,-z),Q(-x,y,-z),Q(-x,y,z),Q(-x,-y,z),NN(-1,0,0),col,tile,d/90,h/90);}
  /* cylinder with axis toward camera (medallion / rivet heads) */
  function odisc(cx,cy,cz,rad,dep,col,tile="plain",seg=20){
    for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283;
      quad(P(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,cz-dep/2),
           P(cx+Math.cos(b)*rad,cy+Math.sin(b)*rad,cz-dep/2),
           P(cx+Math.cos(b)*rad,cy+Math.sin(b)*rad,cz+dep/2),
           P(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,cz+dep/2),
           N(Math.cos((a+b)/2),Math.sin((a+b)/2),0),col,tile,1,1);
      tri(P(cx,cy,cz+dep/2),P(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,cz+dep/2),
          P(cx+Math.cos(b)*rad,cy+Math.sin(b)*rad,cz+dep/2),N(0,0,1),col,tile);}}
  const WOOD_D=0x4e2c10,WOOD_M=0x5d3717,WOOD_L=0x7d5026,BRASS=0xb9822e,GOLD=0xffd23a,TEAL=0x0f6a6e;
  /* --- posts: full-height timber uprights, legs continue below the sill --- */
  for(const sg of[-1,1]){
    obox(sg*430,-14,-14,48,616,30,WOOD_D,"plank");          /* outer post + leg */
    obox(sg*422,-14,-2,36,616,22,WOOD_M,"plank");           /* stepped moulding */
    obox(sg*400,0,8,10,497,14,BRASS,"plain");               /* brass inner lip */
    obox(sg*430,300,-8,58,16,40,WOOD_D,"plank");            /* post cap */
    obox(sg*430,-314,-6,56,16,44,WOOD_D,"plank");           /* foot block */
    /* diagonal back stay + sled foot on the harbour boards (world-flat) */
    const hip=P(sg*430,-252,-26),toe=P(sg*492,-322,-88);
    tube(hip,toe,7*S,5*S,WOOD_M,8,"wood");
    const fp=P(sg*430,-320,6);
    box(fp[0],fp[1],fp[2],44*S,13*S,120*S,WOOD_D,"plank",Math.atan2(n[0],n[2]));
    const sp=P(sg*492,-326,-88);
    box(sp[0],sp[1],sp[2],52*S,14*S,52*S,0xf2d8a0,"stone",Math.atan2(n[0],n[2]));
    /* lantern finial on each post cap: amber globe, red roof, brass collar */
    const lp=P(sg*430,310,2);
    cyl(lp[0],lp[1]-12*S,lp[2],8*S,9*S,BRASS,9,"plain");
    ellip(lp[0],lp[1],lp[2],14*S,15*S,14*S,0xffd76e,11);
    cone(lp[0],lp[1]+11*S,lp[2],19*S,16*S,0xc23a2e,9,"roof");
    ellip(lp[0],lp[1]+30*S,lp[2],4.5*S,4.5*S,4.5*S,GOLD,8);}
  /* --- top rail + bottom sill (sill ledge protrudes toward camera) --- */
  obox(0,268,-14,908,52,30,WOOD_D,"plank");
  obox(0,262,-2,884,40,22,WOOD_M,"plank");
  obox(0,245,8,810,10,14,BRASS,"plain");
  obox(0,-268,-14,908,52,30,WOOD_D,"plank");
  obox(0,-262,-2,884,40,22,WOOD_M,"plank");
  obox(0,-245,8,810,10,14,BRASS,"plain");
  obox(0,-292,4,928,15,58,WOOD_L,"plank");                  /* sill ledge */
  obox(0,-283,26,928,6,10,BRASS,"plain");                   /* brass sill edge */
  /* --- brass corner brackets + rivets (no lettering, no data) --- */
  for(const sg of[-1,1])for(const t of[-1,1]){
    obox(sg*422,t*262,12,32,32,8,BRASS,"plain");
    obox(sg*422,t*262,17,18,18,4,WOOD_D,"plank");}
  for(let i=-3;i<=3;i++){if(i===0)continue;                 /* rail rivets, crest owns centre */
    for(const t of[-1,1]){const p=P(i*118,t*262,12);
      ellip(p[0],p[1],p[2],4.5*S,4.5*S,3*S,GOLD,8);}}
  for(const sg of[-1,1])for(const yy of[-180,-60,60,180]){
    const p=P(sg*422,yy,12);ellip(p[0],p[1],p[2],4.5*S,4.5*S,3*S,GOLD,8);}
  /* --- crest: gold anchor on a teal/brass medallion above the top rail --- */
  odisc(0,300,6,38,16,TEAL,"plain",24);
  odisc(0,300,15,38,4,BRASS,"plain",24);
  odisc(0,300,16,31,4,TEAL,"plain",24);
  for(let i=0;i<12;i++){const a=i/12*6.283;                 /* anchor ring */
    obox(Math.cos(a)*10,326+Math.sin(a)*10,22,7,7,7,GOLD,"plain",a);}
  obox(0,296,22,9,52,8,GOLD,"plain");                       /* shank */
  obox(0,310,22,44,8,8,GOLD,"plain");                       /* crossbar */
  for(const sg of[-1,1]){
    obox(sg*16,278,22,36,8,8,GOLD,"plain",sg*0.62);         /* fluke arms */
    obox(sg*29,288,22,16,16,8,GOLD,"plain",sg*0.78);}       /* fluke palms */
  obox(0,268,20,26,14,10,WOOD_D,"plank");                   /* crest mount block */
  GEO.atlasFrame=1;
}
