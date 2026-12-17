import {automationDefaults,automationSettings,automationIdle,autoHeaders,autoIntakes,autoCats,autoMufflers,fuelSystems,rotorCapacity} from './automation.mjs?v=70c60ac78533';
import {migrateDefinition,geometryRunners} from './definition.mjs?v=70c60ac78533';
import {applyExhaustProfile} from './exhaust.mjs?v=70c60ac78533';
export function componentCompatibility(d){const rotary=d.architecture==='wankel',diesel=d.fuel==='diesel',twoStroke=d.strokes===2;return {rotary,diesel,twoStroke,ports:rotary||(twoStroke&&!diesel),uniflow:twoStroke&&diesel&&!rotary,autoIdle:!rotary&&!twoStroke&&!diesel};}
export function normalizeComponents(d,input){const a={...input},c=componentCompatibility(d);a.fuel=d.fuel;a.count=d.cylinders;a.layout=d.architecture;
 if(c.ports){a.head='ports';a.valves=1;a.cam=0;a.springs=0;a.vvl=false;a.vvt='none';}
 else if(c.uniflow){a.head='ohv';if(![2,4].includes(a.valves))a.valves=4;a.vvl=false;a.vvt='none';}
 else{if(a.head==='ports'){a.head='dohc';a.valves=4;}if(a.valves===1)a.valves=4;if(a.head==='ohv'&&a.vvt==='intake')a.vvt='all';}
 if(c.diesel&&!['mechanical','direct'].includes(a.fuelSystem))a.fuelSystem='direct';
 if(!c.autoIdle)a.autoIdle=false;if(c.rotary)a.headMaterial='AluStandard';return a;}
export function componentSettings(d){const a={...automationDefaults,autoIdle:false,...(d.components||d.automation||{}),enabled:true,ecosystem:'manual'};if(!d.components&&!d.automation?.enabled){a.header=({'cast-short':'cast-low',cast:'cast-mid','tubular-short':'tube',tubular:'long-tube',race:'race'})[d.exhaustProfile]||'cast-mid';a.exhaustCount=d.exhaustTopology==='dual-bank'?2:1;if(d.architecture==='wankel')a.rotorB=d.rotorVolumeCm3*1000/(3*Math.sqrt(3)*a.rotorE*a.rotorR);}if(d.architecture==='wankel'&&d.components&&d.components.layout!=='wankel')a.rotorB=d.rotorVolumeCm3*1000/(3*Math.sqrt(3)*a.rotorE*a.rotorR);const header=({'cast-short':'cast-low',cast:'cast-mid','tubular-short':'tube',tubular:'long-tube',race:'race'})[d.exhaustProfile];if(header)a.header=header;a.exhaustCount=d.exhaustTopology==='dual-bank'?2:1;return normalizeComponents(d,a);}
export function manualizeConstruction(d){if(d.components)return {...d,components:componentSettings(d)};if(!d.automation?.enabled)return d;const next={...d,components:{...d.automation,enabled:true,ecosystem:'manual',reference:'automation-documentation'},automation:undefined,crankshaftProfile:d.crankshaftProfile?.startsWith('automation-')?'custom':d.crankshaftProfile};return {...next,components:componentSettings(next)};}
export function validateComponents(d){if(!d.components?.enabled)return;const a=d.components,c=componentCompatibility(d),normalized=normalizeComponents(d,a);
 for(const k of ['head','valves','cam','springs','vvl','vvt','fuelSystem','autoIdle','headMaterial'])if(a[k]!==normalized[k])throw Error('Componente incompatível com arquitetura/ciclo: '+k);
 if(!['none','intake','all'].includes(a.vvt))throw Error('VVT inválido.');
 for(const k of ['enabled','vvl','bypass','autoIdle'])if(typeof a[k]!=='boolean')throw Error('Opção de componente deve ser booleana: '+k);if(!['IronEco','IronStandard','IronPerformance','AluEco','AluStandard','AluPerformance','BilletRace','Pneumatic'].includes(a.headMaterial)||!['iron','aluHD','aluLight','alSiHD','alSiLight','billet','magnesium'].includes(a.blockMaterial))throw Error('Material do bloco/cabeçote inválido.');
 for(const [k,map]of [['fuelSystem',fuelSystems],['intake',autoIntakes],['header',autoHeaders],['cat',autoCats],['muffler1',autoMufflers],['muffler2',autoMufflers]])if(!(a[k]in map))throw Error('Componente inválido: '+k);
 for(const k of ['cam','vvlCam'])if(!Number.isFinite(a[k])||a[k]<0||a[k]>2)throw Error('Perfil de comando: 0–2');for(const k of ['springs','balance','headerSize','intakeSize'])if(!Number.isFinite(a[k])||a[k]<0||a[k]>1)throw Error('Ajuste de componente fora da faixa: '+k);
 if(a.vvl&&(a.vvlCam<a.cam+.01-1e-8||a.vvlRpm<500||a.vvlRpm>d.redline))throw Error('VVL: perfil alto deve superar o baixo e a troca ficar abaixo do corte.');if(![1,2].includes(a.exhaustCount))throw Error('Escolha uma ou duas saídas.');
 if(!['ohv','direct-ohc','sohc','dohc','ports'].includes(a.head)||![1,2,3,4,5].includes(a.valves))throw Error('Cabeçote/válvulas inválidos.');if(a.autoIdle&&d.idle>=d.redline)throw Error('A lenta calculada precisa ficar abaixo do corte.');
 for(const k of ['intakeNoise','exhaustNoise'])if(!Number.isFinite(a[k])||a[k]<0||a[k]>150)throw Error('Referência de ruído inválida.');
}
export function constructComponents(input,settings){let d=migrateDefinition(input),before=componentSettings(input),a={...componentSettings(input),...settings,enabled:true,ecosystem:'manual',reference:'automation-documentation'};a.fuel=d.fuel;a.count=d.cylinders;a.layout=d.architecture;
 a=normalizeComponents(d,a);
 if(a.header!==before.header||a.headerSize!==before.headerSize){d=applyExhaustProfile(d,autoHeaders[a.header]?.profile);d.runnerDiameter=Math.max(.02,Math.min(.07,d.runnerDiameter*(.3+1.4*a.headerSize)));d.runnerLengths=geometryRunners({...d,baseLength:d.runnerBaseLength});}
 if(a.exhaustCount!==before.exhaustCount&&d.cylinders>1)d.exhaustTopology=a.exhaustCount===2?'dual-bank':d.architecture==='inline'?'shared':'merged-banks';
 if(a.rotorR!==before.rotorR||a.rotorE!==before.rotorE||a.rotorB!==before.rotorB)if(d.architecture==='wankel')d.rotorVolumeCm3=rotorCapacity(a.rotorR,a.rotorE,a.rotorB);
 if(a.autoIdle)d.idle=Math.round(automationIdle(d,a)/10)*10;d.components=a;delete d.automation;
 const inertia={ironHeavy:1.4,iron:1.2,forgedHeavy:1.3,forged:1,forgedLight:.85,billetHeavy:1.2,billet:.9};if(a.crankMaterial!==before.crankMaterial)d.benchInertia=(d.fuel==='diesel'?1.6:1)*(inertia[a.crankMaterial]??1);validateComponents(d);return d;
}
