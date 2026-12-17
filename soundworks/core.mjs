import {OperatingModel} from './operating-model.mjs?v=79437b4f7605';
import {ListeningPerspective} from './listening-perspective.mjs?v=79437b4f7605';
import {validateComponents} from './components.mjs?v=79437b4f7605';
import {validateIntake,IntakeVoice} from './intake.mjs?v=79437b4f7605';
import {validateAutomation,AutomationVoice} from './automation.mjs?v=79437b4f7605';
import {crankProfile,matchesCrank} from './crankshaft.mjs?v=79437b4f7605';
// Original research prototype. SI units except explicitly named fields.
import {SoundDesign} from './sound-design.mjs?v=79437b4f7605';
import {Tone} from './tone.mjs?v=79437b4f7605';
import {CombustionTexture,DieselPressure} from './combustion-texture.mjs?v=79437b4f7605';
import {BankNetwork} from './bank-network.mjs?v=79437b4f7605';
import {pathLength} from './bezier.mjs?v=79437b4f7605';
import {Limiter,limiterConfig} from './limiter.mjs?v=79437b4f7605';
import {Mixer,channelIds} from './mixer.mjs?v=79437b4f7605';
import {exhaustGeometry,checkBends,exhaustProfiles} from './exhaust.mjs?v=79437b4f7605';
import {migrateDefinition,architectures,turboTypes,cycleDegrees,sweptVolume} from './definition.mjs?v=79437b4f7605';
export const VERSION = 'studio-research-36-lab3';
export const reference = Object.freeze({schemaVersion:1, cylinders:5, boreMm:83, strokeMm:92,
  compression:9.5, idle:850, redline:7500, firingOrder:[1,2,4,5,3],
  runnerLengths:[0.42,0.47,0.53,0.49,0.44], runnerDiameter:0.038,
  exhaustLength:1.8, exhaustDiameter:0.0762, exhaustKelvin:750, seed:25, master:0.32});
const range=(v,a,b,name)=>{if(!Number.isFinite(v)||v<a||v>b)throw Error('Parâmetro inválido: '+name);};
export function validate(d) {
  if(!d||![1,2].includes(d.schemaVersion)||!Number.isInteger(d.cylinders)||d.cylinders<1||d.cylinders>16||(d.schemaVersion===1&&d.cylinders!==5))throw Error('Schema/arquitetura não suportado');
  if(d.crankshaftProfile!==undefined&&d.crankshaftProfile!=='custom'){const p=crankProfile(d.crankshaftProfile);if(!p||!matchesCrank(d,p))throw Error('Ordem ou instantes incompatíveis com o virabrequim selecionado. Escolha uma ordem compatível ou ative Eventos livres.');}
  if(d.acousticModel!==undefined&&!['legacy','dynamic-v1'].includes(d.acousticModel))throw Error('Modelo acústico inválido');
  validateAutomation(d);validateComponents(d);validateIntake(d);
  const n=d.cylinders;limiterConfig(d.limiter);if(d.fuel!==undefined&&!['gasoline','diesel'].includes(d.fuel))throw Error('Combustível inválido');if(d.strokes!==undefined&&![2,4].includes(d.strokes))throw Error('Ciclo deve ser 2T ou 4T');if(d.architecture==='wankel'&&(d.fuel==='diesel'||d.strokes===2))throw Error('Rotativo usa gasolina e ciclo próprio neste modelo');if(d.fuel==='diesel'&&['ignition','combined'].includes(d.limiter?.method))throw Error('Diesel usa corte de combustível, sem ignição por vela');if(d.sourceCharacter!==undefined&&!['standard','compact','rotary','multi','flat','vr','wide','twoStroke','six','ten','line'].includes(d.sourceCharacter))throw Error('Fonte experimental inválida');if(d.exhaustProfile!==undefined&&d.exhaustProfile!=='custom'&&!exhaustProfiles.some(p=>p.id===d.exhaustProfile))throw Error('Perfil de escape inválido');if(d.cylinderNumbering!==undefined&&!['alternating','sequential-banks'].includes(d.cylinderNumbering))throw Error('Numeração de cilindros inválida');
  for(const [k,a,b]of [['dieselClatter',0,1],['benchInertia',.5,4],['wNarrowAngle',5,30],['runnerBaseLength',.1,1.5],['runnerEqualization',0,1],['collectorLength',0,1.5],['collectorDiameter',0.02,0.18],['superchargerRatio',0.5,20],['superchargerBoostBar',0,2]])if(d[k]!==undefined)range(d[k],a,b,k);
  if(d.idle>=d.redline)throw Error('Marcha lenta deve ficar abaixo do corte de giro');
  if(d.runnerBeziers){if(!Array.isArray(d.runnerBeziers)||d.runnerBeziers.length!==n)throw Error('Uma curva de primário por cilindro/rotor');for(const p of d.runnerBeziers)range(pathLength(p),0.1,3,'comprimento do primário Bézier');}
  if(d.collectorLength>0&&d.collectorLength<0.03)throw Error('Coletor ativo: mínimo 30 mm de comprimento');
  if(d.bankBalance!==undefined)range(d.bankBalance,-1,1,'equilíbrio das saídas');
  const topology=d.exhaustTopology??'shared';if(!['shared','merged-banks','dual-bank'].includes(topology))throw Error('Topologia de escape inválida');if(topology!=='shared'){if(n<2||!Array.isArray(d.bankMap)||d.bankMap.length!==n||d.bankMap.some(b=>b!==0&&b!==1)||new Set(d.bankMap).size!==2)throw Error('Distribua os cilindros entre duas bancadas');if(!Array.isArray(d.bankLengths)||d.bankLengths.length!==2||!Array.isArray(d.bankDiameters)||d.bankDiameters.length!==2)throw Error('Dimensione dois ramais de escape');for(const x of d.bankLengths)range(x,0.03,3,'ramal da bancada');for(const x of d.bankDiameters)range(x,0.03,0.12,'diâmetro da bancada');}
  checkBends(d.exhaustBends||[]);
  for(const [k,a,b] of [['boreMm',(d.components||d.automation)?40:50,(d.components||d.automation)?180:120],['strokeMm',40,(d.components||d.automation)?180:130],['compression',(d.components||d.automation)?5:6,d.fuel==='diesel'?25:(d.components||d.automation)?16:15],['idle',500,(d.components||d.automation)?19999:1800],['redline',2000,d.components||(d.automation&&d.automation.ecosystem!=='automation')?20000:12000],['runnerDiameter',0.02,0.07],['exhaustLength',0.2,20],['exhaustDiameter',(d.components||d.automation)?.009525:.03,(d.components||d.automation)?.254:.12],['exhaustKelvin',300,1200],['seed',1,4294967295],['master',0,0.6]])range(d[k],a,b,k);
  if(!Number.isInteger(d.seed)||!Array.isArray(d.firingOrder)||d.firingOrder.length!==n||new Set(d.firingOrder).size!==n||d.firingOrder.some(x=>!Number.isInteger(x)||x<1||x>n))throw Error('Ordem de ignição inválida');
  if(!Array.isArray(d.runnerLengths)||d.runnerLengths.length!==n)throw Error('Um duto por cilindro/rotor necessário');
  if(d.schemaVersion===2){
    if(!architectures.includes(d.architecture)||!turboTypes.includes(d.turboType))throw Error('Arquitetura/turbo inválido');
    if((['v','flat'].includes(d.architecture)&&n%2!==0)||(d.architecture==='wankel'&&n>4))throw Error('Use cilindros pares em V/Flat ou 1–4 rotores');
    for(const [key,a,b] of [['bankAngle',0,180],['rotorVolumeCm3',(d.components||d.automation)?1:200,(d.components||d.automation)?10000:1500],['pulseWidthDegrees',20,150],['muffler',0,1],['turboSize',0.5,2]])range(d[key],a,b,key);
    if(d.architecture==='v'&&(d.bankAngle<10||d.bankAngle>170))throw Error('Ângulo V: 10–170 graus');
    if(d.architecture==='vr'&&(n<3||d.bankAngle<5||d.bankAngle>30))throw Error('VR: 3–16 cilindros e ângulo de 5–30 graus');
    if(d.architecture==='w'&&(![8,12,16].includes(n)||d.bankAngle<30||d.bankAngle>120))throw Error('W de quatro fileiras: 8/12/16 cilindros e ângulo externo 30–120 graus');
    if(d.architecture==='flat'&&d.bankAngle!==180)throw Error('Flat exige 180 graus');
    if(!Array.isArray(d.eventAngles)||d.eventAngles.length!==n||new Set(d.eventAngles).size!==n||d.eventAngles.some(x=>!Number.isFinite(x)||x<0||x>=cycleDegrees(d))||d.eventAngles.some((x,i)=>i>0&&x<=d.eventAngles[i-1]))throw Error('Ângulos devem ser crescentes, únicos e dentro do ciclo');
  }
  d.runnerLengths.forEach(x=>range(x,0.1,3,'runnerLength'));exhaustGeometry(d);return d;
}
export const displacementCm3=sweptVolume;
export const firingHz=(rpm,cylinders=5,strokes=4)=>rpm*cylinders/(strokes===2?60:120);
// One-way fractional delay. Two independent lines form each bidirectional pipe.
export class Delay {
  constructor(samples){range(samples,1,16382,'delay');this.delay=samples;this.data=new Float32Array(Math.ceil(samples)+2);this.pos=0;}
  read(){let p=(this.pos-this.delay+this.data.length)%this.data.length;const i=Math.floor(p),f=p-i;return this.data[i]*(1-f)+this.data[(i+1)%this.data.length]*f;}
  write(x){this.data[this.pos]=x;this.pos=(this.pos+1)%this.data.length;}
}
export class Engine {
  constructor(definition=reference,sampleRate=48000){
    validate(definition);this.d=migrateDefinition(definition);range(sampleRate,32000,192000,'sampleRate');this.sampleRate=sampleRate;
    this.operating=this.d.acousticModel==='legacy'?null:new OperatingModel(this.d,sampleRate);
    this.count=this.d.cylinders;this.cycle=cycleDegrees(this.d);if(this.d.runnerBeziers)this.d.runnerLengths=this.d.runnerBeziers.map(pathLength);this.limiter=new Limiter(sampleRate,this.d.redline,this.d.limiter);this.allowed=new Float64Array(this.count).fill(1);
    const c=Math.sqrt(1.34*287*this.d.exhaustKelvin),pipe=l=>({out:new Delay(l/c*sampleRate),back:new Delay(l/c*sampleRate)});
    this.geometry=exhaustGeometry(this.d);this.sources=new Float64Array(this.count);this.noSources=new Float64Array(this.count);this.bankMain=this.d.exhaustTopology==='shared'?null:new BankNetwork(this.d,this.geometry,sampleRate,Delay);this.bankFx=this.d.exhaustTopology==='shared'?null:new BankNetwork(this.d,this.geometry,sampleRate,Delay);this.runners=this.d.runnerLengths.map(pipe);this.tail=pipe(this.geometry.length);
    this.fxRunners=this.d.runnerLengths.map(pipe);this.fxTail=pipe(this.geometry.length);this.fxIncoming=new Float64Array(this.count);this.fxLoss=0;this.collector=this.d.collectorLength>0?pipe(this.d.collectorLength):null;this.fxCollector=this.d.collectorLength>0?pipe(this.d.collectorLength):null;
    this.incoming=new Float64Array(this.count);this.variations=new Float64Array(this.count).fill(1);this.lastPhase=new Float64Array(this.count).fill(1);
    this.angle=0;this.rpm=this.d.idle;this.load=0.1;this.rng=this.d.seed>>>0;this.firings=0;this.dcX=0;this.dcY=0;this.loss=0;
    this.offsets=new Float64Array(this.count);this.d.firingOrder.forEach((c,i)=>this.offsets[c-1]=this.d.eventAngles[i]/this.cycle);
    for(let i=0;i<this.count;i++)this.lastPhase[i]=(1-this.offsets[i])%1;
    this.rpmSmoothing=1-Math.exp(-1/(0.025*sampleRate));this.loadSmoothing=1-Math.exp(-1/(0.02*sampleRate));
    this.sound=new SoundDesign(sampleRate,this.d.seed,this.d.turboType,this.d.turboSize,{ratio:this.d.superchargerRatio,boostBar:this.d.superchargerBoostBar,redline:this.d.redline,idle:this.d.idle,fuel:this.d.fuel,consistent:!!this.operating});this.flow=0;
    this.intakeVoice=this.d.intake?.enabled?new IntakeVoice(this.d,sampleRate):null;this.automation=(this.d.components?.enabled||this.d.automation?.enabled)?new AutomationVoice(this.d,sampleRate):null;this.autoCamVariation=new Float64Array(this.count).fill(1);
    this.texture=new CombustionTexture(sampleRate,this.count,this.d.seed,this.d.fuel==='gasoline'&&this.d.strokes===2?'twoStroke':this.d.sourceCharacter);this.diesel=this.d.fuel==='diesel'?new DieselPressure(sampleRate,this.count,this.d.seed,this.d.strokes):null;this.tone=new Tone(sampleRate);this.audition='mix';
    this.mixer=new Mixer(sampleRate);this.channels=new Float64Array(channelIds.length);this.channelX=new Float64Array(channelIds.length);this.channelY=new Float64Array(channelIds.length);
    this.radiation=1-Math.exp(-2*Math.PI*(2500*(83/this.d.boreMm)**0.4/(1+3*this.d.muffler))/sampleRate);this.openRadiation=this.radiation;this.outletFrame=0;this.dcCoefficient=Math.exp(-2*Math.PI*20/sampleRate);
    const perSource=this.d.architecture==='wankel'?this.d.rotorVolumeCm3:displacementCm3(this.d)/this.count;
    this.sourceScale=Math.sqrt(perSource/(Math.PI/4*83**2*92/1000))*(this.d.compression/9.5)**0.3;
    this.pulseWidth=this.d.pulseWidthDegrees/this.cycle;this.pulseStart=(this.d.architecture==='wankel'?70:110)/this.cycle;
  }
  random(){let x=this.rng;x^=x<<13;x^=x>>>17;x^=x<<5;this.rng=x>>>0;return this.rng/4294967296*2-1;}
  // Fixed RPM research mode, never presented as a vehicle dynamics simulation.
  sample(targetRpm,targetLoad){
    this.tone.advance();if(this.automation)this.automation.update(this.rpm,targetLoad);const sourceOrganic=this.automation?Math.max(this.tone.mix.organic,this.d.components?Math.min(.8,this.automation.parameters.MildCam*2+this.automation.parameters.VeryCam*.7):.45+.25*Math.min(1,this.automation.parameters.activeCam)):this.tone.mix.organic;
    this.operating?.update(this.rpm,targetLoad,this.sound.boost,this.automation?.parameters,false,this.tone.mix.variation);
    this.rpm+=(targetRpm-this.rpm)*this.rpmSmoothing;
    this.load+=(targetLoad-this.load)*this.loadSmoothing;
    this.limiter.update(this.rpm);
    this.angle=(this.angle+this.rpm*6/(this.cycle*this.sampleRate))%1;
    let total=0,fxTotal=0;const area=this.d.runnerDiameter**2,tailArea=this.d.exhaustDiameter**2,joinArea=this.collector?this.d.collectorDiameter**2:tailArea;
    for(let i=0;i<this.count;i++){this.incoming[i]=this.runners[i].out.read();total+=area*this.incoming[i];this.fxIncoming[i]=this.fxRunners[i].out.read();fxTotal+=area*this.fxIncoming[i];}
    const tailIn=this.tail.back.read(),fxTailIn=this.fxTail.back.read(),collectorReturn=this.collector?this.collector.back.read():tailIn,fxCollectorReturn=this.fxCollector?this.fxCollector.back.read():fxTailIn,junction=2*(total+joinArea*collectorReturn)/(this.count*area+joinArea),fxJunction=2*(fxTotal+joinArea*fxCollectorReturn)/(this.count*area+joinArea);let downstream=junction,fxDownstream=fxJunction;if(this.collector){const c=this.collector.out.read(),f=this.fxCollector.out.read();downstream=2*(joinArea*c+tailArea*tailIn)/(joinArea+tailArea);fxDownstream=2*(joinArea*f+tailArea*fxTailIn)/(joinArea+tailArea);this.collector.out.write((junction-collectorReturn)*0.98);this.collector.back.write((downstream-c)*0.98);this.fxCollector.out.write((fxJunction-fxCollectorReturn)*0.98);this.fxCollector.back.write((fxDownstream-f)*0.98);}
    let intake=0,mechanical=0;if(this.intakeVoice)this.intakeVoice.begin(this.rpm,this.load,this.automation?.parameters);
    for(let i=0;i<this.count;i++){
      const phase=(this.angle-this.offsets[i]+1)%1;
      if(phase<this.lastPhase[i]){if(this.operating){this.operating.fire(i);this.variations[i]=1;}else{this.variations[i]=0.75*this.variations[i]+0.25*(1+(0.06+0.2*this.tone.mix.variation)*this.random());}this.firings++;if(this.automation){const a=this.automation.parameters,low=1-Math.min(1,(this.rpm-this.d.idle)/Math.max(1,this.d.redline-this.d.idle)),strength=(a.MildCam+.2*a.VeryCam+.2*Math.max(0,a.activeCam-this.automation.settings.cam))*low*(1-this.load)*(this.automation.settings.vvt==='none'?1:.7);this.autoCamVariation[i]=strength>0?.65*this.autoCamVariation[i]+.35*(1+strength*this.random()):1;}if(this.automation||this.d.strokes===2||this.tone.mix.organic>0||this.tone.mix.burble>0){this.texture.fire(i);if(this.operating){const amount=this.operating.parameters.irregularity;this.texture.timing[i]*=amount;this.texture.level[i]*=amount;}}this.allowed[i]=this.limiter.firingAllowed();if(this.diesel)this.diesel.fire(i,this.allowed[i]*(this.operating?.parameters.combustionGain??1),this.load,this.rpm/this.d.idle);if(this.limiter.ignitionCut&&!this.limiter.fuelCut&&this.load>0.4)this.sound.triggerCut(this.load);}this.lastPhase[i]=phase;
      // Smooth finite blowdown pulse starting 110 crank degrees after ignition.
      const pulseStart=this.operating?this.operating.start[i]:this.pulseStart,t=(phase-pulseStart+1)%1,width=this.pulseWidth*(1-0.4*this.tone.mix.roughness)*(this.operating?this.operating.width[i]:1);
      let pulse=t<width?Math.sin(Math.PI*t/width)**2*Math.exp(-t/(width*0.42857)):0;
      if(this.diesel)pulse=this.diesel.sample(i,t,width,this.load,this.tone.mix.organic)*(1+.18*this.tone.mix.burble*this.texture.bubble[i]);else if(this.automation||this.d.strokes===2||this.tone.mix.organic>0||this.tone.mix.burble>0)pulse=this.texture.pulse(i,phase,pulseStart,width,this.cycle,this.d.strokes===2?Math.max(.7,sourceOrganic):sourceOrganic,this.tone.mix.burble,pulse,this.rpm,this.d.idle,this.d.redline,this.load);
      if(this.operating)pulse=this.operating.shape(pulse,t,width,this.texture.pressureScale,i);
      if(this.diesel)mechanical+=this.diesel.mechanical(i);
      const inletPhase=(phase-(this.d.strokes===2?.12:.5)+1)%1;
      const inlet=this.operating?this.operating.inlet(phase):inletPhase<0.22?Math.sin(Math.PI*inletPhase/0.22)**2:0;
      const intakePulse=inlet*(0.1+0.9*this.load)*(1+this.tone.mix.organic*(.1*this.texture.level[i]+.04*this.texture.identity[i]));intake+=intakePulse;if(this.intakeVoice)this.intakeVoice.excite(i,intakePulse);
      const p=this.runners[i],returnWave=p.back.read();
      const pressure=pulse*this.allowed[i]*(this.audition==='backfire'||this.audition==='wastegate'?0:1)*this.sourceScale*this.autoCamVariation[i]*(!this.operating&&this.d.turboType.startsWith('super_')?1+this.sound.boost*0.2:1)*(this.operating?this.operating.energy[i]:0.15+this.load)*this.variations[i];this.sources[i]=pressure;p.out.write((pressure+(0.4+0.5*this.tone.mix.resonance)*returnWave)*0.97);
      p.back.write((junction-this.incoming[i])*0.97);
      const fp=this.fxRunners[i];fp.out.write((0.4+0.5*this.tone.mix.resonance)*fp.back.read()*0.97);fp.back.write((fxJunction-this.fxIncoming[i])*0.97);
    }
    this.sound.sample(this.rpm,targetLoad,1-this.limiter.fraction);
    const legacyOutlet=this.tail.out.read(),legacyFxOutlet=this.fxTail.out.read(),outlet=this.bankMain?this.bankMain.sample(this.sources,this.sound.gateExhaustPulse,this.tone.mix.resonance):legacyOutlet,fxOutlet=this.bankFx?this.bankFx.sample(this.noSources,this.sound.exhaustPulse,this.tone.mix.resonance):legacyFxOutlet;
    this.tail.out.write((downstream-tailIn)*0.96+this.sound.gateExhaustPulse);this.fxTail.out.write((fxDownstream-fxTailIn)*0.96+this.sound.exhaustPulse);
    this.tail.back.write(-(0.5+0.44*this.tone.mix.resonance)*legacyOutlet);this.fxTail.back.write(-(0.5+0.44*this.tone.mix.resonance)*legacyFxOutlet);
    // Loss/radiation approximation and DC blocker, no nonlinear clipping.
    if((this.outletFrame++&127)===0){const open=this.tone.mix.openness;this.openRadiation=this.automation&&!this.d.components?1-Math.exp(-2*Math.PI*(6500+5500*open)/this.sampleRate):open>0?1-Math.exp(-2*Math.PI*(2500*(1+2.2*open)*(83/this.d.boreMm)**.4/(1+3*this.d.muffler))/this.sampleRate):this.radiation;}
    this.loss+=this.openRadiation*(outlet-this.loss);
    this.fxLoss+=this.openRadiation*(fxOutlet-this.fxLoss);
    this.flow+=this.radiation*(this.random()-this.flow);
    this.channels[0]=this.loss*this.sound.exhaustGain*(1-0.55*this.d.muffler);this.channels[1]=this.intakeVoice?this.intakeVoice.finish():(intake*0.012+this.flow*intake*0.0008)*Math.min(1,5/this.count);this.channels[2]=this.sound.turboChannel;this.channels[3]=this.sound.reliefChannel;this.channels[4]=this.fxLoss*this.sound.exhaustGain*(1-0.55*this.d.muffler);
    this.channels[5]=this.diesel?mechanical*.28*this.d.dieselClatter/Math.sqrt(this.count):0;
    if(this.automation)this.automation.process(this.channels,targetLoad);
    for(let i=0;i<channelIds.length;i++){const x=this.channels[i]*this.d.master,y=x-this.channelX[i]+this.dcCoefficient*this.channelY[i];this.channelX[i]=x;this.channelY[i]=y;this.channels[i]=y;}
    let y=this.mixer.sample(this.channels);
    if(this.audition==='intake')y=this.channels[1]*this.mixer.gains[1];else if(this.audition==='turbo')y=this.channels[2]*this.mixer.gains[2];else if(this.audition==='relief')y=this.channels[3]*this.mixer.gains[3];else if(this.audition==='wastegate')y=this.channels[0]*this.mixer.gains[0]+this.sound.gateDirect*this.d.master*this.mixer.gains[2];else if(this.audition==='backfire')y=this.channels[4]*this.mixer.gains[4];
    return this.tone.sample(y);
  }
}
export function render({definition=reference,sampleRate=48000,seconds=3,warmup=1,rpm=3000,load=0.75,endRpm=rpm,sound,tone,mixer,releaseAt=null,perspective}={}) {
  validate(definition);range(seconds,0.05,60,'seconds');range(warmup,0,10,'warmup');range(rpm,definition.idle,definition.redline,'rpm');range(endRpm,definition.idle,definition.redline,'endRpm');range(load,0,1,'load');
  const observer=new ListeningPerspective(sampleRate,perspective),engine=new Engine(definition,sampleRate);engine.rpm=rpm;engine.load=load;
  if(releaseAt!==null)range(releaseAt,0,seconds,'releaseAt');engine.sound.configure(sound);
  engine.tone.configure(tone);
  engine.mixer.configure(mixer);
  for(let i=0;i<Math.round(warmup*sampleRate);i++)observer.sample(engine.sample(rpm,load));
  const audio=new Float32Array(Math.round(seconds*sampleRate));let peak=0,sum=0,squares=0;
  for(let i=0;i<audio.length;i++){const x=observer.sample(engine.sample(rpm+(endRpm-rpm)*i/Math.max(1,audio.length-1),releaseAt!==null&&i>=releaseAt*sampleRate?0.12:load));if(!Number.isFinite(x))throw Error('DSP não finito');audio[i]=x;peak=Math.max(peak,Math.abs(x));sum+=x;squares+=x*x;}
  if(peak>=1)throw Error('Clipping: reduza o master');
  return {audio,metrics:{peak,rms:Math.sqrt(squares/audio.length),dc:sum/audio.length},state:{perspective:observer.mode,...(engine.operating?{operating:{...engine.operating.parameters}}:{}),...(engine.intakeVoice?{intake:engine.intakeVoice.parameters}:{}),...(engine.automation?(engine.d.components?{components:engine.automation.parameters}:{automation:engine.automation.parameters}):{}),angle:engine.angle,rpm:engine.rpm,load:engine.load,boost:engine.sound.boost,reliefEvents:engine.sound.reliefEvents,backfireEvents:engine.sound.backfireEvents,limiterCutEvents:engine.limiter.cutEvents,blowerRPM:engine.sound.blowerRPM,wastegateOpen:engine.sound.gateOpen,flutterEvents:engine.sound.flutterEvents,flutterPulses:engine.sound.flutterPulses}};
}
