import {render} from './core.mjs?v=4c1d9f87301b';
import {wav24} from './wav.mjs?v=4c1d9f87301b';
self.onmessage=({data})=>{try{const result=render({definition:data.definition,rpm:data.rpm,load:data.load,sound:data.sound,tone:data.tone,mixer:data.mixer,releaseAt:data.release?1.5:null,seconds:3});const bytes=wav24(result.audio);self.postMessage({bytes},[bytes.buffer]);}catch(error){self.postMessage({error:error.message});}};
