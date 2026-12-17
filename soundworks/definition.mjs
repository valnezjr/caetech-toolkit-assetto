export const architectures=['inline','v','vr','w','flat','wankel'];
export const turboTypes=['none','single','parallel','sequential','super_roots','super_screw','super_centrifugal'];
export function migrateDefinition(d){return {...d,intake:d.intake?{...d.intake}:undefined,components:d.components?{...d.components}:undefined,automation:d.automation?{...d.automation}:undefined,schemaVersion:2,crankshaftProfile:d.crankshaftProfile??'custom',fuel:d.fuel??'gasoline',dieselClatter:d.dieselClatter??.7,benchInertia:d.benchInertia??(d.fuel==='diesel'?1.6:1),strokes:d.strokes??4,wNarrowAngle:d.wNarrowAngle??15,architecture:d.architecture??'inline',bankAngle:d.bankAngle??0,cylinderNumbering:d.cylinderNumbering??'alternating',sourceCharacter:d.sourceCharacter??'standard',exhaustProfile:d.exhaustProfile??'custom',runnerBaseLength:d.runnerBaseLength??0.32,runnerEqualization:d.runnerEqualization??0,
  eventAngles:d.eventAngles?.slice()??d.firingOrder.map((_,i)=>i*cycleDegrees(d)/d.cylinders),rotorVolumeCm3:d.rotorVolumeCm3??654,
  pulseWidthDegrees:d.pulseWidthDegrees??75.6,muffler:d.muffler??0,turboType:d.turboType??'single',turboSize:d.turboSize??1,superchargerRatio:d.superchargerRatio??(d.turboType==='super_centrifugal'?10:2),superchargerBoostBar:d.superchargerBoostBar??0.6,collectorLength:d.collectorLength??0,collectorDiameter:d.collectorDiameter??d.exhaustDiameter,exhaustTopology:d.exhaustTopology??'shared',bankBalance:d.bankBalance??0,bankMap:d.bankMap?.slice()??(d.cylinderNumbering==='sequential-banks'&&['v','vr','w','flat'].includes(d.architecture)?physicalBankMap(d):Array.from({length:d.cylinders},(_,i)=>i%2)),bankLengths:d.bankLengths?.slice()??[0.45,0.55],bankDiameters:d.bankDiameters?.slice()??[0.055,0.055],runnerBeziers:d.runnerBeziers?.map(path=>path.map(p=>p.map(v=>({...v})))),limiter:{method:'off',style:'hard',bandRpm:250,hysteresisRpm:180,holdMs:25,cadenceHz:0,depth:1,irregularity:0,returnMs:0,...d.limiter},
  exhaustRoute:d.exhaustRoute?.map(s=>({...s,points:s.points?.map(p=>({...p}))})),exhaustBends:(d.exhaustBends||[]).map(b=>({...b})),firingOrder:d.firingOrder.slice(),runnerLengths:d.runnerLengths.slice()};}
export function cycleDegrees(d){return d.architecture==='wankel'||d.strokes===2?360:720;}
export function eventHz(d,rpm){return rpm*d.cylinders*6/cycleDegrees(d);}
export function sweptVolume(d){return d.architecture==='wankel'?d.rotorVolumeCm3*d.cylinders:Math.PI/4*d.boreMm**2*d.strokeMm*d.cylinders/1000;}
// Physical cylinder position is independent of editable exhaust group A/B.
export function cylinderPosition(d,i){
 const rows=bankRows(d),split=Math.ceil(d.cylinders/rows);if(d.architecture==='w'&&d.cylinderNumbering==='sequential-banks'){const half=d.cylinders/2,local=i%half;return {row:Math.floor(local/2),bank:Math.floor(i/half)*2+local%2};}
 if(rows===1)return {row:i,bank:0};
 return d.cylinderNumbering==='sequential-banks'?{row:i%split,bank:Math.floor(i/split)}:{row:Math.floor(i/rows),bank:i%rows};
}
export function bankRows(d){return d.architecture==='w'?4:['v','vr','flat'].includes(d.architecture)?2:1;}
export function physicalBankMap(d){return Array.from({length:d.cylinders},(_,i)=>{const bank=cylinderPosition(d,i).bank;return d.architecture==='w'?Math.floor(bank/2):bank;});}
export function normalizeCylinderCount(a,n){n=Math.round(Number(n)||1);if(a==='w')return Math.max(8,Math.min(16,Math.ceil(n/4)*4));if(a==='wankel')return Math.max(1,Math.min(4,n));if(['v','flat'].includes(a))return Math.max(2,Math.min(16,Math.ceil(n/2)*2));return Math.max(a==='vr'?3:1,Math.min(16,n));}
// Hypothetical routing to a rear collector, not a CAD or rigid-body crank solver.
export function geometryRunners(d){
 const {architecture,cylinders,boreMm,bankAngle,baseLength=d.runnerBaseLength??0.32}=d,banks=bankRows(d),pitch=boreMm/1000*1.15,angle=(architecture==='flat'?180:bankAngle)*Math.PI/180;
 const lengths=Array.from({length:cylinders},(_,i)=>{const {row,bank}=cylinderPosition(d,i),rows=Math.ceil(cylinders/banks);let longitudinal=(rows-row-1)*pitch,lateral=banks>1?.12*Math.sin(angle/2):0;
  if(architecture==='vr')longitudinal+=(bank%2)*pitch*.5;
  if(architecture==='w'){longitudinal+=(bank%2)*pitch*.5;lateral=.12*Math.sin((bankAngle/2+(bank%2?1:-1)*(d.wNarrowAngle??15)/2)*Math.PI/180);}
  return Math.min(1.5,baseLength+Math.hypot(longitudinal,lateral)+bank*.018);});
 const longest=Math.max(...lengths),equalization=d.runnerEqualization??0;return lengths.map(l=>equalization===1?longest:l+(longest-l)*equalization);
}

// Source orders use these numbering conventions, not a universal manufacturer numbering.
// I4: DENSO Technical Manual; Flat4: Subaru 1997 Impreza service manual.
// V10: Audi SSP 641; V12: Ferrari 365 GT4 workshop manual.
export const baseOrders=Object.freeze({i3:[1,2,3],i4:[1,3,4,2],i6:[1,5,3,6,2,4],
 v4:[1,3,2,4],vr5:[1,2,4,5,3],vr6:[1,5,3,6,2,4],w8:[1,5,4,8,6,3,7,2],w12:[1,12,5,8,3,10,6,7,2,11,4,9],w16:[1,14,9,4,7,12,15,6,13,8,3,16,11,2,5,10],
 v6:[1,2,3,4,5,6],v10:[1,6,5,10,2,7,3,8,4,9],
 v12:[1,7,5,11,3,9,6,12,2,8,4,10],flat4:[1,3,2,4],flat6:[1,6,3,2,5,4]});

// Acoustic event configurations; no rigid-body crankshaft solver.
export function applyCadence(d,kind){
  const out=migrateDefinition(d),n=out.cylinders;out.crankshaftProfile='custom';
  out.eventAngles=Array.from({length:n},(_,i)=>i*cycleDegrees(out)/n);
  if(kind==='uniform')return out;
  const cycleScale=cycleDegrees(out)/720;
  if(kind==='v4-uneven'){if(out.architecture!=='v'||n!==4)throw Error('Este perfil requer V4');out.bankAngle=90;out.cylinderNumbering='alternating';out.firingOrder=[1,3,2,4];out.eventAngles=[0,180,450,630].map(a=>a*cycleScale);
  }else if(kind==='v8-cross'||kind==='v8-alternating'){
    if(out.architecture!=='v'||n!==8)throw Error('Este perfil requer V8');
    out.bankAngle=90;out.cylinderNumbering='alternating';out.firingOrder=kind==='v8-cross'?[1,8,4,3,6,5,7,2]:[1,2,5,6,7,8,3,4];
  }else if(kind==='v6-odd'){
    if(out.architecture!=='v'||n!==6)throw Error('Este perfil requer V6');
    out.bankAngle=90;out.cylinderNumbering='alternating';out.firingOrder=[6,5,4,3,2,1];out.eventAngles=[0,90,240,330,480,570].map(a=>a*cycleScale);
  // V10 intervals: Audi R8 GT Spyder technical release, 2011 (Audi MediaCenter).
  // V12 intervals: Hagerty UK, 'How the V12 became Ferrari’s heart and soul'.
  }else if(kind==='v10-odd'||kind==='v12-odd'){
    const count=kind==='v10-odd'?10:12,first=count===10?54:55;
    if(out.architecture!=='v'||n!==count)throw Error('Este perfil requer V'+count);
    out.bankAngle=count===10?90:65;
    out.cylinderNumbering='sequential-banks';
    out.firingOrder=baseOrders[count===10?'v10':'v12'].slice();
    out.eventAngles=Array.from({length:n},(_,i)=>(Math.floor(i/2)*(1440/n)+(i%2)*first)*cycleScale);
  }else throw Error('Perfil de disparo desconhecido');
  out.exhaustTopology='dual-bank';out.bankMap=physicalBankMap(out);
  return out;
}
export function cadenceGroups(d){
 const cycle=cycleDegrees(d),events=d.eventAngles.map((angle,i)=>({angle,id:d.firingOrder[i],bank:d.bankMap[d.firingOrder[i]-1]}));
 const intervals=items=>items.map((e,i)=>(items[(i+1)%items.length].angle-e.angle+cycle)%cycle||cycle);
 return {events,all:intervals(events),banks:[0,1].map(b=>intervals(events.filter(e=>e.bank===b)))};
}
