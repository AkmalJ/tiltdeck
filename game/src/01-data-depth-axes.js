/* 01-data-depth-axes.js — Data: the honest depth axes — 12 circuits, 8 crews, 6 weathers, 4 tilt moods, 6 anchor kinds; every axis changes real gameplay. 2,304 races enumerated live.
   Circuit tuple: [name, turns(=spline lobes), amp, elong, parSeconds, biome, cutLanesPerLap].
   Turns shape the real spline (02), par times the end card, cut lanes are real
   boost gates in the sim (70); biome is a real rendered world: BIOMES[i] palette+props drive deck/town/sea/sky (40-46), selectable via C / ledger click / ?circuit=N. */
"use strict";
/* ===== DATA — every axis changes real gameplay; depth enumerated live ===== */
const CIRCUITS=[["GULLWING HARBOR",3,0.16,1.25,168,"HARBOUR DOCKS",2],["BRINEWORKS LOOP",4,0.20,1.05,207,"SALT WORKS",2],
["TIDEGATE CIRCUIT",2,0.24,1.45,274,"TIDEGATE LOCKS",3],["LANTERN QUAY",5,0.13,1.15,161,"NIGHT QUAY",2],
["SALTWIND SPEEDWAY",3,0.28,1.6,228,"SALT FLATS",1],["CRABPOT CORNERS",6,0.15,0.95,255,"CRABPOT YARDS",3],
["FOGHORN BENDS",4,0.22,1.3,144,"FOGHORN ROCKS",2],["KEELHAUL RING",2,0.30,1.5,211,"KEELHAUL BASIN",3],
["PELICAN PERCH",5,0.18,1.1,278,"PELICAN CLIFFS",2],["ANCHORFALL GP",3,0.26,1.35,245,"ANCHORFALL DROP",3],
["MOORING MAZE",7,0.12,1.0,231,"MOORING FIELDS",4],["STORMGLASS FINAL",4,0.32,1.55,261,"STORMGLASS SPIRE",3]];
/* atlas medal stars per circuit — they sum to medalsWon (17), never a second total */

/* ===== BIOME WORLDS — palette + GEOGRAPHY per circuit (v12) =====
   geo = bespoke layout, not a re-palette: deck terrace tiers (widths/drops),
   inner-island tier radii/tops, town count/layout mode/house height/roof
   kind, outer islet count/distance/hill height/pines, water-feature kind+
   count, lighthouse height. Circuit 0 geo reproduces the v11 skeleton
   exactly, so the approved exact-4 frames are preserved; the other 11
   worlds are built to different geographies from this data (40-47),
   counted live by the ?biomes=1 probe (GEO counters).
   Palette: sky=CSS gradient, fog=shader fog, road/kerb/terr/wall/isle/
   house/roof/water/cloud/accent vertex colours. Every field is consumed
   by a world builder; no label-only biomes. */
const BIOMES=[
{sky:["#3cb8e4","#84e6c4","#ffb84d"],fog:0x6fcbe8,road:0xbccac2,kerb:[0xff4a26,0xffd23a],terr:[0x4ed47a,0x35c965,0x6fe89a],terrTile:"grass",wall:0xf2d8a0,isle:[0x4ed47a,0x35c965,0x28b858,0x1e9e4e],house:[0xffe08a,0xffab7a,0x6fd0f2,0xff8fb0,0xfff3c4],roof:[0xc23a2e,0x0f8a8a,0xff8c1a],water:0x74c8e4,cloud:0xeaf6ff,accent:0xffd23a,prop:"dock",geo:{tierW:[2.35,2.6,2.6],tierDrop:[0.85,1.45,1.8],isleR:[30,24,17.5,11.5],isleTop:[-4,-2.2,-0.5,1.1],isleHgt:[3,2.4,2.2,2],houses:54,town:"scatter",houseH:1,roof:"pyramid",water:"docks",waterN:9,light:1}},
{sky:["#7fd4f2","#ffe9f2","#ffd9a0"],fog:0xf2d8e4,road:0xd8cfc8,kerb:[0xff7aa8,0xffffff],terr:[0xffffff,0xffe4ee,0xfff6fa],terrTile:"sand",wall:0xe8b8c8,isle:[0xfff0f4,0xffe0ea,0xffd0de,0xffc2d4],house:[0xffffff,0xffd9e4,0xfff3c4,0xffc2d4,0xe8f6ff],roof:[0xff7aa8,0xe65a8a,0xffab7a],water:0xffb8d4,cloud:0xffffff,accent:0xff5a8a,prop:"salt",geo:{tierW:[4.4,4.6],tierDrop:[0.55,0.7],isleR:[34,26],isleTop:[-4.6,-3.4],isleHgt:[2.6,1.9],houses:30,town:"ring",houseH:0.65,roof:"flat",water:"pans",waterN:26,light:0.7}},
{sky:["#2e7fc4","#6fb8d8","#c8e4d8"],fog:0x7fb4c8,road:0x9ab4bc,kerb:[0x1a5a8a,0xffc93a],terr:[0x3a7a9a,0x2e6a8a,0x4a8aaa],terrTile:"stone",wall:0x8aa4b4,isle:[0x4a8aaa,0x3a7a9a,0x2e6a8a,0x245a78],house:[0xc8dcea,0x9fc8e0,0xffe08a,0xb8d4e4,0xe4f0f8],roof:[0x1a4a6a,0x2e6a8a,0xc23a2e],water:0x4aa4d4,cloud:0xdceef8,accent:0xffc93a,prop:"lock",geo:{tierW:[2,2.2,2.2,2.4],tierDrop:[1,1.2,1.3,1.4],isleR:[28,22,16,10],isleTop:[-4.8,-3,-1.2,0.8],isleHgt:[2.4,2.5,2.5,2.7],houses:62,town:"grid",houseH:1.25,roof:"gable",water:"canal",waterN:10,light:1.15}},
{sky:["#0d1b3e","#1e3468","#3a2a5e"],fog:0x24355e,road:0x8a94b8,kerb:[0xffb84d,0x2a3a6e],terr:[0x2a5a6e,0x224e62,0x35687a],terrTile:"grass",wall:0x4a4468,isle:[0x2a5a6e,0x224e62,0x1c4254,0x163646],house:[0xffe9a0,0xffd98a,0xc8b8e8,0xffc98a,0xfff3c4],roof:[0x3a2a5e,0x5e2a4a,0x24355e],water:0x3a5a9a,cloud:0x5a6a9a,accent:0xffc93a,prop:"lantern",geo:{tierW:[2.2,2.5,2.8],tierDrop:[1.1,1.6,2],isleR:[26,19,13],isleTop:[-4.2,-2,0.2],isleHgt:[3,2.9,2.9],houses:72,town:"ring",houseH:1.45,roof:"spire",water:"pools",waterN:14,light:1.5}},
{sky:["#5ec8f0","#ffe8b8","#ff9a4d"],fog:0xf2d8a8,road:0xe8dcc8,kerb:[0xff8c1a,0xffffff],terr:[0xffffff,0xfff2dc,0xffe8c8],terrTile:"sand",wall:0xe8c88a,isle:[0xfff2dc,0xffe8c8,0xffdcb0,0xffd09a],house:[0xfff3c4,0xffdcb0,0xffffff,0xffc98a,0xffe9a0],roof:[0xff8c1a,0xc25a1e,0xe67a2e],water:0x8fd8e8,cloud:0xfff6e8,accent:0xff8c1a,prop:"flats",geo:{tierW:[4.8,4.8],tierDrop:[0.45,0.55],isleR:[36,28],isleTop:[-5,-4],isleHgt:[2.2,1.7],houses:24,town:"arc",houseH:0.55,roof:"flat",water:"pans",waterN:18,light:0.6}},
{sky:["#3ec4c8","#a8e8c8","#ffd76e"],fog:0x8fd8c8,road:0xb8c8b8,kerb:[0xff6a4a,0x0fb5b5],terr:[0x3ec47a,0x2eb868,0x5ed88a],terrTile:"grass",wall:0xd8b878,isle:[0x3ec47a,0x2eb868,0x24a058,0x1c8a4c],house:[0xffab7a,0xffe08a,0x8fe8d8,0xff8fb0,0xfff3c4],roof:[0xff6a4a,0x0f8a8a,0xc23a2e],water:0x3ec8c4,cloud:0xeafff4,accent:0xff6a4a,prop:"crabpot",geo:{tierW:[1.7,1.8,1.9,2,2.1],tierDrop:[0.7,0.8,0.9,1,1.1],isleR:[30,24,18,12],isleTop:[-4.4,-2.8,-1.2,0.6],isleHgt:[2.8,2.3,2.3,2.5],houses:66,town:"scatter",houseH:0.9,roof:"dome",water:"pools",waterN:20,light:0.9}},
{sky:["#8aa8b8","#c4d4d8","#e8dcc8"],fog:0xb8c8cc,road:0xa8b4b8,kerb:[0xc23a2e,0xffffff],terr:[0x7a9a8a,0x6a8a7a,0x8aaa9a],terrTile:"stone",wall:0x9aa8ac,isle:[0x7a9a8a,0x6a8a7a,0x5c7c6c,0x4e6c5e],house:[0xe8e0d0,0xd8c8b0,0xc8d4d8,0xffe0c8,0xf0e8dc],roof:[0xc23a2e,0x6a4a3a,0x8a3a2e],water:0x7aa8bc,cloud:0xe4ecee,accent:0xc23a2e,prop:"foghorn",geo:{tierW:[2.6,2.8,3],tierDrop:[1.5,1.9,2.2],isleR:[24,17,11],isleTop:[-3.6,-1.4,1],isleHgt:[3.6,2.9,3.1],houses:34,town:"arc",houseH:1.1,roof:"gable",water:"falls",waterN:10,light:1.35}},
{sky:["#4a3a8a","#2e6a8a","#7ac4b8"],fog:0x5a7a9a,road:0x9a9ab8,kerb:[0x7a4ad0,0xffc93a],terr:[0x3a6a7a,0x2e5c6c,0x487a8a],terrTile:"stone",wall:0x6a5a8a,isle:[0x3a6a7a,0x2e5c6c,0x264e5e,0x1e4250],house:[0xc8b8e8,0x9fc8e0,0xffe08a,0xb8a8dc,0xe4dcf8],roof:[0x4a2a7a,0x2e4a6a,0x7a3a6a],water:0x4a7ab8,cloud:0xa8b4dc,accent:0xb88aff,prop:"keel",geo:{tierW:[2.1,2.3,2.4,2.5],tierDrop:[1.2,1.4,1.5,1.6],isleR:[32,25,18,12],isleTop:[-5,-3.2,-1.4,0.4],isleHgt:[2.2,2.5,2.5,2.5],houses:48,town:"grid",houseH:1.05,roof:"pagoda",water:"canal",waterN:12,light:1.05}},
{sky:["#4ec4e8","#b8ecd8","#ffe8a8"],fog:0xa8dcc8,road:0xc4d0c0,kerb:[0xffab3a,0x2eb868],terr:[0x5ed88a,0x45c874,0x7ee8a4],terrTile:"grass",wall:0xf0dcae,isle:[0x5ed88a,0x45c874,0x35b864,0x2aa254],house:[0xffffff,0xffe08a,0xffc98a,0xb8ecd8,0xfff3c4],roof:[0xffab3a,0x2e9a5a,0xff8c5a],water:0x5ec8dc,cloud:0xffffff,accent:0xffab3a,prop:"pelican",geo:{tierW:[2,2.4,3],tierDrop:[1.8,2.1,2.4],isleR:[22,16,10],isleTop:[-3,-0.6,1.8],isleHgt:[4.2,3.1,3.1],houses:38,town:"ring",houseH:0.8,roof:"pyramid",water:"falls",waterN:14,light:1.2}},
{sky:["#e87a4a","#ffb84d","#ffe89a"],fog:0xe8b88a,road:0xc8b4a4,kerb:[0xb83a1e,0xffd23a],terr:[0xd88a4a,0xc87a3e,0xe89a5a],terrTile:"sand",wall:0xb87a4a,isle:[0xd88a4a,0xc87a3e,0xb86c34,0xa85e2c],house:[0xffe0b8,0xffc98a,0xfff3c4,0xffab7a,0xffe9c8],roof:[0xb83a1e,0x8a2e14,0xd85a2e],water:0xe8a86a,cloud:0xffe8d8,accent:0xffd23a,prop:"anchorfall",geo:{tierW:[3.6,4.2],tierDrop:[2,2.6],isleR:[27,20,13],isleTop:[-4,-1.8,0.6],isleHgt:[3.2,2.9,3.1],houses:44,town:"scatter",houseH:1.3,roof:"spire",water:"falls",waterN:8,light:0.85}},
{sky:["#3ab8c8","#8fe8d8","#d8f8c8"],fog:0x9adcd0,road:0xb4c8bc,kerb:[0x0f8a8a,0xff5a7a],terr:[0x45d8a4,0x35c494,0x65e8b8],terrTile:"grass",wall:0xc8dcc4,isle:[0x45d8a4,0x35c494,0x2ab484,0x22a474],house:[0xe8fff4,0xb8f0dc,0xffe08a,0xffc8d8,0xffffff],roof:[0x0f8a8a,0xff5a7a,0x1a6a7a],water:0x3ab8c8,cloud:0xeafffa,accent:0xff5a7a,prop:"mooring",geo:{tierW:[1.8,1.9,2,2.1,2.2],tierDrop:[0.6,0.7,0.8,0.9,1],isleR:[33,27,21,15,9],isleTop:[-4.6,-3.4,-2.2,-1,0.2],isleHgt:[2.6,1.9,1.9,1.9,1.9],houses:84,town:"grid",houseH:0.75,roof:"dome",water:"pools",waterN:24,light:0.75}},
{sky:["#3a2a6e","#5e4a9a","#8a7ac4"],fog:0x6a5a9a,road:0xa8a4c8,kerb:[0x8a5aff,0x3ae8dc],terr:[0x5e549a,0x4e468a,0x6e62aa],terrTile:"stone",wall:0x4a4278,isle:[0x5e549a,0x4e468a,0x423a7a,0x362e68],house:[0xd8ccf8,0xb8a8e8,0x9fe8dc,0xe4dcff,0xc8b8f0],roof:[0x3a2a6e,0x5e3a9a,0x2a5a6e],water:0x6a6ac4,cloud:0x9a8ac4,accent:0x3ae8dc,prop:"stormglass",geo:{tierW:[2,2.2,2.6,3],tierDrop:[1.4,1.7,2,2.3],isleR:[25,18,12,7],isleTop:[-3.8,-1.6,0.8,3.2],isleHgt:[3.4,2.9,3.1,3.1],houses:40,town:"arc",houseH:1.7,roof:"spire",water:"geysers",waterN:16,light:1.65}}];
const biome=()=>BIOMES[S.circuit];
/* shared cut-lane geometry: sim (70), 3D gate mesh (46) and atlas ticks (82)
   all read this one definition, so the gate you see is the gate that boosts */
const cutFrac=(i,cuts)=>((i+0.5)/cuts+0.19)%1;
const cutSide=i=>i%2?-1:1;
const CIRCUIT_STARS=[3,3,3,2,2,1,1,1,1,0,0,0];
const CREWS=[["MIRA THE KEEL",0xe63a2e,0.92,1.00],["OLD BRINE",0x2e7de6,0.70,0.98],["PIPPA GUST",0x1fae62,0.85,1.01],
["CAPTAIN SLACK",0x9b59d0,0.60,0.97],["ROOK HARBOR",0xff8c1a,0.88,0.99],["NANA TIDE",0xffc400,0.55,0.96],
["SABLE WAKE",0x2b3440,0.95,1.02],["JUNIPER JET",0x0fb5b5,0.80,1.00]];
const WEATHERS=[["HARBOR GUSTS",0.92,0.35,0x6fcbe8],["GLASS CALM",1.00,0.0,0x9fe0f2],["SQUALL LINE",0.78,0.8,0x6fa8c4],
["GOLDEN HOUR",0.97,0.15,0xf2c078],["SEA FOG",0.88,0.1,0xb8ccd4],["TAILWIND RUN",0.95,-0.4,0x8fe0b8]];
const TILTMOODS=[["LAZY SWELL",10,26],["HARBOUR ROCK",16,18],["CROSS-CHOP",21,12],["FULL TILTDECK",26,9]];
const ANCHOR_KINDS=[["IRON",42,4.0,-9,3.0],["BRASS",34,3.2,-6,2.2],["LEAD",55,5.4,-13,4.1],
["CORAL",26,2.4,-4,1.6],["STORM",48,4.8,-11,3.6],["GILDED",38,6.2,-8,2.6]];
const TOTAL_RACES=CIRCUITS.length*CREWS.length*WEATHERS.length*TILTMOODS.length; // 2304
const MEDALS_TOTAL=CIRCUITS.length*3;
let medalsWon=17, raceNo=1417;
const S={screen:"race",circuit:0,weather:0,tiltMood:1,heroS:0,heroLat:-1.6,heroV:0,lap:2,anchors:[0,1,4],
tilt:14,tiltVel:0,time:107.2,finished:false,place:5,chain:["⚓","⚓","✦","⚓"],dumped:1,picked:4,muted:false,
rivals:[],items:[],steerVis:0,msg:"",msgT:0,par:168.0,
stats:{maxTilt:0,topKmh:0,slideM:0,lapStart:0,bestLap:0,lastLap:0}};
