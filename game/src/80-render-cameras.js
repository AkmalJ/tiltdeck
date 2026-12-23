/* 80-render-cameras.js — Render: same terraced deck reused for race / 23-degree slide / ledger / end cameras; the whole deck mesh tips, sea and sky stay level. v8: two-cascade sun shadow passes (near ±75, far ±260 incl. sea/islets), scene to FBO, hex-bokeh DOF focused on the hero (HUD DOM stays sharp). */
"use strict";
/* ===== RENDER — shadow pass, scene pass, DOF post ===== */
function render(){
  const bf=biome().fog,fog=[((bf>>16)&255)/255,((bf>>8)&255)/255,(bf&255)/255]; /* biome fog */
  const hero=trackAt(S.heroS,S.heroLat);
  let eye,lookAt;
  if(S.screen==="end"){/* v26: pulled back/up so the whole FINISH gantry
       crowns the hero (was cropped at the top edge), hero stays ~40%H */
    eye=[hero.x-hero.dx*19.5-hero.dz*8.5,7.8,hero.z-hero.dz*19.5+hero.dx*8.5];
    const g=trackAt(S.heroS+10,0);lookAt=[g.x,3.4,g.z];}
  else if(S.screen==="ledger"){/* v24: ONE atlas only — the modelled board
       + chart table are NOT drawn in ledger view (atlasMesh gate in
       drawWorld/shadow below), so no second copy of the 12 names exists
       anywhere in frame. v25: the modelled board returns ONLY as the
       physical frame (59 frameMesh) around the single DOM panel —
       posts/rails/brass lip/crest/legs, zero names or data on it.
       Camera: high south-east harbour vista, world visible both sides. */
    eye=LEDGER_EYE;
    lookAt=LEDGER_LOOK;}
  else if(S.screen==="slide"){eye=[hero.x-hero.dx*13.8-hero.dz*9.2,4.8,hero.z-hero.dz*13.8+hero.dx*9.2];
    const ahead=trackAt(S.heroS+11,S.heroLat*0.3);lookAt=[ahead.x,2.2,ahead.z];}
  else{/* v24 shot-1 hierarchy: chase cam closer + lower (15.8/6.6/6.3 ->
       13.4/5.4/5.6, look 17 -> 15) so hero kart + anchor stack is the
       dominant concept object, gantry secondary ahead, panels subordinate */
    eye=[hero.x-hero.dx*13.4-hero.dz*5.4,5.6,hero.z-hero.dz*13.4+hero.dx*5.4];
    const ahead=trackAt(S.heroS+15,S.heroLat*0.3);lookAt=[ahead.x,2.3,ahead.z];}
  EYE=eye;VP=mul(persp(0.98,cv.width/cv.height,0.1,700),look(eye,lookAt,[0,1,0]));
  const ax=[hero.dx,0,hero.dz],ang=S.tilt*Math.PI/180*0.65,ca=Math.cos(ang),sa=Math.sin(ang),ia=1-ca;
  const R=[ca+ax[0]*ax[0]*ia,ax[2]*sa,ax[2]*ax[0]*ia,0,-ax[2]*sa,ca,ax[0]*sa,0,
    ax[2]*ax[0]*ia,-ax[0]*sa,ca+ax[2]*ax[2]*ia,0,0,0,0,1];
  const deck=mul(trs(hero.x,0,hero.z),mul(R,trs(-hero.x,0,-hero.z)));
  const place=(mesh,s,lat,yaw,roll,y=0.05,sc=1)=>{const p=trackAt(s,lat);
    const m=trs(p.x,y,p.z,p.heading+yaw,roll);
    m[0]*=sc;m[1]*=sc;m[2]*=sc;m[4]*=sc;m[5]*=sc;m[6]*=sc;m[8]*=sc;m[9]*=sc;m[10]*=sc;
    draw(mesh,mul(deck,m));};
  const drawWorld=()=>{
    draw(skyMesh,IDENT);draw(waterMesh,IDENT);             /* sea + sky stay level… */
    draw(trackMesh,deck);                                  /* …the whole deck tips */
    if(S.screen!=="ledger"){draw(atlasMesh,deck);          /* v24: board+chart hidden in ledger view */
      draw(boardMesh,deck);}                               /* v15 ledger chart face */
    else draw(frameMesh,IDENT);                            /* v25: frame only, around the one panel */
    S.items.forEach(it=>{if(!it.taken)place(pickupMeshes[it.kind],it.s,it.lat,
      performance.now()/800+it.bob,0,2.2+Math.sin(performance.now()/500+it.bob)*0.28,1.08);});
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,
      Math.sin(S.time+r.phase)*0.08,Math.sin(S.tilt*Math.PI/180)*0.5,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,S.steerVis*0.22,
      S.steerVis*0.12+Math.sin(S.tilt*Math.PI/180)*0.4,0.05,1.32);
    if(S.screen==="slide"||S.screen==="end")
      draw(sprayMesh(S.screen==="end"),deck);};
  /* sun shadow map: ortho box around the hero along the motivated sun */
  const L=[-0.5,0.85,0.4],lm=Math.hypot(...L),sun=L.map(v=>v/lm);
  const leye=[hero.x+sun[0]*130,sun[1]*130,hero.z+sun[2]*130];
  LIGHT_VP=mul(ortho(-75,75,-75,75,20,280),look(leye,[hero.x,0,hero.z],[0,1,0]));
  const leye2=[hero.x+sun[0]*320,sun[1]*320,hero.z+sun[2]*320];
  LIGHT_VP2=mul(ortho(-260,260,-260,260,20,700),look(leye2,[hero.x,0,hero.z],[0,1,0]));
  if(shadowFBO){
    PASS="shadow";gl.useProgram(shadowProg);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFBO);
    gl.viewport(0,0,2048,2048);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
    draw(trackMesh,deck);if(S.screen!=="ledger"){draw(atlasMesh,deck);draw(boardMesh,deck);}
    else draw(frameMesh,IDENT);                            /* v25 frame casts its sun shadow */
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,0,0,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,0,0,0.05,1.32);
    /* far cascade: whole deck + sea/islets/boats cast, scenery no longer unshadowed */
    const nearVP=LIGHT_VP;LIGHT_VP=LIGHT_VP2;
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFBO2);
    gl.viewport(0,0,1024,1024);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT); /* v26 far 1024 */
    draw(trackMesh,deck);if(S.screen!=="ledger"){draw(atlasMesh,deck);draw(boardMesh,deck);}
    else draw(frameMesh,IDENT);draw(waterMesh,IDENT);
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,0,0,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,0,0,0.05,1.32);
    LIGHT_VP=nearVP;
    PASS="scene";}
  /* scene into FBO (DOF) or straight to canvas when no depth texture */
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
  gl.uniform1i(gl.getUniformLocation(prog,"shadowMap"),1);
  gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,shadowTex2);
  gl.uniform1i(gl.getUniformLocation(prog,"shadowMap2"),4);
  gl.uniform1i(gl.getUniformLocation(prog,"tex"),0);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,pbrTex); /* v27 PBR data atlas */
  gl.uniform1i(gl.getUniformLocation(prog,"pbrTex"),2);
  gl.activeTexture(gl.TEXTURE0);
  /* v26: DOF off — scene straight to canvas, no FBO, no post pass.
     FINISH/textures native-sharp; cheaper on weak GPUs (freeze fix). */
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3fv(gl.getUniformLocation(prog,"fog"),fog);
  drawWorld();
}
