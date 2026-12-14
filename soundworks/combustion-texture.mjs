// Seeded source texture: cycle variation and pressure grain, before the exhaust network.
// A sound-design model, not a simulation of combustion chemistry or mechanical misfires.
export class CombustionTexture {
  constructor(rate,count,seed){this.rng=(seed^0x6d2b79f5)>>>0||1;this.timing=new Float64Array(count);this.level=new Float64Array(count);this.shape=new Float64Array(count);this.identity=new Float64Array(count);this.fast=new Float64Array(count);this.slow=new Float64Array(count);this.edge=new Float64Array(count);this.bubble=new Float64Array(count);this.cluster=0;this.clusterTarget=0;this.remaining=0;this.a=1-Math.exp(-2*Math.PI*950/rate);this.b=1-Math.exp(-2*Math.PI*110/rate);this.c=1-Math.exp(-2*Math.PI*4200/rate);for(let i=0;i<count;i++)this.identity[i]=this.random();}
  random(){let x=this.rng;x^=x<<13;x^=x>>>17;x^=x<<5;this.rng=x>>>0;return this.rng/4294967296*2-1;}
  fire(i){this.timing[i]=.68*this.timing[i]+.32*this.random();this.level[i]=.55*this.level[i]+.45*this.random();this.shape[i]=.7*this.shape[i]+.3*this.random();if(this.remaining--<=0){this.clusterTarget=this.random();this.remaining=1+Math.floor((this.random()+1)*1.5);}this.cluster=.55*this.cluster+.45*this.clusterTarget;this.bubble[i]=this.cluster;}
  pulse(i,phase,start,width,cycle,organic,burble,plain,rpm,idle,redline,load){
    const random=this.random();this.fast[i]+=this.a*(random-this.fast[i]);this.slow[i]+=this.b*(random-this.slow[i]);this.edge[i]+=this.c*(random-this.edge[i]);
    const shift=(organic*3+burble*1.5)*this.timing[i]/cycle,w=width*(1+organic*(.05*this.identity[i]+.1*this.shape[i])),t=(phase-start-shift+1)%1,u=t/w;
    let source=plain;
    if(organic>0||burble>0){source=u<1?Math.sin(Math.PI*u)**2*Math.exp(-u/.42857):0;if(organic>0&&u<1)source*=1+organic*(.16*this.level[i]+.12*Math.sin(3*Math.PI*u+this.identity[i])*Math.sin(Math.PI*u)+.12*(this.edge[i]-this.fast[i]));}
    // Grouped stronger/weaker pulses, with low/mid grain carried by the gas pulse.
    // No skipped firing, no global tremolo oscillator and no backfire event.
    const speed=Math.min(1,Math.max(0,(rpm-idle)/(redline-idle))),amount=burble*(1-.65*speed)*(.65+.35*load);
    source*=1+amount*(.65*this.bubble[i]+.2*this.level[i]);
    if(amount>0&&u<1.8){const envelope=Math.sin(Math.PI*Math.min(1,u/1.8))**2*Math.exp(-u*1.1);source+=amount*.32*envelope*(this.fast[i]-this.slow[i]);}
    return source;
  }
}
