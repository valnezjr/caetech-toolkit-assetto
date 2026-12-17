import {matrixPackage,compareLevels} from './render-tools.mjs?v=70c60ac78533';
import {wav24} from './wav.mjs?v=70c60ac78533';
import {makeZip} from './zip.mjs?v=70c60ac78533';
import {render} from './core.mjs?v=70c60ac78533';
import {spectrum} from './analysis.mjs?v=70c60ac78533';
let cancelled=false,busy=false;
self.onmessage=async({data})=>{if(data.type==='cancel'){cancelled=true;return;}if(busy){self.postMessage({error:'Renderizador ocupado'});return;}busy=true;cancelled=false;try{
  if(data.type==='probe'){const c=data.config,r=render({definition:c.definition,sound:c.sound,tone:c.tone,mixer:c.mixer,perspective:c.perspective,rpm:data.rpm,load:0.75,seconds:3}),analysis=spectrum(r.audio,48000),bytes=wav24(r.audio);self.postMessage({bytes,analysis},[bytes.buffer,analysis.bins.buffer]);}
  else if(data.type==='compare'){self.postMessage({levels:compareLevels(data.a,data.b)});}
  else if(data.type==='session'){const audio=new Float32Array(data.audio.buffer,data.audio.byteOffset,data.frames),bytes=wav24(audio,data.sampleRate),files=new Map([['session.wav',bytes],['session.json',JSON.stringify({config:data.config,sampleRate:data.sampleRate,frames:data.frames,seconds:data.frames/data.sampleRate,monitorIncluded:false,trajectoryColumns:['seconds','targetRPM','load','throttle'],trajectory:Array.from(data.curve.subarray(0,data.curveFrames*4))},null,2)]]);const zip=makeZip(files);self.postMessage({zip},[zip.buffer]);}
  else if(data.type==='matrix'){const result=await matrixPackage(data.config,data.options,p=>self.postMessage({progress:p}),()=>cancelled);self.postMessage({zip:result.zip,manifest:result.manifest},[result.zip.buffer]);}
  else throw Error('Operação desconhecida');
}catch(error){self.postMessage({error:error.message});}finally{busy=false;}};
