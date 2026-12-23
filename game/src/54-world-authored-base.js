/* 54-world-authored-base.js — v17: AUTHORED BASE GEOGRAPHY per biome.
   This REPLACES the old parametric outer-islet ring (angle = i/count,
   radius = dist + (i%4)*spread, hill/pine counts from geo data): the
   base landform under the shoreworks/geography layers is now a typed
   composition per biome — every landmass below is an individually
   authored placement (type, bearing, radius, scale, yaw, height,
   pines) forming a named archipelago: a lighthouse chain on the dock,
   low brine shelves on the salt, converging headlands at the locks,
   house-isles at the lantern quay, far mirage shelves on the flats,
   a dense pot-yard archipelago, foghorn headlands, keel slipway
   isles, tall pelican pinnacles, anchorfall crater headlands, a close
   mooring maze of small isles, stormglass crystal spires. The builder
   only interprets the authored list; it generates no positions and
   uses no rng, so the sim and the sea foam sequence are unregressed.
   Built into the level sea mesh (43), never tilts. Uniqueness is
   measured live by ?biomes=1: piece count, centre footprint bbox,
   top height and a hash of the authored coordinates must differ for
   all 12 (uniqBase=12/12). */
"use strict";
/* piece = [type, bearing deg, radius, scale, yaw, height, pines] */
const BASEWORKS={
dock:{name:"lighthouse chain + house isles",pieces:[
 ["light",8,118,1.15,0.4,1.1,2],["isle",31,164,1.3,-0.3,1.0,4],
 ["house",57,126,1.0,0.9,0.9,2],["isle",84,188,1.45,0.2,1.15,5],
 ["head",109,132,1.1,-0.7,1.0,1],["house",134,172,1.2,1.4,0.95,3],
 ["isle",158,121,0.9,0.1,0.85,3],["light",183,196,1.25,-0.5,1.2,1],
 ["isle",207,142,1.35,0.8,1.05,4],["house",231,116,0.95,-1.1,0.9,2],
 ["head",254,178,1.2,0.3,1.1,0],["isle",278,134,1.1,1.9,0.95,4],
 ["house",301,190,1.4,-0.2,1.0,3],["isle",324,124,1.0,0.6,0.9,3],
 ["head",342,158,0.95,1.2,0.9,1],["isle",352,205,1.5,-0.9,1.2,5],
 ["house",47,205,1.35,0.5,1.0,2]]},
salt:{name:"low brine shelves + pale pans",pieces:[
 ["shelf",14,168,1.5,0.3,0.4,0],["shelf",49,214,1.7,-0.6,0.35,0],
 ["isle",83,152,1.1,0.9,0.5,1],["shelf",118,196,1.6,1.4,0.4,0],
 ["shelf",151,164,1.35,-0.2,0.45,0],["isle",186,222,1.5,0.5,0.55,1],
 ["shelf",219,158,1.45,1.1,0.38,0],["shelf",253,205,1.65,-1.0,0.42,0],
 ["isle",287,172,1.2,0.2,0.5,0],["shelf",318,228,1.8,0.7,0.36,0],
 ["shelf",341,162,1.3,-0.4,0.44,0],["isle",64,238,1.6,1.8,0.6,1],
 ["shelf",202,246,1.9,0.1,0.4,0],["shelf",296,196,1.5,-0.8,0.4,0]]},
lock:{name:"converging headlands + gate isles",pieces:[
 ["head",6,124,1.25,0.5,1.0,1],["head",28,152,1.1,-0.4,0.9,2],
 ["isle",54,118,0.95,0.9,0.85,3],["head",79,176,1.4,0.1,1.1,1],
 ["house",104,132,1.05,1.5,0.9,2],["head",128,160,1.2,-0.8,1.0,0],
 ["isle",153,122,1.0,0.3,0.9,3],["light",178,188,1.3,-0.2,1.15,1],
 ["head",203,138,1.15,0.7,0.95,1],["isle",228,168,1.25,1.9,1.0,4],
 ["head",252,126,1.0,-1.2,0.9,0],["house",277,182,1.35,0.4,0.95,2],
 ["isle",302,142,1.1,-0.6,0.9,3],["head",327,196,1.45,0.8,1.1,1],
 ["isle",349,158,1.15,1.3,0.95,3]]},
lantern:{name:"house isles + festival lights",pieces:[
 ["house",11,132,1.1,0.4,1.1,2],["light",38,176,1.25,-0.5,1.3,1],
 ["house",66,124,0.95,1.0,1.0,2],["isle",92,198,1.45,0.2,1.2,3],
 ["house",117,146,1.15,-0.8,1.05,2],["isle",143,182,1.3,1.6,1.15,4],
 ["house",169,128,1.0,0.1,1.0,1],["light",195,210,1.4,-0.3,1.35,0],
 ["house",220,152,1.2,0.9,1.1,2],["isle",246,188,1.35,-1.4,1.2,3],
 ["house",271,136,1.05,0.6,1.05,2],["isle",297,204,1.5,1.2,1.25,4],
 ["house",322,158,1.15,-0.7,1.1,1],["light",346,186,1.2,0.3,1.3,1],
 ["isle",81,228,1.6,0.8,1.3,3],["house",234,224,1.45,-0.1,1.15,2]]},
flats:{name:"far mirage shelves",pieces:[
 ["shelf",19,196,1.7,0.4,0.3,0],["shelf",58,238,1.9,-0.7,0.28,0],
 ["isle",97,182,1.25,1.1,0.4,0],["shelf",136,252,2.0,0.2,0.3,0],
 ["shelf",174,204,1.6,-1.3,0.34,0],["isle",213,244,1.7,0.8,0.45,0],
 ["shelf",251,190,1.55,1.7,0.32,0],["shelf",289,258,2.05,-0.4,0.3,0],
 ["isle",326,212,1.4,0.5,0.42,0],["shelf",349,236,1.8,1.2,0.3,0],
 ["shelf",76,272,2.1,-0.9,0.28,0],["isle",232,276,1.85,0.1,0.48,0],
 ["shelf",308,168,1.35,0.9,0.36,0]]},
crabpot:{name:"dense pot-yard archipelago",pieces:[
 ["isle",4,112,0.95,0.3,0.9,4],["house",24,148,1.1,-0.6,0.9,3],
 ["isle",43,118,1.0,0.9,0.95,5],["isle",63,166,1.25,0.1,1.0,4],
 ["house",84,124,0.9,1.5,0.85,2],["isle",104,154,1.15,-0.8,0.95,5],
 ["isle",124,116,0.95,0.4,0.9,4],["house",145,172,1.3,1.9,0.95,3],
 ["isle",165,128,1.05,-0.3,0.9,5],["isle",186,158,1.2,0.7,1.0,4],
 ["house",206,120,0.95,-1.2,0.85,2],["isle",227,176,1.35,0.2,1.0,5],
 ["isle",247,132,1.1,1.3,0.95,4],["house",268,162,1.2,-0.5,0.9,3],
 ["isle",288,118,0.9,0.8,0.85,4],["isle",309,184,1.4,-0.9,1.05,5],
 ["house",330,140,1.1,0.5,0.9,2],["isle",350,168,1.25,1.7,1.0,4]]},
foghorn:{name:"basalt headlands + horn lights",pieces:[
 ["head",9,116,1.2,0.4,1.6,1],["spire",34,152,1.1,-0.5,1.9,0],
 ["head",61,128,1.05,0.9,1.5,2],["light",88,184,1.3,0.1,1.7,0],
 ["head",114,138,1.15,-0.8,1.65,1],["spire",141,168,1.2,1.6,2.0,0],
 ["head",168,122,1.0,0.3,1.5,1],["isle",194,196,1.45,-0.2,1.6,3],
 ["head",220,146,1.25,0.8,1.7,0],["spire",247,178,1.15,-1.4,1.95,0],
 ["head",273,130,1.1,0.6,1.55,2],["light",299,204,1.4,1.2,1.75,0],
 ["head",325,156,1.2,-0.7,1.65,1],["spire",348,188,1.05,0.2,1.85,0]]},
keel:{name:"slipway isles + hull headlands",pieces:[
 ["head",13,128,1.15,0.5,1.2,2],["isle",39,168,1.3,-0.4,1.15,4],
 ["house",67,122,0.95,1.0,1.05,2],["head",94,192,1.45,0.2,1.3,1],
 ["isle",121,142,1.1,-0.9,1.1,3],["head",148,178,1.3,1.7,1.25,0],
 ["isle",175,126,1.0,0.1,1.05,4],["light",201,204,1.4,-0.3,1.35,1],
 ["head",228,152,1.2,0.9,1.2,1],["isle",255,186,1.35,-1.5,1.2,4],
 ["house",282,136,1.05,0.6,1.1,2],["head",309,198,1.5,1.3,1.3,0],
 ["isle",335,158,1.2,-0.6,1.15,3],["isle",356,214,1.55,0.8,1.3,5],
 ["house",82,222,1.5,-0.1,1.2,2]]},
pelican:{name:"tall pinnacle isles + nest shelves",pieces:[
 ["spire",7,122,1.1,0.3,1.9,1],["isle",33,158,1.25,-0.6,1.7,2],
 ["spire",59,130,1.0,0.9,2.1,0],["isle",86,186,1.45,0.1,1.8,3],
 ["shelf",112,142,1.2,-0.8,0.9,0],["spire",139,172,1.15,1.6,2.0,1],
 ["isle",165,126,1.05,0.2,1.65,2],["spire",192,198,1.35,-0.3,2.2,0],
 ["isle",218,150,1.2,0.8,1.75,3],["shelf",245,182,1.3,-1.4,0.95,0],
 ["spire",271,134,1.05,0.6,1.95,1],["isle",298,204,1.5,1.2,1.85,3],
 ["spire",324,162,1.2,-0.7,2.05,0],["isle",348,190,1.4,0.4,1.8,2],
 ["shelf",74,220,1.55,0.9,1.0,0],["spire",232,228,1.5,-0.1,2.3,0]]},
anchorfall:{name:"crater headlands + ember spires",pieces:[
 ["head",16,134,1.25,0.5,1.4,0],["spire",44,176,1.15,-0.5,1.7,0],
 ["head",73,126,1.05,1.0,1.3,1],["isle",101,198,1.5,0.2,1.45,1],
 ["head",129,148,1.2,-0.9,1.4,0],["spire",157,188,1.25,1.7,1.75,0],
 ["head",186,132,1.1,0.1,1.35,0],["isle",214,210,1.55,-0.3,1.5,2],
 ["head",242,158,1.3,0.9,1.45,0],["spire",270,194,1.2,-1.5,1.7,0],
 ["head",298,140,1.15,0.6,1.35,1],["isle",326,204,1.45,1.3,1.45,1],
 ["head",351,168,1.3,-0.6,1.4,0],["spire",88,232,1.5,0.8,1.85,0]]},
mooring:{name:"close mooring maze of small isles",pieces:[
 ["isle",3,104,0.8,0.3,0.65,5],["house",21,132,0.95,-0.6,0.7,3],
 ["isle",39,110,0.85,0.9,0.7,6],["isle",57,146,1.05,0.1,0.75,5],
 ["house",76,116,0.85,1.5,0.65,3],["isle",95,138,1.0,-0.8,0.7,6],
 ["isle",113,106,0.8,0.4,0.65,5],["house",132,152,1.1,1.9,0.75,4],
 ["isle",151,120,0.9,-0.3,0.7,6],["isle",170,144,1.05,0.7,0.75,5],
 ["house",188,112,0.85,-1.2,0.65,3],["isle",207,158,1.15,0.2,0.8,6],
 ["isle",226,124,0.95,1.3,0.7,5],["house",245,150,1.05,-0.5,0.75,4],
 ["isle",264,108,0.8,0.8,0.65,5],["isle",283,164,1.2,-0.9,0.8,6],
 ["house",302,128,0.95,0.5,0.7,3],["isle",321,154,1.1,1.7,0.75,5],
 ["isle",341,118,0.9,-0.2,0.7,6]]},
stormglass:{name:"crystal spire archipelago",pieces:[
 ["spire",10,126,1.15,0.4,2.2,0],["isle",37,168,1.3,-0.5,1.9,0],
 ["spire",64,134,1.05,0.9,2.4,0],["spire",91,196,1.45,0.1,2.6,0],
 ["isle",118,148,1.15,-0.8,1.95,0],["spire",146,182,1.3,1.6,2.5,0],
 ["isle",173,130,1.05,0.2,1.85,0],["spire",200,210,1.55,-0.3,2.7,0],
 ["isle",227,156,1.25,0.8,2.0,0],["spire",255,192,1.35,-1.4,2.55,0],
 ["isle",282,140,1.1,0.6,1.9,0],["spire",310,204,1.5,1.2,2.65,0],
 ["isle",337,164,1.3,-0.7,2.0,0],["spire",354,226,1.65,0.3,2.8,0],
 ["isle",79,234,1.6,0.9,2.1,0]]}};
const BASE_PINE_OFF=[[-5.5,-2.5],[4.8,3.1],[-2.2,5.4],[6.1,-3.4],
 [-6.4,2.8],[1.8,-6.0],[5.6,5.2],[-4.1,-5.8]];
function buildAuthoredBase(){
  const B=biome(),kind=B.prop,W=BASEWORKS[kind],G=B.geo;
  const seedBase=S.circuit*17+3;
  W.pieces.forEach((pc,idx)=>{
    const [type,deg,rad,s,yaw,h,pines]=pc;
    const a=deg*Math.PI/180,x=Math.cos(a)*rad,z=Math.sin(a)*rad;
    GEO.islets++;
    const base=(hill)=>{
      cyl(x,-7.6,z,19*s,2.4,0x9fe0f0,11,"foam");
      rockStrata(x,-8.4,z,14*s,4.6*(0.55+0.45*h),seedBase+idx);
      cyl(x,-4.9,z,12.5*s,1.6,B.isle[1],12,B.terrTile);
      cyl(x,-3.8,z,10*s,2.2,B.isle[2],11,B.terrTile);
      if(hill){puff(x,-1.4,z,6.2*s,3.6*h*s,6.2*s,B.isle[3],
          seedBase+idx+3,0.17,12,"leaf");
        puff(x+3*s,-2.6,z+2*s,4.2*s,1.7*h*s,4.2*s,0xb8f8c0,
          seedBase+idx+8,0.15,10,"leaf");}
      rockStrata(x-8.5*s,-8.2,z+5.5*s,3.4*s,5.4*h*s,seedBase+idx+13);};
    const plant=()=>{for(let t=0;t<pines;t++){GEO.pines++;
      const o=BASE_PINE_OFF[t%BASE_PINE_OFF.length];
      const ca=Math.cos(yaw),sa=Math.sin(yaw);
      pine(x+(o[0]*ca-o[1]*sa)*s,-4.3,z+(o[0]*sa+o[1]*ca)*s,
        (0.62+(t%3)*0.16)*s,seedBase+idx*4+t);}};
    if(type==="shelf"){
      cyl(x,-7.7,z,21*s,2.2,0x9fe0f0,12,"foam");
      cyl(x,-6.2,z,17*s,1.5,B.isle[1],12,B.terrTile);
      cyl(x,-5.3,z,12.5*s,1.1,B.isle[2],11,B.terrTile);
      cyl(x,-4.7,z,8*s,0.5,B.water,11,"water");
      ellip(x+6*s,-4.2,z-4*s,2.6*s,0.8*h*s,2.6*s,B.isle[3],10,"leaf");
      plant();
    }else if(type==="spire"){
      cyl(x,-7.6,z,15*s,2.4,0x9fe0f0,11,"foam");
      rockStrata(x,-8.4,z,9.5*s,13*h*s,seedBase+idx);
      cone(x,-8.4+12.4*h*s,z,3.4*s,6.5*h*s,B.accent,6,"stone");
      ellip(x,-8.4+19.4*h*s,z,0.9*s,1.2*s,0.9*s,0xffffff,9);
      plant();
    }else if(type==="head"){
      base(true);
      wedge(x,-8.4,z,26*s,11*h*s,15*s,B.isle[2],B.terrTile,yaw);
      rockStrata(x+7*s,-8.2,z-5*s,4.2*s,7*h*s,seedBase+idx+21);
      plant();
    }else{
      base(true);plant();
      if(type==="house"){
        box(x+6*s,-1.6,z+3*s,4.4*s,3.4*s,4.4*s,B.house[idx%5],"stone",yaw);
        roofAt(x+6*s,0.1,z+3*s,4.4*s,B.roof[idx%3],yaw,G.roof);
        box(x+6*s,-1.2,z+5.3*s,0.9*s,1.1*s,0.16,0xffe9a0,"plain",yaw);}
      if(type==="light"){
        cyl(x-7*s,-1.5,z-4*s,1.5*s,7*s,0xffffff,10,"stripe");
        cone(x-7*s,2.0,z-4*s,1.9*s,2.0*s,B.roof[0],10,"roof");
        ellip(x-7*s,1.55,z-4*s,0.75*s,0.7*s,0.75*s,0xffd23a,9);}
    }
  });
  /* measured uniqueness: authored-coordinate hash + footprint + top */
  const txt=JSON.stringify(W.pieces);let hash=0;
  for(let i=0;i<txt.length;i++)hash=(hash*31+txt.charCodeAt(i))>>>0;
  const xs=W.pieces.map(q=>Math.cos(q[1]*Math.PI/180)*q[2]);
  const zs=W.pieces.map(q=>Math.sin(q[1]*Math.PI/180)*q[2]);
  GEO.baseKind=kind;GEO.baseName=W.name;GEO.baseCount=W.pieces.length;
  GEO.baseHash=hash.toString(16);
  GEO.baseBox=Math.round(Math.max(...xs)-Math.min(...xs))+"x"+
    Math.round(Math.max(...zs)-Math.min(...zs))+"x"+
    Math.round(Math.max(...W.pieces.map(q=>q[3]*q[5]*10)));
}
