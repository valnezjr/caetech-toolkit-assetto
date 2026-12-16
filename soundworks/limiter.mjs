export function limiterConfig(input={}){const c={method:input.method??'off',style:input.style??'hard',bandRpm:input.bandRpm??250,hysteresisRpm:input.hysteresisRpm??180,holdMs:input.holdMs??25,cadenceHz:input.cadenceHz??0,depth:input.depth??1,irregularity:input.irregularity??0,returnMs:input.returnMs??0};if(!['off','fuel','ignition','combined'].includes(c.method)||!['hard','soft'].includes(c.style))throw Error('Método/estratégia de corte inválido');for(const [k,a,b]of [['bandRpm',50,1000],['hysteresisRpm',20,800],['holdMs',0,150],['cadenceHz',0,30],['depth',0,1],['irregularity',0,1],['returnMs',0,200]])if(!Number.isFinite(c[k])||c[k]<a||c[k]>b)throw Error('Parâmetro de corte inválido: '+k);return c;}
// Event suppression + hysteresis. Not an ECU or a combustion/torque simulation.
export class Limiter {
  constructor(rate,redline,input){this.c=limiterConfig(input);this.rate=rate;this.redline=redline;this.active=false;this.hold=0;this.fraction=0;this.accumulator=0;this.cutEvents=0;this.fuelCut=false;this.ignitionCut=false;this.phase=0;this.periodScale=1;this.noise=731;this.releaseCoefficient=this.c.returnMs?Math.exp(-1/(rate*this.c.returnMs/1000)):0;}
  update(rpm){if(this.c.method==='off'){this.fraction=0;return;}if(this.hold>0)this.hold--;if(rpm>=this.redline-0.25){this.active=true;this.hold=Math.max(this.hold,this.rate*this.c.holdMs/1000);}else if(rpm<this.redline-this.c.hysteresisRpm&&this.hold<=0)this.active=false;
    let target=this.active?1:this.c.style==='soft'?Math.max(0,Math.min(0.95,(rpm-(this.redline-this.c.bandRpm))/this.c.bandRpm)):0;
    if(target>0&&this.c.cadenceHz>0){
      this.phase+=this.c.cadenceHz*this.periodScale/this.rate;
      if(this.phase>=1){this.phase-=1;this.noise=(Math.imul(this.noise,1664525)+1013904223)>>>0;this.periodScale=1+this.c.irregularity*(this.noise/4294967296*2-1)*0.45;}
      if(this.phase>=0.5)target=0;
    }else if(target===0){this.phase=0;}
    target*=this.c.depth;
    this.fraction=target>=this.fraction?target:target+(this.fraction-target)*this.releaseCoefficient;
    if(this.fraction<1e-8)this.fraction=0;
  }
  firingAllowed(){if(this.c.method==='off'){this.fuelCut=false;this.ignitionCut=false;return 1;}this.accumulator+=this.fraction;const cut=this.accumulator>=1;if(cut)this.accumulator-=1;this.fuelCut=cut&&this.c.method!=='ignition';this.ignitionCut=cut&&this.c.method!=='fuel';if(cut)this.cutEvents++;return cut?0:1;}
}
