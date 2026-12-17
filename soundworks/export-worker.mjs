import {render} from './core.mjs?v=a93044d12ccf';
import {wav24} from './wav.mjs?v=a93044d12ccf';
self.onmessage=({data})=>{try{const result=render({definition:data.definition,rpm:data.rpm,load:data.load,sound:data.sound,tone:data.tone,mixer:data.mixer,releaseAt:data.release?1.5:null,seconds:3});const bytes=wav24(result.audio);self.postMessage({bytes},[bytes.buffer]);}catch(error){self.postMessage({error:error.message});}};
