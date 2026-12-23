/* 53-world-handbuilt-shoreworks.js — v16: HAND-BUILT shoreworks, one authored
   composition per biome. Unlike the parametric base geography (terraces,
   town scatter, islet ring, sector loops in 40-49), every piece below is an
   individually authored placement — irregular tangent/radial offsets, base
   heights, scales and yaws typed per biome, in an authored sector (angle +
   radius per kind, no circuit formula). The builder only interprets the
   authored list; it generates no positions. Uniqueness is measured live by
   ?biomes=1: piece count, footprint bbox, top height and a hash of the
   authored coordinates must differ for all 12 (uniqHand=12/12). */
"use strict";
/* piece = [type, tangent lx, base y, radial lz, scale, yaw offset] */
const HANDWORKS={
dock:{name:"gullwing quay steps + barge",sector:[-0.55,39],pieces:[
 ["steps",-11.5,-6.8,2.5,1.25,0.22],["steps",-6.2,-5.9,4.8,1.0,-0.14],
 ["quay",-0.5,-6.4,1.2,1.5,0.08],["quay",6.8,-7.1,3.9,1.15,-0.3],
 ["barge",3.2,-8.3,9.5,1.35,0.42],["post",-9.8,-4.2,-1.5,1.1,0],
 ["post",8.9,-5.0,0.4,0.85,0],["arch",12.6,-6.6,5.2,1.2,0.18],
 ["house",-13.8,-3.8,-4.6,1.05,0.5],["buoy",11.2,-8.2,10.8,0.9,0],
 ["buoy",-3.4,-8.2,11.6,0.7,0],["mast",15.4,-6.9,-2.2,1.3,-0.2]]},
salt:{name:"spiral brine pans + windmill stump",sector:[2.35,41],pieces:[
 ["disc",-10.8,-6.2,3.4,1.6,0],["disc",-4.6,-5.4,6.1,1.25,0],
 ["disc",1.8,-4.7,4.2,1.45,0],["disc",7.9,-5.8,7.3,1.0,0],
 ["disc",11.6,-6.6,1.8,1.3,0],["spire",-7.5,-5.6,-3.8,1.5,0.3],
 ["spire",4.4,-4.9,-4.9,1.15,-0.2],["post",13.1,-5.2,-2.6,0.95,0],
 ["steps",-13.6,-7.0,8.6,0.9,0.65],["quay",9.2,-6.9,11.2,0.95,0.35],
 ["buoy",-1.2,-8.2,11.9,0.8,0]]},
lock:{name:"ajar gate leaves + balance beams",sector:[-2.2,38],pieces:[
 ["gate",-8.6,-6.5,2.2,1.5,0.34],["gate",5.4,-6.9,4.6,1.25,-0.48],
 ["quay",-1.8,-7.3,0.6,1.7,0.05],["wheel",10.8,-3.4,-2.8,1.2,0],
 ["post",-13.2,-4.8,-3.4,1.0,0],["post",13.9,-5.4,2.9,0.8,0],
 ["house",-11.4,-3.6,-6.8,0.95,-0.4],["steps",8.2,-6.1,8.8,1.05,-0.55],
 ["disc",1.6,-6.8,9.7,1.1,0],["buoy",-6.9,-8.2,11.4,0.75,0],
 ["fin",15.8,-7.6,-5.5,1.35,0.2]]},
lantern:{name:"zigzag jetty + festival gate",sector:[0.9,40],pieces:[
 ["quay",-12.4,-7.0,6.8,1.0,0.7],["quay",-7.1,-6.6,3.1,1.0,-0.55],
 ["quay",-1.9,-6.9,6.4,1.05,0.62],["quay",3.6,-6.5,2.8,0.95,-0.5],
 ["gate",9.8,-6.4,4.4,1.45,0.12],["post",-10.2,-5.4,5.2,1.15,0],
 ["post",-4.4,-5.1,4.6,0.9,0],["post",1.1,-5.5,4.9,1.25,0],
 ["post",6.3,-5.0,3.6,0.8,0],["house",13.7,-4.1,-3.2,1.1,0.35],
 ["buoy",-8.8,-8.2,11.8,0.85,0],["buoy",5.9,-8.2,10.6,0.65,0],
 ["arch",-15.3,-6.8,-1.8,1.0,-0.3]]},
flats:{name:"tilted playa plates + mirage fins",sector:[-1.35,42],pieces:[
 ["disc",-11.9,-6.9,2.8,1.7,0],["disc",-5.2,-6.4,6.9,1.35,0],
 ["disc",2.4,-6.7,3.3,1.55,0],["disc",9.6,-6.2,7.6,1.15,0],
 ["fin",-8.3,-6.5,-3.6,1.8,0.45],["fin",0.8,-6.1,-5.1,2.2,-0.25],
 ["fin",8.7,-6.6,-2.9,1.5,0.8],["spire",13.8,-6.3,2.4,1.2,0.15],
 ["steps",-14.6,-7.2,9.4,0.85,0.9],["post",5.1,-5.3,10.8,0.75,0],
 ["buoy",-2.7,-8.2,12.4,0.7,0]]},
crabpot:{name:"pot-stack yard + claw arch",sector:[1.85,37],pieces:[
 ["stack",-11.6,-6.3,1.6,1.35,0],["stack",-6.4,-5.8,5.8,1.0,0],
 ["stack",-0.9,-6.6,2.4,1.55,0],["stack",4.8,-5.9,6.6,0.9,0],
 ["stack",9.9,-6.4,2.1,1.2,0],["arch",13.6,-6.7,6.9,1.35,-0.22],
 ["quay",-3.8,-7.2,10.2,1.1,0.28],["house",-13.9,-4.3,-4.8,0.9,0.6],
 ["post",7.2,-5.1,-3.6,1.05,0],["buoy",12.4,-8.2,11.5,0.8,0],
 ["buoy",-9.1,-8.2,11.9,0.6,0],["mast",15.9,-6.8,-1.4,1.1,0.3]]},
foghorn:{name:"leaning basalt fins + horn post",sector:[-2.85,40],pieces:[
 ["fin",-12.8,-8.4,3.2,2.4,0.18],["fin",-7.6,-8.4,6.4,1.9,-0.3],
 ["fin",-2.9,-8.4,2.6,2.7,0.5],["fin",2.8,-8.4,6.1,2.1,-0.12],
 ["fin",8.1,-8.4,3.8,2.5,0.36],["rock",13.4,-8.4,6.8,1.6,0],
 ["post",5.6,-2.8,-3.4,1.4,0],["house",-10.6,-4.6,-5.2,0.85,-0.5],
 ["steps",11.2,-7.4,10.6,0.95,-0.7],["buoy",-5.8,-8.2,12.1,0.9,0],
 ["buoy",7.4,-8.2,11.3,0.7,0]]},
keel:{name:"ribcage frames + slipway hull",sector:[0.15,41],pieces:[
 ["arch",-11.2,-6.6,3.4,1.5,0.1],["arch",-6.8,-6.4,4.1,1.75,-0.06],
 ["arch",-2.4,-6.7,3.6,1.9,0.04],["arch",2.1,-6.5,4.3,1.6,-0.1],
 ["hull",8.9,-7.6,6.2,1.45,0.55],["quay",-4.6,-7.4,9.8,1.3,-0.18],
 ["mast",13.8,-6.2,0.8,1.5,-0.35],["post",-14.7,-5.2,-2.4,0.95,0],
 ["house",11.6,-4.4,-5.6,1.0,0.45],["steps",-12.9,-7.1,9.1,0.9,0.75],
 ["buoy",4.2,-8.2,12.6,0.75,0]]},
pelican:{name:"nest stacks + perch poles",sector:[-0.95,38],pieces:[
 ["rock",-11.8,-8.4,2.9,1.9,0],["nest",-11.8,1.8,2.9,1.25,0],
 ["rock",-4.9,-8.4,6.3,1.45,0],["nest",-4.9,0.6,6.3,1.0,0],
 ["rock",2.6,-8.4,3.1,2.2,0],["nest",2.6,2.9,3.1,1.4,0],
 ["rock",9.7,-8.4,6.7,1.3,0],["post",13.9,-5.6,1.9,1.3,0],
 ["post",-8.2,-5.9,10.4,0.85,0],["arch",6.1,-6.8,10.9,1.15,0.28],
 ["buoy",-1.6,-8.2,12.8,0.8,0],["buoy",12.8,-8.2,11.6,0.6,0]]},
anchorfall:{name:"shattered anchor + crater shards",sector:[2.8,39],pieces:[
 ["disc",-2.2,-6.8,4.4,2.0,0],["shard",-11.4,-7.8,1.8,1.9,0.5],
 ["shard",-6.1,-7.5,8.6,1.45,-0.35],["shard",3.9,-7.9,9.3,1.7,0.22],
 ["shard",9.8,-7.6,2.7,1.3,-0.6],["arch",13.7,-7.0,7.4,1.25,0.4],
 ["rock",-14.2,-8.4,-3.9,1.5,0],["post",7.6,-4.9,-4.4,1.1,0],
 ["steps",-9.3,-7.3,11.2,0.9,1.05],["buoy",1.8,-8.2,13.1,0.7,0],
 ["house",14.9,-4.8,-2.6,0.9,-0.45]]},
mooring:{name:"houseboat row + dock fingers",sector:[1.25,42],pieces:[
 ["barge",-11.3,-8.3,7.8,1.2,0.18],["barge",-3.7,-8.3,10.4,1.4,-0.12],
 ["barge",4.6,-8.3,7.2,1.1,0.3],["quay",-7.9,-7.0,2.6,1.05,0.85],
 ["quay",0.4,-7.2,3.4,1.15,-0.75],["quay",8.8,-6.9,2.9,0.95,0.68],
 ["post",-13.6,-5.5,-1.8,1.0,0],["post",12.7,-5.2,0.6,1.2,0],
 ["mast",15.6,-6.7,6.1,1.35,-0.25],["buoy",-6.2,-8.2,13.4,0.85,0],
 ["buoy",2.9,-8.2,13.9,0.65,0],["buoy",10.9,-8.2,12.2,0.75,0],
 ["house",-15.1,-4.5,-5.4,0.95,0.55]]},
stormglass:{name:"crystal cluster + floating shard",sector:[-1.75,40],pieces:[
 ["crystal",-11.7,-7.6,3.6,1.7,0.2],["crystal",-6.3,-7.9,7.1,1.25,-0.3],
 ["crystal",-0.8,-7.4,2.9,2.1,0.12],["crystal",4.9,-7.8,6.8,1.45,-0.18],
 ["crystal",10.4,-7.5,3.3,1.8,0.42],["shard",13.9,-3.2,8.9,1.1,0.7],
 ["shard",-9.6,-1.4,10.8,0.85,-0.5],["disc",1.9,-7.1,11.3,1.2,0],
 ["post",-14.8,-5.3,-2.9,0.9,0],["house",14.6,-4.7,-4.1,0.9,0.5],
 ["buoy",-3.9,-8.2,13.6,0.7,0]]}};
function buildHandbuiltShoreworks(){
  const B=biome(),kind=B.prop,H=HANDWORKS[kind],A=B.accent;
  const [ang,rad]=H.sector,ca=Math.cos(ang),sa=Math.sin(ang);
  const cx=ca*rad*1.12,cz=sa*rad,ry=Math.atan2(ca,sa);
  const P=(lx,ly,lz)=>[cx+(-sa*lx+ca*lz),ly,cz+(ca*lx+sa*lz)];
  for(const [type,lx,ly,lz,s,rot] of H.pieces){
    const p=P(lx,ly,lz),yaw=ry+rot;
    if(type==="quay"){box(p[0],ly+1.1*s,p[2],6.4*s,2.2*s,4.2*s,0xf2d8a0,"stone",yaw);
      box(p[0],ly+2.35*s,p[2],6.8*s,0.35*s,4.6*s,0xd99a55,"plank",yaw);}
    else if(type==="steps")for(let k=0;k<3;k++){
      const q=P(lx+Math.sin(rot)*k*2.6*s,ly,lz+Math.cos(rot)*k*2.6*s);
      box(q[0],ly+(0.6+k*0.85)*s,q[2],5.2*s,(1.2+k*1.7)*s,2.7*s,
        B.isle[k%4],B.terrTile,yaw);}
    else if(type==="spire"){cone(p[0],ly,p[2],1.9*s,6.8*s,0xffffff,7,"sand");
      ellip(p[0],ly+7.1*s,p[2],0.5*s,0.62*s,0.5*s,A,9);}
    else if(type==="post"){tube([p[0],ly,p[2]],[p[0],ly+5.6*s,p[2]],0.3*s,0.22*s,0x6a3d18,8,"wood");
      ellip(p[0],ly+6.1*s,p[2],0.72*s,0.88*s,0.72*s,0xffd76e,10);
      cone(p[0],ly+6.8*s,p[2],1.05*s,1.1*s,B.roof[0],9,"roof");}
    else if(type==="arch"){let prev=null;
      for(let k=0;k<=6;k++){const a=k/6*Math.PI;
        const q=P(lx+Math.cos(a)*4.4*s,ly+Math.sin(a)*5.2*s,lz);
        if(prev)tube(prev,q,0.42*s,0.42*s,A,8,"stone");prev=q;}
      ellip(p[0],ly+5.6*s,p[2],0.55*s,0.68*s,0.55*s,0xffd23a,9);}
    else if(type==="hull"){sculpt(p[0],ly+1.6*s,p[2],2.6*s,1.9*s,6.4*s,B.roof[0],"plank",13,0.8,yaw);
      box(p[0],ly+3.3*s,p[2],4.0*s,0.6*s,10.6*s,0xd99a55,"plank",yaw);}
    else if(type==="barge"){box(p[0],ly+1.0*s,p[2],5.8*s,1.7*s,3.4*s,0x8a5a2e,"plank",yaw);
      box(p[0],ly+2.9*s,p[2],4.2*s,2.2*s,2.7*s,0xfff3c4,"stone",yaw);
      cone(p[0],ly+4.0*s,p[2],2.9*s,1.6*s,B.roof[1],4,"roof");
      tube([p[0],ly+1.8*s,p[2]],[p[0],ly+7.4*s,p[2]],0.16*s,0.11*s,0x6a3d18,7,"wood");}
    else if(type==="disc"){cyl(p[0],ly+0.5*s,p[2],3.6*s,1.0*s,0xffffff,11,"sand");
      cyl(p[0],ly+1.1*s,p[2],3.0*s,0.35*s,B.water,11,"water");
      torusS(p[0],ly+1.05*s,p[2],3.55*s,0.22*s,A,"xz",20,7);}
    else if(type==="shard"||type==="fin")
      wedge(p[0],ly,p[2],2.4*s,5.8*s,1.5*s,type==="fin"?0x5a6a72:A,"stone",yaw);
    else if(type==="stack"){box(p[0],ly+0.4*s,p[2],5.4*s,0.8*s,4.2*s,0xd99a55,"plank",yaw);
      for(let k=0;k<3;k++)torusS(p[0],ly+(1.3+k*1.25)*s,p[2],
        (2.1-k*0.45)*s,0.34*s,k%2?A:0xd99a55,"xz",16,7);}
    else if(type==="gate"){for(const sg of[-1,1]){
        const q=P(lx+sg*3.4*s,ly,lz);
        cyl(q[0],ly+3.4*s,q[2],0.85*s,6.8*s,0x5a7a8a,9,"stone");
        cone(q[0],ly+6.8*s,q[2],1.25*s,1.7*s,B.roof[0],9,"roof");}
      const a=P(lx-3.4*s,ly+6.2*s,lz),b=P(lx+3.4*s,ly+6.2*s,lz);
      tube(a,b,0.4*s,0.4*s,0xd99a55,8,"wood");
      box(p[0],ly+3.1*s,p[2],5.6*s,5.4*s,0.55*s,0x3a9ad4,"water",yaw);}
    else if(type==="wheel"){torusS(p[0],ly+3.2*s,p[2],3.1*s,0.34*s,0xffc93a,"xy",22,8);
      for(let k=0;k<4;k++){const a=k/4*6.283;
        tube([p[0],ly+3.2*s,p[2]],[p[0]+Math.cos(a)*3.1*s,ly+3.2*s+Math.sin(a)*3.1*s,p[2]],
          0.17*s,0.17*s,0xffc93a,7);}
      tube([p[0],ly-2.6*s,p[2]],[p[0],ly+3.2*s,p[2]],0.3*s,0.24*s,0x6a3d18,8,"wood");}
    else if(type==="nest"){torusS(p[0],ly+0.7*s,p[2],2.3*s,0.55*s,0xd99a55,"xz",18,8);
      ellip(p[0]-0.8*s,ly+1.15*s,p[2],0.62*s,0.78*s,0.62*s,0xffffff,10);
      ellip(p[0]+0.85*s,ly+1.05*s,p[2]+0.5*s,0.52*s,0.66*s,0.52*s,0xffe8f2,10);}
    else if(type==="crystal"){cone(p[0],ly,p[2],1.7*s,7.6*s,A,6,"stone");
      cone(p[0]+1.5*s,ly,p[2]+0.8*s,1.0*s,4.6*s,B.roof[0],6,"stone");
      ellip(p[0],ly+8.0*s,p[2],0.5*s,0.66*s,0.5*s,0xffffff,9);}
    else if(type==="mast"){tube([p[0],ly,p[2]],[p[0],ly+9.2*s,p[2]],0.3*s,0.18*s,0x6a3d18,8,"wood");
      const t1=P(lx,ly+8.8*s,lz),t2=P(lx,ly+2.4*s,lz),t3=P(lx+4.6*s,ly+2.7*s,lz);
      tri(t1,t2,t3,[ca,0,sa],0xfff3c4);tri(t1,t3,t2,[-ca,0,-sa],A);
      ellip(p[0],ly+9.6*s,p[2],0.42*s,0.52*s,0.42*s,0xffd23a,9);}
    else if(type==="rock")rockStrata(p[0],ly,p[2],3.0*s,7.4*s,Math.round(lx*3+lz));
    else if(type==="house"){box(p[0],ly+2.2*s,p[2],4.6*s,4.4*s,4.6*s,B.house[0],"stone",yaw);
      cone(p[0],ly+4.4*s,p[2],3.6*s,2.4*s,B.roof[0],4,"roof");
      box(p[0]+Math.sin(yaw)*2.38*s,ly+2.6*s,p[2]+Math.cos(yaw)*2.38*s,
        1.1*s,1.3*s,0.16,0xffe9a0,"plain",yaw);}
    else if(type==="buoy"){ellip(p[0],ly+0.75*s,p[2],0.85*s,0.85*s,0.85*s,A,10);
      cone(p[0],ly+1.35*s,p[2],0.62*s,1.5*s,0xffffff,8);
      cyl(p[0],ly+0.08,p[2],1.7*s,0.2,0x9fe0f0,11,"foam");}
  }
  /* measured uniqueness: authored-coordinate hash + footprint + top */
  const txt=JSON.stringify(H.pieces);let hash=0;
  for(let i=0;i<txt.length;i++)hash=(hash*31+txt.charCodeAt(i))>>>0;
  const xs=H.pieces.map(q=>q[1]),zs=H.pieces.map(q=>q[3]);
  GEO.handKind=kind;GEO.handName=H.name;GEO.handCount=H.pieces.length;
  GEO.handHash=hash.toString(16);
  GEO.handBox=Math.round(Math.max(...xs)-Math.min(...xs))+"x"+
    Math.round(Math.max(...zs)-Math.min(...zs))+"x"+
    Math.round(Math.max(...H.pieces.map(q=>q[2]+q[4]*6))+8.6);
}
