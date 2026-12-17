import {VERSION,validate} from './core.mjs?v=dcb99c51d3c4';
import {migrateDefinition,sweptVolume} from './definition.mjs?v=dcb99c51d3c4';
import {manualizeConstruction} from './components.mjs?v=dcb99c51d3c4';

// Author-exported snapshots. Do not apply default-base gain or retune these configurations.
const snapshots=[
  {
    "id": "caetech-vr3",
    "config": {
      "kind": "caetech-soundworks",
      "version": 1,
      "name": "CAETECH EVO3 1.5VR",
      "coreVersion": "studio-research-34",
      "definition": {
        "schemaVersion": 2,
        "cylinders": 3,
        "boreMm": 83,
        "strokeMm": 92,
        "compression": 10.4,
        "idle": 500,
        "redline": 7000,
        "firingOrder": [
          1,
          2,
          3
        ],
        "runnerLengths": [
          0.41631738947540237,
          0.3595729645446326,
          0.4620292146604942
        ],
        "runnerDiameter": 0.037899999999999996,
        "exhaustLength": 1.8,
        "exhaustDiameter": 0.076,
        "exhaustKelvin": 897.54,
        "seed": 25,
        "master": 0.32,
        "intake": {
          "enabled": true,
          "profile": "performance-high",
          "manifold": "dual",
          "filter": "cone",
          "runnerLength": 0.17,
          "shortLength": 0.16,
          "runnerDiameter": 0.055,
          "plenumVolume": 2,
          "resonance": 0.65,
          "airAmount": 0.65,
          "filterDamping": 0.15,
          "variable": false,
          "switchRpm": 4500
        },
        "components": {
          "enabled": true,
          "ecosystem": "manual",
          "layout": "vr",
          "count": 3,
          "fuel": "gasoline",
          "head": "ohv",
          "valves": 5,
          "blockMaterial": "iron",
          "headMaterial": "AluStandard",
          "crankMaterial": "forged",
          "flatPlane": false,
          "cam": 0.4,
          "springs": 0.5,
          "balance": 0.5,
          "vvt": "none",
          "vvl": false,
          "vvlCam": 0.7,
          "vvlRpm": 5000,
          "fuelSystem": "multi",
          "throttles": "single",
          "intake": "standard-mid",
          "intakeSize": 0.5,
          "header": "tube",
          "headerSize": 0.5,
          "cat": "high",
          "muffler1": "reverse",
          "muffler2": "chambered",
          "exhaustCount": 1,
          "bypass": true,
          "diameterIndex": 19,
          "autoIdle": false,
          "rotorR": 105,
          "rotorE": 15,
          "rotorB": 80,
          "useResults": false,
          "intakeNoise": 45,
          "exhaustNoise": 60,
          "reference": "automation-documentation"
        },
        "crankshaftProfile": "custom",
        "fuel": "gasoline",
        "dieselClatter": 0.7,
        "benchInertia": 1,
        "strokes": 4,
        "wNarrowAngle": 15,
        "architecture": "vr",
        "bankAngle": 15,
        "cylinderNumbering": "sequential-banks",
        "sourceCharacter": "vr",
        "exhaustProfile": "tubular-short",
        "runnerBaseLength": 0.3,
        "runnerEqualization": 0.3,
        "eventAngles": [
          0,
          240,
          480
        ],
        "rotorVolumeCm3": 654,
        "pulseWidthDegrees": 70,
        "muffler": 0,
        "turboType": "single",
        "turboSize": 1,
        "superchargerRatio": 2,
        "superchargerBoostBar": 0.6,
        "collectorLength": 0.18,
        "collectorDiameter": 0.0362,
        "exhaustTopology": "merged-banks",
        "bankBalance": 0,
        "bankMap": [
          0,
          0,
          1
        ],
        "bankLengths": [
          0.45,
          0.55
        ],
        "bankDiameters": [
          0.055,
          0.055
        ],
        "limiter": {
          "method": "combined",
          "style": "hard",
          "bandRpm": 250,
          "hysteresisRpm": 90,
          "holdMs": 35,
          "cadenceHz": 21.5,
          "depth": 1,
          "irregularity": 0,
          "returnMs": 0
        },
        "exhaustRoute": [
          {
            "type": "straight",
            "lengthM": 1.8
          }
        ],
        "exhaustBends": []
      },
      "sound": {
        "turboTone": 0,
        "turboAir": 0.5,
        "superchargerWhine": 0.7,
        "reliefTone": 0,
        "reliefDuration": 0.5,
        "backfireTone": 0,
        "backfireDuration": 0.5,
        "backfireRate": 0.5,
        "wastegateTone": 0,
        "turbo": 0.33,
        "relief": 0.12,
        "backfire": 0.11,
        "reliefStyle": "dual",
        "dieselReleaseStyle": "chuff",
        "wastegateStyle": "internal",
        "wastegate": 0.08,
        "wastegateThreshold": 0.15,
        "flutterStyle": "short",
        "flutter": 0.16,
        "flutterRate": 1
      },
      "tone": {
        "gainDb": 5,
        "openness": 1,
        "tone": 0.12,
        "body": 1,
        "muffle": 0,
        "roughness": 0.27,
        "resonance": 0.44,
        "presence": 0.57,
        "variation": 0.45,
        "organic": 1,
        "burble": 0.24
      },
      "mixer": {
        "exhaust": {
          "gainDb": 3,
          "mute": false,
          "solo": false
        },
        "intake": {
          "gainDb": 6.3,
          "mute": false,
          "solo": false
        },
        "turbo": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "relief": {
          "gainDb": -4,
          "mute": false,
          "solo": false
        },
        "backfire": {
          "gainDb": 1.3,
          "mute": false,
          "solo": false
        },
        "mechanical": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        }
      },
      "render": {
        "rpm": 3620,
        "load": 0.57,
        "seconds": 3,
        "releaseAt": null
      }
    }
  },
  {
    "id": "caetech-i5",
    "config": {
      "kind": "caetech-soundworks",
      "version": 1,
      "name": "CAETECH 2.5L 5CORE",
      "coreVersion": "studio-research-10",
      "definition": {
        "schemaVersion": 2,
        "cylinders": 5,
        "boreMm": 83,
        "strokeMm": 92,
        "compression": 9.5,
        "idle": 850,
        "redline": 7500,
        "firingOrder": [
          1,
          2,
          4,
          5,
          3
        ],
        "runnerLengths": [
          0.42,
          0.47,
          0.53,
          0.49,
          0.44
        ],
        "runnerDiameter": 0.038,
        "exhaustLength": 1.8,
        "exhaustDiameter": 0.0762,
        "exhaustKelvin": 750,
        "seed": 25,
        "master": 0.32,
        "architecture": "inline",
        "bankAngle": 0,
        "eventAngles": [
          0,
          144,
          288,
          432,
          576
        ],
        "rotorVolumeCm3": 654,
        "pulseWidthDegrees": 75.6,
        "muffler": 0.19,
        "turboType": "single",
        "turboSize": 1,
        "superchargerRatio": 2,
        "superchargerBoostBar": 0.6,
        "collectorLength": 0,
        "collectorDiameter": 0.0762,
        "exhaustTopology": "shared",
        "bankBalance": 0,
        "bankMap": [
          0,
          1,
          0,
          1,
          0
        ],
        "bankLengths": [
          0.45,
          0.55
        ],
        "bankDiameters": [
          0.055,
          0.055
        ],
        "limiter": {
          "method": "fuel",
          "style": "hard",
          "bandRpm": 250,
          "hysteresisRpm": 80,
          "holdMs": 35
        },
        "exhaustRoute": [
          {
            "type": "straight",
            "lengthM": 1.8
          }
        ],
        "exhaustBends": []
      },
      "sound": {
        "turbo": 0.2,
        "relief": 0.36,
        "backfire": 0.33,
        "reliefStyle": "recirculated",
        "wastegateStyle": "internal",
        "wastegate": 0.11,
        "wastegateThreshold": 0.15,
        "flutterStyle": "long",
        "flutter": 0.26,
        "flutterRate": 1
      },
      "tone": {
        "gainDb": 4.7,
        "tone": 0.55,
        "body": 1,
        "muffle": 0.19,
        "roughness": 0.53,
        "resonance": 0,
        "presence": 0.7,
        "variation": 0.8,
        "organic": 1,
        "burble": 0.18
      },
      "mixer": {
        "exhaust": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "intake": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "turbo": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "relief": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "backfire": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        }
      },
      "render": {
        "rpm": 1030,
        "load": 0.12,
        "seconds": 3,
        "releaseAt": null
      }
    }
  },
  {
    "id": "caetech-flat6",
    "config": {
      "kind": "caetech-soundworks",
      "version": 1,
      "name": "Caetech 2.9 Flat6 EVO",
      "coreVersion": "studio-research-34",
      "definition": {
        "schemaVersion": 2,
        "cylinders": 6,
        "boreMm": 83,
        "strokeMm": 92,
        "compression": 9.5,
        "idle": 1780,
        "redline": 9500,
        "firingOrder": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "runnerLengths": [
          0.717183502722483,
          0.723483502722483,
          0.6919304770846166,
          0.6982304770846167,
          0.6802642767696139,
          0.686564276769614
        ],
        "runnerDiameter": 0.04020000000000001,
        "exhaustLength": 1.8,
        "exhaustDiameter": 0.0889,
        "exhaustKelvin": 750,
        "seed": 25,
        "master": 0.32,
        "intake": {
          "enabled": true,
          "profile": "custom",
          "manifold": "itb",
          "filter": "open",
          "runnerLength": 0.755,
          "shortLength": 0.16,
          "runnerDiameter": 0.076,
          "plenumVolume": 3,
          "resonance": 0.67,
          "airAmount": 0.55,
          "filterDamping": 0.53,
          "variable": false,
          "switchRpm": 4500
        },
        "components": {
          "enabled": true,
          "ecosystem": "manual",
          "layout": "flat",
          "count": 6,
          "fuel": "gasoline",
          "head": "dohc",
          "valves": 5,
          "blockMaterial": "alSiLight",
          "headMaterial": "AluStandard",
          "crankMaterial": "forged",
          "flatPlane": false,
          "cam": 1.26,
          "springs": 0.63,
          "balance": 0.5,
          "vvt": "intake",
          "vvl": true,
          "vvlCam": 2,
          "vvlRpm": 6800,
          "fuelSystem": "direct",
          "throttles": "single",
          "intake": "standard-mid",
          "intakeSize": 0.5,
          "header": "long-tube",
          "headerSize": 0.5,
          "cat": "high",
          "muffler1": "straight",
          "muffler2": "straight",
          "exhaustCount": 2,
          "bypass": true,
          "diameterIndex": 19,
          "autoIdle": true,
          "rotorR": 105,
          "rotorE": 15,
          "rotorB": 80,
          "useResults": true,
          "intakeNoise": 45,
          "exhaustNoise": 60,
          "reference": "automation-documentation"
        },
        "crankshaftProfile": "custom",
        "fuel": "gasoline",
        "dieselClatter": 0.7,
        "benchInertia": 1,
        "strokes": 4,
        "wNarrowAngle": 15,
        "architecture": "flat",
        "bankAngle": 180,
        "cylinderNumbering": "alternating",
        "sourceCharacter": "twoStroke",
        "exhaustProfile": "tubular",
        "runnerBaseLength": 0.48,
        "runnerEqualization": 0.65,
        "eventAngles": [
          0,
          120,
          240,
          360,
          480,
          600
        ],
        "rotorVolumeCm3": 655,
        "pulseWidthDegrees": 99.5,
        "muffler": 0.51,
        "turboType": "parallel",
        "turboSize": 1.16,
        "superchargerRatio": 2,
        "superchargerBoostBar": 0.6,
        "collectorLength": 0.25,
        "collectorDiameter": 0.0887,
        "exhaustTopology": "dual-bank",
        "bankBalance": 0,
        "bankMap": [
          0,
          1,
          0,
          1,
          0,
          1
        ],
        "bankLengths": [
          0.45,
          0.55
        ],
        "bankDiameters": [
          0.055,
          0.055
        ],
        "limiter": {
          "method": "combined",
          "style": "hard",
          "bandRpm": 250,
          "hysteresisRpm": 50,
          "holdMs": 10,
          "cadenceHz": 24,
          "depth": 1,
          "irregularity": 0,
          "returnMs": 0
        },
        "exhaustRoute": [
          {
            "type": "straight",
            "lengthM": 1.8
          }
        ],
        "exhaustBends": []
      },
      "sound": {
        "turboTone": 0,
        "turboAir": 0.5,
        "superchargerWhine": 0.7,
        "reliefTone": 0,
        "reliefDuration": 0.5,
        "backfireTone": 0.3,
        "backfireDuration": 0.51,
        "backfireRate": 0.42,
        "wastegateTone": -0.52,
        "turbo": 0.29,
        "relief": 0.35,
        "backfire": 0.44,
        "reliefStyle": "dual",
        "dieselReleaseStyle": "chuff",
        "wastegateStyle": "internal",
        "wastegate": 0.46,
        "wastegateThreshold": 0.15,
        "flutterStyle": "short",
        "flutter": 0.36,
        "flutterRate": 0.5
      },
      "tone": {
        "gainDb": 4.2,
        "openness": 1,
        "tone": -0.55,
        "body": 1,
        "muffle": 0,
        "roughness": 0.39,
        "resonance": 0.36,
        "presence": 0.55,
        "variation": 0.42,
        "organic": 0.68,
        "burble": 0.3
      },
      "mixer": {
        "exhaust": {
          "gainDb": 3.6,
          "mute": false,
          "solo": false
        },
        "intake": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "turbo": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "relief": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "backfire": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        },
        "mechanical": {
          "gainDb": 0,
          "mute": false,
          "solo": false
        }
      },
      "render": {
        "rpm": 6960,
        "load": 0.7,
        "seconds": 3,
        "releaseAt": null
      }
    }
  }
];
export const caetechSuggestions=Object.freeze(snapshots.map(({id,config:c})=>Object.freeze({id,name:c.name,architecture:c.definition.architecture,cylinders:c.definition.cylinders,litres:sweptVolume(c.definition)/1000,sourceCoreVersion:c.coreVersion})));
export function caetechSuggestion(id){const found=snapshots.find(x=>x.id===id);if(!found)throw Error('Sugestão Caetech não encontrada.');const c=structuredClone(found.config);c.sourceCoreVersion=c.coreVersion;c.coreVersion=VERSION;c.definition=validate(manualizeConstruction(migrateDefinition(c.definition)));return c;}
export function mountCaetechSuggestions({load}){const root=document.getElementById('caetech-suggestions');if(!root)return;const ns='http://www.w3.org/2000/svg';root.replaceChildren();for(const item of caetechSuggestions){const button=document.createElement('button');button.type='button';button.className='engine-card ms-card caetech-suggestion';button.dataset.caetechSuggestion=item.id;const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 100 62');svg.setAttribute('aria-hidden','true');const rows=item.architecture==='inline'?1:2,count=Math.ceil(item.cylinders/rows),pitch=Math.min(17,66/Math.max(1,count)),start=15;for(let i=0;i<item.cylinders;i++){const bank=rows===1?0:i%2,slot=rows===1?i:Math.floor(i/2),cell=document.createElementNS(ns,'rect');cell.setAttribute('x',start+slot*pitch+(item.architecture==='vr'&&bank===1?pitch/2:0));cell.setAttribute('y',rows===1?20:bank===0?10:33);cell.setAttribute('width','10');cell.setAttribute('height','15');cell.setAttribute('rx','2');svg.append(cell);}const title=document.createElement('strong');title.textContent=item.name;const detail=document.createElement('small');detail.textContent=(item.architecture==='vr'?'VR':item.architecture==='flat'?'Flat ':'I')+item.cylinders+' · '+item.litres.toLocaleString('pt-BR',{maximumFractionDigits:2})+' L';button.append(svg,title,detail);button.addEventListener('click',async()=>{button.disabled=true;try{await load(caetechSuggestion(item.id));document.getElementById('caetech-suggestion-status').textContent=item.name+' carregado com a afinação salva pelo autor.';}catch(error){document.getElementById('caetech-suggestion-status').textContent='Não foi possível carregar: '+error.message;}finally{button.disabled=false;}});root.append(button);}}
