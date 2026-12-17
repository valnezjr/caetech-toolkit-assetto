// Seeded source texture: cycle variation and pressure grain, before the exhaust network.
// A sound-design model, not a simulation of combustion chemistry or mechanical misfires.
export class CombustionTexture {
  constructor(rate,count,seed,character='standard'){this.twoStroke=character==='twoStroke';this.attackBase=character==='multi'?.04:character==='rotary'?.07:character==='compact'?.018:.025;this.decayBase=character==='multi'?.22:character==='rotary'?.46:character==='compact'?.34:.26;this.pressureScale=character==='multi'?.95:character==='rotary'?.46:character==='compact'?.61:.7;this.tailLimit=character==='multi'?1.6:character==='rotary'?2.2:1.8;this.timingScale=character==='rotary'?.3:1;this.levelVariation=character==='multi'?.26:character==='rotary'?.08:.2;this.grainGain=character==='rotary'?.5:1;this.noiseDecay=character==='rotary'?.95:.65;this.rng=(seed^0x6d2b79f5)>>>0||1;this.timing=new Float64Array(count);this.level=new Float64Array(count);this.shape=new Float64Array(count);this.identity=new Float64Array(count);this.fast=new Float64Array(count);this.slow=new Float64Array(count);this.edge=new Float64Array(count);this.bubble=new Float64Array(count);this.cluster=0;this.clusterTarget=0;this.remaining=0;this.a=1-Math.exp(-2*Math.PI*950/rate);this.b=1-Math.exp(-2*Math.PI*110/rate);this.c=1-Math.exp(-2*Math.PI*4200/rate);const profile={six:[.026,.32,.67,1.9,.14,.6],ten:[.04,.25,.86,1.75,.13,.5],line:[.027,.3,.7,1.9,.14,.65],flat:[.032,.3,.66,1.9,.11,.75],vr:[.027,.3,.68,1.9,.12,.7],wide:[.045,.23,.9,1.65,.1,.55],twoStroke:[.016,.39,.56,2.2,.14,.55]}[character];this.revised=!!profile;if(profile){[this.attackBase,this.decayBase,this.pressureScale,this.tailLimit,this.levelVariation,this.grainGain]=profile;this.noiseDecay=character==='twoStroke'?.85:.55;}for(let i=0;i<count;i++)this.identity[i]=this.random();}
  random(){let x=this.rng;x^=x<<13;x^=x>>>17;x^=x<<5;this.rng=x>>>0;return this.rng/4294967296*2-1;}
  fire(i){this.timing[i]=.68*this.timing[i]+.32*this.random();this.level[i]=.55*this.level[i]+.45*this.random();this.shape[i]=.7*this.shape[i]+.3*this.random();if(this.remaining--<=0){this.clusterTarget=this.random();this.remaining=1+Math.floor((this.random()+1)*1.5);}this.cluster=.55*this.cluster+.45*this.clusterTarget;this.bubble[i]=this.cluster;}
  pulse(i,phase,start,width,cycle,organic,burble,plain,rpm,idle,redline,load){
    const random=this.random();this.fast[i]+=this.a*(random-this.fast[i]);this.slow[i]+=this.b*(random-this.slow[i]);this.edge[i]+=this.c*(random-this.edge[i]);
    const shift=(organic*(6+6*(1-load))*this.timingScale+burble*1.5)*this.timing[i]/cycle,w=width*(1+organic*(.08*this.identity[i]+.18*this.shape[i])),t=(phase-start-shift+1)%1,u=t/w;
    if(this.twoStroke){
      // Original port-release source. Bipolar blowdown and scavenging tail,
      // followed by the existing exhaust network; not a calibrated expansion chamber.
      const speed=Math.min(1,Math.max(0,(rpm-idle)/Math.max(1,redline-idle))),jitter=.3*organic*(1-.7*speed)*this.timing[i]/cycle;
      const v=((phase-start-jitter+1)%1)/(width*(.82+.06*this.shape[i]));
      if(v>=1.45)return 0;
      const window=(1-(v/1.45)**2)**2,front=1-Math.exp(-v/.018);
      const release=.8*front*front*Math.exp(-v/.16),negative=Math.max(0,v-.11),returning=Math.max(0,v-.38);
      const rarefaction=.3*(1-Math.exp(-negative/.055))**2*Math.exp(-negative/.24);
      const rebound=.16*(1-Math.exp(-returning/.08))**2*Math.exp(-returning/.25);
      const variation=1+(.22-.16*speed)*organic*this.level[i]+.08*burble*(1-speed)*this.bubble[i];
      const grain=(this.edge[i]-this.fast[i])*.08+(this.fast[i]-this.slow[i])*.1;
      return window*((release-rarefaction+rebound)*variation+(.04+.1*load)*front*Math.exp(-v/.3)*grain);
    }
    let source=plain;
    if(organic>0||burble>0){
      const smooth=u<1?Math.sin(Math.PI*u)**2*Math.exp(-u/.42857):0;
      source=smooth;
      if(organic>0&&u<this.tailLimit){
        // Asymmetric pressure front and decaying gas tail, instead of repeating
        // one smooth sinusoidal bump. Original synthesis, not measured pressure.
        const attack=this.attackBase+.008*this.shape[i],decay=this.decayBase+.035*this.identity[i]+.04*this.shape[i];
        const window=Math.max(0,1-(u/this.tailLimit)**2)**2;
        const front=1-Math.exp(-u/attack);let pressure=this.pressureScale*front*front*Math.exp(-u/decay)*window;
        if(this.revised){
          // Separate fast blowdown and a softer, cycle-varying burn tail. The tail
          // follows the cylinder event, without adding a periodic modulation layer.
          const delay=.08+.08*(1-load)+.03*this.shape[i],v=Math.max(0,u-delay),tailFront=1-Math.exp(-v/(.09+.02*this.identity[i]));
          const tail=this.pressureScale*tailFront*tailFront*Math.exp(-v/(.38+.06*this.shape[i]))*window;
          const blend=.16+.06*(1-load)+.04*this.level[i];pressure=pressure*(1-blend)+tail*blend;
        }
        const grain=this.revised?(this.edge[i]-this.fast[i])*.055+(this.fast[i]-this.slow[i])*.24:(this.edge[i]-this.fast[i])*.24+(this.fast[i]-this.slow[i])*.16;
        source=smooth*(1-organic)+organic*pressure*(1+this.levelVariation*this.level[i]+.06*this.identity[i]);
        source+=organic*(.08+.18*load)*front*window*Math.exp(-u/this.noiseDecay)*grain*this.grainGain;
      }else if(organic>0)source=smooth*(1-organic);
    }
    // Grouped stronger/weaker pulses, with low/mid grain carried by the gas pulse.
    // No skipped firing, no global tremolo oscillator and no backfire event.
    const speed=Math.min(1,Math.max(0,(rpm-idle)/(redline-idle))),amount=burble*(1-.65*speed)*(.65+.35*load);
    source*=1+amount*(.65*this.bubble[i]+.2*this.level[i]);
    if(amount>0&&u<1.8){const envelope=Math.sin(Math.PI*Math.min(1,u/1.8))**2*Math.exp(-u*1.1);source+=amount*.32*envelope*(this.fast[i]-this.slow[i]);}
    return source;
  }
}

// Original acoustic approximation of diesel pressure: variable front, burn tail
// and event-gated grain. No injection map, measured engine or thermodynamics.
export class DieselPressure {
 constructor(rate,count,seed,strokes=4){
  this.strokes=strokes;this.rate=rate;this.clatterSeed=(seed^0x19d3ab75)>>>0||1;
  this.age=new Float64Array(count).fill(1);this.hit=new Float64Array(count);this.speedBlend=new Float64Array(count);
  // Broad, damped structural bands. Frequencies stay in Hz as firing rate changes.
  // Original approximation: these are not measured modes of a specific block.
  this.modes=[[430,.8,.55],[950,1.2,.32],[1800,1.4,.13]].map(([hz,q,gain])=>{
   const w=2*Math.PI*hz/rate,alpha=Math.sin(w)/(2*q),a0=1+alpha;
   return {b:alpha/a0,a1:-2*Math.cos(w)/a0,a2:(1-alpha)/a0,gain,x1:new Float64Array(count),x2:new Float64Array(count),y1:new Float64Array(count),y2:new Float64Array(count)};
  });
  this.rng=(seed^0x51ed270b)>>>0||1;this.level=new Float64Array(count).fill(1);this.fast=new Float64Array(count);this.slow=new Float64Array(count);this.a=1-Math.exp(-2*Math.PI*4800/rate);this.b=1-Math.exp(-2*Math.PI*1100/rate);
 }
 random(){let x=this.rng;x^=x<<13;x^=x>>>17;x^=x<<5;this.rng=x>>>0;return this.rng/4294967296*2-1;}
 fire(i,allowed=1,load=.7,speedRatio=1){this.level[i]=.65*this.level[i]+.35*(1+.18*this.random());if(allowed){const speed=Math.max(0,Math.min(1,(speedRatio-1)/2));this.speedBlend[i]=speed*speed*(3-2*speed);this.age[i]=-.0001-.00025*(this.clatterRandom()+1)/2;this.hit[i]=allowed*(.6+.4*load)*(1+.2*this.clatterRandom());}}
 clatterRandom(){let x=this.clatterSeed;x^=x<<13;x^=x>>>17;x^=x<<5;this.clatterSeed=x>>>0;return this.clatterSeed/4294967296*2-1;}
 mechanical(i){
  this.age[i]+=1/this.rate;const age=this.age[i];let excitation=0;
  if(age>=0&&age<.004){
   const u=age/(.00024+.00008*this.speedBlend[i]),tail=1-(age/.004)**2;
   // Brief pressure impact drives a decaying block response, rather than a long noise burst.
   excitation=this.hit[i]*u*u*Math.exp(2-2*u)*tail*tail*(1+.05*this.clatterRandom());
  }
  let body=0;
  for(const m of this.modes){
   const y=m.b*(excitation-m.x2[i])-m.a1*m.y1[i]-m.a2*m.y2[i];
   m.x2[i]=m.x1[i];m.x1[i]=excitation;m.y2[i]=m.y1[i];m.y1[i]=y;body+=m.gain*y;
  }
  return body*.44;
 }
 sample(i,t,width,load,organic=0){const noise=this.random();this.fast[i]+=this.a*(noise-this.fast[i]);this.slow[i]+=this.b*(noise-this.slow[i]);const u=t/(width*(1+.12*organic*(this.level[i]-1)));if(u>=1.6)return 0;const two=this.strokes===2,attack=1-Math.exp(-u/(two?.04:.05)),window=(1-(u/1.6)**2)**2,body=.65*attack*attack*(.78*Math.exp(-u/(two?.34:.27))+.22*Math.exp(-u/(two?.85:.7)));return window*(body*this.level[i]+(.04+.12*load)*(1+.8*organic)*attack*Math.exp(-u/.32)*(this.fast[i]-this.slow[i]));}
}
