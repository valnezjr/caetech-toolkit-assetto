import {preset} from './studio.mjs?v=748db03ddaff';
import {VERSION,validate} from './core.mjs?v=748db03ddaff';
import {defaultTone} from './tone.mjs?v=748db03ddaff';
import {defaultSound} from './sound-design.mjs?v=748db03ddaff';
import {cleanMixer} from './mixer.mjs?v=748db03ddaff';

// Original synthesis settings. No audio from the source video is included.
export function astonV8Reference(){
  const definition=validate({...preset('v8'),boreMm:83,strokeMm:92,compression:10.5,
    idle:800,redline:7000,turboType:'parallel',turboSize:.85,
    firingOrder:[1,5,4,2,6,3,7,8],bankMap:[0,0,0,0,1,1,1,1],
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
