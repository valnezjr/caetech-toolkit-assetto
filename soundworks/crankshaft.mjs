import {cycleDegrees,baseOrders,cylinderPosition,normalizeCylinderCount} from './definition.mjs?v=dcb99c51d3c4';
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
// Parametric references use one crankpin per cylinder. Bank tilt is removed from
// compression TDC to obtain a pin direction; no mass/balance or production claim.
const generated=new Map();
function parametric(id){
 if(generated.has(id))return generated.get(id);
 const m=/^kin-(inline|v|vr|w|flat)-(\d+)-(2|4)-([\d.]+)-([\d.]+)-(alternating|sequential-banks)-(regular|shared|180|270)$/.exec(id);if(!m)return;
 const [,architecture,countText,strokesText,angleText,narrowText,numbering,kind]=m,count=+countText,strokes=+strokesText,angle=+angleText,wNarrowAngle=+narrowText;
 if(normalizeCylinderCount(architecture,count)!==count||!Number.isFinite(angle)||angle<0||angle>180||wNarrowAngle<5||wNarrowAngle>30)return;
 if(kind==='shared'&&architecture!=='v'||['180','270'].includes(kind)&&(architecture!=='inline'||count!==2||strokes!==4))return;
 const d={architecture,cylinders:count,strokes,bankAngle:angle,wNarrowAngle,cylinderNumbering:numbering},cycle=cycleDegrees(d),key=(architecture==='inline'?'i':architecture)+count;
 let order=(baseOrders[key]||Array.from({length:count},(_,i)=>i+1)).slice(),events=order.map((_,i)=>i*cycle/count),label='Regular · pinos individuais';
 if(kind==='shared'){
  const pairs=Array.from({length:count/2},()=>[]);for(let i=0;i<count;i++)pairs[cylinderPosition(d,i).row].push(i+1);
  const list=pairs.flatMap((pair,i)=>pair.map((n,j)=>({n,a:(i*cycle/pairs.length+j*angle)%cycle}))).sort((a,b)=>a.a-b.a||a.n-b.n);
  // Coincident combustion events are not supported by the event editor.
  if(list.some((e,i)=>i&&Math.abs(e.a-list[i-1].a)<1e-6))return;
  order=list.map(e=>e.n);events=list.map(e=>e.a);label='V · pinos compartilhados';
 }
 if(kind==='180'||kind==='270'){order=[1,2];events=[0,+kind];label='Paralelo · '+kind+'°';}
 const tdc=Array(count);order.forEach((n,i)=>tdc[n-1]=phase(events[i]));
 const tilt=i=>{const bank=cylinderPosition(d,i).bank;if(architecture==='inline')return 0;if(architecture==='flat')return bank*180;if(architecture==='w')return Math.floor(bank/2)*angle+(bank%2)*wNarrowAngle;return bank*angle;};
 const pins=tdc.map((a,i)=>phase(tilt(i)-a));
 const journals=kind==='shared'?pins.filter((_,i)=>cylinderPosition(d,i).bank===0):pins;
 const p=Object.freeze({id,label,architecture,count,angle,strokes,numbering,wNarrowAngle,kind,tdc,journals,order,events,parametric:true});generated.set(id,p);return p;
}
export const crankProfile=id=>crankProfiles.find(p=>p.id===id)||parametric(id);
const compatible=(d,p)=>d.architecture===p.architecture&&d.cylinders===p.count&&(d.strokes??4)===(p.strokes??4)&&(!p.angle||Math.abs(d.bankAngle-p.angle)<1e-6)&&(!p.automation||d.automation?.enabled)&&(p.numbering? (d.cylinderNumbering??'alternating')===p.numbering:(p.architecture!=='v'||d.cylinderNumbering!=='sequential-banks'))&&(!p.parametric||Math.abs((d.wNarrowAngle??15)-p.wNarrowAngle)<1e-6);
export function availableCranks(d){
 const out=crankProfiles.filter(p=>compatible(d,p));if(d.architecture==='wankel')return out;
 for(const kind of ['regular',...(d.architecture==='v'?['shared']:[]),...(d.architecture==='inline'&&d.cylinders===2&&(d.strokes??4)===4?['180','270']:[])]){
  const id=['kin',d.architecture,d.cylinders,d.strokes??4,d.bankAngle??0,d.wNarrowAngle??15,d.cylinderNumbering??'alternating',kind].join('-'),p=parametric(id);if(p&&compatible(d,p))out.push(p);
 }return out;
}
export function matchesCrank(d,p){return !!p&&availableCranks(d).includes(p)&&Array.isArray(d.firingOrder)&&Array.isArray(d.eventAngles)&&d.firingOrder.length===p.count&&d.eventAngles.length===p.count&&d.firingOrder.every((id,i)=>Number.isInteger(id)&&id>=1&&id<=p.count&&Math.abs(phase(d.eventAngles[i])-p.tdc[id-1])<1e-5);}
export function applyCrank(d,id){if(id==='custom')return {...d,crankshaftProfile:'custom'};const p=crankProfile(id);if(!p||!availableCranks(d).includes(p))throw Error('Perfil de virabrequim indisponível para esta disposição, numeração ou ciclo.');return {...d,crankshaftProfile:id,firingOrder:p.order.slice(),eventAngles:p.events?.slice()??Array.from({length:p.count},(_,i)=>i*cycleDegrees(d)/p.count)};}
export function crankOrders(d,id=d.crankshaftProfile){const p=crankProfile(id);if(!p||!availableCranks(d).includes(p))return [];const out=[],used=new Set(),order=[],events=p.events??Array.from({length:p.count},(_,i)=>i*cycleDegrees(d)/p.count);function visit(i){if(out.length>=256)return;if(i===p.count){out.push(order.slice());return;}const angle=phase(events[i]);for(let n=1;n<=p.count;n++){if(i===0&&n!==p.order[0]||used.has(n)||Math.abs(p.tdc[n-1]-angle)>1e-5)continue;used.add(n);order.push(n);visit(i+1);order.pop();used.delete(n);}}visit(0);return out;}
export function firingSummary(d){const cycle=cycleDegrees(d),intervals=d.eventAngles.map((x,i)=>(d.eventAngles[(i+1)%d.cylinders]-x+cycle)%cycle||cycle);return {cycle,turns:cycle/360,intervals,regular:intervals.every(x=>Math.abs(x-intervals[0])<1e-5),hz:3000*d.cylinders*6/cycle};}
