// Startup uses the configured engine's own pressure source and exhaust network.
// This envelope describes cranking/catching, not a battery or starter-motor solver.
export class EngineStarter {
 constructor(d){this.idle=d.idle;this.duration=d.fuel==='diesel'?1.25:d.architecture==='wankel'?1.1:1;this.crankEnd=this.duration*.68;this.age=0;this.done=false;this.state={rpm:180,load:.16,gain:0,progress:0,phase:'cranking'};}
 advance(dt){this.age+=dt;const t=this.age,s=this.state;s.progress=Math.min(1,t/this.duration);const catchMix=Math.max(0,Math.min(1,(t-this.crankEnd)/(this.duration-this.crankEnd))),blend=catchMix*catchMix*(3-2*catchMix);s.rpm=(180+70*Math.min(1,t/.3))*(1-blend)+this.idle*(1+.08*Math.sin(Math.PI*catchMix))*blend;s.load=.16+.12*blend;s.gain=Math.min(1,t/.025)*(.28+.72*blend);s.phase=catchMix>0?'catching':'cranking';this.done=t>=this.duration;if(this.done){s.rpm=this.idle;s.gain=1;s.phase='running';}return s;}
}
