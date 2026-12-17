import {migrateDefinition,geometryRunners,sweptVolume} from './definition.mjs?v=663cf26b1cc8';
import {checkCubics,cubicLength,cubicPoint,pathLength} from './bezier.mjs?v=663cf26b1cc8';
export function checkBends(bends){if(!Array.isArray(bends)||bends.length>6)throw Error('Use até seis curvas');for(const b of bends)if(!b||!Number.isFinite(b.angleDeg)||b.angleDeg<5||b.angleDeg>180||!Number.isFinite(b.radiusM)||b.radiusM<0.03||b.radiusM>0.6)throw Error('Curvas: 5–180 graus e raio 30–600 mm');return bends;}
export function routeFromDefinition(d){if(d.exhaustRoute)return d.exhaustRoute.map(s=>({...s,points:s.points?.map(p=>({...p}))}));const bends=checkBends(d.exhaustBends||[]),route=[];for(let i=0;i<=bends.length;i++){route.push({type:'straight',lengthM:d.exhaustLength/(bends.length+1)});if(i<bends.length)route.push({type:'bend',angleDeg:bends[i].angleDeg,radiusM:bends[i].radiusM,direction:i%2?'right':'left'});}return route;}
export function checkRoute(route,diameter){if(!Array.isArray(route)||route.length<1||route.length>32||(!route.some(s=>s?.type==='bezier')&&route.length%2!==1))throw Error('O percurso deve alternar trechos retos e curvas, começando e terminando em reta.');for(let i=0;i<route.length;i++){const s=route[i];if(!s)throw Error('Percurso inválido');if(s.type==='bezier'){checkCubics([s.points]);if(i>0&&route[i-1].type==='bezier'){const last=route[i-1].points[3];if(Math.hypot(last.x-s.points[0].x,last.y-s.points[0].y)>1e-6)throw Error('Conecte os segmentos Bézier');}continue;}if(s.type!==(i%2?'bend':'straight'))throw Error('Percurso inválido');if(s.type==='straight'){if(!Number.isFinite(s.lengthM)||s.lengthM<0||s.lengthM>20)throw Error('Trechos retos: 0 a 20 m');}else{checkBends([s]);if(!['left','right'].includes(s.direction))throw Error('Escolha esquerda ou direita em cada curva');if(s.radiusM<=diameter/2)throw Error('Raio da curva precisa ser maior que metade do diâmetro do tubo.');}}return route;}
// Plane-wave 1D model: bends add physical path length, not invented curvature EQ/loss.
export function exhaustGeometry(d){const segments=checkRoute(routeFromDefinition(d),d.exhaustDiameter);let curvedLength=0,straightLength=0;for(const s of segments)if(s.type==='straight')straightLength+=s.lengthM;else if(s.type==='bezier'){const p=s.points,l=cubicLength(p),chord=Math.hypot(p[3].x-p[0].x,p[3].y-p[0].y);if(Math.abs(l-chord)<1e-7)straightLength+=l;else curvedLength+=l;}else curvedLength+=s.radiusM*s.angleDeg*Math.PI/180;const length=straightLength+curvedLength;if(length<0.2||length>20)throw Error('Comprimento total do percurso: 0,20 a 20 m');return {length,curvedLength,straightLength,loss:1,cutoff:12000,severity:0,segments};}

// Original dimensional starting points. No material EQ, flow or power simulation.
export const exhaustProfiles=Object.freeze([
 {id:'cast-short',name:'Coletor de escape fundido curto',base:.12,equalization:0,diameter:.86,collector:.06},
 {id:'cast',name:'Coletor de escape fundido',base:.22,equalization:.1,diameter:.92,collector:.12},
 {id:'tubular-short',name:'Coletor de escape tubular curto',base:.3,equalization:.3,diameter:1,collector:.18},
 {id:'tubular',name:'Coletor de escape tubular',base:.48,equalization:.65,diameter:1.06,collector:.25},
 {id:'race',name:'Coletor de escape tubular de corrida',base:.65,equalization:1,diameter:1.12,collector:.32}
].map(p=>Object.freeze(p)));
export function applyExhaustProfile(input,id){
 const p=exhaustProfiles.find(p=>p.id===id);if(!p)throw Error('Perfil de escape inválido');
 const d=migrateDefinition(input),perSource=sweptVolume(d)/d.cylinders;
 d.exhaustProfile=p.id;d.runnerBaseLength=p.base;d.runnerEqualization=p.equalization;d.runnerBeziers=undefined;
 d.runnerLengths=geometryRunners(d);
 d.runnerDiameter=Math.max(.02,Math.min(.07,.038*Math.sqrt(perSource/500)*p.diameter));
 const groups=d.exhaustTopology==='shared'?1:2,perGroup=d.cylinders/groups;
 d.collectorLength=p.collector;d.collectorDiameter=Math.max(.03,Math.min(.18,d.runnerDiameter*Math.sqrt(perGroup)*.78));
 return d;
}
