import {render} from './core.mjs?v=70c60ac78533';
import {wav24} from './wav.mjs?v=70c60ac78533';
self.onmessage=({data})=>{try{const result=render({definition:data.definition,rpm:data.rpm,load:data.load,sound:data.sound,tone:data.tone,mixer:data.mixer,perspective:data.perspective,releaseAt:data.release?1.5:null,seconds:3});const bytes=wav24(result.audio);self.postMessage({bytes},[bytes.buffer]);}catch(error){self.postMessage({error:error.message});}};
