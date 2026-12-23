/* 51-kart-driver.js — Kart + driver: hero and rivals from one builder (per-crew colours) — sculpted hull, helmet/visor/scarf, harness, tube arms on torus wheel, anchor rack, v8 suspension/brake/slat/canard/rain-light detail. */
"use strict";
function kartMesh(color,anchors,hero,crewIdx=0){
  verts=[];
  const suit=hero?0xfff3c4:color,
    helmet=hero?0xfff3c4:[0x2e7de6,0x1fae62,0x9b59d0,0xff8c1a,0x173a4a,0xff5a7a,0x0fb5b5][crewIdx%7],
    accent=hero?0x0fb5b5:0xffffff,
    scarf=hero?0xe63a2e:[0xffd23a,0xffffff,0xff5a7a,0x0fb5b5,0xff8c1a,0x2e7de6,0x2ee66b][crewIdx%7],
    stripe=hero?0xe63a2e:0xffd23a;
  const dx=hero?-0.44:0;                                        /* driver clear of the mast */
  /* layered soft contact shadow: three discs, darkest under the kart */
  cyl(0,0.025,0,2.25,0.03,0x3d6a72,20);cyl(0,0.04,0,1.98,0.03,0x24525e,20);
  cyl(0,0.055,0,1.70,0.03,0x123c48,20);
  sculpt(0,0.34,0,1.16,0.20,2.16,0x173a4a,"plain",14,0.55);    /* floor pan, bevelled */
  /* sculpted hull: tapered nose segments flowing into a rounded body */
  sculpt(0,0.72,-0.25,1.08,0.44,1.45,color,"plain",16,0.58);
  sculpt(0,0.66,0.95,0.94,0.38,0.85,color,"plain",15,0.6);
  sculpt(0,0.58,1.72,0.76,0.31,0.62,color,"plain",14,0.62);
  sculpt(0,0.50,2.28,0.55,0.24,0.42,color,"plain",13,0.65);
  for(let i=0;i<4;i++)sculpt(0,1.06-i*0.13,0.55+i*0.52,0.30,0.09,0.34,0xffffff,"stripe",10,0.6);
  for(const sx of[-1.10,1.10]){                                 /* curved side pods + intakes */
    sculpt(sx,0.64,-0.35,0.38,0.40,1.15,color,"plain",14,0.62);
    ellip(sx*1.06,0.78,0.68,0.30,0.24,0.14,0x173a4a,11);
    torusS(sx*1.06,0.78,0.80,0.24,0.055,0xd8e8f0,"xy",14,7);
    sculpt(sx,1.02,-0.9,0.30,0.12,0.62,accent,"plain",11,0.6);} /* pod shoulder stripe */
  sculpt(0,0.92,2.42,1.12,0.15,0.30,0x173a4a,"plain",13,0.55);  /* front wing, rounded */
  for(const sx of[-1.06,1.06])sculpt(sx,1.08,2.42,0.09,0.32,0.30,color,"plain",10,0.55);
  sculpt(0,0.62,2.62,0.58,0.26,0.12,0x173a4a,"plain",12,0.6);   /* grille */
  tube([-0.85,0.38,2.72],[0.85,0.38,2.72],0.11,0.11,0xd8e8f0,10); /* chrome bumper */
  for(const sx of[-0.55,0.55]){                                 /* headlights, chrome rings */
    torusS(sx,0.95,2.52,0.24,0.07,0xd8e8f0,"xy",15,8);
    ellip(sx,0.95,2.54,0.20,0.20,0.13,0xfff3b0,12);}
  /* cockpit: sculpted tub, padded rim segments, seat + headrest */
  sculpt(dx,1.02,-0.72,0.72,0.42,0.62,0x173a4a,"plain",14,0.6);
  for(let i=0;i<9;i++){const a=i/8*3.1416;                      /* rim arc around cockpit */
    ellip(dx+Math.cos(a)*0.68,1.36,-0.72+Math.sin(a)*0.58,0.16,0.13,0.16,0xfff3c4,9);}
  sculpt(dx,1.38,-1.20,0.58,0.44,0.18,0x173a4a,"plain",13,0.6); /* seat back, dark vs suit */
  sculpt(dx,1.86,-1.26,0.32,0.26,0.16,accent,"plain",12,0.62);  /* headrest */
  box(0,0.86,-2.38,0.80,0.80,0.10,hero?0xffffff:color,"num7");  /* number plate, chase cam */
  /* ===== DRIVER — sculpted proportions, readable from the chase cam ===== */
  sculpt(dx,1.78,-0.60,0.56,0.52,0.46,suit,"plain",15,0.66);    /* hips / lower torso */
  sculpt(dx,2.22,-0.58,0.62,0.50,0.48,suit,"plain",15,0.66);    /* chest, broad shoulders */
  sculpt(dx,2.24,-0.16,0.44,0.40,0.16,accent,"plain",12,0.62);  /* chest panel */
  sculpt(dx,2.30,-1.02,0.44,0.40,0.12,suit,"plain",12,0.62);    /* back panel (chase view) */
  for(const sx of[-1,1]){                                      /* harness over shoulders, X on back */
    tube([dx+sx*0.30,2.62,-0.30],[dx+sx*0.34,2.05,-0.06],0.085,0.085,0xe63a2e,8);
    tube([dx+sx*0.30,2.62,-0.86],[dx-sx*0.30,1.92,-1.12],0.085,0.085,0xe63a2e,8);
    ellip(dx+sx*0.64,2.50,-0.58,0.24,0.22,0.24,accent,12);}    /* shoulder pads */
  ellip(dx,2.28,-1.16,0.17,0.17,0.09,0xffd23a,10);              /* harness buckle, back */
  torusS(dx,1.62,-0.58,0.54,0.11,0x173a4a,"xz",16,8);           /* belt */
  ellip(dx,1.62,-0.02,0.16,0.13,0.08,0xffd23a,10);              /* belt buckle */
  for(const sx of[-1,1]){                                      /* bent arms: shoulder-elbow-glove */
    const sh=[dx+sx*0.64,2.46,-0.55],el=[dx+sx*0.84,2.06,-0.24],gl=[dx+sx*0.40,2.04,0.42];
    limb(sh,el,0.17,accent);limb(el,gl,0.145,suit);
    ellip(gl[0],gl[1],gl[2],0.21,0.19,0.23,0x173a4a,11);       /* glove on the wheel */
    for(let f=0;f<3;f++)ellip(gl[0]+sx*0.10,gl[1]+0.13-f*0.13,gl[2]+0.16,0.075,0.075,0.10,0x2b3a44,8);}
  torusS(dx,2.02,0.46,0.46,0.075,0x173a4a,"xy",20,9);           /* steering wheel, smooth */
  tube([dx-0.44,2.02,0.46],[dx+0.44,2.02,0.46],0.05,0.05,0x46586a,8);
  tube([dx,1.60,0.46],[dx,2.02,0.46],0.05,0.05,0x46586a,8);
  ellip(dx,2.02,0.52,0.16,0.16,0.10,0xffd23a,11);               /* wheel boss */
  tube([dx,1.86,0.40],[dx,1.30,0.05],0.09,0.11,0x46586a,9);     /* steering column */
  for(const sx of[-1,1]){                                      /* legs: thigh-shin-boot */
    limb([dx+sx*0.34,1.52,-0.45],[dx+sx*0.44,1.34,0.28],0.21,suit);
    limb([dx+sx*0.44,1.34,0.28],[dx+sx*0.40,1.18,0.78],0.16,suit);
    sculpt(dx+sx*0.40,1.16,0.98,0.17,0.14,0.30,0x173a4a,"plain",11,0.6);} /* boot */
  /* helmet: ellipsoid shell, rim, curved visor, stripe following the shell */
  ellip(dx,3.02,-0.60,0.66,0.70,0.70,helmet,17);
  torusS(dx,2.52,-0.60,0.58,0.10,0x173a4a,"xz",18,8);           /* helmet lower rim */
  sculpt(dx,3.06,0.02,0.50,0.24,0.22,0x0d2a3a,"plain",13,0.62); /* visor, curved */
  tube([dx-0.34,3.20,0.20],[dx+0.05,3.24,0.24],0.045,0.045,0xbfeef8,7); /* visor glint */
  torusS(dx,3.12,-0.60,0.68,0.075,0x173a4a,"xz",18,7);          /* goggle strap */
  for(let i=0;i<10;i++){const a=-1.20+i*0.24,a1=a+0.24;         /* centre stripe, continuous ridge */
    tube([dx,3.02+Math.cos(a)*0.69,-0.60+Math.sin(a)*0.69],
         [dx,3.02+Math.cos(a1)*0.69,-0.60+Math.sin(a1)*0.69],0.115,0.115,stripe,9);}
  for(const sx of[-1,1])ellip(dx+sx*0.64,2.92,-0.60,0.13,0.24,0.30,0x173a4a,11); /* ear covers */
  sculpt(dx,2.66,0.02,0.42,0.18,0.20,hero?0xe63a2e:helmet,"plain",12,0.62); /* chin bar */
  /* scarf: neck ring, knot, three-segment flowing tail with fringe */
  torusS(dx,2.56,-0.78,0.42,0.15,scarf,"xz",16,8);
  ellip(dx+0.30,2.50,-1.08,0.22,0.20,0.22,scarf,11);
  const tail=[[dx+0.34,2.52,-1.22],[dx+0.52,2.62,-1.78],[dx+0.40,2.44,-2.34],[dx+0.62,2.56,-2.88]];
  for(let i=0;i<3;i++){tube(tail[i],tail[i+1],0.20-i*0.035,0.17-i*0.035,i%2?0xff8c1a:scarf,10);
    ellip(tail[i][0],tail[i][1],tail[i][2],0.24,0.13,0.30,i%2?0xff8c1a:scarf,10);}
  for(let f=0;f<3;f++)tube([tail[3][0]-0.12+f*0.12,tail[3][1],tail[3][2]],
    [tail[3][0]-0.16+f*0.14,tail[3][1]-0.08,tail[3][2]-0.30],0.035,0.02,scarf,6);
  /* mirrors on stalks + antenna flag (crew identity) */
  for(const sx of[-1,1]){tube([dx+sx*0.62,1.55,0.28],[dx+sx*0.98,1.86,0.34],0.04,0.04,0x173a4a,7);
    sculpt(dx+sx*1.02,1.90,0.34,0.16,0.12,0.07,0xd8e8f0,"plain",10,0.6);}
  tube([-1.02,1.05,-1.72],[-1.02,2.55,-1.86],0.035,0.025,0x46586a,7);
  tri([-1.02,2.55,-1.86],[-1.02,2.18,-1.86],[-0.42,2.37,-1.86],[0,0,1],scarf);
  tri([-1.02,2.55,-1.86],[-0.42,2.37,-1.86],[-1.02,2.18,-1.86],[0,0,-1],scarf);
  /* wheels: torus tyre, whitewall, spoked hub, tread blocks, sculpted fender */
  for(const sx of[-1.22,1.22])for(const sz of[1.32,-1.32]){
    torusS(sx,0.62,sz,0.44,0.21,0x141a20,"zy",18,10);
    torusS(sx+Math.sign(sx)*0.16,0.62,sz,0.40,0.075,0xfff8e7,"zy",16,8);
    cyl(sx,0.62,sz,0.20,0.58,0xffc93a,12,"plain","x");
    const ox=sx+Math.sign(sx)*0.30;
    for(let i=0;i<5;i++){const a=i/5*6.283;                     /* spokes + lug nuts */
      tube([ox,0.62,sz],[ox,0.62+Math.cos(a)*0.36,sz+Math.sin(a)*0.36],0.055,0.045,0xd8e8f0,7);
      ellip(ox,0.62+Math.cos(a)*0.20,sz+Math.sin(a)*0.20,0.07,0.07,0.07,0x46586a,8);}
    for(let i=0;i<12;i++){const a=i/12*6.283;                   /* tread blocks */
      ellip(sx,0.62+Math.cos(a)*0.63,sz+Math.sin(a)*0.63,0.24,0.09,0.13,0x232e38,8);}
    for(let i=0;i<4;i++){const a=0.60+i*0.52;                   /* fender arc, sculpted */
      sculpt(sx,0.62+Math.sin(a)*0.78,sz+Math.cos(a)*0.78,0.26,0.06,0.17,color,"plain",10,0.6);}}
  /* rear wing + diffuser + exhausts */
  for(const sx of[-0.58,0.58])tube([sx,1.05,-1.80],[sx,1.72,-2.02],0.09,0.08,0x173a4a,8);
  sculpt(0,1.72,-2.08,0.94,0.08,0.34,accent,"plain",13,0.55);
  box(0,1.62,-2.10,1.95,0.30,0.12,0xffffff,"checker");
  for(const sx of[-1.0,1.0])sculpt(sx,1.70,-2.04,0.08,0.30,0.40,0x173a4a,"plain",10,0.55);
  for(let i=0;i<5;i++)box(-0.72+i*0.36,0.36,-2.20,0.09,0.28,0.30,0x173a4a); /* diffuser fins */
  for(const sx of[-0.74,0.74]){
    tube([sx,0.78,-1.85],[sx,0.82,-2.42],0.13,0.16,0x9fb4c0,10);
    torusS(sx,0.82,-2.44,0.16,0.055,0x46586a,"xy",13,7);}
  ellip(0.72,1.16,-1.32,0.19,0.15,0.19,0xffd23a,11);            /* fuel cap */
  for(let i=0;i<6;i++)ellip(-0.85+i*0.34,1.14,-1.62,0.055,0.055,0.055,0xd8e8f0,7); /* rivets */
  /* ballast rack: tube A-frame mast, X-braces, chain-hung anchors in cradles */
  const mx=1.14,topY=1.86+anchors.length*1.04;
  for(const sx of[-0.44,0.44])
    tube([mx+sx,0.55,-1.92],[mx+sx*0.42,topY+0.25,-1.90],0.095,0.08,0x8a5a28,9,"wood");
  tube([mx-0.68,topY+0.28,-1.88],[mx+0.68,topY+0.28,-1.88],0.10,0.10,0x8a5a28,9,"wood");
  ellip(mx,topY+0.58,-1.88,0.28,0.32,0.28,0xffd23a,12);         /* masthead lamp */
  cone(mx,topY+0.82,-1.88,0.36,0.34,0xc23a2e,11,"roof");
  for(let i=0;i<anchors.length;i++){const y=1.42+i*1.04;
    tube([mx-0.40,y-0.10,-1.68],[mx+0.40,y+0.94,-1.68],0.045,0.045,0x8a5a28,7,"wood");
    tube([mx+0.40,y-0.10,-1.68],[mx-0.40,y+0.94,-1.68],0.045,0.045,0x8a5a28,7,"wood");}
  if(hero){tri([mx,topY+0.48,-1.88],[mx+1.25,topY+0.18,-1.88],[mx,topY-0.12,-1.88],[0,0,1],0xe63a2e);
    tri([mx,topY+0.48,-1.88],[mx,topY-0.12,-1.88],[mx+1.25,topY+0.18,-1.88],[0,0,-1],0xff8c1a);}
  anchors.forEach((kind,i)=>{
    const y=1.42+i*1.04;
    sculpt(mx,y-0.66,-1.98,0.58,0.07,0.24,0xffc93a,"plain",11,0.55); /* gold slot bar */
    tube([mx-0.46,y-0.60,-1.84],[mx-0.10,y-0.18,-1.84],0.055,0.055,0x46586a,7);
    tube([mx+0.46,y-0.60,-1.84],[mx+0.10,y-0.18,-1.84],0.055,0.055,0x46586a,7);
    torusS(mx,y+0.88,-1.84,0.13,0.045,0x46586a,i%2?"zy":"xy",12,7);
    torusS(mx,y+0.70,-1.84,0.13,0.045,0x9fb4c0,i%2?"xy":"zy",12,7);
    anchorShape(mx,y,-1.98,0.70,ANCHOR_COL[kind],0.52);});
  /* v8 mechanical detail: suspension arms + coil springs to every wheel */
  for(const sx of[-1,1])for(const sz of[1.32,-1.32]){
    tube([sx*0.55,0.72,sz-0.42],[sx*1.14,0.62,sz],0.05,0.05,0x46586a,7);
    tube([sx*0.55,0.72,sz+0.42],[sx*1.14,0.62,sz],0.05,0.05,0x46586a,7);
    for(let k=0;k<4;k++)torusS(sx*0.86,0.66+k*0.11,sz,0.11,0.028,0xe63a2e,"xz",10,6);
    cyl(sx*1.02,0.62,sz,0.30,0.07,0x9fb4c0,14,"plain","x");      /* brake disc */
    sculpt(sx*1.02,0.82,sz-0.18,0.10,0.13,0.16,0xffc93a,"plain",9,0.6);} /* caliper */
  for(const sx of[-1,1]){                                        /* sidepod cooling slats */
    for(let k=0;k<3;k++)tube([sx*1.47,0.52+k*0.17,-0.95],[sx*1.47,0.52+k*0.17,0.25],
      0.035,0.035,0x173a4a,6);
    sculpt(sx*1.18,0.78,2.30,0.30,0.05,0.20,color,"plain",10,0.55);} /* nose canards */
  sculpt(0,0.30,2.58,0.86,0.07,0.24,accent,"plain",12,0.55);     /* front splitter lip */
  ellip(0,1.30,-2.34,0.14,0.11,0.07,0xff2a2a,10);                /* rear rain light */
  torusS(0,1.30,-2.36,0.17,0.035,0x173a4a,"xy",12,6);
  for(let k=0;k<3;k++)sculpt(dx,3.52,-0.86+k*0.26,0.20,0.09,0.13,0x173a4a,"plain",9,0.6); /* helmet vents */
  for(const sx of[-0.44,0.44]){                                  /* rack pulley wheels */
    torusS(mx+sx*0.42,topY+0.28,-1.74,0.17,0.05,0xffc93a,"xy",13,7);
    ellip(mx+sx*0.42,topY+0.28,-1.70,0.07,0.07,0.07,0x46586a,8);}
  for(const sx of[-1,1])tube([sx*1.13,0.26,-2.05],[sx*1.13,0.26,2.05],
    0.045,0.045,stripe,7);                                       /* floor edge pinstripe */
  return upload();
}
