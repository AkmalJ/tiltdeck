/* 55-world-authored-town.js — v18: AUTHORED TOWN per biome.
   Replaces the parametric town scatter/ring/grid/arc loops in 41
   (angle/radius/grid from rng + geo mode): the inner-island town is now
   a named street composition per biome. Each street is authored whole —
   name, centre bearing, radius fraction of the island, direction yaw,
   building spacing, bend — and every building on it is authored in the
   sequence string: h house, H tall house, w wide house, s shop,
   t tree, T big tree, . authored gap (plaza/lane). The offset string
   gives each building its own authored lateral offset from the street
   line (digit 0..4, centre 2), so no two frontages line up by formula.
   The builder only interprets the authored streets; it generates no
   positions and uses no rng. Roof kind / house height scale / palettes
   still come from BIOMES geo (01), so a spired night quay and a flat
   salt village keep their identity on authored streets.
   Vista rule (all biomes, Akmal simplify order): NO street is authored
   in the south-east sector the ledger camera looks across (bearing
   ~-10..85 deg) — South Gardens sit south-west (125 deg), the east
   lane moved north-east behind the board (322 deg) — so no town roof
   clips the ledger board's bottom cells or footer band in shot 3 and
   the board reads as one clean object with sea/sky around it.
   Uniqueness measured live by ?biomes=1 (uniqTown=12/12): placed
   house/tree counts, centre footprint bbox and a hash of the authored
   street data must differ for all 12. */
"use strict";
/* street = [name, bearingDeg, radiusFrac, yawDeg, spacing, bend, seq, offsets] */
const TOWNWORKS={
dock:{name:"gullwing rows + clear board vista",streets:[
 ["Gullwing Row",205,0.58,118,4.6,1,"hHthhsHth", "212322132"],
 ["Anchor Lane",252,0.52,168,4.5,-1,"HhthHshth","321232213"],
 ["West Quay",172,0.70,82,4.7,2,"whthswthw","212321232"],
 ["North Terrace",302,0.64,32,4.6,1,"hHthHhthH","232123212"],
 ["Lighthouse Steps",332,0.42,62,4.4,-2,"thHthHht","21233212"],
 ["Harbour Back Row",228,0.72,140,4.7,1,"hwhthHwh","32123212"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"],
 ["North-East Lane",322,0.62,52,4.6,-1,"wthwsthw","23212321"]]},
salt:{name:"brine rows + pan gardens",streets:[
 ["Brine Row",210,0.56,122,5.0,1,"wwtwwsww","21232212"],
 ["Pan Terrace",285,0.62,18,5.0,-1,"wtwwtwws","32123213"],
 ["West Salt Lane",165,0.70,78,5.1,2,"twwtwtww","21232123"],
 ["South Gardens",125,0.66,35,4.9,1,"twt.twt","2123212"]]},
lock:{name:"lockside grid streets + gate row",streets:[
 ["Gate Row",198,0.54,110,4.5,0,"hHhhHhshH","212322132"],
 ["Canal Street",240,0.60,152,4.5,0,"HhhthHhhH","321232213"],
 ["West Lock Lane",168,0.70,80,4.6,1,"whhwhhwh","21232123"],
 ["North Basin Row",298,0.66,28,4.5,0,"hHhshHhhH","232123212"],
 ["Keeper Steps",330,0.44,60,4.3,-1,"thHhhHht","21233212"],
 ["South Towpath",125,0.66,35,4.9,1,"twtwstw","2123212"],
 ["North-East Sluice",322,0.62,52,4.6,0,"whwhshwh","23212321"],
 ["Backwater Row",222,0.72,134,4.7,1,"hwhhhwhh","32123212"]]},
lantern:{name:"spire rows + festival lanes",streets:[
 ["Festival Row",202,0.56,114,4.4,1,"HHthHHshH","212322132"],
 ["Quay Spires",246,0.60,158,4.4,-1,"HhHHthHHH","321232213"],
 ["West Lantern Lane",170,0.70,82,4.5,2,"hHhhHhhH","21232123"],
 ["North Glow Terrace",300,0.64,30,4.4,1,"HHshHHthH","232123212"],
 ["Lighthouse Steps",334,0.44,64,4.2,-2,"tHHthHHt","21233212"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"],
 ["North-East Festival",322,0.62,52,4.5,-1,"hthHsthh","23212321"],
 ["Back Quay Row",226,0.72,138,4.6,1,"HhhHhhHh","32123212"],
 ["Inner Glow Row",272,0.40,182,4.3,1,"hHHthHHh","21233212"]]},
flats:{name:"low playa rows + mirage gardens",streets:[
 ["Playa Row",215,0.58,126,5.2,1,"wwtwwsw","2123221"],
 ["Mirage Terrace",292,0.64,22,5.2,-1,"wtwwtww","3212321"],
 ["South Gardens",125,0.66,35,5.0,1,"twt.twt","2123212"],
 ["West Dune Lane",168,0.70,80,5.3,2,"twwtw","21232"]]},
crabpot:{name:"pot-yard rows + claw lanes",streets:[
 ["Pot Row",200,0.56,112,4.4,1,"hhthhshh","21232213"],
 ["Claw Lane",244,0.60,156,4.4,-1,"hthhhthh","32123221"],
 ["West Yard Lane",170,0.70,82,4.5,2,"whhwhhwh","21232123"],
 ["North Pots Terrace",300,0.64,30,4.4,1,"hhshhthh","23212321"],
 ["Keeper Steps",332,0.44,62,4.2,-2,"thhthhht","21233212"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"],
 ["North-East Pot Lane",322,0.62,52,4.5,-1,"hthwsthh","23212321"],
 ["Back Yard Row",224,0.72,136,4.6,1,"hhwhhhwh","32123212"],
 ["Inner Yard Row",270,0.40,180,4.3,1,"hhthhhth","21233212"]]},
foghorn:{name:"horn rows + basalt lanes",streets:[
 ["Horn Row",208,0.58,120,4.7,1,"hHthhshH","21232213"],
 ["Basalt Lane",258,0.60,170,4.7,-1,"HhthHhth","32123221"],
 ["West Fog Lane",168,0.70,80,4.8,2,"whhwhhwh","21232123"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"]]},
keel:{name:"slipway rows + hull lanes",streets:[
 ["Slipway Row",202,0.56,114,4.6,1,"hHthhshH","21232213"],
 ["Hull Lane",248,0.60,160,4.6,-1,"HhhthHhh","32123221"],
 ["West Keel Lane",170,0.70,82,4.7,2,"whhwhhwh","21232123"],
 ["North Rib Terrace",300,0.64,30,4.6,1,"hHshhthH","23212321"],
 ["Keeper Steps",332,0.44,62,4.4,-2,"thHthHht","21233212"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"],
 ["North-East Hull Lane",322,0.62,52,4.6,-1,"hthwsthh","23212321"]]},
pelican:{name:"perch rows + nest lanes",streets:[
 ["Perch Row",206,0.58,118,4.6,1,"hthhshth","21232213"],
 ["Nest Lane",254,0.60,166,4.6,-1,"hhthhthh","32123221"],
 ["West Cliff Lane",168,0.70,80,4.7,2,"whhwhhwh","21232123"],
 ["North Perch Terrace",302,0.64,32,4.6,1,"hhshhthh","23212321"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"]]},
anchorfall:{name:"ember rows + crater lanes",streets:[
 ["Ember Row",204,0.56,116,4.5,1,"HHthHshH","21232213"],
 ["Crater Lane",250,0.60,162,4.5,-1,"HhHHthHH","32123221"],
 ["West Ash Lane",170,0.70,82,4.6,2,"hHhhHhhH","21232123"],
 ["North Ember Terrace",300,0.64,30,4.5,1,"HHshHthH","23212321"],
 ["Keeper Steps",332,0.44,62,4.3,-2,"tHHthHHt","21233212"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"],
 ["North-East Ember",322,0.62,52,4.6,-1,"HthHstHH","23212321"]]},
mooring:{name:"mooring rows + houseboat lanes",streets:[
 ["Mooring Row",198,0.54,110,4.3,1,"hhthhshhh","212322132"],
 ["Houseboat Lane",238,0.58,150,4.3,-1,"hhthhhthh","321232213"],
 ["West Mooring Lane",168,0.68,80,4.4,2,"whhwhhwhh","212321232"],
 ["North Buoy Terrace",298,0.62,28,4.3,1,"hhshhthhh","232123212"],
 ["Keeper Steps",330,0.42,60,4.1,-2,"thhthhhht","212332121"],
 ["South Gardens",125,0.64,35,4.8,1,"twtstwt","2123212"],
 ["North-East Mooring",322,0.60,52,4.4,-1,"hthwsthhh","232123212"],
 ["Backwater Row",220,0.70,132,4.5,1,"hhwhhhwhh","321232121"],
 ["Inner Mooring Row",268,0.38,178,4.1,1,"hhthhhthh","212332121"],
 ["Far Buoy Row",186,0.74,98,4.6,2,"whwhhwhwh","212321232"]]},
stormglass:{name:"crystal spire rows + shard lanes",streets:[
 ["Spire Row",204,0.56,116,4.5,1,"HHtHHshH","21232213"],
 ["Shard Lane",250,0.60,162,4.5,-1,"HHHtHHtH","32123221"],
 ["West Crystal Lane",170,0.70,82,4.6,2,"HHhHHhHH","21232123"],
 ["North Spire Terrace",300,0.64,30,4.5,1,"HHsHHtHH","23212321"],
 ["South Gardens",125,0.66,35,4.9,1,"twtstwt","2123212"]]}};
/* deterministic fruit offsets for authored trees (no rng) */
const TOWN_FRUIT=[[-1.2,3.4,0.6],[1.1,2.9,-0.8],[0.4,4.0,1.0],[-0.7,2.7,-1.2],
 [1.4,3.6,0.3],[-1.5,3.1,-0.4],[0.9,3.2,1.3],[-0.3,3.8,-1.4],[0.1,2.6,0.9]];
function buildAuthoredTown(){
  const B=biome(),G=B.geo,W=TOWNWORKS[B.prop];
  const R0=G.isleR[0];let idx=0,placed=0,skipped=0;
  const xs=[],zs=[];
  const house=(x,y,z,kind,ry)=>{
    GEO.houses++;placed++;
    const dims={h:[4.4,4.6],H:[4.0,7.4],w:[5.7,3.7],s:[5.1,4.1]}[kind];
    const w=dims[0]*(0.85+0.15*G.houseH),h=dims[1]*G.houseH;
    box(x,y+h/2,z,w,h,w,B.house[idx%5],"stone",ry);
    roofAt(x,y+h,z,w,B.roof[idx%3],ry,G.roof);
    const fx=Math.sin(ry),fz=Math.cos(ry),lx=Math.cos(ry),lz=-Math.sin(ry);
    for(let wy=0;wy<2;wy++)for(let wx=-1;wx<=1;wx++)
      box(x+fx*(w/2+0.07)+lx*wx*w*0.3,y+h*(0.42+wy*0.3),z+fz*(w/2+0.07)+lz*wx*w*0.3,
        0.62,0.8,0.14,(wx+wy+idx)%3?0xffe9a0:0x8fe3ff,"plain",ry);
    box(x+fx*(w/2+0.07),y+0.85,z+fz*(w/2+0.07),0.85,1.7,0.14,0x7a4a22,"wood",ry);
    box(x+fx*(w/2+0.32),y+h*0.3,z+fz*(w/2+0.32),w*(kind==="s"?1.05:0.85),0.16,
      kind==="s"?1.5:0.95,0xffffff,"awning",ry);
    if(kind==="s")box(x+fx*(w/2+0.2),y+h*0.62,z+fz*(w/2+0.2),w*0.8,0.7,0.16,
      B.accent,"stripe",ry);                       /* shop sign board */
    box(x-lx*w*0.28,y+h+1.5,z-lz*w*0.28,0.6,1.7,0.6,0xc23a2e,"stone",ry);
    ellip(x-lx*w*0.28,y+h+2.65,z-lz*w*0.28,0.42,0.5,0.42,0xffffff,8);
    if(G.roof==="pyramid"||G.roof==="gable"||G.roof==="dome"){
      box(x+fx*w*0.22,y+h+0.85,z+fz*w*0.22,0.9,1.0,0.9,0xffe08a,"stone",ry);
      cone(x+fx*w*0.22,y+h+1.35,z+fz*w*0.22,0.75,0.8,B.roof[idx%3],4,"roof");}};
  const tree=(x,y,z,big)=>{
    GEO.trees++;placed++;const sc=big?1.35:1;
    box(x,y+1.0*sc,z,0.55,2.0*sc,0.55,0x7a4a22,"wood");
    ellip(x,y+3.2*sc,z,2.2*sc,1.55*sc,1.9*sc,0xffffff,11,"leaf");
    ellip(x+1.2*sc,y+2.5*sc,z+0.6*sc,1.15*sc,0.95*sc,1.15*sc,0xa8f0b0,10,"leaf");
    ellip(x-1.1*sc,y+2.7*sc,z-0.5*sc,1.0*sc,0.85*sc,1.0*sc,0x6fe89a,10,"leaf");
    ellip(x,y+4.15*sc,z,1.05*sc,0.8*sc,1.05*sc,0xb8f8c0,10,"leaf");
    TOWN_FRUIT.forEach((f,k)=>ellip(x+f[0]*sc,y+f[1]*sc,z+f[2]*sc,0.17,0.17,0.17,
      [0xff8c1a,0xff5a7a,0xffd23a][(k+idx)%3],7));};
  W.streets.forEach(st=>{
    const [name,deg,radFrac,yawDeg,spacing,bend,seq,offs]=st;
    const a=deg*Math.PI/180,r=radFrac*R0;
    const cx=Math.cos(a)*r*1.12,cz=Math.sin(a)*r;
    const yaw=yawDeg*Math.PI/180,dx=Math.cos(yaw),dz=Math.sin(yaw);
    for(let i=0;i<seq.length;i++){
      const kind=seq[i];idx++;
      if(kind===".")continue;                    /* authored gap/plaza */
      const t=(i-(seq.length-1)/2)*spacing;
      const lat=((+offs[i]||2)-2)*0.6+bend*t*t*0.012;
      const x=cx+dx*t-dz*lat,z=cz+dz*t+dx*lat;
      if(Math.hypot(x/1.12,z)>R0*0.99){skipped++;continue;}
      const y=isleYAt(Math.hypot(x/1.12,z));
      xs.push(x);zs.push(z);
      if(kind==="t"||kind==="T")tree(x,y,z,kind==="T");
      else{const side=lat>=0?1:-1;               /* frontage faces the street */
        house(x,y,z,kind,Math.atan2(-dz*side,dx*side));}}});
  const txt=JSON.stringify(W.streets);let hash=0;
  for(let i=0;i<txt.length;i++)hash=(hash*31+txt.charCodeAt(i))>>>0;
  GEO.townKind=B.prop;GEO.townName=W.name;GEO.townCount=placed;
  GEO.townSkipped=skipped;GEO.townHash=hash.toString(16);
  GEO.townBox=Math.round(Math.max(...xs)-Math.min(...xs))+"x"+
    Math.round(Math.max(...zs)-Math.min(...zs))+"x"+W.streets.length;
}
