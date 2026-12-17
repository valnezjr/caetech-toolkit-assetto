import {LoadTransition} from './operating-model.mjs?v=79437b4f7605';
export const effectDefaults=Object.freeze({turboTone:0,turboAir:.5,superchargerWhine:.7,reliefTone:0,reliefDuration:.5,backfireTone:0,backfireDuration:.5,backfireRate:.5,wastegateTone:0});
export const defaultSound=Object.freeze({turbo:0.5,relief:0.65,backfire:0,reliefStyle:'vented',dieselReleaseStyle:'chuff',wastegateStyle:'internal',wastegate:0,wastegateThreshold:0.15,flutterStyle:'off',flutter:0.65,flutterRate:0.5,...effectDefaults});
const effectKeys=Object.keys(effectDefaults);
const extraSmoothKeys=['wastegate','wastegateThreshold','flutterRate'];
const unit=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
// Broadband effects use resonant noise; mechanical supercharger orders use band-limited harmonics.
class Band {
  constructor(rate,hz,q){this.rate=rate;this.x1=0;this.x2=0;this.y1=0;this.y2=0;this.tune(hz,q);}
  tune(hz,q){const w=2*Math.PI*Math.min(this.rate*0.42,hz)/this.rate,a=Math.sin(w)/(2*q),norm=1/(1+a);this.b=a*norm;this.a1=-2*Math.cos(w)*norm;this.a2=(1-a)*norm;}
  sample(x){const y=this.b*(x-this.x2)-this.a1*this.y1-this.a2*this.y2;this.x2=this.x1;this.x1=x;this.y2=this.y1;this.y1=y;return y;}
}
// Procedural sound design. Energy/spool are not calibrated compressor maps.
export class SoundDesign {
  constructor(rate,seed=25,type='single',size=1,blower={}){this.fuel=blower.fuel??'gasoline';this.consistent=blower.consistent===true;this.lift=this.consistent?new LoadTransition(rate):null;this.redline=blower.redline??7500;this.idle=blower.idle??850;
    this.rate=rate;this.seed=(seed^0x6d2b79f5)>>>0||1;this.target={...defaultSound};this.mix={...defaultSound};
    this.dieselLiftRef=.12;this.dieselLiftArmed=false;this.dieselLiftDown=1-Math.exp(-1/(.1*rate));this.dieselLiftUp=1-Math.exp(-1/(.025*rate));this.dieselReleaseAir=new Band(rate,2200,.65);this.dieselWhistlePhase=0;this.dieselWhistle=new Band(rate,1800,12);this.dieselWhistleHz=1800;this.dieselCombPhase=0;this.dieselCombPulses=0;this.dieselReleaseAge=2;this.dieselReleaseAmp=0;this.dieselReleaseBand=new Band(rate,950,.8);this.type=type;this.size=size;this.extraSeed=(seed^0xa5a5f00d)>>>0||1;this.gateOpen=0;this.gateDirect=0;this.gateLow=0;this.gateDamping=1-Math.exp(-2*Math.PI*650/rate);this.gateExhaustPulse=0;this.flutterAir=0;this.flutterAge=2;this.flutterWait=0;this.flutterPulseAge=1;this.flutterPulseWidth=.02;this.flutterMode='off';this.flutterEvents=0;this.flutterPulses=0;this.blower={ratio:blower.ratio??2,boostBar:blower.boostBar??0.6,redline:blower.redline??7500};this.blowerRPM=0;this.scPhase=0;this.scResponse=1-Math.exp(-1/(0.045*rate));this.energy=0;this.energy2=0;this.boost=0;this.air=0;this.airAge=1;this.airLow=0;this.noise=0;this.noise2=0;this.previousLoad=0.12;this.overrun=0;this.pop=0;this.popAge=1;this.popWait=0;this.popAmp=0;this.exhaustPulse=0;this.reliefEvents=0;this.backfireEvents=0;this.exhaustGain=1;this.turboChannel=0;this.reliefChannel=0;this.frames=0;
    const twin=type==='parallel'||type==='sequential';this.smooth=1-Math.exp(-1/(0.035*rate));this.up=1-Math.exp(-1/(0.65*size*(twin?0.72:1)*rate));this.down=1-Math.exp(-1/(1.1*size*rate));this.up2=1-Math.exp(-1/(0.72*size*rate));
    this.low=1-Math.exp(-2*Math.PI*7000/rate);this.high=1-Math.exp(-2*Math.PI*700/rate);this.airDecay=Math.exp(-1/(0.24*rate));
    this.recircBand=new Band(rate,620,0.85);this.dualBand=new Band(rate,1450,1.4);this.recircLow=0;this.recircDamping=1-Math.exp(-2*Math.PI*1350/rate);this.gateBody=new Band(rate,430,0.8);this.gateScream=new Band(rate,3200,3.2);this.gateRasp=new Band(rate,1750,1.5);this.gateBand=new Band(rate,1250,0.7);this.flutterBand=new Band(rate,1900,1.2);this.gateSmooth=1-Math.exp(-1/(.05*rate));this.rotor=new Band(rate,2200,5);this.rotor2=new Band(rate,2700,4);this.airBand=new Band(rate,3400,0.65);this.crackBand=new Band(rate,1700,0.6);
  }
  configure(options){if(['natural','chuff','none'].includes(options?.dieselReleaseStyle))this.target.dieselReleaseStyle=options.dieselReleaseStyle;for(const key of effectKeys)if(Number.isFinite(options?.[key]))this.target[key]=Math.max(key.endsWith('Tone')?-1:0,Math.min(1,options[key]));for(const key of ['turbo','relief','backfire','wastegate','flutter','flutterRate'])if(Number.isFinite(options?.[key]))this.target[key]=unit(options[key]);if(Number.isFinite(options?.wastegateThreshold))this.target.wastegateThreshold=Math.max(.05,Math.min(1.2,options.wastegateThreshold));if(['vented','recirculated','dual','none'].includes(options?.reliefStyle))this.target.reliefStyle=options.reliefStyle;if(['internal','external_recirc','external_open'].includes(options?.wastegateStyle))this.target.wastegateStyle=options.wastegateStyle;if(['off','short','long'].includes(options?.flutterStyle))this.target.flutterStyle=options.flutterStyle;}
  random(){let x=this.seed;x^=x<<13;x^=x>>>17;x^=x<<5;this.seed=x>>>0;return this.seed/4294967296*2-1;}
  triggerCut(level){if(this.fuel==='diesel')return;this.popAmp=Math.max(this.popAmp,level*0.55);this.popAge=0;this.backfireEvents++;}
  sample(rpm,load,exhaustEnergy=1){
    for(const key of effectKeys)this.mix[key]+=(this.target[key]-this.mix[key])*this.smooth;
    if(this.type.startsWith('super_'))return this.sampleSupercharger(rpm,load);
    this.mix.turbo+=(this.target.turbo-this.mix.turbo)*this.smooth;this.mix.relief+=(this.target.relief-this.mix.relief)*this.smooth;this.mix.backfire+=(this.target.backfire-this.mix.backfire)*this.smooth;
    const drive=this.type==='none'?0:unit((rpm-1000)/4500)*unit((load-0.12)/0.88)*(this.fuel==='diesel'||this.consistent?1:this.mix.turbo)*exhaustEnergy;
    const twin=this.type==='parallel'||this.type==='sequential',drive2=twin?drive*(this.type==='sequential'?unit((rpm-3000)/1800):1):0;
    this.energy+=(drive-this.energy)*(drive>this.energy?this.up:this.down);this.energy2+=(drive2-this.energy2)*(drive2>this.energy2?this.up2:this.down);this.boost=1.2*(this.energy*this.energy+this.energy2*this.energy2)/(twin?2:1);
    const lifted=this.lift?this.lift.sample(load):this.previousLoad-load>0.25;
    if(this.fuel!=='diesel'&&lifted&&rpm>(this.consistent?Math.min(2200,this.idle+.2*(this.redline-this.idle)):2200)){
      if(this.boost>0.035){this.air=Math.max(this.air,Math.sqrt(this.boost));this.airAge=0;this.energy*=0.75;this.energy2*=0.75;if(this.target.reliefStyle!=='none'&&(!this.consistent||this.target.relief>0))this.reliefEvents++;if(this.target.flutterStyle!=='off'&&this.target.flutter>0){this.flutterAir=Math.sqrt(this.boost);this.flutterAge=0;this.flutterWait=0;this.flutterPulseAge=1;this.flutterMode=this.target.flutterStyle;this.flutterEvents++;}}
      this.overrun=0.75;this.popWait=0.025;
    }
    if(this.fuel==='diesel'&&this.type!=='none'){
      this.dieselLiftRef+=(load-this.dieselLiftRef)*(load>this.dieselLiftRef?this.dieselLiftUp:this.dieselLiftDown);
      if(load>.45&&this.dieselLiftRef-load<.08)this.dieselLiftArmed=true;
      if(this.dieselLiftArmed&&this.dieselLiftRef-load>.2&&rpm>1500&&this.boost>.02&&this.target.dieselReleaseStyle!=='none'){
       this.dieselLiftArmed=false;this.dieselCombPhase=0;this.dieselCombPulses=0;this.dieselReleaseAge=0;this.dieselReleaseAmp=Math.sqrt(this.boost);this.reliefEvents++;
      }else if(load-this.previousLoad>.2){this.dieselReleaseAmp=0;}
    }
    this.previousLoad=load;this.overrun=Math.max(0,this.overrun-1/this.rate);this.popWait=Math.max(0,this.popWait-1/this.rate);
    if(this.fuel!=='diesel'&&this.overrun>0&&load<0.28&&rpm>2200&&this.mix.backfire>0.001&&this.popWait===0){this.popAmp=(0.4+0.6*(this.random()+1)/2)*this.overrun/0.75;this.popAge=0;this.popWait=(0.065+(this.random()+1)*0.09)*2**((.5-this.mix.backfireRate)*2);this.backfireEvents++;}
    const noise=this.random(),noise2=this.random();this.noise+=this.low*(noise-this.noise);this.noise2+=this.low*(noise2-this.noise2);
    if((this.frames++&127)===0){const pitch=2**(this.mix.turboTone*.75);this.rotor.tune((1550+4300*Math.sqrt(this.energy))/Math.sqrt(this.size)*pitch,5);this.rotor2.tune((1800+3900*Math.sqrt(this.energy2))/Math.sqrt(this.size)*pitch,4);this.tuneEffects();}
    const flow=(this.noise-this.noise2*0.35)*(.2+1.6*this.mix.turboAir);
    this.turboChannel=(this.energy*(this.rotor.sample(noise)*0.018+flow*0.0025)+this.energy2*(this.rotor2.sample(noise2)*0.016+this.noise2*0.0025*(.2+1.6*this.mix.turboAir)))/(twin?1.4:1);
    if(this.fuel==='diesel'||this.consistent)this.turboChannel*=this.mix.turbo;
    this.airAge+=1/this.rate;this.air*=Math.exp(-1/(.24*2**((this.mix.reliefDuration-.5)*2)*this.rate));this.airLow+=this.high*(this.noise-this.airLow);
    const attack=Math.min(1,this.airAge/0.007);
    const atmospheric=(this.airBand.sample(this.noise)*0.07+(this.noise-this.airLow)*0.012)*this.air*attack*this.mix.relief;
    this.reliefChannel=this.reliefProfile(atmospheric,attack);
    if(this.fuel==='diesel'){
     this.dieselReleaseAge+=1/this.rate;
     const age=this.dieselReleaseAge/2**((this.mix.reliefDuration-.5)*2),chuff=this.target.dieselReleaseStyle==='chuff';
     // Sustained whistle carried by breath; only slight amplitude texture.
     // A dedicated envelope keeps gasoline flutter and the approved engine source intact.
     let comb=1;
     if(chuff&&age<1.6&&this.dieselReleaseAmp>0){
      const phase=this.dieselCombPhase,step=(30+16*this.mix.flutterRate)/(1+2.4*age)/this.rate/2**((this.mix.reliefDuration-.5)*2);
      this.dieselCombPhase+=step;if(Math.floor(this.dieselCombPhase)>Math.floor(phase))this.dieselCombPulses++;
      comb=.97+.03*Math.cos(2*Math.PI*phase);
     }else if(chuff)comb=0;
     const front=Math.min(1,age/.025),body=Math.exp(-age/(chuff?.43:.18));
     const envelope=this.target.dieselReleaseStyle==='none'?0:front*front*body*comb;
     const bodyBand=this.dieselReleaseBand.sample(this.noise),airBand=this.dieselReleaseAir.sample(this.noise);
     let whistle=0;
     if(chuff&&this.dieselReleaseAmp>0&&age<1.6){
      const hz=(850+1250*Math.exp(-age/.5))/Math.sqrt(this.size)*2**(this.mix.reliefTone*.65);
      this.dieselWhistleHz=hz;this.dieselWhistlePhase=(this.dieselWhistlePhase+hz/this.rate)%1;
      if((this.frames&127)===0)this.dieselWhistle.tune(hz,12);
      whistle=this.dieselWhistle.sample(this.noise)*.24+Math.sin(2*Math.PI*this.dieselWhistlePhase)*.009;
     }
     this.reliefChannel=(chuff?bodyBand*.035+airBand*.018+whistle:(bodyBand*.8+airBand*.2)*.045)*envelope*this.dieselReleaseAmp*this.mix.relief;
    }
    this.popAge+=1/this.rate;const age=this.popAge/2**((this.mix.backfireDuration-.5)*2);
    // Short pressure front + stochastic burn tail. The exhaust network supplies resonances.
    this.pop=age<0.06?this.popAmp*Math.exp(-age/0.009)*Math.min(1,age/0.0006):0;
    this.exhaustPulse=this.mix.backfire*this.pop*(0.18*(1-.25*this.mix.backfireTone)+this.crackBand.sample(noise)*(.1+.06*this.mix.backfireTone));
    this.exhaustGain=1-0.24*Math.max(this.energy,this.energy2);this.sampleTurboExtras(load);
    return this.turboChannel+this.reliefChannel;
  }
  tuneEffects(){
    const relief=2**this.mix.reliefTone,gate=2**this.mix.wastegateTone;
    this.dieselReleaseBand.tune(1100*relief,.8);this.dieselReleaseAir.tune(2600*relief,.65);this.airBand.tune(3400*relief,.65);this.recircBand.tune(620*relief,.85);this.dualBand.tune(1450*relief,1.4);
    this.recircDamping=1-Math.exp(-2*Math.PI*1350*relief/this.rate);
    this.crackBand.tune(1700*2**this.mix.backfireTone,.6);
    this.gateBand.tune(1250*gate,.7);this.gateBody.tune(430*gate,.8);this.gateScream.tune(3200*gate,3.2);this.gateRasp.tune(1750*gate,1.5);
  }
  reliefProfile(atmospheric,attack,scale=1){
    this.recircLow+=this.recircDamping*(this.noise-this.recircLow);const recirculated=(this.recircBand.sample(this.noise)*.095+this.recircLow*.018)*scale*this.air*attack*Math.exp(-this.airAge/.19)*this.mix.relief;
    const secondAge=Math.max(0,this.airAge-.055),secondAttack=this.airAge>.055?Math.min(1,secondAge/.016):0,second=this.dualBand.sample(this.noise)*.07*scale*this.air*secondAttack*Math.exp(-secondAge/.34)*this.mix.relief;
    return this.target.reliefStyle==='none'?0:this.target.reliefStyle==='recirculated'?recirculated:this.target.reliefStyle==='dual'?atmospheric*.85*Math.exp(-this.airAge/.065)+second:atmospheric;
  }
  extraRandom(){let x=this.extraSeed;x^=x<<13;x^=x>>>17;x^=x<<5;this.extraSeed=x>>>0;return this.extraSeed/4294967296*2-1;}
  sampleTurboExtras(load){
    for(const key of extraSmoothKeys)this.mix[key]+=(this.target[key]-this.mix[key])*this.smooth;
    this.mix.flutter+=((this.target.flutterStyle==='off'?0:this.target.flutter)-this.mix.flutter)*this.smooth;
    const opening=this.type==='none'?0:unit((this.boost-this.mix.wastegateThreshold)/Math.max(.08,this.mix.wastegateThreshold*.65))*unit((load-.3)/.7);
    this.gateOpen+=(opening-this.gateOpen)*this.gateSmooth;this.gateExhaustPulse=0;this.gateDirect=0;
    const gate=this.gateBand.sample(this.noise),body=this.gateBody.sample(this.noise),scream=this.gateScream.sample(this.noise),rasp=this.gateRasp.sample(this.noise);this.gateLow+=this.gateDamping*(gate-this.gateLow);const level=this.gateOpen*this.mix.wastegate;
    if(this.target.wastegateStyle==='external_open'){this.gateDirect=level*(scream*.07+rasp*.035+(this.noise-this.airLow)*.009);this.turboChannel+=this.gateDirect;}
    else this.gateExhaustPulse=level*(this.target.wastegateStyle==='external_recirc'?body*.035+gate*.018:this.gateLow*.012);
    if(this.flutterAir===0)return;
    this.flutterAge+=1/this.rate;this.flutterWait=Math.max(0,this.flutterWait-1/this.rate);this.flutterPulseAge+=1/this.rate;
    const duration=this.flutterMode==='long'?.95:.35;
    if(this.flutterMode!=='off'&&this.flutterAge<duration&&this.flutterWait===0){const slowing=1+this.flutterAge*(this.flutterMode==='long'?2.5:3.5),interval=slowing/(8+18*this.mix.flutterRate)*(1+.12*this.extraRandom());this.flutterWait=interval;this.flutterPulseWidth=interval*.62;this.flutterPulseAge=0;this.flutterPulses++;}
    if(this.flutterAge>duration+.25&&this.flutterPulseAge>this.flutterPulseWidth){this.flutterAir=0;return;}
    const q=this.flutterPulseAge/this.flutterPulseWidth,envelope=q<1?Math.sin(Math.PI*q)**2:0,decay=Math.exp(-this.flutterAge/(this.flutterMode==='long'?.36:.14));
    const filtered=this.flutterBand.sample(this.noise);this.reliefChannel+=(filtered*.13+(this.noise-this.airLow)*.009)*envelope*decay*this.flutterAir*this.mix.flutter;
  }
  sampleSupercharger(rpm,load){
    this.mix.turbo+=(this.target.turbo-this.mix.turbo)*this.smooth;this.mix.relief+=(this.target.relief-this.mix.relief)*this.smooth;this.mix.backfire+=(this.target.backfire-this.mix.backfire)*this.smooth;
    this.blowerRPM=rpm*this.blower.ratio;const normalized=Math.max(0,Math.min(1,rpm/this.blower.redline)),demand=unit((load-0.12)/0.88),centrifugal=this.type==='super_centrifugal',target=this.blower.boostBar*demand*(centrifugal?normalized*normalized:0.65+0.35*normalized);
    this.boost+=(target-this.boost)*this.scResponse;this.energy=this.boost/Math.max(0.1,this.blower.boostBar);
    if(this.fuel!=='diesel'&&this.previousLoad-load>0.25&&rpm>2200){if(this.boost>0.035){this.air=Math.max(this.air,Math.sqrt(this.boost));this.airAge=0;if(this.target.reliefStyle!=='none'&&(!this.consistent||this.target.relief>0))this.reliefEvents++;}this.overrun=0.75;this.popWait=0.025;}this.previousLoad=load;this.overrun=Math.max(0,this.overrun-1/this.rate);this.popWait=Math.max(0,this.popWait-1/this.rate);
    if(this.fuel!=='diesel'&&this.overrun>0&&load<0.28&&rpm>2200&&this.mix.backfire>0.001&&this.popWait===0){this.popAmp=(0.4+0.6*(this.random()+1)/2)*this.overrun/0.75;this.popAge=0;this.popWait=(0.065+(this.random()+1)*0.09)*2**((.5-this.mix.backfireRate)*2);this.backfireEvents++;}
    const n=this.random(),n2=this.random(),mesh=this.blowerRPM/60*(this.type==='super_roots'?3:this.type==='super_screw'?5:7);this.noise+=this.low*(n-this.noise);this.noise2+=this.low*(n2-this.noise2);
    if((this.frames++&127)===0){this.rotor.tune(Math.max(350,mesh),centrifugal?3:7);this.rotor2.tune(Math.max(700,mesh*1.7),4);this.tuneEffects();}
    this.scPhase=(this.scPhase+mesh/this.rate)%1;
    // Shaft-locked lobe/blade passage and harmonics. Fade orders before Nyquist.
    let whine=0;for(let order=1;order<=4;order++){
      const hz=mesh*order,fade=unit((this.rate*.45-hz)/(this.rate*.1)),weight=order===1?1:(this.type==='super_screw'?.65:centrifugal?.22:.4)/order;
      whine+=Math.sin(2*Math.PI*this.scPhase*order)*weight*fade*(order===1?1:2**(this.mix.turboTone*.8));
    }
    const loadGain=.08+.92*demand,airGain=.2+1.6*this.mix.turboAir;
    this.turboChannel=this.mix.turbo*loadGain*(whine*this.mix.superchargerWhine*(centrifugal?.009:.018)+this.rotor.sample(n)*.009+this.rotor2.sample(n2)*.004+this.noise*airGain*(centrifugal?.004:.0015));
    this.airAge+=1/this.rate;this.air*=Math.exp(-1/(.24*2**((this.mix.reliefDuration-.5)*2)*this.rate));const attack=Math.min(1,this.airAge/0.007);this.reliefChannel=this.reliefProfile(this.airBand.sample(this.noise)*this.air*attack*this.mix.relief*(centrifugal?.07:.012),attack,centrifugal?1:.2);this.gateOpen=0;this.gateExhaustPulse=0;this.gateDirect=0;
    this.popAge+=1/this.rate;this.pop=(this.popAge/2**((this.mix.backfireDuration-.5)*2))<0.06?this.popAmp*Math.exp(-this.popAge/(0.009*2**((this.mix.backfireDuration-.5)*2)))*Math.min(1,this.popAge/0.0006):0;this.exhaustPulse=this.mix.backfire*this.pop*(0.18*(1-.25*this.mix.backfireTone)+this.crackBand.sample(n)*(.1+.06*this.mix.backfireTone));this.exhaustGain=1;
    return this.turboChannel+this.reliefChannel;
  }

}
