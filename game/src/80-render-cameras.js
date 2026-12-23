/* 80-render-cameras.js — Render: same terraced deck reused for race / 23-degree slide / ledger / end cameras; the whole deck mesh tips, sea and sky stay level. v8: two-cascade sun shadow passes (near ±75, far ±260 incl. sea/islets), scene to FBO, hex-bokeh DOF focused on the hero (HUD DOM stays sharp). */
"use strict";
/* ===== RENDER — shadow pass, scene pass, DOF post ===== */
function render(){
  const bf=biome().fog,fog=[((bf>>16)&255)/255,((bf>>8)&255)/255,(bf&255)/255]; /* biome fog */
  const hero=trackAt(S.heroS,S.heroLat);
  let eye,lookAt;
  if(S.screen==="end"){eye=[hero.x-hero.dx*16.5-hero.dz*7.5,6.4,hero.z-hero.dz*16.5+hero.dx*7.5];
    const g=trackAt(S.heroS+14,0);lookAt=[g.x,3.0,g.z];}
  else if(S.screen==="ledger"){/* v15: front-on to the modelled ledger board
       (49/21) from the south-east harbour — eye ~33 units off the face,
       lookAt offset west so the board fills the right of frame with rings,
       cut ticks and names legible, DOM atlas rail on the left, town/sea/
       track around every edge (density alternation, not a report screen) */
    eye=[BOARD.cx+7.0,14.6,BOARD.cz+36.0];
    lookAt=[BOARD.cx-9.8,4.2,BOARD.cz];}
  else if(S.screen==="slide"){eye=[hero.x-hero.dx*13.8-hero.dz*9.2,4.8,hero.z-hero.dz*13.8+hero.dx*9.2];
    const ahead=trackAt(S.heroS+11,S.heroLat*0.3);lookAt=[ahead.x,2.2,ahead.z];}
  else{eye=[hero.x-hero.dx*15.8-hero.dz*6.6,6.3,hero.z-hero.dz*15.8+hero.dx*6.6];
    const ahead=trackAt(S.heroS+17,S.heroLat*0.3);lookAt=[ahead.x,2.1,ahead.z];}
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
    draw(boardMesh,deck);                                  /* v15 ledger chart face */
    S.items.forEach(it=>{if(!it.taken)place(pickupMeshes[it.kind],it.s,it.lat,
      performance.now()/800+it.bob,0,2.2+Math.sin(performance.now()/500+it.bob)*0.28,1.08);});
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,
      Math.sin(S.time+r.phase)*0.08,Math.sin(S.tilt*Math.PI/180)*0.5,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,S.steerVis*0.22,
      S.steerVis*0.12+Math.sin(S.tilt*Math.PI/180)*0.4,0.05,1.26);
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
    draw(trackMesh,deck);draw(boardMesh,deck);
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,0,0,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,0,0,0.05,1.26);
    /* far cascade: whole deck + sea/islets/boats cast, scenery no longer unshadowed */
    const nearVP=LIGHT_VP;LIGHT_VP=LIGHT_VP2;
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFBO2);
    gl.viewport(0,0,2048,2048);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
    draw(trackMesh,deck);draw(boardMesh,deck);draw(waterMesh,IDENT);
    S.rivals.forEach((r,i)=>place(rivalMeshes[i],r.s,r.lat,0,0,0.05,1.06));
    place(heroMesh,S.heroS,S.heroLat,0,0,0.05,1.26);
    LIGHT_VP=nearVP;
    PASS="scene";}
  /* scene into FBO (DOF) or straight to canvas when no depth texture */
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
  gl.uniform1i(gl.getUniformLocation(prog,"shadowMap"),1);
  gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,shadowTex2);
  gl.uniform1i(gl.getUniformLocation(prog,"shadowMap2"),4);
  gl.uniform1i(gl.getUniformLocation(prog,"tex"),0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,sceneFBO);
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3fv(gl.getUniformLocation(prog,"fog"),fog);
  drawWorld();
  if(sceneFBO){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(postProg);gl.disable(gl.DEPTH_TEST);
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,sceneCol);
    gl.uniform1i(gl.getUniformLocation(postProg,"colTex"),2);
    gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,sceneDep);
    gl.uniform1i(gl.getUniformLocation(postProg,"depTex"),3);
    gl.uniform2f(gl.getUniformLocation(postProg,"px"),1/cv.width,1/cv.height);
    /* v12 focus pull: focal plane 15% past the hero, toward the cut gate
       ahead — hero stays inside the near deadband, gate lands at coc=0 */
    const focus=S.screen==="ledger"?34:Math.hypot(eye[0]-hero.x,eye[1]-2,eye[2]-hero.z)*1.15;
    gl.uniform1f(gl.getUniformLocation(postProg,"focus"),focus);
    gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);
    const qp=gl.getAttribLocation(postProg,"p");
    gl.enableVertexAttribArray(qp);gl.vertexAttribPointer(qp,2,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.enable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.useProgram(prog);}
}
