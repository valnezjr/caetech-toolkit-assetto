export const defaultTone=Object.freeze({gainDb:0,openness:0,tone:0,body:0,muffle:0,roughness:0,resonance:0.5,presence:0,variation:0,organic:0,burble:0});
const keys=Object.keys(defaultTone);
// Small-signal response of the actual split-band filters, excluding limiter/source/network.
export function toneResponse(options,rate,hz){
  const t={...defaultTone,...options},w=2*Math.PI*hz/rate;
  const low=f=>{const a=1-Math.exp(-2*Math.PI*f/rate),re=1-(1-a)*Math.cos(w),im=(1-a)*Math.sin(w),den=re*re+im*im;return [a*re/den,-a*im/den];};
  const l=low(350),m=low(2500),b=low(65),d=low(10000*0.065**t.muffle),bass=10**(-t.tone*5/20),treble=10**(t.tone*5/20),body=t.body*1.8,rough=t.roughness*0.65;
  const presence=10**(t.presence*6/20);const re=l[0]*bass+(m[0]-l[0])*presence+(1-m[0])*(treble+rough)+(l[0]-b[0])*body,im=l[1]*bass+(m[1]-l[1])*presence-m[1]*(treble+rough)+(l[1]-b[1])*body;
  return 20*Math.log10(Math.max(1e-8,Math.hypot(re,im)*Math.hypot(...d)))+t.gainDb;
}
export class Tone {
  constructor(rate){this.rate=rate;this.target={...defaultTone};this.mix={...defaultTone};this.low=0;this.mid=0;this.bottom=0;this.damped=0;this.limited=0;this.gain=1;this.bass=1;this.treble=1;this.damping=1-Math.exp(-2*Math.PI*10000/rate);this.presence=1;this.targetPresence=1;this.targetGain=1;this.targetBass=1;this.targetTreble=1;this.targetDamping=this.damping;this.smooth=1-Math.exp(-1/(0.035*rate));this.a=1-Math.exp(-2*Math.PI*350/rate);this.b=1-Math.exp(-2*Math.PI*2500/rate);this.c=1-Math.exp(-2*Math.PI*65/rate);}
  configure(options){for(const k of keys)if(Number.isFinite(options?.[k]))this.target[k]=Math.max(k==='gainDb'?-12:(k==='tone'||k==='presence')?-1:0,Math.min(k==='gainDb'?18:1,options[k]));this.targetPresence=10**(this.target.presence*6/20);this.targetGain=10**(this.target.gainDb/20);this.targetBass=10**(-this.target.tone*5/20);this.targetTreble=10**(this.target.tone*5/20);this.targetDamping=1-Math.exp(-2*Math.PI*(10000*(0.065**this.target.muffle))/this.rate);}
  advance(){for(const k of keys)this.mix[k]+=(this.target[k]-this.mix[k])*this.smooth;this.presence+=(this.targetPresence-this.presence)*this.smooth;this.gain+=(this.targetGain-this.gain)*this.smooth;this.bass+=(this.targetBass-this.bass)*this.smooth;this.treble+=(this.targetTreble-this.treble)*this.smooth;this.damping+=(this.targetDamping-this.damping)*this.smooth;}
  sample(x){this.low+=this.a*(x-this.low);this.mid+=this.b*(x-this.mid);this.bottom+=this.c*(x-this.bottom);let y=this.low*this.bass+(this.mid-this.low)*this.presence+(x-this.mid)*this.treble+(this.low-this.bottom)*this.mix.body*1.8+(x-this.mid)*this.mix.roughness*0.65;this.damped+=this.damping*(y-this.damped);y=this.damped*this.gain;
    // Safety knee at the common reference gain; preview monitor can add up to 8x.
    if(Math.abs(y)>0.112){this.limited++;y=Math.sign(y)*(0.112+0.0129*Math.tanh((Math.abs(y)-0.112)/0.0129));}return y;
  }
}
