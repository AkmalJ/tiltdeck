/* 20-textures-atlas.js — Textures: 4x4 procedural canvas atlas (plank/road/checker/stripe/grass/stone/water/roof/banner/number/awning/foam/sand/leaf/wood). v6 palette deepened for saturation. */
"use strict";
let atlasTex=null; /* v15: handle kept so draw() can swap in the ledger chart texture (21) */
let pbrTex=null; /* v27: PBR data atlas, same 4x4 tiles: R=roughness G=height B=metalness */
/* 4x4 procedural atlas (1024px): plank/road/checker/stripe/grass/stone/water/roof/
   banner-FINISH/number-7/plain-white/awning/foam/sand/leaf/wood-dark */
(function(){const c=document.createElement("canvas");c.width=c.height=2048;const x=c.getContext("2d");
 x.scale(2,2); /* v26: atlas 1024 -> 2048 (tile 256 -> 512px), same art, crisper */
 const T=(i,j,fn)=>{x.save();x.translate(i*256,j*256);x.beginPath();x.rect(0,0,256,256);x.clip();fn();x.restore();};
 const speck=(col,n,s)=>{x.fillStyle=col;for(let i=0;i<n;i++)x.fillRect(Math.random()*254,Math.random()*254,s,s);};
 T(0,0,()=>{x.fillStyle="#c97e2e";x.fillRect(0,0,256,256);x.strokeStyle="#9a6428";x.lineWidth=5;
   for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(256,i*64);x.stroke();}
   x.strokeStyle="rgba(120,72,30,.5)";x.lineWidth=2;
   for(let i=0;i<26;i++){const y=Math.random()*256;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+6,170,y-6,256,y);x.stroke();}});
 T(1,0,()=>{x.fillStyle="#576a70";x.fillRect(0,0,256,256);speck("#527a94",1500,3);speck("#2c4658",1100,3);speck("#9fd4ec",260,2);
   speck("#8fa9ba",300,2);x.fillStyle="rgba(30,42,52,.22)";      /* polished tyre bands */
   x.fillRect(38,0,44,256);x.fillRect(174,0,44,256);
   x.fillStyle="rgba(255,255,255,.13)";x.fillRect(0,0,256,20);
   x.strokeStyle="rgba(20,30,40,.27)";x.lineWidth=2;             /* cracks + patch seams */
   for(let i=0;i<6;i++){x.beginPath();let px=Math.random()*256,py=Math.random()*256;x.moveTo(px,py);
     for(let k=0;k<4;k++){px+=(Math.random()-0.5)*70;py+=Math.random()*46;x.lineTo(px,py);}x.stroke();}
   x.fillStyle="rgba(255,210,58,.20)";x.fillRect(124,0,8,256);
   x.strokeStyle="rgba(255,255,255,.18)";x.strokeRect(6,6,244,244);});
 T(2,0,()=>{x.fillStyle="#ffffff";x.fillRect(0,0,256,256);x.fillStyle="#14181c";
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*64,j*64,64,64);});
 T(3,0,()=>{x.fillStyle="#ff5a3a";x.fillRect(0,0,256,256);x.fillStyle="#fff8e7";
   for(let i=0;i<4;i++)x.fillRect(i*64,0,32,256);});
 T(0,1,()=>{x.fillStyle="#149a4a";x.fillRect(0,0,256,256);speck("#28c45e",700,4);speck("#0c7438",550,4);
   x.lineWidth=2;for(let i=0;i<820;i++){const px=Math.random()*256,py=Math.random()*256;  /* grass blades */
     x.strokeStyle=["#3ed66e","#0c7438","#6fe89a"][i%3];x.beginPath();x.moveTo(px,py);
     x.lineTo(px+(Math.random()-0.5)*7,py-6-Math.random()*7);x.stroke();}
   speck("#fff3b0",130,3);speck("#ff8fb0",90,3);speck("#ffffff",70,3);});               /* wildflowers */
 T(1,1,()=>{x.fillStyle="#e3c184";x.fillRect(0,0,256,256);x.strokeStyle="#c9b183";x.lineWidth=4;
   for(let r=0;r<4;r++){x.beginPath();x.moveTo(0,r*64);x.lineTo(256,r*64);x.stroke();
   for(let k=0;k<3;k++){const px=((r%2)*85+k*85)%256;x.beginPath();x.moveTo(px,r*64);x.lineTo(px,r*64+64);x.stroke();}}
   speck("#e2d0a8",560,3);speck("#7fae62",120,4);x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=2;
   for(let r=0;r<4;r++){x.beginPath();x.moveTo(0,r*64+3);x.lineTo(256,r*64+3);x.stroke();}});
 T(2,1,()=>{const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,"#079ecb");g.addColorStop(1,"#045f96");
   x.fillStyle=g;x.fillRect(0,0,256,256);
   for(let i=0;i<16;i++){x.fillStyle="rgba(8,80,130,.28)";x.beginPath();x.ellipse(Math.random()*256,Math.random()*256,34+Math.random()*46,10+Math.random()*14,0,0,7);x.fill();}
   for(let i=0;i<118;i++){const y=Math.random()*256,px=Math.random()*210,w=26+Math.random()*44;
     x.strokeStyle=i%3?"rgba(255,255,255,.34)":"rgba(160,240,255,.7)";x.lineWidth=i%3?3:4;
     x.beginPath();x.moveTo(px,y);x.quadraticCurveTo(px+w/2,y-8,px+w,y);x.stroke();}
   speck("rgba(220,255,255,.95)",520,3);speck("rgba(10,90,140,.5)",300,4);});
 T(3,1,()=>{x.fillStyle="#b01e12";x.fillRect(0,0,256,256);x.strokeStyle="#8f261c";x.lineWidth=4;
   for(let r=0;r<6;r++){x.beginPath();x.moveTo(0,r*43);x.lineTo(256,r*43);x.stroke();
   for(let k=0;k<6;k++){x.beginPath();x.arc(k*43+21,r*43+43,21,Math.PI,0);x.stroke();}
   x.strokeStyle="rgba(255,200,160,.5)";x.lineWidth=2;x.beginPath();x.moveTo(0,r*43+4);x.lineTo(256,r*43+4);x.stroke();}});
 T(0,2,()=>{x.fillStyle="#ffd23a";x.fillRect(0,0,256,256);x.fillStyle="#14181c";
   for(let i=0;i<8;i++){if(i%2)x.fillRect(i*32,0,32,34);if(!(i%2))x.fillRect(i*32,222,32,34);}
   /* v20: FINISH is MODELLED raised lettering on the gantry (58), not
      texture — banner tile is now plain harbour yellow + checker bands,
      with a brass rule where the raised letters stand. */
   x.fillStyle="#e0aa3e";x.fillRect(18,196,220,7);x.fillRect(18,52,220,7);});
 T(1,2,()=>{x.fillStyle="#ffffff";x.fillRect(0,0,256,256);x.strokeStyle="#c23a1e";x.lineWidth=16;
   x.strokeRect(10,10,236,236); /* v20: the 7 is raised geometry (51) */});
 T(2,2,()=>{x.fillStyle="#ffffff";x.fillRect(0,0,256,256);});
 T(3,2,()=>{x.fillStyle="#068f8f";x.fillRect(0,0,256,256);x.fillStyle="#fff8e7";
   for(let i=0;i<4;i++)x.fillRect(i*64,0,32,256);});
 T(0,3,()=>{x.fillStyle="#9fe2f2";x.fillRect(0,0,256,256);speck("#eafcff",420,6);speck("#6fcbe8",460,5);});
 T(1,3,()=>{x.fillStyle="#f0c25e";x.fillRect(0,0,256,256);speck("#e8c87e",600,3);speck("#fff3c4",300,3);});
 T(2,3,()=>{x.fillStyle="#0e8a44";x.fillRect(0,0,256,256);
   for(let i=0;i<260;i++){x.fillStyle=["#1ec45e","#0a6a34","#4ed47a","#7fe89a"][i%4];
     x.beginPath();x.arc(Math.random()*256,Math.random()*256,9+Math.random()*13,0,7);x.fill();}});
 T(3,3,()=>{x.fillStyle="#7a4a22";x.fillRect(0,0,256,256);x.strokeStyle="#55300f";x.lineWidth=4;
   for(let i=0;i<18;i++){const y=i*15;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+5,170,y-5,256,y);x.stroke();}});
 /* v27 smoothing (Akmal: tekstur kasar banget): soft-focus overlay of the
    atlas onto itself melts the hard 2-3px speckle into tonal variation —
    edges/lettering tiles keep contrast because the sharp original still
    carries 70% of the mix. No DOF involved, FINISH stays native-sharp. */
 x.setTransform(1,0,0,1,0,0);
 try{x.filter="blur(3px)";x.globalAlpha=0.30;x.drawImage(c,0,0);
     x.filter="none";x.globalAlpha=1;}catch(e){x.globalAlpha=1;}
 /* v27 PBR data atlas: one roughness/height/metalness tile per colour tile,
    authored to match each material (painted kart plain = glossy low-rough,
    grass/sand = near-1 rough, water = mirror-smooth, grooves = height lows
    the shader turns into bump normals). This is the proven cover for rough
    procedural texture: light response per material, not more speckle. */
 const pc=document.createElement("canvas");pc.width=pc.height=2048;
 const px2=pc.getContext("2d");px2.scale(2,2);
 const P=(i,j,rough,metal,fn)=>{px2.save();px2.translate(i*256,j*256);
   px2.beginPath();px2.rect(0,0,256,256);px2.clip();
   const col=h=>"rgb("+Math.round(rough*255)+","+h+","+Math.round(metal*255)+")";
   px2.fillStyle=col(140);px2.fillRect(0,0,256,256);
   for(let k=0;k<420;k++){px2.fillStyle=col(112+Math.random()*58|0);
     px2.fillRect(Math.random()*254,Math.random()*254,3,3);} /* micro height grain */
   if(fn)fn(col);px2.restore();};
 const groove=(col,step,horiz)=>{px2.strokeStyle=col(64);px2.lineWidth=5;
   for(let k=0;k<=256;k+=step){px2.beginPath();
     if(horiz){px2.moveTo(0,k);px2.lineTo(256,k);}else{px2.moveTo(k,0);px2.lineTo(k,256);}
     px2.stroke();}};
 P(0,0,0.72,0,col=>groove(col,64,true));                       /* plank */
 P(1,0,0.56,0,col=>{px2.fillStyle="rgb(96,150,0)";           /* road: polished tyre bands smoother */
   px2.fillRect(38,0,44,256);px2.fillRect(174,0,44,256);});
 P(2,0,0.32,0.10);                                             /* checker glossy */
 P(3,0,0.45,0.05);                                             /* stripe painted */
 P(0,1,0.95,0);                                                /* grass matte */
 P(1,1,0.80,0,col=>{groove(col,64,true);groove(col,85,false);}); /* stone joints */
 P(2,1,0.12,0,col=>{px2.strokeStyle=col(196);px2.lineWidth=4;  /* water mirror + crest height */
   for(let k=0;k<22;k++){const y=Math.random()*256,sx=Math.random()*200;
     px2.beginPath();px2.moveTo(sx,y);px2.quadraticCurveTo(sx+28,y-9,sx+56,y);px2.stroke();}});
 P(3,1,0.68,0,col=>groove(col,43,true));                       /* roof rows */
 P(0,2,0.38,0.08);                                             /* banner */
 P(1,2,0.35,0.10);                                             /* number plate */
 P(2,2,0.28,0.25);                                             /* plain = painted kart body, glossy */
 P(3,2,0.60,0);                                                /* awning cloth */
 P(0,3,0.25,0);                                                /* foam wet */
 P(1,3,0.92,0);                                                /* sand matte */
 P(2,3,0.90,0);                                                /* leaf matte */
 P(3,3,0.75,0,col=>{px2.strokeStyle=col(84);px2.lineWidth=3;   /* wood grain */
   for(let k=0;k<18;k++){const y=k*15;px2.beginPath();px2.moveTo(0,y);
     px2.bezierCurveTo(80,y+5,170,y-5,256,y);px2.stroke();}});
 const pt=gl.createTexture();pbrTex=pt;gl.bindTexture(gl.TEXTURE_2D,pt);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pc);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const aniso2=gl.getExtension("EXT_texture_filter_anisotropic");
 if(aniso2)gl.texParameteri(gl.TEXTURE_2D,aniso2.TEXTURE_MAX_ANISOTROPY_EXT,
   Math.min(8,gl.getParameter(aniso2.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const t=gl.createTexture();atlasTex=t;gl.bindTexture(gl.TEXTURE_2D,t);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 /* v26: anisotropic filtering (up to 8x) so deck/road textures at a
    grazing angle stay crisp instead of mip-blurred — Akmal blur fix */
 const aniso=gl.getExtension("EXT_texture_filter_anisotropic");
 if(aniso)gl.texParameteri(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,
   Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);})();
/* atlas row j from top; UV v flipped: tile origin (i/4, 1-(j+1)/4) */
const TILE={plank:[0,0.75],road:[0.25,0.75],checker:[0.5,0.75],stripe:[0.75,0.75],
 grass:[0,0.5],stone:[0.25,0.5],water:[0.5,0.5],roof:[0.75,0.5],
 banner:[0,0.25],num7:[0.25,0.25],plain:[0.625,0.375],awning:[0.75,0.25],
 foam:[0,0],sand:[0.25,0],leaf:[0.5,0],wood:[0.75,0]};
