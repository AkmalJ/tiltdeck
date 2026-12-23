/* 45-world-build.js — World build orchestrator: biome sky, deck +
   authored town streets (55) + authored terrace districts (56) +
   biome signature props + biome water geography + ledger board +
   authored shoreworks (53) + 3D cut gates into the tilting track
   mesh, then level sea (authored base 54 + authored traffic 57)
   and sky meshes. Authored layers: 53/54/55/56/57, all typed,
   named, no rng position generation. */
"use strict";
function buildWorld(){
  const B=biome();
  document.body.style.background=
    `linear-gradient(180deg,${B.sky[0]} 0%,${B.sky[1]} 55%,${B.sky[2]} 100%)`;
  verts=[];const N=samples.length,W=5.6;
  GEO={houses:0,trees:0,islets:0,pines:0,water:0};
  const rng=buildTrackDeck(N,W);
  const gantry=buildHarbourTown(N,W,rng);
  buildHarbourDensity(N,W,rng,gantry);
  buildBiomeProps(N,W);
  buildBiomeWater(N,W);
  buildLandmark();
  /* v24 atlas clarity: chart table + modelled ledger board build into
     their OWN mesh (atlasMesh), drawn everywhere EXCEPT ledger view —
     shot 3 shows ONE atlas (the DOM panel), never the same 12 circuit
     names twice. Geometry/order otherwise identical, so race/slide/end
     frames are unchanged. */
  const keepVerts=verts;verts=[];
  buildChartTable();buildLedgerBoard();
  if(atlasMesh)gl.deleteBuffer(atlasMesh.buf);
  atlasMesh=upload();verts=keepVerts;
  /* v25: atlas frame (59) in its own mesh, drawn ONLY in ledger view as
     the physical border around the single DOM panel — no names/data */
  const keepVerts2=verts;verts=[];
  buildAtlasFrame();
  if(frameMesh)gl.deleteBuffer(frameMesh.buf);
  frameMesh=upload();verts=keepVerts2;
  buildBiomeGeography(); /* shore geography stays in the deck mesh */
  buildHandbuiltShoreworks(); /* v16 authored per-biome shoreworks (53) */
  buildCutGates(W);
  buildWeatherSignage(W,gantry); /* v20 named weather/mood stations + modelled FINISH */
  trackMesh=upload();
  buildSea(rng);
  buildSky();
}
