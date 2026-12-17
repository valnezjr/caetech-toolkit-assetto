const {test}=require('node:test'),assert=require('node:assert/strict');
const modules=Promise.all([import('../soundworks/core.mjs'),import('../soundworks/sound-references.mjs'),import('../soundworks/operating-model.mjs'),import('../soundworks/definition.mjs')]);
test('núcleo comum: mapa de carga monotônico, variação condicionada e ciclos explícitos',async()=>{
 const [{Engine},{defaultBase,dieselStudy,twoStrokeStudy},{OperatingModel}]=await modules;
 for(const c of [defaultBase('i5'),defaultBase('v12'),defaultBase('rotary3'),dieselStudy(4),twoStrokeStudy(2)]){
  const d=c.definition,drives=[];for(const load of [.12,.5,.95]){const m=new OperatingModel(d,48000);for(let i=0;i<48000;i++)m.update(3000,load);drives.push(m.parameters.drive);assert.ok(Number.isFinite(m.parameters.exhaustOpen));}assert.ok(drives[0]<drives[1]&&drives[1]<drives[2]);
  assert.equal(new Engine(d).operating.kind,d.architecture==='wankel'?'rotary':d.strokes===2?'two-stroke':'four-stroke');assert.equal(new Engine({...d,acousticModel:'legacy'}).operating,null);
 }
});
test('núcleo comum: arquiteturas e ciclos mantêm fonte audível, carga, determinismo e headroom',async()=>{
 const [{render},{defaultBase,dieselStudy,twoStrokeStudy,dieselTwoStrokeStudy}]=await modules;
 const cases=['i3','i4','i5','i6','v4','v6','v8','v10','v12','vr5','vr6','w8','w12','w16','flat4','flat6','rotary2','rotary3'].map(defaultBase);
 cases.push(dieselStudy(4),dieselStudy(6),twoStrokeStudy(1),twoStrokeStudy(2),twoStrokeStudy(3),twoStrokeStudy(4),dieselTwoStrokeStudy(4),dieselTwoStrokeStudy(6));
 for(const c of cases){const d=c.definition,base={definition:d,tone:{...c.tone,gainDb:5},sound:c.sound,mixer:c.mixer,seconds:.16,warmup:.2,rpm:Math.min(3000,d.redline*.8)};
  const low=render({...base,load:.12}),high=render({...base,load:.95});assert.ok(high.metrics.rms>1e-5,c.name+' audível');assert.ok(high.metrics.rms>low.metrics.rms,c.name+' responde à carga');assert.ok(high.metrics.peak<.125,c.name+' headroom');assert.ok(high.audio.every(Number.isFinite));assert.deepEqual(high.audio,render({...base,load:.95}).audio,c.name+' determinístico');
  for(const rpm of [d.idle,d.redline*.9]){const a=render({...base,rpm,load:.75});assert.ok(a.metrics.rms>1e-5&&a.metrics.peak<.125,c.name+' extremos');}
 }
});
test('núcleo comum: amostragem em 48/96 kHz mantém níveis próximos sem mudar cadência',async()=>{
 const [{render},{defaultBase,dieselStudy,twoStrokeStudy}]=await modules;
 for(const c of [defaultBase('i5'),defaultBase('v12'),defaultBase('rotary3'),dieselStudy(4),twoStrokeStudy(2)]){const opts={definition:c.definition,tone:{...c.tone,gainDb:5},sound:c.sound,rpm:3000,load:.75,seconds:.18,warmup:.3},a=render(opts),b=render({...opts,sampleRate:96000});assert.ok(Math.abs(20*Math.log10(a.metrics.rms/b.metrics.rms))<3,c.name+' nível consistente entre taxas');assert.ok(Math.min(Math.abs(a.state.angle-b.state.angle),1-Math.abs(a.state.angle-b.state.angle))<1e-7);}
});
test('núcleo comum: alívio a gasolina aceita soltada progressiva e volume não muda pressão',async()=>{
 const {SoundDesign}=await import('../soundworks/sound-design.mjs');
 for(const duration of [0,.12,.3]){const s=new SoundDesign(48000,25,'single',1,{fuel:'gasoline',consistent:true,idle:850,redline:7500});s.configure({turbo:1,relief:1});for(let i=0;i<144000;i++)s.sample(5000,.95);for(let i=0;i<48000;i++){const t=Math.floor(i/128)*128/48000;s.sample(5000,duration?.95-.83*Math.min(1,t/duration):.12);}assert.equal(s.reliefEvents,1,'soltada '+duration);}
 const run=volume=>{const s=new SoundDesign(48000,42,'single',1,{fuel:'gasoline',consistent:true});s.configure({turbo:volume});for(let i=0;i<144000;i++)s.sample(5000,.95);return s;},a=run(0),b=run(1);assert.equal(a.boost,b.boost);assert.ok(Math.abs(a.turboChannel)<1e-12);
});
test('núcleo comum: VVT desloca eventos de admissão, sem inventar EQ por nome de cabeçote',async()=>{
 const [{render},{defaultBase},{OperatingModel}]=await modules,{constructComponents}=await import('../soundworks/components.mjs');const d=constructComponents(defaultBase('i4').definition,{vvt:'none',cam:.65,autoIdle:false}),vvt=constructComponents(d,{vvt:'all'}),a=new OperatingModel(d,48000),b=new OperatingModel(vvt,48000);for(let i=0;i<48000;i++){a.update(2000,.75);b.update(2000,.75);}assert.ok(b.parameters.intakeOpen<a.parameters.intakeOpen);const opts={rpm:2000,load:.75,seconds:.2,warmup:.3};assert.notDeepEqual(render({...opts,definition:d}).audio,render({...opts,definition:vvt}).audio);
});
test('perspectiva: fonte transparente, cabine separada e exportação pré-master sem cabine',async()=>{
 const [{render},{defaultBase}]=await modules,{ListeningPerspective}=await import('../soundworks/listening-perspective.mjs'),{renderLoop}=await import('../soundworks/render-tools.mjs');const listener=new ListeningPerspective(48000);for(let i=0;i<1000;i++){const x=Math.sin(i*.17)*.1;assert.equal(listener.sample(x),x);}
 const c=defaultBase('i5'),opts={definition:c.definition,tone:c.tone,sound:c.sound,rpm:3000,load:.75,seconds:.2,warmup:.2},a=render(opts),b=render({...opts,perspective:{mode:'cabin-approx'}});assert.equal(a.state.angle,b.state.angle);assert.notDeepEqual(a.audio,b.audio);assert.equal(b.state.perspective,'cabin-approx');const options={seconds:.25,stem:'exhaust'},dry=renderLoop(c,3000,.75,options),cab=renderLoop({...c,perspective:{mode:'cabin-approx'}},3000,.75,options);assert.deepEqual(dry.audio,cab.audio);
});

test('núcleo comum: overrun requer queda de giro, mantém baixa carga estável e respeita carburador',async()=>{const [,{defaultBase},{OperatingModel}]=await modules;const d=defaultBase('i4').definition,steady=new OperatingModel(d,48000),coast=new OperatingModel(d,48000),carb=new OperatingModel({...d,components:{...d.components,fuelSystem:'dcoe'}},48000);for(let i=0;i<24000;i++){steady.update(4000,.12);coast.update(5000-i*.05,.12);carb.update(5000-i*.05,.12);}assert.equal(steady.parameters.fuelCut,0);assert.ok(coast.parameters.fuelCut>.99);assert.equal(carb.parameters.fuelCut,0);for(let i=0;i<24000;i++)coast.update(4000,.95);assert.ok(coast.parameters.combustionGain>.99);});

test('overrun: bombeamento continua periódico sem combustão e não vaza cauda de queima',async()=>{const [,{defaultBase,dieselStudy,dieselTwoStrokeStudy},{OperatingModel}]=await modules;for(const c of [defaultBase('i5'),defaultBase('v12'),defaultBase('rotary3'),dieselStudy(4),dieselTwoStrokeStudy(4)]){const m=new OperatingModel(c.definition,48000);m.parameters.fuelCut=1;m.parameters.combustionGain=0;const w=c.definition.pulseWidthDegrees/m.cycle;let energy=0;for(let i=0;i<1000;i++){const t=i/1000,x=m.shape(.7,t,w,.7);assert.equal(x,m.pumping(t,w,.7));energy+=x*x;}assert.ok(Math.sqrt(energy/1000)>.005,c.name+' mantém pulso de bombeamento');assert.equal(m.shape(.7,.95,w,.7),0,'sem queima residual fora da janela');}});
test('overrun: I5 mantém escape acima da admissão durante desaceleração pelo pedal',async()=>{const [,{defaultBase}]=await modules,{engineFor}=await import('../soundworks/render-tools.mjs'),{freeRev,benchLoad}=await import('../soundworks/pedals.mjs');const c=defaultBase('i5'),e=engineFor(c,48000);let rpm=c.definition.redline*.8;e.rpm=rpm;e.load=.95;for(let i=0;i<24000;i++)e.sample(rpm,.95);let exhaust=0,air=0,cut=0;for(let i=0;i<43200;i++){rpm=freeRev(rpm,0,1/48000,e.d.idle,e.d.redline,e.d);const x=e.sample(rpm,benchLoad(rpm,0,e.d));assert.ok(Number.isFinite(x)&&Math.abs(x)<.125);if(i>9600){exhaust+=e.channels[0]**2;air+=e.channels[1]**2;cut+=e.operating.parameters.fuelCut;}}assert.ok(cut>10000,'exercita corte de combustível');assert.ok(exhaust>air*4,'escape permanece presente após tirar o pé');});
