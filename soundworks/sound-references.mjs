import {applyExhaustProfile} from './exhaust.mjs?v=5061850ea51a';
import {preset} from './studio.mjs?v=5061850ea51a';
import {VERSION,validate} from './core.mjs?v=5061850ea51a';
import {defaultTone} from './tone.mjs?v=5061850ea51a';
import {defaultSound} from './sound-design.mjs?v=5061850ea51a';
import {cleanMixer} from './mixer.mjs?v=5061850ea51a';

// Original synthesis settings. No audio from the source video is included.
export function astonV8Reference(){
  const definition=validate({...preset('v8'),boreMm:83,strokeMm:92,compression:10.5,
    idle:800,redline:7000,turboType:'parallel',turboSize:.85,
    cylinderNumbering:'sequential-banks',firingOrder:[1,5,4,2,6,3,7,8],bankMap:[0,0,0,0,1,1,1,1],
    exhaustTopology:'dual-bank',bankBalance:-.35,
    runnerLengths:[.38,.43,.40,.46,.39,.44,.41,.47],runnerDiameter:.042,
    bankLengths:[.62,.68],bankDiameters:[.065,.065],
    collectorLength:0,collectorDiameter:.065,exhaustLength:1.65,exhaustDiameter:.065,
    exhaustKelvin:820,muffler:.1,seed:20210902,
    limiter:{method:'fuel',style:'soft',bandRpm:180,hysteresisRpm:120,holdMs:20}});
  return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:'V8 · Aston agressivo',definition,
    sound:{...defaultSound,turbo:.2,relief:.3,backfire:.18,reliefStyle:'recirculated',
      wastegateStyle:'internal',wastegate:.12,wastegateThreshold:.2,flutterStyle:'off',flutter:0},
    tone:{...defaultTone,gainDb:3,tone:.1,body:.65,muffle:.08,roughness:.58,
      resonance:.3,presence:.55,variation:.35,organic:.8,burble:.78},
    mixer:cleanMixer({intake:{gainDb:-6},turbo:{gainDb:-12},relief:{gainDb:-3},backfire:{gainDb:-5}}),
    render:{rpm:3000,load:.8,seconds:3,releaseAt:1.5},
    reference:{url:'https://www.youtube.com/watch?v=_KmFRx4r_-M',
      title:'Ride Onboard For Our First Laps Of Zandvoort | 2021 Dutch Grand Prix',
      specification:'https://www.astonmartin.com/en/our-world/news/2021/3/22/introducing-the-vantage-f1-edition-race-track-performance-on-the-road',
      status:'experimental-not-calibrated',
      notes:'V8 biturbo inspirado no Vantage Safety Car. Geometria de escape, afinação e limites de giro são escolhas de síntese, não medidas do carro. Análise espectral do vídeo; sem validação auditiva ou réplica calibrada.'}};
}

// Isolates the source revision: no EQ, added effects, boost or gain advantage.
export function v8SourceStudy(){
 return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:'V8 · fonte em teste',
  definition:preset('v8'),sound:{...defaultSound,turbo:0,relief:0,backfire:0,wastegate:0,flutter:0},
  tone:{...defaultTone,organic:.7,burble:.12},mixer:cleanMixer(),
  render:{rpm:2500,load:.7,seconds:3,releaseAt:null}};
}

// Keeps the approved source/routing; only opens the tonal balance for comparison.
export function v8OpenStudy(){
 const c=v8SourceStudy();
 return {...c,name:'V8 · mais aberto',tone:{...c.tone,presence:.4,tone:.25}};
}

// Separate audition projects; existing base engines and approved V8 are unchanged.
export function compactSourceStudy(name){
 if(!['i3','i4','flat4','v4','rotary2','rotary3','v12'].includes(name))throw Error('Base de estudo inválida');
 const d=applyExhaustProfile(preset(name),'race'),rotary=d.architecture==='wankel',multi=name==='v12';
 d.sourceCharacter=multi?'multi':rotary?'rotary':'compact';if(rotary)d.pulseWidthDegrees=95;else if(multi)d.pulseWidthDegrees=55;
 return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:(rotary?d.cylinders+' rotores':name.toUpperCase())+' · fonte revisada',
  definition:d,sound:{...defaultSound,turbo:0,relief:0,backfire:0,wastegate:0,flutter:0},
  tone:{...defaultTone,gainDb:rotary?12:0,organic:multi?.85:rotary?.8:.75,burble:rotary?.02:.08,resonance:.35,presence:.3,tone:.12},mixer:cleanMixer(),
  render:{rpm:2500,load:.7,seconds:3,releaseAt:null}};
}

export function dieselStudy(count=4){
 if(![4,6].includes(count))throw Error('Estudo diesel disponível para I4/I6');
 const d=applyExhaustProfile(preset('i'+count),'cast');Object.assign(d,{fuel:'diesel',strokes:4,dieselClatter:.65,benchInertia:1.6,idle:750,redline:4500,compression:18});
 return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:'I'+count+' diesel · bancada',definition:d,
  sound:{...defaultSound,turbo:.5,relief:.65,backfire:0,wastegate:0,flutter:0},tone:{...defaultTone,openness:.5,organic:.4,presence:.2,resonance:.3,body:.2},
  mixer:cleanMixer({exhaust:{gainDb:-2},intake:{gainDb:-8}}),render:{rpm:1000,load:.3,seconds:3,releaseAt:null}};
}

// Additional audition projects. Approved studies and legacy base presets stay unchanged.
export function remainingSourceStudy(name){
 const profiles={flat6:['flat',68,.75],vr5:['vr',70,.75],vr6:['vr',68,.75],w8:['wide',62,.8],w12:['wide',57,.85],w16:['wide',52,.85],v6:['six',70,.7],v10:['ten',60,.8],i5:['line',75.6,.7],i6:['line',72,.7]};
 if(name.startsWith('diesel2t-'))return dieselTwoStrokeStudy(Number(name.slice(9)));
 if(name.startsWith('2t-'))return twoStrokeStudy(Number(name.slice(3)));
 const p=profiles[name];if(!p)throw Error('Base de revisão inválida');
 const d=applyExhaustProfile(preset(name),'tubular');Object.assign(d,{sourceCharacter:p[0],pulseWidthDegrees:p[1]});
 return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:name.toUpperCase()+' · fonte revisada',definition:d,
  sound:{...defaultSound,turbo:0,relief:0,backfire:0,wastegate:0,flutter:0},tone:{...defaultTone,openness:.65,organic:p[2],burble:.04,resonance:.3,presence:.3,tone:.12},mixer:cleanMixer(),render:{rpm:2500,load:.7,seconds:3,releaseAt:null}};
}
export function twoStrokeStudy(count=2){
 if(![1,2,3,4].includes(count))throw Error('Estudo 2T disponível com 1–4 cilindros');
 const d=applyExhaustProfile(preset('i3'),'tubular');Object.assign(d,{cylinders:count,fuel:'gasoline',strokes:2,sourceCharacter:'twoStroke',boreMm:54,strokeMm:54,compression:10,idle:1400,redline:10500,pulseWidthDegrees:95,firingOrder:Array.from({length:count},(_,i)=>i+1),eventAngles:Array.from({length:count},(_,i)=>i*360/count),runnerLengths:Array.from({length:count},()=>.35),bankMap:Array.from({length:count},(_,i)=>i%2)});
 return {kind:'caetech-soundworks',version:1,coreVersion:VERSION,name:'I'+count+' gasolina 2T · fonte revisada',definition:validate(d),sound:{...defaultSound,turbo:0,relief:0,backfire:0,wastegate:0,flutter:0},tone:{...defaultTone,openness:.65,organic:.75,burble:0,resonance:.25,presence:.2},mixer:cleanMixer(),render:{rpm:4500,load:.65,seconds:3,releaseAt:null}};
}

export function dieselTwoStrokeStudy(count=4){
 const c=dieselStudy(count),d=c.definition;Object.assign(d,{strokes:2,idle:650,redline:3200,turboType:'super_roots',superchargerRatio:1.5,superchargerBoostBar:.3,eventAngles:d.eventAngles.map(a=>a/2)});
 return {...c,name:'I'+count+' diesel 2T · fonte revisada',definition:validate(d),sound:{...c.sound,turbo:.35,superchargerWhine:.35},render:{...c.render,rpm:1500,load:.6}};
}

// Standard editor bases are the reviewed complete configurations. Legacy preset()
// remains an explicit research/import baseline, not the new-project UI default.
export function defaultBase(name){
 const base=['i3','i4','flat4','v4','rotary2','rotary3','v12'].includes(name)?compactSourceStudy(name):name==='v8'?v8OpenStudy():remainingSourceStudy(name);
 return {...base,tone:{...base.tone,gainDb:(base.tone.gainDb||0)+5}};
}
