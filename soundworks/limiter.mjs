export function limiterConfig(input={}){const c={method:input.method??'off',style:input.style??'hard',bandRpm:input.bandRpm??250,hysteresisRpm:input.hysteresisRpm??180,holdMs:input.holdMs??25};if(!['off','fuel','ignition','combined'].includes(c.method)||!['hard','soft'].includes(c.style))throw Error('Método/estratégia de corte inválido');for(const [k,a,b]of [['bandRpm',50,1000],['hysteresisRpm',20,800],['holdMs',0,150]])if(!Number.isFinite(c[k])||c[k]<a||c[k]>b)throw Error('Parâmetro de corte inválido: '+k);return c;}
// Event suppression + hysteresis. Not an ECU or a combustion/torque simulation.
export class Limiter {
  constructor(rate,redline,input){this.c=limiterConfig(input);this.rate=rate;this.redline=redline;this.active=false;this.hold=0;this.fraction=0;this.accumulator=0;this.cutEvents=0;this.fuelCut=false;this.ignitionCut=false;}
  update(rpm){if(this.c.method==='off'){this.fraction=0;return;}if(this.hold>0)this.hold--;if(rpm>=this.redline-0.25){this.active=true;this.hold=Math.max(this.hold,this.rate*this.c.holdMs/1000);}else if(rpm<this.redline-this.c.hysteresisRpm&&this.hold<=0)this.active=false;
    this.fraction=this.active?1:this.c.style==='soft'?Math.max(0,Math.min(0.95,(rpm-(this.redline-this.c.bandRpm))/this.c.bandRpm)):0;
  }
  firingAllowed(){if(this.c.method==='off'){this.fuelCut=false;this.ignitionCut=false;return 1;}this.accumulator+=this.fraction;const cut=this.accumulator>=1;if(cut)this.accumulator-=1;this.fuelCut=cut&&this.c.method!=='ignition';this.ignitionCut=cut&&this.c.method!=='fuel';if(cut)this.cutEvents++;return cut?0:1;}
}
