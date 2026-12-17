import {fuelSystems} from './automation.mjs?v=79437b4f7605';
// Shared acoustic operating model. Nominal timing/flow relationships, not measured
// cylinder pressure, a torque solver, or a claim of manufacturer valve timing.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export class LoadTransition {
 constructor(rate){this.reference=.12;this.armed=false;this.up=1-Math.exp(-1/(.025*rate));this.down=1-Math.exp(-1/(.15*rate));}
 sample(load){load=clamp(load);this.reference+=(load-this.reference)*(load>this.reference?this.up:this.down);if(load>.45&&this.reference-load<.05)this.armed=true;if(this.armed&&this.reference-load>.16){this.armed=false;return true;}return false;}
}
export class OperatingModel {
 constructor(d,rate){this.d=d;this.rate=rate;this.cycle=d.architecture==='wankel'||d.strokes===2?360:720;this.kind=d.architecture==='wankel'?'rotary':d.strokes===2?(d.fuel==='diesel'?'uniflow':'two-stroke'):'four-stroke';this.diesel=d.fuel==='diesel';this.frame=0;this.load=.12;this.speed=0;this.previousRPM=d.idle;this.fuelCut=0;this.cutTarget=0;this.cutCoefficient=1-Math.exp(-1/(.06*rate));this.overrunActive=false;this.fallingHold=0;this.cam=d.components?.cam??d.automation?.cam??.4;this.smooth=1-Math.exp(-32/(.06*rate));this.rng=(d.seed^0x3c6ef372)>>>0||1;this.common=0;this.level=new Float64Array(d.cylinders).fill(1);this.start=new Float64Array(d.cylinders);this.width=new Float64Array(d.cylinders).fill(1);this.energy=new Float64Array(d.cylinders).fill(.27);this.combustion=new Float64Array(d.cylinders).fill(1);this.motoring=new Float64Array(d.cylinders);this.identity=new Float64Array(d.cylinders);for(let i=0;i<d.cylinders;i++)this.identity[i]=this.random()*.015;this.parameters={kind:this.kind,nominalTiming:true,rpm:d.idle,load:.12,speed:0,intakeOpen:360,intakeDuration:216,exhaustOpen:130,widthFactor:1,drive:.27,irregularity:1};this.update(d.idle,.12,0,null,true);for(let i=0;i<d.cylinders;i++)this.fire(i);}
 random(){let x=this.rng;x^=x<<13;x^=x>>>17;x^=x<<5;this.rng=x>>>0;return this.rng/4294967296*2-1;}
 update(rpm,load,boost=0,parts=null,force=false,variation=0){this.fuelCut+=(this.cutTarget-this.fuelCut)*this.cutCoefficient;const p=this.parameters;p.fuelCut=this.fuelCut;p.combustionGain=1-this.fuelCut;if(!force&&(this.frame++&31)!==0)return;this.variation=clamp(variation);const dt=32/this.rate,falling=(rpm-this.previousRPM)/dt<-25;this.previousRPM=rpm;const speed=clamp((rpm-this.d.idle)/Math.max(1,this.d.redline-this.d.idle));load=clamp(load);this.load+=(load-this.load)*this.smooth;this.speed+=(speed-this.speed)*this.smooth;const wanted=clamp(parts?.activeCam??this.d.components?.cam??this.d.automation?.cam??.4,0,1.4);this.cam+=(wanted-this.cam)*this.smooth;const vvt=this.d.components?.vvt??this.d.automation?.vvt??'none',advance=vvt==='none'?0:20*(1-this.speed)*this.load;
 let exhaustOpen=150-50*this.cam,intakeOpen=360-30*this.cam-advance,intakeDuration=180+90*this.cam;
 if(vvt==='all')exhaustOpen-=advance*.5;
 if(this.kind==='two-stroke'){exhaustOpen=105;intakeOpen=198;intakeDuration=144;}
 else if(this.kind==='uniflow'){exhaustOpen=110;intakeOpen=130;intakeDuration=100;}
 else if(this.kind==='rotary'){exhaustOpen=70;intakeOpen=173;intakeDuration=130;}
 // Idle-relative recovery band: never switch fuel solely at a fraction of
 // redline. Hysteresis prevents repeated cut/restart around the recovery point.
 const fuelSystem=this.d.components?.fuelSystem??this.d.automation?.fuelSystem??'multi',carb=!!fuelSystems[fuelSystem]?.carb,canCut=!carb&&(fuelSystem!=='mechanical'||this.diesel)&&this.kind!=='two-stroke';
 this.fallingHold=falling?.1:Math.max(0,this.fallingHold-dt);
 const span=Math.max(200,this.d.redline-this.d.idle),resumeBottom=this.d.idle+Math.min(span*.15,clamp(this.d.idle*.12,60,180)),resumeTop=Math.max(resumeBottom+80,this.d.idle+Math.min(span*.45,clamp(this.d.idle*.5,250,700))),engage=resumeTop+Math.min(150,span*.05);
 if(!canCut||load>.18||this.fallingHold===0||rpm<=resumeBottom)this.overrunActive=false;
 else if(load<.17&&rpm>engage)this.overrunActive=true;
 const fraction=clamp((rpm-resumeBottom)/Math.max(1,resumeTop-resumeBottom)),recovery=fraction*fraction*(3-2*fraction);
 this.cutTarget=this.overrunActive?recovery:0;
 const tau=this.cutTarget>this.fuelCut?.06:load>.18?.025:.18;this.cutCoefficient=1-Math.exp(-1/(tau*this.rate));
 p.state=this.cutTarget>.99?'overrun':this.fuelCut>.001?'idle-return':load>.65?'loaded':'light-load';p.resumeBottom=resumeBottom;p.resumeTop=resumeTop;

 const charge=.1+.9*this.load,referenceCharge=.1+.9*.75,breathing=1+.07*Math.sin(Math.PI*this.speed)-.04*this.speed*this.speed;
 p.rpm=rpm;p.load=this.load;p.speed=this.speed;p.exhaustOpen=exhaustOpen;p.intakeOpen=intakeOpen;p.intakeDuration=intakeDuration;p.widthFactor=clamp(1+.14*(.75-this.load)+.1*(.4-this.speed)+.06*(this.cam-.4),.8,1.25);p.drive=.9*(charge/referenceCharge)**.8*breathing*(1+.13*Math.max(0,boost));p.irregularity=.35+.65*(1-this.speed)*(.4+.6*(1-this.load));return p;}
 fire(i){const p=this.parameters;this.combustion[i]=p.combustionGain??1;this.motoring[i]=p.fuelCut??0;this.common=.88*this.common+.12*this.random();this.level[i]=.72*this.level[i]+.28*(1+((.025+.1*(this.variation??0))*this.common+(.025+.1*(this.variation??0))*this.random())*p.irregularity);this.start[i]=(p.exhaustOpen+this.random()*.7*p.irregularity)/this.cycle;this.width[i]=p.widthFactor*(1+this.identity[i]);this.energy[i]=p.drive*this.level[i];}
 inlet(phase){const p=this.parameters,t=((phase-p.intakeOpen/this.cycle)%1+1)%1,w=p.intakeDuration/this.cycle;if(t>=w)return 0;const x=Math.sin(Math.PI*t/w);return x*x;}
 // A motored cylinder still exchanges gas through its valves/ports after fuel
 // cut. Keep that periodic pressure source in the same exhaust network; never
 // replace it with free-running noise or fake combustion/backfires.
 pumping(t,width,scale,index=null){const p=this.parameters,cut=index===null?(p.fuelCut??0):this.motoring[index];if(cut<=0)return 0;
  const start=p.exhaustOpen,cycle=this.cycle,close=this.kind==='four-stroke'?360+30*this.cam:this.kind==='rotary'?220:250;
  const delay=Math.max(0,(this.kind==='four-stroke'?180:start)-start)/cycle,duration=Math.max(width,(close-start)/cycle),v=(t-delay)/Math.max(width,duration-delay);
  const swept=v>0&&v<1?Math.sin(Math.PI*v)**2:0,u=t/width;
  let opening=0;if(u>=0&&u<1.8){const front=1-Math.exp(-u/.035),window=(1-(u/1.8)**2)**2;opening=front*front*Math.exp(-u/.22)*window;}
  return cut*scale*(.18*swept-.22*opening);
 }
 shape(pulse,t,width,scale,index=null){const p=this.parameters,combustion=index===null?(p.combustionGain??1):this.combustion[index],motored=this.pumping(t,width,scale,index);
  if(this.kind==='two-stroke'||this.kind==='uniflow')return pulse*combustion+motored;
  const u=t/width;if(u<0||u>=1.8)return pulse*combustion+motored;
  const attack=.025+.035*(1-p.load),decay=(this.diesel?.36:this.kind==='rotary'?.44:.3)+.08*(1-p.load),front=1-Math.exp(-u/attack),window=(1-(u/1.8)**2)**2,release=.5*scale*front*front*Math.exp(-u/decay)*window;
  return (pulse*.75+release*.25)*combustion+motored;
 }
}
