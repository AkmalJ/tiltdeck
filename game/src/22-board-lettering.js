/* 22-board-lettering.js — v23 (v22 + enlarged biome/stats caps): MODELLED
   raised lettering on the harbour ledger board. A hand-authored
   stroke-glyph font (A-Z, 0-9, punctuation) is extruded as prism
   geometry standing proud of the board face — title, footer totals, the
   twelve circuit numerals, names, biomes AND turns/cuts/par stats
   are real geometry that catches the sun and casts shadow, not
   canvas texture — no printed text remains on the board (21). Names use a condensed
   advance (0.72h) so the longest name still fits its cell at a cap
   height matching the old print; medal stars sit on the biome row and
   turn pips on a tally rail right of the ring — in v20 both overlapped
   printed name/stats text. Glyphs/strokes counted live by the
   ?biomes=1 probe (GEO.letters / GEO.letterStrokes). */
"use strict";
/* glyph polylines on a 4x6 grid, y=0 top .. 6 bottom, authored per letter */
const GLYPH={
A:[[[0,6],[2,0],[4,6]],[[1,4],[3,4]]],
B:[[[0,0],[0,6]],[[0,0],[3,0],[4,1.5],[3,3],[0,3]],[[3,3],[4,4.5],[3,6],[0,6]]],
C:[[[4,1],[2.5,0],[1,0],[0,2],[0,4],[1,6],[2.5,6],[4,5]]],
D:[[[0,0],[0,6]],[[0,0],[2.5,0],[4,2],[4,4],[2.5,6],[0,6]]],
E:[[[4,0],[0,0],[0,6],[4,6]],[[0,3],[3,3]]],
F:[[[4,0],[0,0],[0,6]],[[0,3],[3,3]]],
G:[[[4,1],[2.5,0],[1,0],[0,2],[0,4],[1,6],[3,6],[4,4.5],[4,3.5],[2.5,3.5]]],
H:[[[0,0],[0,6]],[[4,0],[4,6]],[[0,3],[4,3]]],
I:[[[2,0],[2,6]],[[0.5,0],[3.5,0]],[[0.5,6],[3.5,6]]],
J:[[[4,0],[4,4.5],[3,6],[1,6],[0,5]]],
K:[[[0,0],[0,6]],[[4,0],[0,3.2]],[[1.2,2.4],[4,6]]],
L:[[[0,0],[0,6],[4,6]]],
M:[[[0,6],[0,0],[2,3],[4,0],[4,6]]],
N:[[[0,6],[0,0],[4,6],[4,0]]],
O:[[[1,0],[3,0],[4,1.5],[4,4.5],[3,6],[1,6],[0,4.5],[0,1.5],[1,0]]],
P:[[[0,6],[0,0],[3,0],[4,1.2],[3,3],[0,3]]],
Q:[[[1,0],[3,0],[4,1.5],[4,4.5],[3,6],[1,6],[0,4.5],[0,1.5],[1,0]],[[2.5,4],[4.2,6.2]]],
R:[[[0,6],[0,0],[3,0],[4,1.2],[3,3],[0,3]],[[2,3],[4,6]]],
S:[[[4,1],[2.5,0],[1,0],[0,1.5],[1,3],[3,3.2],[4,4.5],[3,6],[1,6],[0,5]]],
T:[[[0,0],[4,0]],[[2,0],[2,6]]],
U:[[[0,0],[0,4.5],[1,6],[3,6],[4,4.5],[4,0]]],
V:[[[0,0],[2,6],[4,0]]],
W:[[[0,0],[1,6],[2,2.5],[3,6],[4,0]]],
X:[[[0,0],[4,6]],[[4,0],[0,6]]],
Y:[[[0,0],[2,2.8],[4,0]],[[2,2.8],[2,6]]],
Z:[[[0,0],[4,0],[0,6],[4,6]]],
"0":[[[1,0],[3,0],[4,2],[4,4],[3,6],[1,6],[0,4],[0,2],[1,0]]],
"1":[[[1,1.2],[2.6,0],[2.6,6]],[[1,6],[3.8,6]]],
"2":[[[0.5,1.2],[1.5,0],[3,0],[4,1.2],[3.5,3],[0,6],[4,6]]],
"3":[[[0.5,0.8],[2,0],[3.2,0],[4,1.5],[3,3],[1.5,3]],[[3,3],[4,4.5],[3,6],[1,6],[0.5,5.2]]],
"4":[[[2.8,6],[2.8,0],[0,4.2],[4,4.2]]],
"5":[[[4,0],[0.5,0],[0.5,2.8],[3,2.8],[4,4],[3.2,6],[1,6],[0.3,5]]],
"6":[[[3.8,1],[2,0],[0.8,1.5],[0,4],[1,6],[3,6],[4,4.6],[3,3.2],[0.6,3.4]]],
"7":[[[0,0],[4,0],[2.2,6]]],
"8":[[[1,0],[3,0],[4,1.2],[3,3],[1,3],[0,1.2],[1,0]],[[1,3],[3,3],[4,4.6],[3,6],[1,6],[0,4.6],[1,3]]],
"9":[[[0.2,5],[2,6],[3.2,4.5],[4,2],[3,0],[1,0],[0,1.4],[1,2.8],[3.4,2.6]]],
",":[[[2.4,5.2],[1.8,6.4]]],".":[[[2,5.8],[2,6]]],"·":[[[2,2.8],[2,3.2]]],
"-":[[[0.5,3],[3.5,3]]],"/":[[[0.5,6],[3.5,0]]],
":":[[[2,1.7],[2,2.3]],[[2,3.9],[2,4.5]]],
"%":[[[0.4,1.6],[1.2,0.4],[2.2,1.2],[1.4,2.4],[0.4,1.6]],[[3.6,6],[0.6,0]],
     [[1.8,4.8],[2.6,3.6],[3.6,4.4],[2.8,5.6],[1.8,4.8]]],
"°":[[[1.6,0.2],[2.4,0.2],[2.8,0.9],[2.4,1.7],[1.6,1.7],[1.2,0.9],[1.6,0.2]]],
"★":[[[2,0],[2.7,2.2],[4,2.2],[3,3.6],[3.6,6],[2,4.6],[0.4,6],[1,3.6],[0,2.2],[1.3,2.2],[2,0]]]};
let LETTER_COUNT=0,LETTER_STROKES=0;
/* one extruded stroke prism between two points on the board face plane:
   front face + two side walls + two caps, standing `depth` proud */
function letterStroke(a,b,w,depth,col,normal){
  const n=normal||[0,Math.sin(BOARD.tilt),Math.cos(BOARD.tilt)];
  let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...d)||1;d=d.map(v=>v/m);
  const s=[n[1]*d[2]-n[2]*d[1],n[2]*d[0]-n[0]*d[2],n[0]*d[1]-n[1]*d[0]];
  const ext=w*0.42; /* overrun fills the joints between stroke segments */
  const A=a.map((v,i)=>v-d[i]*ext),B=b.map((v,i)=>v+d[i]*ext);
  const P=(p,sg,lift)=>[p[0]+s[0]*sg*w/2+n[0]*lift,p[1]+s[1]*sg*w/2+n[1]*lift,
                        p[2]+s[2]*sg*w/2+n[2]*lift];
  quad(P(A,-1,depth),P(B,-1,depth),P(B,1,depth),P(A,1,depth),n,col);
  quad(P(A,-1,0),P(B,-1,0),P(B,-1,depth),P(A,-1,depth),[-s[0],-s[1],-s[2]],col);
  quad(P(B,1,0),P(A,1,0),P(A,1,depth),P(B,1,depth),s,col);
  quad(P(A,1,0),P(A,-1,0),P(A,-1,depth),P(A,1,depth),[-d[0],-d[1],-d[2]],col);
  quad(P(B,-1,0),P(B,1,0),P(B,1,depth),P(B,-1,depth),d,col);
  LETTER_STROKES++;}
/* board-local (lx right, ly up from face centre, world units) -> face point */
function boardLocal(lx,ly,lift=0){
  return boardPoint((0.5+lx/BOARD.w)*BOARD_TEX_W,(0.5-ly/BOARD.h)*BOARD_TEX_H,lift);}
/* raised text centred at board-local (cx,cy), cap height h world units;
   advF condenses the advance for long cell names (v21) without shrinking
   the cap height — stroke thins slightly so tight letters stay separate */
function raisedText(text,cx,cy,h,col,depth=0.34,liftBase=0.10,advF=5/6,gwF=4/6){
  const adv=h*advF,gw=h*gwF,w=h*(advF<0.8?0.15:0.17);
  let x=cx-(text.length*adv-adv+gw)/2;
  for(const ch of text){
    if(ch!==" "&&GLYPH[ch]){LETTER_COUNT++;
      for(const line of GLYPH[ch])for(let i=0;i<line.length-1;i++){
        const p=line[i],q=line[i+1];
        letterStroke(boardLocal(x+p[0]/4*gw,cy+h/2-p[1]/6*h,liftBase),
                     boardLocal(x+q[0]/4*gw,cy+h/2-q[1]/6*h,liftBase),w,depth,col);}}
    x+=adv;}}
/* v20: raised text on ANY plane (gantry banner, weather sign stations,
   kart number plate / anchor tags) — same extruded stroke glyphs, centre +
   unit right/up vectors; normal = right x up faces the reader. */
function raisedTextPlane(text,centre,right,up,h,col,depth=0.22,advF=5/6){
  const adv=h*advF,gw=h*4/6,w=h*(advF<0.8?0.15:0.17);
  const n=[right[1]*up[2]-right[2]*up[1],right[2]*up[0]-right[0]*up[2],
           right[0]*up[1]-right[1]*up[0]];
  let x=-(text.length*adv-adv+gw)/2;
  for(const ch of text){
    if(ch!==" "&&GLYPH[ch]){LETTER_COUNT++;
      for(const line of GLYPH[ch])for(let i=0;i<line.length-1;i++){
        const P=pt=>{const lx=x+pt[0]/4*gw,ly=h/2-pt[1]/6*h;
          return[centre[0]+right[0]*lx+up[0]*ly,centre[1]+right[1]*lx+up[1]*ly,
                 centre[2]+right[2]*lx+up[2]*ly];};
        letterStroke(P(line[i]),P(line[i+1]),w,depth,col,n);}}
    x+=adv;}}
function buildBoardLettering(){
  LETTER_COUNT=0;LETTER_STROKES=0;
  /* title band (texture title removed in 21): deep teal capitals */
  raisedText("HARBOR LEDGER · ATLAS OF 12",0,7.52,1.12,0x0f5a5e,0.38);
  /* footer totals band: harbour red, summed data cross-referenced in DOM */
  const totCuts=CIRCUITS.reduce((a,c)=>a+c[6],0);
  const totStars=CIRCUIT_STARS.reduce((a,s)=>a+s,0);
  raisedText(TOTAL_RACES.toLocaleString("en-US")+" RACES · "+totCuts+
    " CUTS · "+totStars+"/36 ★",0,-7.68,0.80,0xc23a1e,0.34);
  /* same totals raised in gold on the timber crossbeam above the board —
     legible in the atlas shot even where foreground roofs clip the footer */
  raisedText(TOTAL_RACES.toLocaleString("en-US")+" RACES · "+totCuts+" CUTS",
    0,10.34,0.92,0xffd23a,0.30,1.92);
  /* twelve circuit numerals, raised on a brass plate beside each cell's
     relief ring (v17: moved out of the name line — disc right edge at
     cx0+65 in chart space, ring left edge cx0+124, name starts cx0+31
     on a different row, so zero overlap with the first name letters) */
  CIRCUITS.forEach((c,i)=>{
    const cell=BOARD_CELLS[i];
    const lx=(cell.nx/BOARD_TEX_W-0.5)*BOARD.w,ly=(0.5-cell.ny/BOARD_TEX_H)*BOARD.h;
    const p=boardLocal(lx,ly,0.12),two=i+1>9;
    ellip(p[0],p[1],p[2],two?0.58:0.44,0.52,0.10,0xffd23a,12);
    raisedText(String(i+1),lx,ly,0.74,0x173a4a,0.22,0.20);});
  /* v21: the twelve circuit NAMES as modelled raised lettering, sized
     per name to fit the 6.65-unit cell: cap height 0.49-0.66 units
     (longest SALTWIND SPEEDWAY smallest), condensed advance, deep ink
     on the cream chart. The printed name is gone from 21, so this
     geometry is the only name on the board. */
  CIRCUITS.forEach((c,i)=>{
    const cell=BOARD_CELLS[i];
    const lx=(cell.nameCx/BOARD_TEX_W-0.5)*BOARD.w;
    const ly=(0.5-cell.nameCy/BOARD_TEX_H)*BOARD.h;
    const h=Math.min(0.66,6.05/(c[0].length*0.72));
    raisedText(c[0],lx,ly,h,0x173a4a,0.16,0.14,0.72);});
  /* v23: biome + stats caps ENLARGED (v22 cap sat under the old print).
     Glyphs condense in width (gwF 0.56, advF 0.64) so the cap can grow
     inside the same cell: biome cap 0.35-0.36 -> 0.42-0.45, stats cap
     ~0.32-0.34 -> 0.36-0.38, same rows, stars shifted right + shrunk
     slightly to clear the longer biome line. Same data the DOM cards
     read, never typed twice. */
  const parF=s2=>Math.floor(s2/60)+":"+String(s2%60).padStart(2,"0");
  CIRCUITS.forEach((c,i)=>{
    const cell=BOARD_CELLS[i];
    const leftLx=(cell.cellCx0/BOARD_TEX_W-0.5)*BOARD.w+0.34;
    const biomeY=(0.5-(cell.cellCy0+72*(BOARD_TEX_H/960))/BOARD_TEX_H)*BOARD.h;
    const bh=Math.min(0.45,4.30/((c[5].length-0.125)*0.64));
    const bw=c[5].length*bh*0.64-bh*0.64+bh*0.56;
    raisedText(c[5],leftLx+bw/2,biomeY,bh,0x0f5a5e,0.16,0.14,0.64,0.56);
    const stats=c[1]+" TURNS · "+c[6]+" CUT"+(c[6]>1?"S":"")+" · PAR "+parF(c[4]);
    const cx=(cell.cx/BOARD_TEX_W-0.5)*BOARD.w;
    const statsY=(0.5-(cell.cellCy0+210*(BOARD_TEX_H/960))/BOARD_TEX_H)*BOARD.h;
    const sh=Math.min(0.38,6.20/((stats.length-0.125)*0.64));
    raisedText(stats,cx,statsY,sh,0x173a4a,0.16,0.14,0.64,0.56);});
  /* v21: per-cell stats as countable GEOMETRY in clear zones — medal
     stars (filled gold / hollow teal) on the biome row right of the
     printed biome, and turn pips (2-7) on a vertical brass tally rail
     right of the relief ring, balancing the numeral disc on the left.
     (v20 stars sat in the name band and pips over the stats line.) */
  CIRCUITS.forEach((c,i)=>{
    const cell=BOARD_CELLS[i];
    const cx=(cell.cx/BOARD_TEX_W-0.5)*BOARD.w;
    const ringY=(0.5-cell.cy/BOARD_TEX_H)*BOARD.h;
    const biomeY=(0.5-(cell.cellCy0+72*(BOARD_TEX_H/960))/BOARD_TEX_H)*BOARD.h;
    for(let k=0;k<3;k++)
      raisedText("★",cx+1.58+k*0.44,biomeY,0.44,
        k<CIRCUIT_STARS[i]?0xe0aa3e:0x9fc8c0,0.16,0.16);
    const span=(c[1]-1)*0.33,railX=cx+2.62;
    tube(boardLocal(railX,ringY-span/2-0.24,0.16),
         boardLocal(railX,ringY+span/2+0.24,0.16),0.045,0.045,0x8a5a14,7);
    for(let k=0;k<c[1];k++){
      const p=boardLocal(railX,ringY+(k-(c[1]-1)/2)*0.33,0.24);
      ellip(p[0],p[1],p[2],0.115,0.115,0.09,0xe0aa3e,9);}});
  GEO.letters=LETTER_COUNT;GEO.letterStrokes=LETTER_STROKES;}
