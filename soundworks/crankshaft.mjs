import {cycleDegrees} from './definition.mjs?v=5061850ea51a';
const phase=x=>((x%360)+360)%360;
// Kinematic event references at compression TDC, not a crank/bearing dynamics solver.
// V8 numbering alternates banks: 1/3/5/7 and 2/4/6/8; paired rods 1–2, 3–4, etc.
export const crankProfiles=Object.freeze([
 {id:'automation-i2',label:'I2 · paralelo 360°',architecture:'inline',count:2,journals:[0,0],tdc:[0,0],order:[1,2],automation:true},
 {id:'automation-i3',label:'I3 · padrão Automation',architecture:'inline',count:3,journals:[0,120,240],tdc:[0,120,240],order:[1,3,2],automation:true},
 {id:'automation-v8-flat',label:'V8 plano · Automation',architecture:'v',count:8,angle:90,numbering:'sequential-banks',journals:[0,180,0,180],tdc:[0,180,0,180,90,270,90,270],order:[1,5,4,8,3,7,2,6],automation:true},
 {id:'i3-120',label:'Em linha · 120°',architecture:'inline',count:3,journals:[0,240,120],tdc:[0,240,120],order:[1,2,3]},
 {id:'i4-180',label:'Em linha · 180°',architecture:'inline',count:4,journals:[0,180,180,0],tdc:[0,180,180,0],order:[1,3,4,2]},
 {id:'i5-72',label:'Em linha · 72°',architecture:'inline',count:5,journals:[0,144,216,288,72],tdc:[0,144,216,288,72],order:[1,2,4,5,3]},
 {id:'i6-120',label:'Em linha · 120°',architecture:'inline',count:6,journals:[0,120,240,240,120,0],tdc:[0,120,240,240,120,0],order:[1,5,3,6,2,4]},
 {id:'v8-cross',label:'V8 · crossplane',architecture:'v',count:8,angle:90,journals:[0,270,90,180],tdc:[0,270,270,180,90,0,180,90],order:[1,8,4,3,6,5,7,2]},
 {id:'v8-flat',label:'V8 · flat-plane',architecture:'v',count:8,angle:90,journals:[0,180,180,0],tdc:[0,270,180,90,180,90,0,270],order:[1,4,5,2,7,6,3,8]}
]);
export const crankProfile=id=>crankProfiles.find(p=>p.id===id);
export const availableCranks=d=>crankProfiles.filter(p=>d.architecture===p.architecture&&d.cylinders===p.count&&(d.strokes??4)===4&&(!p.angle||Math.abs(d.bankAngle-p.angle)<1e-6)&&(!p.automation||d.automation?.enabled)&&(p.numbering?d.cylinderNumbering===p.numbering:(p.architecture!=='v'||d.cylinderNumbering!=='sequential-banks')));
export function matchesCrank(d,p){return !!p&&availableCranks(d).includes(p)&&Array.isArray(d.firingOrder)&&Array.isArray(d.eventAngles)&&d.firingOrder.length===p.count&&d.eventAngles.length===p.count&&d.firingOrder.every((id,i)=>Number.isInteger(id)&&id>=1&&id<=p.count&&Math.abs(phase(d.eventAngles[i])-p.tdc[id-1])<1e-5);}
export function applyCrank(d,id){if(id==='custom')return {...d,crankshaftProfile:'custom'};const p=crankProfile(id);if(!p||!availableCranks(d).includes(p))throw Error('Perfil de virabrequim indisponível para esta disposição, numeração ou ciclo.');return {...d,crankshaftProfile:id,firingOrder:p.order.slice(),eventAngles:Array.from({length:p.count},(_,i)=>i*720/p.count)};}
export function crankOrders(d,id=d.crankshaftProfile){const p=crankProfile(id);if(!p||!availableCranks(d).includes(p))return [];const out=[],used=new Set(),order=[];function visit(i){if(i===p.count){out.push(order.slice());return;}const angle=phase(i*720/p.count);for(let n=1;n<=p.count;n++){if(i===0&&n!==1||used.has(n)||Math.abs(p.tdc[n-1]-angle)>1e-5)continue;used.add(n);order.push(n);visit(i+1);order.pop();used.delete(n);}}visit(0);return out;}
export function firingSummary(d){const cycle=cycleDegrees(d),intervals=d.eventAngles.map((x,i)=>(d.eventAngles[(i+1)%d.cylinders]-x+cycle)%cycle||cycle);return {cycle,turns:cycle/360,intervals,regular:intervals.every(x=>Math.abs(x-intervals[0])<1e-5),hz:3000*d.cylinders*6/cycle};}
