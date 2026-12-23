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
  buildLandmark();buildChartTable(); /* v13 bespoke landmark + chart table */
  buildLedgerBoard();buildBiomeGeography(); /* v14 modelled ledger board + shore geography */
  buildHandbuiltShoreworks(); /* v16 authored per-biome shoreworks (53) */
  buildCutGates(W);
  trackMesh=upload();
  buildSea(rng);
  buildSky();
}
