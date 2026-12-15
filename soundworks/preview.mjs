import {astonV8Reference} from './sound-references.mjs?v=4c1d9f87301b';
import {mountStudio} from './studio.mjs?v=4c1d9f87301b';
import {reference,VERSION} from './core.mjs?v=4c1d9f87301b';
import {channelIds,cleanMixer} from './mixer.mjs?v=4c1d9f87301b';
import {mountLibrary} from './library-ui.mjs?v=4c1d9f87301b';
import {mountProduction,workerJob} from './production-ui.mjs?v=4c1d9f87301b';
import {mountCalibration} from './calibration-ui.mjs?v=4c1d9f87301b';
import {defaultTone} from './tone.mjs?v=4c1d9f87301b';
import {defaultSound,effectDefaults} from './sound-design.mjs?v=4c1d9f87301b';
import {eventHz,migrateDefinition} from './definition.mjs?v=4c1d9f87301b';
import {drawEngine,drawResponse} from './visual.mjs?v=4c1d9f87301b';
import {mountPedals} from './pedals-ui.mjs?v=4c1d9f87301b';
const $=id=>document.getElementById(id),rpm=$('rpm'),load=$('load'),volume=$('volume'),play=$('play'),download=$('download'),status=$('status');
let library=null,production=null,studioHandle,mixerState=cleanMixer(),previewBalance=1;
const format=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1});
let activeDefinition=migrateDefinition(reference),pedalMode=false,pedalControl={mode:'manual',throttle:0},reliefStyle='vented',wastegateStyle='internal',flutterStyle='off';
let context,node,gain,analyser,buffer,frame,worker,persistTimer,starting=false,animateEngine=()=>{};
const effectId=key=>key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
function effectOptions(){return Object.fromEntries(Object.keys(effectDefaults).map(key=>[key,+$(effectId(key)).value/100]));}
function soundOptions(){return {...effectOptions(),turbo:+$('turbo').value/100,relief:+$('relief').value/100,backfire:+$('backfire').value/100,reliefStyle,wastegateStyle,wastegate:+$('wastegate').value/100,wastegateThreshold:+$('wastegate-threshold').value,flutterStyle,flutter:+$('flutter').value/100,flutterRate:+$('flutter-rate').value/100};}
function toneOptions(){return Object.fromEntries(Object.keys(defaultTone).map(key=>[key,+$('tune-'+key).value]));}
function mixerOptions(){for(const id of channelIds)mixerState[id].gainDb=+$('mix-'+id).value;return structuredClone(mixerState);}
function getConfig(){return structuredClone({kind:'caetech-soundworks',version:1,coreVersion:VERSION,definition:activeDefinition,sound:soundOptions(),tone:toneOptions(),mixer:mixerOptions(),render:{rpm:+rpm.value,load:+load.value/100,seconds:3,releaseAt:$('export-release').checked?1.5:null}});}
function update(){
  for(const id of channelIds){$('mix-'+id+'-value').value=(+$('mix-'+id).value>0?'+':'')+format.format(+$('mix-'+id).value)+' dB';for(const attr of ['mute','solo'])document.querySelector('[data-'+attr+'="'+id+'"]').setAttribute('aria-pressed',String(mixerState[id][attr]));}
  for(const key of ['turbo','relief','backfire'])$(key+'-label').value=$(key).value+'%';
  for(const [key,value]of Object.entries(effectOptions())){$(effectId(key)+'-value').value=key.endsWith('Tone')?(value===0?'Neutro':Math.round(Math.abs(value)*100)+'% '+(value<0?'grave':'agudo')):Math.round(value*100)+'%';}
  const tone=toneOptions();for(const [key,value]of Object.entries(tone)){
    $('tune-'+key+'-value').value=key==='gainDb'?(value>0?'+':'')+format.format(value)+' dB':(key==='tone'||key==='presence')?value===0?'Neutro':Math.round(Math.abs(value)*100)+'% '+(key==='tone'?(value<0?'grave':'agudo'):(value<0?'recuado':'presente')):key==='variation'?(value===0?'Original':'+'+Math.round(value*100)+'%'):Math.round(value*100)+'%';
    const dial=$('dial-'+key),input=$('tune-'+key);if(dial){const fraction=(value-Number(input.min))/(Number(input.max)-Number(input.min));dial.style.setProperty('--sweep',fraction*270+'deg');dial.style.setProperty('--turn',(-135+fraction*270)+'deg');}
  }
  $('rpm-label').value=format.format(+rpm.value)+' RPM';$('load-label').value=load.value+'%';$('volume-label').value=volume.value+'%';
  if(!context||context.state!=='running'){$('rpm-value').value=format.format(+rpm.value);$('hz-value').value=format.format(eventHz(activeDefinition,+rpm.value));}
  node?.port.postMessage({rpm:+rpm.value,load:+load.value/100,sound:soundOptions(),tone,mixer:mixerOptions()});
  if(gain)gain.gain.setTargetAtTime(+volume.value/100*8,context.currentTime,0.025);
  const blower=activeDefinition.turboType.startsWith('super_');$('supercharger-sound-controls').hidden=!blower;
  for(const key of ['turboTone','turboAir','reliefTone','reliefDuration'])$(effectId(key)).disabled=activeDefinition.turboType==='none';
  $('supercharger-whine').disabled=!blower;
  const hardware=activeDefinition.turboType!=='none'&&!activeDefinition.turboType.startsWith('super_');
  for(const b of document.querySelectorAll('[data-wastegate-style]')){b.setAttribute('aria-pressed',String(b.dataset.wastegateStyle===wastegateStyle));b.disabled=!hardware;}for(const b of document.querySelectorAll('[data-flutter-style]')){b.setAttribute('aria-pressed',String(b.dataset.flutterStyle===flutterStyle));b.disabled=!hardware;}
  $('wastegate-tone').disabled=!hardware;
  $('wastegate').disabled=$('wastegate-threshold').disabled=!hardware;$('flutter').disabled=$('flutter-rate').disabled=!hardware||flutterStyle==='off';$('wastegate-label').value=$('wastegate').value+'%';$('wastegate-threshold-value').value=Number($('wastegate-threshold').value).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' bar';$('flutter-label').value=$('flutter').value+'%';$('flutter-rate-value').value=Math.round(8+18*Number($('flutter-rate').value)/100)+' pulsos/s';$('turbo-hardware-note').textContent=hardware?'Wastegate atua sob carga. Blowoff e flutter aparecem ao soltar com pressão acumulada.':'Wastegate e flutter deste painel exigem turbo. O supercharger usa o alívio da admissão.';
  for(const b of document.querySelectorAll('[data-relief-style]')){b.disabled=activeDefinition.turboType==='none';b.setAttribute('aria-pressed',String(b.dataset.reliefStyle===reliefStyle));}
  const releaseActive=(reliefStyle!=='none'&&+$('relief').value>0)||(hardware&&flutterStyle!=='off'&&+$('flutter').value>0);
  for(const button of document.querySelectorAll('[data-audition]'))button.disabled=(button.dataset.audition==='relief'?!releaseActive:+$(button.dataset.audition).value===0)||(button.dataset.audition==='wastegate'&&!hardware)||(['turbo','relief','wastegate'].includes(button.dataset.audition)&&activeDefinition.turboType==='none');
  for(const b of document.querySelectorAll('[data-texture]')){const [o,r]={original:[0,0],organic:[.45,.12],aggressive:[.65,.65]}[b.dataset.texture];b.setAttribute('aria-pressed',String(Math.abs(tone.organic-o)<.001&&Math.abs(tone.burble-r)<.001));}
  drawResponse(tone,context?.sampleRate||48000);
  clearTimeout(persistTimer);persistTimer=setTimeout(()=>{try{localStorage.setItem('soundworks-studio-v1',JSON.stringify({definition:activeDefinition,sound:soundOptions(),tone:toneOptions(),mixer:mixerOptions()}));}catch{}},250);library?.changed();production?.refresh();
}
function applyDefinition(definition,sound,render,tone,mixer){
  if(mixer){mixerState=cleanMixer(mixer);for(const id of channelIds)$('mix-'+id).value=mixerState[id].gainDb;}
  $('compressor-title').textContent=definition.turboType.startsWith('super_')?'Supercharger':'Turbo';document.querySelector('[data-audition="turbo"]').textContent=definition.turboType.startsWith('super_')?'Ouvir supercharger isolado · 4,5 s':'Ouvir turbo isolado · 4,5 s';
  activeDefinition=definition;rpm.min=definition.idle;rpm.max=definition.redline;rpm.value=Math.max(definition.idle,Math.min(definition.redline,+rpm.value));
  $('turbo').disabled=$('relief').disabled=definition.turboType==='none';
  if(sound)for(const [key,value]of Object.entries(effectDefaults))$(effectId(key)).value=(Number.isFinite(sound[key])?sound[key]:value)*100;
  if(sound){for(const key of ['turbo','relief','backfire'])if(Number.isFinite(sound[key]))$(key).value=Math.max(0,Math.min(100,sound[key]*100));reliefStyle=['vented','recirculated','dual','none'].includes(sound.reliefStyle)?sound.reliefStyle:defaultSound.reliefStyle;wastegateStyle=['internal','external_recirc','external_open'].includes(sound.wastegateStyle)?sound.wastegateStyle:defaultSound.wastegateStyle;flutterStyle=['off','short','long'].includes(sound.flutterStyle)?sound.flutterStyle:defaultSound.flutterStyle;for(const [key,id,scale]of [['wastegate','wastegate',100],['wastegateThreshold','wastegate-threshold',1],['flutter','flutter',100],['flutterRate','flutter-rate',100]])$(id).value=(Number.isFinite(sound[key])?sound[key]:defaultSound[key])*scale;}
  if(tone)for(const key of ['organic','burble'])if(!Number.isFinite(tone[key]))$('tune-'+key).value=0;
  if(tone)for(const key of Object.keys(defaultTone))if(Number.isFinite(tone[key]))$('tune-'+key).value=tone[key];
  if(render){if(Number.isFinite(render.rpm))rpm.value=Math.max(definition.idle,Math.min(definition.redline,render.rpm));if(Number.isFinite(render.load))load.value=Math.max(0,Math.min(100,render.load*100));$('export-release').checked=render.releaseAt===1.5;}
  animateEngine=drawEngine(definition);
  for(const b of document.querySelectorAll('[data-preset]')){const key=b.dataset.preset,match=definition.architecture==='inline'?key==='i'+definition.cylinders:definition.architecture==='v'?key==='v'+definition.cylinders:definition.architecture==='flat'?key==='flat'+definition.cylinders:key==='rotary'+definition.cylinders;b.setAttribute('aria-pressed',String(match));b.classList.toggle('ms-card--selected',match);}
  node?.port.postMessage({definition,sound:soundOptions(),tone:toneOptions(),mixer:mixerOptions()});
  for(const b of document.querySelectorAll('[data-relief-style]'))b.setAttribute('aria-pressed',String(b.dataset.reliefStyle===reliefStyle));
  update();
}
for(const input of [...Object.keys(effectDefaults).map(key=>$(effectId(key))),rpm,load,volume,$('turbo'),$('relief'),$('backfire'),$('wastegate'),$('wastegate-threshold'),$('flutter'),$('flutter-rate'),...Object.keys(defaultTone).map(key=>$('tune-'+key))])input.addEventListener('input',update);
for(const id of channelIds)$('mix-'+id).addEventListener('input',update);
for(const attr of ['mute','solo'])for(const button of document.querySelectorAll('[data-'+attr+']'))button.addEventListener('click',()=>{const id=button.dataset[attr];mixerState[id][attr]=!mixerState[id][attr];update();});
$('mixer-reset').addEventListener('click',()=>{mixerState=cleanMixer();for(const id of channelIds)$('mix-'+id).value=0;update();});
for(const button of document.querySelectorAll('[data-destination]'))button.addEventListener('click',()=>{$('export-destination').value=button.dataset.destination;for(const b of document.querySelectorAll('[data-destination]'))b.setAttribute('aria-pressed',String(b===button));});
for(const button of document.querySelectorAll('[data-rpm]'))button.addEventListener('click',()=>{rpm.value=button.dataset.rpm;load.value=button.dataset.load;update();});

for(const button of document.querySelectorAll('[data-relief-style]'))button.addEventListener('click',()=>{reliefStyle=button.dataset.reliefStyle;for(const b of document.querySelectorAll('[data-relief-style]'))b.setAttribute('aria-pressed',String(b===button));update();});
for(const b of document.querySelectorAll('[data-wastegate-style]'))b.addEventListener('click',()=>{wastegateStyle=b.dataset.wastegateStyle;if(+$('wastegate').value===0)$('wastegate').value=60;update();});
for(const b of document.querySelectorAll('[data-flutter-style]'))b.addEventListener('click',()=>{flutterStyle=b.dataset.flutterStyle;if(flutterStyle!=='off'&&+$('flutter').value===0)$('flutter').value=65;update();});
for(const key of Object.keys(defaultTone)){const face=$('dial-'+key),input=$('tune-'+key);if(!face)continue;let drag=null;face.addEventListener('pointerdown',event=>{if(event.button!==0)return;event.preventDefault();face.setPointerCapture(event.pointerId);input.focus();drag={y:event.clientY,value:+input.value};});face.addEventListener('pointermove',event=>{if(!drag)return;const span=Number(input.max)-Number(input.min);input.value=Math.max(Number(input.min),Math.min(Number(input.max),drag.value+(drag.y-event.clientY)*span/140));update();});for(const event of ['pointerup','pointercancel','lostpointercapture'])face.addEventListener(event,()=>{drag=null;});face.addEventListener('click',event=>event.preventDefault());face.addEventListener('dblclick',()=>{input.value=defaultTone[key];update();});}
for(const b of document.querySelectorAll('[data-texture]'))b.addEventListener('click',()=>{const [organic,burble]={original:[0,0],organic:[.45,.12],aggressive:[.65,.65]}[b.dataset.texture];$('tune-organic').value=organic;$('tune-burble').value=burble;update();});
$('tone-reset').addEventListener('click',()=>{for(const [key,value]of Object.entries(defaultTone))$('tune-'+key).value=value;update();});
const tabs=Array.from(document.querySelectorAll('[role=tab]'));
function selectTab(tab){for(const b of tabs){const selected=b===tab;b.setAttribute('aria-selected',String(selected));b.classList.toggle('ms-tabs__tab--active',selected);b.tabIndex=selected?0:-1;$(b.getAttribute('aria-controls')).hidden=!selected;}}
for(const tab of tabs){tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',event=>{let index=tabs.indexOf(tab);if(event.key==='ArrowRight')index=(index+1)%tabs.length;else if(event.key==='ArrowLeft')index=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=tabs.length-1;else return;event.preventDefault();selectTab(tabs[index]);tabs[index].focus();});}
$('open-exhaust').addEventListener('click',()=>{selectTab($('tab-engine'));document.querySelector('.exhaust-routing').scrollIntoView({behavior:'smooth',block:'center'});$('route-total').focus();});
$('open-audit').addEventListener('click',()=>{selectTab($('tab-engine'));const audit=document.querySelector('.control-audit');for(let parent=audit.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;audit.open=true;audit.scrollIntoView({behavior:'smooth',block:'center'});});
mountPedals(data=>{pedalControl=data;node?.port.postMessage(data);},active=>{pedalMode=active;$('input-mode').textContent=active?'G29 · acelerador':'Controle manual';rpm.disabled=load.disabled=active;for(const b of document.querySelectorAll('[data-rpm]'))b.disabled=active;if(!active){rpm.value=activeDefinition.idle;load.value=12;update();}});
function meter(){analyser.getFloatTimeDomainData(buffer);let peak=0;for(const n of buffer)peak=Math.max(peak,Math.abs(n));$('level').value=peak;$('db').value=peak>0?format.format(20*Math.log10(peak))+' dBFS':'−∞ dBFS';frame=requestAnimationFrame(meter);}
function endAudition(){$('cancel-audition').hidden=true;$('audition-status').textContent='Mistura completa. Os testes fazem aceleração e soltada automáticas.';}
async function toggleAudio(){
  if(starting)return;starting=true;play.disabled=true;
  try{
    if(!context){
      context=new AudioContext({latencyHint:'interactive'});await context.audioWorklet.addModule(new URL('./preview-worklet.mjs?v=4c1d9f87301b',import.meta.url));node=new AudioWorkletNode(context,'soundworks-i5',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]});
      node.port.onmessage=({data})=>{
        if(data.recordingDone){production?.onRecording(data);return;}if(data.recordingStarted)return;if(data.error){status.textContent='Motor não aplicado: '+data.error;return;}if(data.applied)return;if(data.auditionDone){endAudition();return;}
        $('wastegate-live').textContent='Abertura estimada: '+Math.round((data.wastegateOpen||0)*100)+'%';$('flutter-live').textContent=(data.flutterEvents||0)+' soltadas com flutter';$('limiter-live').textContent=data.cut>0?'Corte ativo · '+Math.round(data.cut*100)+'%':activeDefinition.limiter?.method&&activeDefinition.limiter.method!=='off'?'Corte armado':'Corte desativado';$('blower-live').hidden=!activeDefinition.turboType.startsWith('super_');$('blower-live').textContent='Compressor '+Math.round(data.blowerRPM||0).toLocaleString('pt-BR')+' RPM';$('boost-value').value=Number(data.boost||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' bar';$('rpm-value').value=format.format(Math.round(data.rpm));$('hz-value').value=format.format(data.hz);animateEngine(data.angle||0);
        $('peak-status').textContent=data.limited>0?'Pico protegido':'Headroom';production?.onTelemetry(data);if(data.peaks)for(let i=0;i<channelIds.length;i++)$('mix-'+channelIds[i]+'-meter').value=data.peaks[i];
        if(pedalMode&&!data.demo){rpm.value=Math.round(data.rpm/10)*10;load.value=Math.round(data.load*100);$('rpm-label').value=format.format(Math.round(data.rpm))+' RPM';$('load-label').value=Math.round(data.load*100)+'%';}
      };
      node.port.postMessage({definition:activeDefinition,sound:soundOptions(),tone:toneOptions(),mixer:mixerOptions()});node.port.postMessage(pedalControl);node.port.postMessage({balance:previewBalance});gain=context.createGain();gain.gain.value=0;analyser=context.createAnalyser();analyser.fftSize=1024;buffer=new Float32Array(analyser.fftSize);node.connect(gain).connect(analyser).connect(context.destination);
      node.onprocessorerror=async()=>{await context.close();context=null;node=null;gain=null;cancelAnimationFrame(frame);play.textContent='▶ Ligar motor';status.textContent='Falha no processamento. Tente ligar novamente.';};update();await context.resume();
    }else if(context.state==='running'){node.port.postMessage({recordStop:true,cancelAudition:true});endAudition();gain.gain.setTargetAtTime(0,context.currentTime,0.015);await new Promise(resolve=>setTimeout(resolve,100));await context.suspend();}
    else{await context.resume();update();}
    const active=context.state==='running';play.textContent=active?'■ Desligar motor':'▶ Ligar motor';play.setAttribute('aria-pressed',String(active));status.textContent=active?'Motor ligado · ajuste a afinação enquanto escuta.':'Motor desligado. Seus ajustes foram preservados.';cancelAnimationFrame(frame);if(active)meter();else{$('level').value=0;$('db').value='−∞ dBFS';animateEngine(-1);}
  }catch(error){await context?.close().catch(()=>{});context=null;node=null;gain=null;status.textContent='Não foi possível iniciar: '+error.message;}
  finally{starting=false;play.disabled=false;}
}
play.addEventListener('click',toggleAudio);
for(const button of document.querySelectorAll('[data-audition]'))button.addEventListener('click',async()=>{if(context?.state!=='running')await toggleAudio();if(!node||context.state!=='running')return;node.port.postMessage({audition:button.dataset.audition});$('cancel-audition').hidden=false;$('audition-status').textContent='Teste isolado de '+button.dataset.audition+' · acelera 2,5 s e solta por 2 s. Retorna à mistura automaticamente.';});
$('test-limiter').addEventListener('click',async()=>{$('studio-apply').click();if(activeDefinition.limiter?.method==='off')return;if(context?.state!=='running')await toggleAudio();if(!node||context.state!=='running')return;node.port.postMessage({audition:'limiter'});$('cancel-audition').hidden=false;$('audition-status').textContent='Teste do limitador: aceleração livre até o corte por 4,5 s.';});
$('cancel-audition').addEventListener('click',()=>{node?.port.postMessage({cancelAudition:true});endAudition();});
download.addEventListener('click',()=>{
  download.disabled=true;status.textContent='Renderizando WAV em segundo plano…';const requestedRpm=+rpm.value,definition=activeDefinition;
  const finish=()=>{worker?.terminate();worker=null;download.disabled=false;};worker=new Worker(new URL('./export-worker.mjs?v=4c1d9f87301b',import.meta.url),{type:'module'});
  worker.onmessage=({data})=>{if(data.error)status.textContent='Falha ao renderizar: '+data.error;else{const url=URL.createObjectURL(new Blob([data.bytes],{type:'audio/wav'}));const a=document.createElement('a');a.href=url;a.download='soundworks-'+definition.architecture+'-'+definition.cylinders+'-'+requestedRpm+'rpm.wav';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);status.textContent='Download solicitado · WAV 48 kHz/24 bits com sua afinação.';}finish();};worker.onerror=()=>{status.textContent='Falha ao iniciar o renderizador.';finish();};worker.postMessage({definition,rpm:requestedRpm,load:+load.value/100,sound:soundOptions(),tone:toneOptions(),mixer:mixerOptions(),release:$('export-release').checked});
});
studioHandle=mountStudio(applyDefinition,soundOptions,toneOptions,mixerOptions,c=>library.importProject(c),{needsConfirmation:config=>library.needsConfirmation(config),prepare:(config,save,name)=>library.beginBase(config,save,name)});applyDefinition(studioHandle.definition,studioHandle.sound,null,studioHandle.tone,studioHandle.mixer);
library=mountLibrary({getConfig,beforeSave:()=>studioHandle.applyDraft(),applyConfig:c=>studioHandle.load(c),measure:async(a,b)=>(await workerJob({type:'compare',a,b}).promise).levels,onBalance:value=>{previewBalance=value;node?.port.postMessage({balance:value});}});
$('reference-aston-v8').addEventListener('click',async()=>{const button=$('reference-aston-v8');button.disabled=true;try{await library.importProject(astonV8Reference());$('reference-status').textContent='V8 Aston aberto e salvo em Projetos. Ligue o motor; compare lenta, 3.000 RPM e soltada. Ajuste livremente.';}catch(error){$('reference-status').textContent='Não foi possível abrir a referência: '+error.message;}finally{button.disabled=false;}});
production=mountProduction({getConfig,send:data=>node?.port.postMessage(data),isRunning:()=>context?.state==='running',getDB:()=>library.db});production.init();
mountCalibration({getConfig,pauseEngine:()=>{if(context?.state==='running')toggleAudio();}});

// Stop the embedded audition when leaving its Toolkit tab; resume needs a click.
window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=='caetech-soundworks-hidden')return;if(context?.state==='running'&&!starting)toggleAudio();});

window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=='caetech-soundworks-config-request'||typeof event.data.nonce!=='string')return;event.source.postMessage({type:'caetech-soundworks-config',nonce:event.data.nonce,config:getConfig()},event.origin);});
