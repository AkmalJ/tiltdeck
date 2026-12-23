/* 10-renderer-gl.js — Renderer: WebGL context + shaders — one motivated sun, v8 two-cascade 2048 shadow maps (near ±75 PCF + far ±260), wrap diffuse, two-lobe specular, sky rim, hemisphere/bounce fill, living-water ripple, v8 hex-bokeh highlight-aware DOF post, saturation grade held at v7 1.22. */
"use strict";
/* ===== WEBGL — bright volumetric deck, one motivated sun, hemisphere fill ===== */
const cv=document.getElementById("gl"),gl=cv.getContext("webgl",{antialias:true,alpha:true});
if(!gl){/* v19: never a silent blank deck — say what is missing, on screen */
  const d=document.createElement("div");
  d.style.cssText="position:absolute;top:280px;left:50%;transform:translateX(-50%);z-index:9;"+
   "background:rgba(3,50,58,.95);border:3px solid #e0aa3e;border-radius:14px;padding:22px 30px;"+
   "color:#ffd23a;font:900 24px Verdana;text-align:center;white-space:nowrap";
  d.textContent="⚓ TILTDECK needs WebGL — try a browser with hardware acceleration on";
  document.getElementById("stage").appendChild(d);
  throw new Error("WebGL unavailable");}
const depthExt=gl.getExtension("WEBGL_depth_texture");
const VS=`attribute vec3 p;attribute vec3 n;attribute vec2 uv;attribute vec3 c;
uniform mat4 mvp;uniform mat4 model;uniform mat4 lightVP;uniform mat4 lightVP2;
varying vec3 N;varying vec2 UV;varying vec3 C;varying float D;varying vec3 W;varying vec4 SP;varying vec4 SP2;
void main(){vec4 w=model*vec4(p,1.0);W=w.xyz;SP=lightVP*w;SP2=lightVP2*w;gl_Position=mvp*vec4(p,1.0);
N=mat3(model)*n;UV=uv;C=c;D=gl_Position.w;}`;
const FS=`precision mediump float;varying vec3 N;varying vec2 UV;varying vec3 C;varying float D;varying vec3 W;varying vec4 SP;varying vec4 SP2;
uniform sampler2D tex;uniform sampler2D shadowMap;uniform sampler2D shadowMap2;
uniform sampler2D pbrTex;uniform float usePbr;
uniform vec3 fog;uniform vec3 eye;uniform float time;
float pcf(sampler2D map,vec3 sc,float bias){
 float lit=0.0;float texel=1.0/2048.0;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
  float d=texture2D(map,sc.xy+vec2(float(x),float(y))*texel).r;
  lit+=step(sc.z-bias,d);}
 return mix(0.32,1.0,lit/9.0);}
float shadowFactor(){
 vec3 sc=SP.xyz/SP.w*0.5+0.5;
 vec3 sc2=SP2.xyz/SP2.w*0.5+0.5;
 float far=1.0;
 if(sc2.x>=0.0&&sc2.x<=1.0&&sc2.y>=0.0&&sc2.y<=1.0&&sc2.z<=1.0)
  far=pcf(shadowMap2,sc2,0.0028);          /* far cascade ±260: scenery casts */
 if(sc.x<0.0||sc.x>1.0||sc.y<0.0||sc.y>1.0||sc.z>1.0)return far;
 float near=pcf(shadowMap,sc,0.0012);      /* near cascade ±75: hero PCF quality */
 float edge=max(abs(sc.x-0.5),abs(sc.y-0.5))*2.0;
 return mix(near,far,smoothstep(0.86,1.0,edge));}
void main(){
vec3 n=normalize(N);vec3 L=normalize(vec3(-0.5,0.85,0.4));
vec3 V=normalize(eye-W);
/* v27 PBR: per-material roughness/metalness + height bump normal from the
   data atlas (20). Painted kart gloss, matte grass, polished road bands and
   mirror water now answer the one sun differently — the proven cover for
   rough procedural texture. Ledger chart face sets usePbr=0 (printed board). */
vec3 base=C*texture2D(tex,UV).rgb;
vec4 pbr=texture2D(pbrTex,UV);
float rough=mix(0.55,clamp(pbr.r,0.08,1.0),usePbr);
float metal=mix(0.0,pbr.b,usePbr);
if(usePbr>0.5){
 float e=1.6/2048.0;
 float hx=texture2D(pbrTex,UV+vec2(e,0.0)).g-texture2D(pbrTex,UV-vec2(e,0.0)).g;
 float hy=texture2D(pbrTex,UV+vec2(0.0,e)).g-texture2D(pbrTex,UV-vec2(0.0,e)).g;
 vec3 tang=abs(n.y)>0.92?normalize(cross(vec3(0.0,0.0,1.0),n))
                        :normalize(cross(vec3(0.0,1.0,0.0),n));
 vec3 bitan=cross(n,tang);
 n=normalize(n-(tang*clamp(hx,-0.35,0.35)+bitan*clamp(hy,-0.35,0.35))*0.85);}
if(W.y<-8.0&&n.y>0.82){ /* living water: moving normal ripple + sun sparkle field */
 n=normalize(n+vec3(sin(W.z*0.85+time*2.1)*0.09+sin((W.x+W.z)*0.33+time*1.2)*0.05,0.0,
 cos(W.x*0.78-time*1.7)*0.09));}
float ndl=dot(n,L);
float wrap=pow(clamp((ndl+0.52)/1.52,0.0,1.0),1.35);        /* v27 softer terminator = smoother forms */
float sh=shadowFactor();                                      /* real sun shadow, PCF soft */
float hemi=0.5+0.5*n.y;
vec3 amb=mix(vec3(0.20,0.38,0.42),vec3(0.50,0.74,0.78),hemi);
float fill=max(dot(n,normalize(vec3(0.35,0.45,-0.8))),0.0)*0.36; /* bounce fill, chase faces */
float bounce=max(dot(n,normalize(vec3(0.2,-0.6,0.3))),0.0)*0.14; /* sea bounce from below */
vec3 col=base*(1.0-metal*0.72)*(amb+vec3(1.22,1.04,0.80)*wrap*1.02*sh+vec3(0.85,0.95,1.0)*fill
 +vec3(0.45,0.85,0.85)*bounce);
/* v20 living-water sparkle: sun glints on the ripple field (sea only) */
if(W.y<-8.0&&n.y>0.82){float glint=pow(max(dot(reflect(-L,n),V),0.0),90.0);
 col+=vec3(1.0,0.92,0.70)*glint*0.85*sh;
 /* v26 raised water: moving foam crest bands + deep-to-shallow grade
    by wave height, so the surface reads as volume, not flat blue */
 float crest=smoothstep(0.72,0.97,sin(W.x*0.16+W.z*0.07+time*1.4)*0.5
   +sin(W.z*0.21-W.x*0.05-time*1.1)*0.5);
 col=mix(col,vec3(0.92,0.99,1.0),crest*0.35);
 col*=0.82+0.30*clamp((W.y+9.4)/1.6,0.0,1.0);}
vec3 H=normalize(L+V);float ndh=max(dot(n,H),0.0);
float ndv=max(dot(n,V),0.0);float ndlc=max(ndl,0.0);
/* v27 GGX microfacet specular: roughness from the PBR atlas shapes the sun
   highlight per material (tight gloss on kart paint/water, broad matte sheen
   on grass/sand) with Schlick fresnel — replaces the one-size Blinn glint
   that made every surface read equally rough. */
float alpha=rough*rough;float a2=alpha*alpha;
float dden=ndh*ndh*(a2-1.0)+1.0;
float Dg=a2/(3.14159*dden*dden);
float kk=alpha*0.5;
float Gg=(ndlc/(ndlc*(1.0-kk)+kk+0.001))*(ndv/(ndv*(1.0-kk)+kk+0.001));
vec3 F0=mix(vec3(0.04),base,metal);
vec3 Fg=F0+(1.0-F0)*pow(1.0-max(dot(H,V),0.0),5.0);
vec3 specCol=Dg*Gg*Fg/max(4.0*ndv*ndlc,0.02)*ndlc*sh*0.62;
float rim=pow(1.0-ndv,3.0)*(0.14+0.20*wrap);                  /* sky rim, eased (fresnel does the work) */
col+=vec3(1.0,0.88,0.60)*specCol+vec3(0.25,0.80,0.95)*rim;
col*=0.84+0.16*clamp(n.y*0.5+0.5,0.0,1.0);                    /* gentle form AO on undersides */
float lum=dot(col,vec3(0.299,0.587,0.114));
col=mix(vec3(lum),col,1.25);                                  /* v20 vivid +3pts, never kusam */
col=(col-0.5)*1.04+0.5;
/* v20 split-tone grade: teal harbour shadows, warm sun highlights —
   separates deck/town/sea planes without touching DOF (radius stays
   2.6px, Akmal blur complaint) or flattening the one motivated sun. */
col+=vec3(-0.015,0.020,0.030)*(1.0-smoothstep(0.0,0.55,lum));
col+=vec3(0.035,0.018,-0.020)*smoothstep(0.55,1.05,lum);
float f=smoothstep(150.0,430.0,D);gl_FragColor=vec4(mix(col,fog,f),1.0);}`;
function shader(t,s){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);return h;}
function program(vs,fs){const pr=gl.createProgram();gl.attachShader(pr,shader(gl.VERTEX_SHADER,vs));
 gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);return pr;}
const prog=program(VS,FS);gl.useProgram(prog);
gl.enable(gl.DEPTH_TEST);
/* ===== shadow depth program: position only, writes hardware depth ===== */
const shadowProg=program(
 `attribute vec3 p;uniform mat4 mvp;void main(){gl_Position=mvp*vec4(p,1.0);}`,
 `precision mediump float;void main(){gl_FragColor=vec4(1.0);}`);
/* ===== DOF post: v8 hex-bokeh — two hexagonal tap rings, highlight-weighted
   gather so bright sea sparkle / lamps bloom as shaped discs, not smear.
   Deadband keeps hero/rivals/gantry sharp; HUD is DOM, always sharp. ===== */
const postProg=program(
 `attribute vec2 p;varying vec2 UV;void main(){UV=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}`,
 `precision mediump float;varying vec2 UV;
  uniform sampler2D colTex;uniform sampler2D depTex;uniform vec2 px;uniform float focus;
  float lin(float d){float n=0.1;float f=700.0;return 2.0*n*f/(f+n-d*(f-n));}
  float hw(vec3 c){float l=dot(c,vec3(0.299,0.587,0.114));
   float h=max(l-0.60,0.0)*2.6;return 1.0+h*h*3.2;}   /* highlight bloom weight */
  void main(){
   float dist=lin(texture2D(depTex,UV).r);
   /* v14 (Akmal: kenapa blur): DOF cut hard — far deadband 2.15x -> 3.2x
      focus (hero/rivals/gantry/gate/atlas board all sharp), far ramp
      2.2 -> 3.5, near deadband 0.38 -> 0.62, near ramp 1.9 -> 3.0,
      radius 6.5px -> 2.6px, mix cap 0.92 -> 0.55. Only the far
      background (islets/horizon, >3.2x focus) keeps a slight softness. */
   /* v26 (Akmal: tekstur blur, FINISH ga kebaca + freeze): DOF OFF.
      Radius 2.6px -> 0, mix cap 0.55 -> 0, deadband effectively the
      whole scene; render() draws straight to canvas and skips this
      FBO post pass entirely, so the gantry lettering and every
      texture stay native-sharp and one full-screen pass is gone. */
   float coc=dist>focus?clamp((dist-focus*99.0)/(focus*3.5),0.0,1.0)
                       :clamp((focus-dist-focus*99.0)/(focus*3.0),0.0,1.0);
   float r=coc*0.0;
   vec4 c=texture2D(colTex,UV);
   if(r>0.35){
    vec3 acc=c.rgb*hw(c.rgb);float w=hw(c.rgb);
    for(int ring=0;ring<2;ring++){
     float rad=ring==0?0.52:1.0;
     float rot=ring==0?0.0:0.5236;                     /* outer ring rotated 30deg */
     for(int i=0;i<6;i++){
      float a=rot+float(i)*1.0472;
      vec2 off=vec2(cos(a),sin(a))*rad;                /* px already aspect-corrects */
      vec4 s=texture2D(colTex,UV+off*px*r);
      float sw=hw(s.rgb);acc+=s.rgb*sw;w+=sw;}}
    c.rgb=mix(c.rgb,acc/w,clamp(coc*0.0,0.0,0.0));}
   gl_FragColor=c;}`);
const quadBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
/* framebuffers: shadow depth 2048, scene colour+depth for DOF (fallback: direct) */
function makeTex(w,h,depth){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 if(depth)gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,null);
 else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 return t;}
let shadowFBO=null,shadowTex=null,shadowFBO2=null,shadowTex2=null,sceneFBO=null,sceneCol=null,sceneDep=null;
if(depthExt){
 shadowTex=makeTex(2048,2048,true);
 shadowFBO=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFBO);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowTex,0);
 shadowTex2=makeTex(1024,1024,true); /* v26: far cascade 2048->1024 (scenery shadow, soft anyway) */
 shadowFBO2=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFBO2);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowTex2,0);
 /* v26: no scene colour/depth FBO at all — DOF is off, scene renders
    straight to the canvas (sharp + one full-screen pass less). */
 sceneCol=null;sceneDep=null;sceneFBO=null;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
