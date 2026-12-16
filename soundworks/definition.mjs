export const architectures=['inline','v','flat','wankel'];
export const turboTypes=['none','single','parallel','sequential','super_roots','super_screw','super_centrifugal'];
export function migrateDefinition(d){return {...d,schemaVersion:2,architecture:d.architecture??'inline',bankAngle:d.bankAngle??0,
  eventAngles:d.eventAngles?.slice()??d.firingOrder.map((_,i)=>i*720/d.cylinders),rotorVolumeCm3:d.rotorVolumeCm3??654,
  pulseWidthDegrees:d.pulseWidthDegrees??75.6,muffler:d.muffler??0,turboType:d.turboType??'single',turboSize:d.turboSize??1,superchargerRatio:d.superchargerRatio??(d.turboType==='super_centrifugal'?10:2),superchargerBoostBar:d.superchargerBoostBar??0.6,collectorLength:d.collectorLength??0,collectorDiameter:d.collectorDiameter??d.exhaustDiameter,exhaustTopology:d.exhaustTopology??'shared',bankBalance:d.bankBalance??0,bankMap:d.bankMap?.slice()??Array.from({length:d.cylinders},(_,i)=>i%2),bankLengths:d.bankLengths?.slice()??[0.45,0.55],bankDiameters:d.bankDiameters?.slice()??[0.055,0.055],runnerBeziers:d.runnerBeziers?.map(path=>path.map(p=>p.map(v=>({...v})))),limiter:{method:'off',style:'hard',bandRpm:250,hysteresisRpm:180,holdMs:25,cadenceHz:0,depth:1,irregularity:0,returnMs:0,...d.limiter},
  exhaustRoute:d.exhaustRoute?.map(s=>({...s,points:s.points?.map(p=>({...p}))})),exhaustBends:(d.exhaustBends||[]).map(b=>({...b})),firingOrder:d.firingOrder.slice(),runnerLengths:d.runnerLengths.slice()};}
export function cycleDegrees(d){return d.architecture==='wankel'?360:720;}
export function eventHz(d,rpm){return rpm*d.cylinders*6/cycleDegrees(d);}
export function sweptVolume(d){return d.architecture==='wankel'?d.rotorVolumeCm3*d.cylinders:Math.PI/4*d.boreMm**2*d.strokeMm*d.cylinders/1000;}
// Hypothetical routing to a rear collector. Layout affects paths, not firing phasing.
export function geometryRunners({architecture,cylinders,boreMm,bankAngle,baseLength=0.32}){
  const banks=architecture==='v'||architecture==='flat'?2:1,pitch=boreMm/1000*1.15,angle=(architecture==='flat'?180:bankAngle)*Math.PI/180;
  return Array.from({length:cylinders},(_,i)=>{const row=Math.floor(i/banks),rows=Math.ceil(cylinders/banks);const longitudinal=(rows-row-1)*pitch,lateral=banks===2?0.12*Math.sin(angle/2):0;return Math.min(1.5,baseLength+Math.hypot(longitudinal,lateral)+(i%banks)*0.018);});
}

// Acoustic event configurations; no rigid-body crankshaft solver.
export function applyCadence(d,kind){
  const out=migrateDefinition(d),n=out.cylinders;
  out.eventAngles=Array.from({length:n},(_,i)=>i*cycleDegrees(out)/n);
  if(kind==='uniform')return out;
  if(kind==='v8-cross'||kind==='v8-alternating'){
    if(out.architecture!=='v'||n!==8)throw Error('Este perfil requer V8');
    out.bankAngle=90;out.firingOrder=kind==='v8-cross'?[1,8,4,3,6,5,7,2]:[1,2,3,4,5,6,7,8];
  }else if(kind==='v6-odd'){
    if(out.architecture!=='v'||n!==6)throw Error('Este perfil requer V6');
    out.bankAngle=90;out.firingOrder=[6,5,4,3,2,1];out.eventAngles=[0,90,240,330,480,570];
  }else throw Error('Perfil de disparo desconhecido');
  out.exhaustTopology='dual-bank';out.bankMap=Array.from({length:n},(_,i)=>i%2);
  return out;
}
export function cadenceGroups(d){
 const cycle=cycleDegrees(d),events=d.eventAngles.map((angle,i)=>({angle,id:d.firingOrder[i],bank:d.bankMap[d.firingOrder[i]-1]}));
 const intervals=items=>items.map((e,i)=>(items[(i+1)%items.length].angle-e.angle+cycle)%cycle||cycle);
 return {events,all:intervals(events),banks:[0,1].map(b=>intervals(events.filter(e=>e.bank===b)))};
}
