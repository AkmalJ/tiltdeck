/* 58-world-weather-signage.js — v23 gantry/lighthouse sculpt, v22 smaller weather sign, v21 gantry plaque + v20: weather + tilt mood as NAMED,
   MODELLED harbour furniture, not count-only ledger text.
   (1) Eight weather stations around the deck: teal sign board with the
   live weather and tilt-mood names in raised extruded lettering (22),
   a striped windsock streaming downwind (gust direction = the sim's
   lateral push), gust ribbons, and a swell gauge whose float height +
   wave-arc amplitude are scaled by the mood's real amplitude.
   (2) Gantry: FINISH as raised lettering on both banner faces (the
   banner texture no longer carries the word), truss diagonals and a
   row of hanging harbour lamps under the checker beam.
   (3) Lighthouse sculpting: lamp-room mullions, gallery rail, lit
   windows up the tower, door arch — landmark silhouette detail.
   All geometry is in the tilting deck mesh, so stations tip with the
   harbour exactly like the karts they warn. */
"use strict";
function buildWeatherSignage(W,gantry){
  const wx=WEATHERS[S.weather],mood=TILTMOODS[S.tiltMood];
  /* ---- gantry: modelled FINISH on a cream plaque, truss, lamps ----
     v21: a raised cream plaque with brass rosettes behind the letters
     on both banner faces, letters enlarged 2.0 -> 2.1 and standing
     proud of the plaque, so the word reads as one modelled sign —
     shot-1 staging (90) also moves the hero so the cut-gate sign no
     longer crosses the F. */
  const gC=gantry.gC,latV=[-gC.dz,0,gC.dx];
  for(const sg of[-1,1]){
    /* plaque+word shifted +0.9 lat (text-right): centred, the F sat
       behind the left tower's projected edge from the chase cam, and
       +1.7 pushed the H behind the right tower — +0.9 clears both.
       Deep-teal plaque + cream letters (weather-sign livery, cream
       because the approach face sits in sun-shade — gold rendered
       near-black there, measured) so the sign separates from the
       yellow banner; a teal anchor crest balances the left field. */
    const pc=trackAt(sg*2.02,0.9);
    box(pc.x,13.3,pc.z,11.6,3.1,0.30,0x06454e,"plain",gC.heading); /* v26 darker plaque, cream letters pop */
    for(const ty of[11.78,14.82])
      box(pc.x,ty,pc.z,11.95,0.22,0.26,0xe0aa3e,"plain",gC.heading);
    for(const lx of[-4.15,5.95])for(const ly of[12.25,14.35]){
      const q=trackAt(sg*2.22,lx);
      ellip(q.x,ly,q.z,0.21,0.21,0.21,0xffd23a,9);}
    const ac=trackAt(sg*2.14,-6.3);
    anchorShape(ac.x,13.3,ac.z,0.8,0x0f8a8a,gC.heading+Math.PI/2);
    const c=trackAt(sg*2.24,0.9);
    /* v24: plaque/letters pushed proud of the banner quad + letter
       depth 0.34 -> 0.18 so FINISH reads whole without shadow garble */
    raisedTextPlane("FINISH",[c.x,13.3,c.z],
      sg<0?latV:[-latV[0],0,-latV[2]],[0,1,0],2.65,0xfff8e0,0.22,0.68);} /* v26 cap 2.5->2.65, thicker stroke, brighter cream */
  for(let i=0;i<8;i++){ /* truss diagonals under the checker beam */
    const a=trackAt(0,-8+i*2),b=trackAt(0,-6+i*2);
    tube([a.x,i%2?10.75:9.55,a.z],[b.x,i%2?9.55:10.75,b.z],0.11,0.11,0x173a4a,7);}
  for(let i=-2;i<=2;i++){ /* hanging harbour lamps over the line */
    const p=trackAt(0,i*3.4);
    tube([p.x,11.0,p.z],[p.x,9.95,p.z],0.045,0.045,0x173a4a,6);
    cone(p.x,9.72,p.z,0.52,0.42,0xc23a1e,10,"roof");
    ellip(p.x,9.62,p.z,0.30,0.34,0.30,0xffd76e,10);}
  /* ---- eight weather stations ---- */
  let stations=0;
  for(let i=0;i<8;i++){
    const side=i%2?1:-1,s=(i+0.5)/8*trackLen;
    const p=trackAt(s,side*(W+3.4));
    const right=[-p.dz,0,p.dx];            /* reader's right, facing traffic */
    const fwd=[p.dx,0,p.dz];
    const at=(lx,ly,lz)=>[p.x+right[0]*lx+fwd[0]*lz,ly,
                          p.z+right[2]*lx+fwd[2]*lz];
    const yaw=Math.atan2(-p.dx,-p.dz);     /* box width axis = right vector */
    /* posts + stone feet, planted through the terrace */
    for(const lx of[-2.05,2.05]){
      const a=at(lx,-1.6,0),b=at(lx,2.6,0);
      tube(a,b,0.15,0.12,0x6a3d18,8,"wood");
      const f=at(lx,-1.15,0);box(f[0],f[1],f[2],0.9,0.8,0.9,0xf2d8a0,"stone",yaw);}
    /* v22 sign board: 7.3x2.25 -> 5.5x2.05, centre 3.75 -> 3.30,
       muted brass backing — the v21 board competed with the hero in
       shot 2. Names shrink 0.62 -> 0.46 cap and a third modelled
       line carries the causal numbers (grip % / swell deg, live sim
       values) so the smaller sign says more, not less. */
    const bc=at(0,3.30,0.10);
    box(bc[0],bc[1],bc[2],5.5,2.05,0.22,0xb98a3a,"plain",yaw);
    const fc=at(0,3.30,-0.06);
    box(fc[0],fc[1],fc[2],5.24,1.82,0.22,0x073f4a,"plain",yaw);
    for(const lx of[-2.45,2.45])for(const ly of[2.55,4.05]){
      const q=at(lx,ly,-0.22);ellip(q[0],q[1],q[2],0.10,0.10,0.08,0xd8b45a,8);}
    /* the names + causal numbers — raised geometry, live sim state */
    raisedTextPlane(wx[0],at(0,3.82,-0.20),right,[0,1,0],0.46,0xffd23a,0.15,0.72);
    raisedTextPlane(mood[0],at(0,3.28,-0.20),right,[0,1,0],0.46,0x8ff0c8,0.15,0.72);
    raisedTextPlane("GRIP "+Math.round(wx[1]*100)+"% · SWELL "+mood[1]+"°",
      at(0,2.78,-0.20),right,[0,1,0],0.30,0xfff3c4,0.13,0.72);
    /* anchor crest on the back so the board is finished both sides */
    const bk=at(0,3.30,0.34);anchorShape(bk[0],bk[1],bk[2],0.5,0xd8b45a,yaw);
    /* windsock on its own mast, streaming with the sim's gust push:
       WEATHERS[..][2] is the lateral drift the kart actually feels */
    const mp=at(side*4.6,0,0.6);
    tube([mp[0],-1.4,mp[2]],[mp[0],6.4,mp[2]],0.11,0.08,0x46586a,8);
    ellip(mp[0],6.62,mp[2],0.20,0.20,0.20,0xffd23a,9);
    const gust=Math.max(-1,Math.min(1,wx[2]*1.6)); /* -1..1 downwind lean */
    let prev=[mp[0],6.25,mp[2]];
    for(let k=0;k<5;k++){
      const t=(k+1)/5;
      const q=at(side*4.6+gust*t*3.4,6.25-Math.sin(t*1.9)*0.55-t*t*0.7,0.6+t*0.5);
      tube(prev,q,0.42-t*0.26,0.40-t*0.26,k%2?0xfff3c4:0xff5a3a,9);
      prev=q;}
    /* gust ribbons: three streaming arcs off the sock, harbour white/teal */
    for(let rI=0;rI<3;rI++){
      let rp=at(side*4.6+gust*1.2,5.9-rI*0.55,0.8);
      for(let k=0;k<4;k++){
        const t=(k+1)/4;
        const q=at(side*4.6+gust*(1.2+t*4.6),
                   5.9-rI*0.55+Math.sin(t*3.4+rI)*0.34-t*0.5,0.8+t*1.1);
        tube(rp,q,0.055,0.035,rI%2?0x8fe3ff:0xffffff,6);rp=q;}}
    /* swell gauge: ruler post + float at the mood's amplitude + wave arc
       whose height is the same amplitude, beside the board */
    const gp=at(-side*4.35,0,0.4);
    tube([gp[0],-1.2,gp[2]],[gp[0],4.6,gp[2]],0.10,0.09,0x8a5a28,7,"wood");
    for(let k=0;k<5;k++){const q=at(-side*4.35+(k%2?0.30:0.42),0.2+k*1.0,0.4);
      box(q[0],q[1],q[2],k%2?0.5:0.72,0.09,0.09,0xffd23a,"plain",yaw);}
    const floatY=0.2+(mood[1]/26)*4.0;      /* 10..26 deg -> ruler height */
    ellip(gp[0],floatY,gp[2],0.34,0.34,0.34,0xff5a3a,10);
    torusS(gp[0],floatY,gp[2],0.44,0.07,0xffffff,"xz",14,6);
    let wp=at(-side*4.35-1.5,0.55,0.4);
    for(let k=0;k<8;k++){
      const t=(k+1)/8;
      const q=at(-side*4.35-1.5+t*3.0,
                 0.55+Math.abs(Math.sin(t*6.283))*(mood[1]/26)*1.15,0.4);
      tube(wp,q,0.07,0.07,0x2ee6c8,6);wp=q;}
    stations++;}
  GEO.weatherStations=stations;
  /* v23 gantry sculpt: helical stripe rail up each tower, lit tower
     windows facing the track, base buttress fins, banner rivet rows —
     clear of the FINISH plaque (word stays whole, shot 1) */
  for(const g of[gantry.gL,gantry.gR]){
    for(let k=0;k<14;k++){const a0=k/14*6.283*1.5,a1=(k+1)/14*6.283*1.5;
      tube([g.x+Math.cos(a0)*1.62,2.2+k*0.82,g.z+Math.sin(a0)*1.62],
           [g.x+Math.cos(a1)*1.62,2.2+(k+1)*0.82,g.z+Math.sin(a1)*1.62],
           0.07,0.07,0xffc93a,6);}
    for(const wy of[5.2,8.4]){
      const q=trackAt(0,(g===gantry.gL?-1:1)*(W+1.62));
      box(q.x,wy,q.z,0.85,1.15,0.22,0xffd76e,"plain",gC.heading);
      box(q.x,wy+0.68,q.z,1.05,0.16,0.30,0x173a4a,"plain",gC.heading);}
    for(let k=0;k<4;k++){const a=k/4*6.283+0.4;
      sculpt(g.x+Math.cos(a)*1.85,1.0,g.z+Math.sin(a)*1.85,0.34,1.05,0.34,
        0xf2d8a0,"stone",9,0.6);}}
  for(let k=0;k<13;k++){const q=trackAt(-2.02,-8.4+k*1.4);
    ellip(q.x,11.55,q.z,0.11,0.11,0.08,0xffd23a,8);
    ellip(q.x,15.55,q.z,0.11,0.11,0.08,0xffd23a,8);}
  /* ---- lighthouse sculpting: mullions, rail, windows, door arch ---- */
  const LH=biome().geo.light;
  for(let i=0;i<8;i++){const a=i/8*6.283;   /* lamp-room mullions */
    tube([Math.cos(a)*2.28,10.05*LH,Math.sin(a)*2.28],
         [Math.cos(a)*2.28,12.35*LH,Math.sin(a)*2.28],0.09,0.09,0x173a4a,6);}
  torusS(0,10.62*LH,0,3.35,0.07,0x173a4a,"xz",24,6);  /* gallery top rail */
  for(let k=0;k<4;k++){                     /* lit windows up the tower */
    const a=0.7+k*1.35,y=(2.6+k*1.9)*LH;
    box(Math.cos(a)*3.02,y,Math.sin(a)*3.02,0.72,0.95,0.22,0xffd76e,"plain",-a);
    box(Math.cos(a)*3.10,y+0.58,Math.sin(a)*3.10,0.9,0.14,0.3,0x173a4a,"plain",-a);}
  for(let i=0;i<9;i++){const a=-0.9+i/8*1.8; /* door arch stones */
    ellip(Math.sin(a)*1.05,2.2*LH+Math.cos(a)*1.15,3.12,0.24,0.24,0.18,0xf2d8a0,8);}
  /* v23 lighthouse sculpt: Fresnel rings in the lamp room, gallery
     balusters, roof spike, door lanterns + step — landmark up close */
  for(let k=0;k<3;k++)torusS(0,(10.55+k*0.65)*LH,0,1.55-k*0.18,0.09,0xfff3c4,"xz",18,6);
  for(let i=0;i<16;i++){const a=i/16*6.283;
    tube([Math.cos(a)*3.35,9.55*LH,Math.sin(a)*3.35],
         [Math.cos(a)*3.35,10.62*LH,Math.sin(a)*3.35],0.045,0.045,0xffc93a,6);}
  tube([0,12.4*LH+3.6,0],[0,12.4*LH+4.7,0],0.07,0.02,0xffd23a,7);
  ellip(0,12.4*LH+4.85,0,0.16,0.16,0.16,0xff5a3a,9);
  for(const sx of[-1.15,1.15]){
    tube([sx,3.6*LH,3.05],[sx,3.05*LH,3.25],0.04,0.04,0x173a4a,6);
    cone(sx,3.0*LH,3.28,0.30,0.28,0xc23a1e,9,"roof");
    ellip(sx,2.86*LH,3.28,0.17,0.20,0.17,0xffd76e,9);}
  box(0,0.55,3.55,2.2,0.35,1.1,0xf2d8a0,"stone");
  GEO.letters=LETTER_COUNT;GEO.letterStrokes=LETTER_STROKES;
}
