/* 47-world-biome-water.js — v12 water geography: each circuit gets its own
   water feature kind + count from BIOMES geo (01), built into the tilting
   deck mesh so it belongs to the world, not the level sea:
   docks (harbour, the v11 sea docks — counted, no new geometry),
   pans (shallow salt pans on the terraces), canal (water channels along
   both terraces with bridges), pools (round terrace pools), falls
   (waterfalls off the deck edge into foam pools), geysers (spray columns
   on the stormglass terraces). GEO.water counts what was built. */
"use strict";
function buildBiomeWater(N,W){
  const B=biome(),G=B.geo,kind=G.water,n=G.waterN;
  if(kind==="docks"){GEO.water=n;return;}        /* v11 sea docks in 43 */
  if(kind==="canal"){
    for(const side of[-1,1])                     /* channel along tier 2 */
      ribbon(side*(W+3.1),side*(W+4.5),deckY(3.8)+0.07,B.water,"water",2.4);
    GEO.water+=2;
    for(let i=0;i<n-2;i++){const s=(i+0.5)/(n-2)*trackLen,side=i%2?1:-1;
      const p=trackAt(s,side*(W+3.8));           /* lock bridge over canal */
      box(p.x,deckY(3.8)+0.42,p.z,2.2,0.35,3.4,0xd99a55,"plank",p.heading);
      box(p.x,deckY(3.8)+0.95,p.z,2.2,0.16,0.3,B.accent,"plain",p.heading);
      GEO.water++;}
    return;}
  for(let i=0;i<n;i++){
    const s=(i+0.5)/n*trackLen,side=i%2?1:-1;
    if(kind==="pans"){                           /* shallow evaporation pans */
      const off=i%4<2?4.4:7.2,p=trackAt(s,side*(W+off)),y=deckY(off);
      box(p.x,y+0.1,p.z,3.6,0.2,2.9,0xffffff,"sand",p.heading);
      box(p.x,y+0.24,p.z,3.15,0.14,2.45,B.water,"water",p.heading);}
    else if(kind==="pools"){                     /* round terrace pools */
      const off=6.6,p=trackAt(s,side*(W+off)),y=deckY(off);
      cyl(p.x,y+0.16,p.z,1.7,0.32,0xffffff,13,"stone");
      cyl(p.x,y+0.34,p.z,1.45,0.14,B.water,13,"water");
      ellip(p.x,y+0.55,p.z,0.3,0.42,0.3,B.accent,8);}
    else if(kind==="falls"){                     /* falls off the deck edge */
      const ext=deckExtent(),top=deckY(ext-0.1);
      const a=trackAt(s,side*(W+ext)),b=trackAt(s+2.4,side*(W+ext));
      const nrm=[a.dz*side,0,-a.dx*side];
      quad([a.x,top,a.z],[b.x,top,b.z],[b.x,-8.3,b.z],[a.x,-8.3,a.z],
        nrm,0xbfeaff,"foam",1.6,3);
      const pool=trackAt(s+1.2,side*(W+ext+1.9));
      ellip(pool.x,-8.35,pool.z,2.3,0.28,1.7,0x9fe0f0,10,"foam");}
    else{                                        /* geysers: spray columns */
      const off=7.4,p=trackAt(s,side*(W+off)),y=deckY(off);
      cyl(p.x,y+0.2,p.z,1.25,0.4,B.wall,11,"stone");
      cone(p.x,y+0.35,p.z,0.72,3.1,0xbfeaff,9,"foam");
      ellip(p.x,y+3.7,p.z,0.85,0.6,0.85,0xffffff,10,"foam");
      ellip(p.x+0.8,y+2.9,p.z+0.4,0.45,0.4,0.45,0x9fe0f0,8,"foam");}
    GEO.water++;}
}
