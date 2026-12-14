export const channelIds=Object.freeze(['exhaust','intake','turbo','relief','backfire']);
export const channelNames=Object.freeze(['Escape / ronco','Admissão','Turbo','Alívio','Estalos']);
export function cleanMixer(input={}){const result={};for(const id of channelIds){const v=input?.[id]||{};result[id]={gainDb:Number.isFinite(v.gainDb)?Math.max(-48,Math.min(12,v.gainDb)):0,mute:v.mute===true,solo:v.solo===true};}return result;}
export class Mixer {
  constructor(rate){this.config=cleanMixer();this.gains=new Float64Array(5).fill(1);this.targets=new Float64Array(5).fill(1);this.peaks=new Float32Array(5);this.smooth=1-Math.exp(-1/(0.025*rate));}
  configure(input){this.config=cleanMixer(input);const solo=channelIds.some(id=>this.config[id].solo);for(let i=0;i<5;i++){const c=this.config[channelIds[i]];this.targets[i]=c.mute||(solo&&!c.solo)?0:10**(c.gainDb/20);}}
  sample(channels){let total=0;for(let i=0;i<5;i++){this.gains[i]+=(this.targets[i]-this.gains[i])*this.smooth;const x=channels[i]*this.gains[i];this.peaks[i]=Math.max(Math.abs(x),this.peaks[i]*0.9994);total+=x;}return total;}
}
