import {checkedConfig} from './render-tools.mjs?v=70c60ac78533';
import {migrateDefinition} from './definition.mjs?v=70c60ac78533';
import {exhaustGeometry} from './exhaust.mjs?v=70c60ac78533';
import {defaultSound} from './sound-design.mjs?v=70c60ac78533';
import {defaultTone} from './tone.mjs?v=70c60ac78533';
import {cleanMixer} from './mixer.mjs?v=70c60ac78533';
export function projectConfigKey(config){if(!config)return '';const d=migrateDefinition(config.definition),g=exhaustGeometry(d),sort=x=>Array.isArray(x)?x.map(sort):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,sort(x[k])])):x;return JSON.stringify(sort({definition:{...d,exhaustRoute:g.segments,exhaustLength:g.length,exhaustBends:[]},sound:{...defaultSound,...config.sound},tone:{...defaultTone,...config.tone},mixer:cleanMixer(config.mixer),perspective:{mode:config.perspective?.mode??'source'}}));}
export const copy=x=>structuredClone(x);
export class History {
  constructor(initial,limit=60){this.states=[copy(initial)];this.index=0;this.limit=limit;}
  push(value){if(JSON.stringify(value)===JSON.stringify(this.states[this.index]))return false;this.states.splice(this.index+1);this.states.push(copy(value));if(this.states.length>this.limit)this.states.shift();this.index=this.states.length-1;return true;}
  undo(){if(this.index>0)this.index--;return copy(this.states[this.index]);}redo(){if(this.index<this.states.length-1)this.index++;return copy(this.states[this.index]);}
}
export class ProjectDB {
  async open(){if(this.db)return this.db;this.db=await new Promise((resolve,reject)=>{const req=indexedDB.open('caetech-soundworks',1);req.onupgradeneeded=()=>{req.result.createObjectStore('projects',{keyPath:'id'});req.result.createObjectStore('sessions',{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});return this.db;}
  async request(store,method,value){const db=await this.open();return new Promise((resolve,reject)=>{const tx=db.transaction(store,method==='getAll'||method==='get'?'readonly':'readwrite'),req=tx.objectStore(store)[method](value);let result;req.onsuccess=()=>{result=req.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Gravação cancelada'));});}
  async save(project){if(!project||typeof project.id!=='string'||typeof project.name!=='string'||!project.name.trim()||project.name.length>80)throw Error('Nome de projeto: 1–80 caracteres');checkedConfig(project.config);const next={...project,name:project.name.trim(),updated:Date.now()};await this.request('projects','put',next);return next;}
  async list(){return (await this.request('projects','getAll')).sort((a,b)=>b.updated-a.updated);}
  async session(value){if(!(value.audio instanceof Float32Array)||!Number.isInteger(value.frames)||value.frames<1||value.frames>value.audio.length||!Number.isFinite(value.sampleRate)||value.sampleRate<32000||value.sampleRate>192000||value.frames/value.sampleRate>120.01)throw Error('Sessão inválida');return this.request('sessions','put',value);}
}
