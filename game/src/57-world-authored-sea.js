/* 57-world-authored-sea.js — v18: AUTHORED SEA TRAFFIC per biome.
   Replaces the parametric sea loops in 43 (sailboats at a=i*1.71,
   buoys at a=i*1.83, rocks at a=i*1.31, docks at a=i*0.74, fishing
   boats at a=i*0.83, wakes/foam rings re-derived from the same
   formulas): every boat, buoy, rock and dock is now an individually
   authored placement — type, bearing, radius, heading yaw, scale,
   palette — forming a named traffic composition per biome (a regatta
   reach on the dock, a buoyed brine channel on the salt, a lock
   approach lane, a lantern-lit mooring field, a sparse mirage reach
   on the flats, a pot-yard buoy maze, a foghorn rock garden, a
   slipway launch lane, pelican fishing grounds, an ember rockfall
   shore, a close mooring maze, a crystal shard reach). Wakes trail
   each authored sailboat's heading; foam rings sit at each authored
   buoy/rock. The builder only interprets the authored list; it
   generates no positions and uses no rng. Built into the level sea
   mesh (43), never tilts. Foam patches, wave crests and the fogged
   horizon harbour remain parametric texture in 43 (stated honestly).
   Uniqueness measured live by ?biomes=1 (uniqSea=12/12). */
"use strict";
/* piece = [type, bearingDeg, radius, yawDeg, scale, palette] */
const SEAWORKS={
dock:{name:"regatta reach + buoyed channel",pieces:[
 ["sail",18,128,74,1.1,0],["sail",47,162,96,1.25,1],["sail",83,118,58,0.95,2],
 ["sail",121,176,112,1.3,0],["sail",158,134,82,1.05,1],["sail",196,188,126,1.2,2],
 ["sail",238,124,66,1.0,0],["sail",284,168,104,1.15,1],["sail",326,142,88,1.1,2],
 ["fish",34,108,40,1.0,0],["fish",104,146,118,1.1,1],["fish",176,112,72,0.95,2],
 ["fish",262,152,132,1.05,0],["fish",344,116,52,1.0,1],
 ["buoy",8,96,0,1.0,0],["buoy",38,112,0,0.9,1],["buoy",68,98,0,1.1,0],
 ["buoy",98,124,0,0.95,1],["buoy",132,102,0,1.0,0],["buoy",166,118,0,0.9,1],
 ["buoy",202,96,0,1.05,0],["buoy",236,126,0,0.95,1],["buoy",272,104,0,1.0,0],
 ["buoy",306,120,0,0.9,1],["buoy",338,100,0,1.1,0],
 ["rock",24,88,0,1.1,0],["rock",92,94,0,1.3,1],["rock",148,86,0,1.0,2],
 ["rock",214,96,0,1.25,0],["rock",278,90,0,1.15,1],["rock",332,98,0,1.0,2],
 ["dock",58,92,-58,1.0,0],["dock",188,92,-188,1.0,1],["dock",298,92,-298,1.0,2]]},
salt:{name:"buoyed brine channel + pale fleet",pieces:[
 ["sail",26,148,82,1.05,1],["sail",74,186,104,1.2,2],["sail",132,138,66,0.95,0],
 ["sail",188,196,118,1.25,1],["sail",246,144,76,1.0,2],["sail",308,178,98,1.15,0],
 ["fish",52,118,48,0.95,1],["fish",162,128,96,1.0,2],["fish",272,122,124,0.9,0],
 ["buoy",12,104,0,0.95,1],["buoy",44,126,0,0.9,0],["buoy",82,108,0,1.0,1],
 ["buoy",118,134,0,0.9,0],["buoy",156,112,0,0.95,1],["buoy",196,138,0,0.9,0],
 ["buoy",234,116,0,1.0,1],["buoy",276,142,0,0.9,0],["buoy",316,120,0,0.95,1],
 ["buoy",348,130,0,0.9,0],
 ["rock",36,92,0,0.9,0],["rock",142,96,0,1.0,1],["rock",252,90,0,0.95,2],
 ["dock",96,94,-96,1.0,1],["dock",226,94,-226,1.0,2]]},
lock:{name:"lock approach lane + gate buoys",pieces:[
 ["sail",14,122,68,1.05,1],["sail",56,158,92,1.2,0],["sail",104,116,54,0.95,2],
 ["sail",152,172,108,1.25,1],["sail",206,128,78,1.0,0],["sail",258,182,116,1.15,2],
 ["sail",312,136,86,1.1,1],
 ["fish",38,104,36,1.0,2],["fish",128,142,112,1.05,0],["fish",222,108,68,0.95,1],
 ["fish",330,148,128,1.0,2],
 ["buoy",4,94,0,1.05,0],["buoy",30,110,0,0.95,1],["buoy",62,96,0,1.1,0],
 ["buoy",92,120,0,0.95,1],["buoy",124,100,0,1.05,0],["buoy",158,116,0,0.95,1],
 ["buoy",194,94,0,1.1,0],["buoy",230,122,0,0.95,1],["buoy",266,102,0,1.05,0],
 ["buoy",302,118,0,0.95,1],["buoy",336,98,0,1.1,0],
 ["rock",20,86,0,1.2,0],["rock",86,92,0,1.35,1],["rock",172,88,0,1.1,2],
 ["rock",244,94,0,1.3,0],["rock",318,90,0,1.15,1],
 ["dock",72,90,-72,1.0,0],["dock",202,90,-202,1.0,1],["dock",288,90,-288,1.0,2]]},
lantern:{name:"lantern mooring field + night fleet",pieces:[
 ["sail",22,132,78,1.1,2],["sail",64,168,98,1.25,0],["sail",112,122,62,1.0,1],
 ["sail",164,184,114,1.3,2],["sail",218,138,84,1.05,0],["sail",272,176,106,1.2,1],
 ["sail",322,146,90,1.1,2],
 ["fish",44,112,44,1.0,0],["fish",142,150,116,1.1,1],["fish",238,116,74,0.95,2],
 ["fish",336,154,130,1.05,0],
 ["buoy",10,98,0,1.0,1],["buoy",42,116,0,0.95,0],["buoy",76,102,0,1.05,1],
 ["buoy",108,126,0,0.95,0],["buoy",144,106,0,1.0,1],["buoy",182,122,0,0.95,0],
 ["buoy",218,100,0,1.05,1],["buoy",254,128,0,0.95,0],["buoy",290,108,0,1.0,1],
 ["buoy",326,124,0,0.95,0],
 ["rock",30,90,0,1.05,0],["rock",124,94,0,1.2,1],["rock",228,88,0,1.1,2],
 ["rock",314,96,0,1.0,0],
 ["dock",84,92,-84,1.0,2],["dock",196,92,-196,1.0,0],["dock",304,92,-304,1.0,1]]},
flats:{name:"sparse mirage reach",pieces:[
 ["sail",38,172,88,1.15,2],["sail",118,204,108,1.3,0],["sail",204,164,72,1.05,1],
 ["sail",292,196,100,1.2,2],
 ["fish",76,136,58,0.95,1],["fish",246,142,118,1.0,0],
 ["buoy",18,118,0,0.9,0],["buoy",88,138,0,0.85,1],["buoy",164,124,0,0.9,0],
 ["buoy",238,146,0,0.85,1],["buoy",318,130,0,0.9,0],
 ["rock",54,100,0,0.85,0],["rock",196,104,0,0.9,1],["rock",336,98,0,0.8,2],
 ["dock",142,96,-142,1.0,0]]},
crabpot:{name:"pot-yard buoy maze + working fleet",pieces:[
 ["sail",16,124,70,1.05,0],["sail",58,156,94,1.2,1],["sail",102,118,56,0.95,2],
 ["sail",148,170,110,1.25,0],["sail",202,130,80,1.0,1],["sail",254,180,114,1.15,2],
 ["sail",308,138,88,1.1,0],
 ["fish",36,106,38,1.05,1],["fish",92,144,108,1.1,2],["fish",172,110,66,1.0,0],
 ["fish",232,150,126,1.05,1],["fish",328,114,50,1.0,2],
 ["buoy",6,94,0,1.0,0],["buoy",32,108,0,0.95,1],["buoy",60,96,0,1.05,0],
 ["buoy",88,118,0,0.95,1],["buoy",118,100,0,1.0,0],["buoy",150,114,0,0.95,1],
 ["buoy",184,96,0,1.05,0],["buoy",216,120,0,0.95,1],["buoy",250,102,0,1.0,0],
 ["buoy",284,116,0,0.95,1],["buoy",318,98,0,1.05,0],["buoy",346,112,0,0.95,1],
 ["rock",24,88,0,1.05,0],["rock",108,92,0,1.2,1],["rock",196,86,0,1.0,2],
 ["rock",286,94,0,1.15,0],
 ["dock",68,90,-68,1.0,1],["dock",212,90,-212,1.0,2]]},
foghorn:{name:"rock garden + horn channel",pieces:[
 ["sail",28,138,80,1.1,0],["sail",86,174,102,1.25,1],["sail",158,128,64,1.0,2],
 ["sail",228,186,116,1.2,0],["sail",304,144,92,1.1,1],
 ["fish",58,116,46,1.0,2],["fish",188,124,98,1.05,0],["fish",318,132,124,0.95,1],
 ["buoy",14,102,0,1.05,0],["buoy",52,120,0,0.95,1],["buoy",96,106,0,1.1,0],
 ["buoy",140,128,0,0.95,1],["buoy",186,110,0,1.05,0],["buoy",232,132,0,0.95,1],
 ["buoy",278,114,0,1.1,0],["buoy",324,126,0,0.95,1],
 ["rock",8,88,0,1.4,0],["rock",44,96,0,1.55,1],["rock",78,86,0,1.3,2],
 ["rock",122,98,0,1.5,0],["rock",168,90,0,1.35,1],["rock",212,100,0,1.6,2],
 ["rock",258,88,0,1.4,0],["rock",302,96,0,1.5,1],["rock",342,92,0,1.3,2],
 ["dock",104,92,-104,1.0,0]]},
keel:{name:"slipway launch lane + hull fleet",pieces:[
 ["sail",20,130,74,1.1,1],["sail",66,164,96,1.25,2],["sail",114,120,60,1.0,0],
 ["sail",166,180,112,1.3,1],["sail",220,134,82,1.05,2],["sail",274,174,104,1.2,0],
 ["sail",324,142,88,1.1,1],
 ["fish",42,110,42,1.0,2],["fish",136,148,114,1.1,0],["fish",240,112,72,0.95,1],
 ["fish",338,152,128,1.05,2],
 ["buoy",10,96,0,1.0,0],["buoy",40,114,0,0.95,1],["buoy",74,100,0,1.05,0],
 ["buoy",106,124,0,0.95,1],["buoy",142,104,0,1.0,0],["buoy",180,120,0,0.95,1],
 ["buoy",216,98,0,1.05,0],["buoy",252,126,0,0.95,1],["buoy",288,106,0,1.0,0],
 ["buoy",324,122,0,0.95,1],
 ["rock",28,90,0,1.15,0],["rock",128,94,0,1.3,1],["rock",232,88,0,1.2,2],
 ["rock",316,96,0,1.1,0],
 ["dock",82,92,-82,1.0,1],["dock",198,92,-198,1.0,2],["dock",306,92,-306,1.0,0]]},
pelican:{name:"fishing grounds + perch channel",pieces:[
 ["sail",24,134,76,1.1,2],["sail",72,170,100,1.25,0],["sail",124,124,62,1.0,1],
 ["sail",178,186,116,1.3,2],["sail",234,140,86,1.05,0],["sail",290,178,106,1.2,1],
 ["sail",334,148,92,1.1,2],
 ["fish",40,108,40,1.05,0],["fish",98,146,110,1.1,1],["fish",162,112,68,1.0,2],
 ["fish",224,152,124,1.05,0],["fish",312,116,52,1.0,1],
 ["buoy",12,98,0,1.0,1],["buoy",46,116,0,0.95,0],["buoy",82,102,0,1.05,1],
 ["buoy",116,126,0,0.95,0],["buoy",152,106,0,1.0,1],["buoy",190,122,0,0.95,0],
 ["buoy",226,100,0,1.05,1],["buoy",262,128,0,0.95,0],["buoy",298,108,0,1.0,1],
 ["buoy",332,124,0,0.95,0],
 ["rock",32,90,0,1.25,0],["rock",138,94,0,1.4,1],["rock",246,88,0,1.3,2],
 ["rock",322,96,0,1.2,0],
 ["dock",88,92,-88,1.0,2],["dock",206,92,-206,1.0,0]]},
anchorfall:{name:"ember rockfall shore + drop lane",pieces:[
 ["sail",26,136,78,1.1,0],["sail",80,172,100,1.25,2],["sail",142,126,64,1.0,1],
 ["sail",208,184,114,1.3,0],["sail",276,142,88,1.1,2],["sail",330,168,104,1.15,1],
 ["fish",52,114,46,1.0,1],["fish",172,122,96,1.05,2],["fish",298,128,122,0.95,0],
 ["buoy",16,100,0,1.05,0],["buoy",56,118,0,0.95,1],["buoy",100,104,0,1.1,0],
 ["buoy",146,126,0,0.95,1],["buoy",194,108,0,1.05,0],["buoy",242,130,0,0.95,1],
 ["buoy",288,112,0,1.1,0],["buoy",332,124,0,0.95,1],
 ["rock",6,90,0,1.35,0],["rock",48,98,0,1.5,1],["rock",92,88,0,1.25,2],
 ["rock",136,100,0,1.45,0],["rock",184,92,0,1.3,1],["rock",230,102,0,1.55,2],
 ["rock",274,90,0,1.4,0],["rock",316,98,0,1.3,1],
 ["dock",112,92,-112,1.0,0]]},
mooring:{name:"close mooring maze + houseboat fleet",pieces:[
 ["sail",14,118,66,1.0,1],["sail",52,150,90,1.15,2],["sail",96,112,52,0.95,0],
 ["sail",142,164,106,1.2,1],["sail",192,124,76,1.0,2],["sail",244,172,112,1.15,0],
 ["sail",298,132,84,1.05,1],["sail",340,158,98,1.1,2],
 ["fish",34,102,34,0.95,2],["fish",118,138,106,1.05,0],["fish",214,106,64,0.95,1],
 ["fish",318,144,124,1.0,2],
 ["buoy",4,92,0,0.95,0],["buoy",28,106,0,0.9,1],["buoy",54,94,0,1.0,0],
 ["buoy",80,114,0,0.9,1],["buoy",108,98,0,0.95,0],["buoy",136,110,0,0.9,1],
 ["buoy",166,94,0,1.0,0],["buoy",196,116,0,0.9,1],["buoy",226,100,0,0.95,0],
 ["buoy",256,112,0,0.9,1],["buoy",286,96,0,1.0,0],["buoy",316,110,0,0.9,1],
 ["buoy",344,100,0,0.95,0],
 ["rock",20,86,0,0.95,0],["rock",128,90,0,1.05,1],["rock",238,84,0,0.9,2],
 ["rock",328,92,0,1.0,0],
 ["dock",64,90,-64,1.0,1],["dock",184,90,-184,1.0,2],["dock",292,90,-292,1.0,0]]},
stormglass:{name:"crystal shard reach + spire channel",pieces:[
 ["sail",22,134,76,1.1,1],["sail",70,170,100,1.25,2],["sail",122,124,62,1.0,0],
 ["sail",176,186,116,1.3,1],["sail",232,140,86,1.05,2],["sail",288,178,106,1.2,0],
 ["sail",332,148,92,1.1,1],
 ["fish",44,112,44,1.0,0],["fish",152,120,94,1.05,1],["fish",268,126,120,0.95,2],
 ["buoy",12,98,0,1.0,1],["buoy",48,116,0,0.95,0],["buoy",84,102,0,1.05,1],
 ["buoy",120,126,0,0.95,0],["buoy",156,106,0,1.0,1],["buoy",194,122,0,0.95,0],
 ["buoy",230,100,0,1.05,1],["buoy",266,128,0,0.95,0],["buoy",302,108,0,1.0,1],
 ["buoy",336,124,0,0.95,0],
 ["rock",30,90,0,1.45,0],["rock",104,96,0,1.6,1],["rock",188,88,0,1.4,2],
 ["rock",262,98,0,1.55,0],["rock",326,92,0,1.35,1],
 ["dock",92,92,-92,1.0,1]]}};
function buildAuthoredSea(){
  const B=biome(),W=SEAWORKS[B.prop];
  const counts={};
  W.pieces.forEach((pc,idx)=>{
    const [type,deg,rad,yawDeg,sc,pal]=pc;
    counts[type]=(counts[type]||0)+1;
    const a=deg*Math.PI/180,x=Math.cos(a)*rad,z=Math.sin(a)*rad;
    const ry=yawDeg*Math.PI/180,c=Math.cos(ry),s=Math.sin(ry);
    if(type==="sail"){
      sculpt(x,-7.75,z,1.65*sc,0.85*sc,4.3*sc,[0xe63a2e,0x0f8a8a,0xffc400][pal%3],"plain",12,0.7,ry);
      box(x,-6.85,z,1.7*sc,0.75,2.2*sc,0xfff3c4,"plank",ry);
      box(x,-4.6,z,0.28,7.2*sc,0.28,0x7a4a22,"wood");
      tri([x,-1.4,z],[x,-7.6,z],[x+s*4.6*sc,-7.6,z+c*4.6*sc],[c,0,-s],0xfff3c4);
      tri([x,-1.8,z],[x-s*3.4*sc,-7.6,z-c*3.4*sc],[x,-7.6,z],[c,0,-s],0xffab7a);
      tri([x-s*4*sc,-8.45,z-c*4*sc],[x+s*3.4*sc-c*13*sc,-8.45,z+c*3.4*sc+s*13*sc],
          [x-s*3.4*sc-c*13*sc,-8.45,z-c*3.4*sc+s*13*sc],[0,1,0],0x9fe0f0,"foam");}
    else if(type==="fish"){
      sculpt(x,-7.9,z,1.5*sc,0.8*sc,3.6*sc,[0x2e7de6,0xff8c1a,0x1fae62][pal%3],"plain",12,0.7,ry);
      box(x,-6.9,z,1.6*sc,1.15,1.7*sc,0xfff3c4,"stone",ry);
      box(x,-6.15,z,1.9*sc,0.18,2.0*sc,0xc23a2e,"roof",ry);
      tube([x,-6.4,z],[x,-3.2,z],0.09,0.07,0x7a4a22,7,"wood");
      ellip(x,-3.05,z,0.24,0.3,0.24,0xffd23a,8);
      for(let k=0;k<4;k++)ellip(x+c*1.1*sc,-7.15+k*0.02,z-s*1.1*sc+(k-1.5)*0.55,
        0.3,0.24,0.3,0xd99a55,7,"plank");}
    else if(type==="buoy"){
      cone(x,-8.6,z,1.5*sc,2.8*sc,pal%2?0xffd23a:0xff5a3a,8);
      blob(x,-5.4,z,0.55*sc,0xffffff);
      cyl(x,-8.5,z,2.3*sc,0.22,0x9fe0f0,11,"foam");}
    else if(type==="rock"){
      rockStrata(x,-8.9,z,2.6*sc,3.0*sc,idx+40);
      cyl(x,-8.5,z,3.6*sc,0.2,0x9fe0f0,10,"foam");}
    else{ /* dock + moored boat, yaw authored facing the harbour */
      box(x,-7.6,z,3.2,0.35,13,0xd99a55,"plank",ry);
      for(const t of[-5,0,5])cyl(x+s*t,-8.4,z+c*t,0.22,2.2,0x6a3d18,7,"wood");
      wedge(x+c*4.2,-8.3,z-s*4.2,2.6,1.4,6.5,
        [0xe63a2e,0x0fb5b5,0xffc400][pal%3],"plain",ry+0.2);}});
  const txt=JSON.stringify(W.pieces);let hash=0;
  for(let i=0;i<txt.length;i++)hash=(hash*31+txt.charCodeAt(i))>>>0;
  const xs=W.pieces.map(q=>Math.cos(q[1]*Math.PI/180)*q[2]);
  const zs=W.pieces.map(q=>Math.sin(q[1]*Math.PI/180)*q[2]);
  GEO.seaKind=B.prop;GEO.seaName=W.name;GEO.seaCount=W.pieces.length;
  GEO.seaHash=hash.toString(16);
  GEO.seaBox=Math.round(Math.max(...xs)-Math.min(...xs))+"x"+
    Math.round(Math.max(...zs)-Math.min(...zs))+"x"+
    ["sail","fish","buoy","rock","dock"].map(k=>k[0]+(counts[k]||0)).join("");
}
