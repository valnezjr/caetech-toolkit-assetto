import {calibrate,throttle,validMapping,standardTriggerMapping} from './pedals.mjs?v=5061850ea51a';
export function mountPedals(send,onMode){
 const $=id=>document.getElementById(id),device=$('pedal-device'),enabled=$('pedal-enabled'),message=$('pedal-status');
 const saved=new Map();let mapping=null,released=null,lastList=null,lastSent=0,selectedId='',preferred='',waitingRelease=false;
 try{const stored=JSON.parse(localStorage.getItem('soundworks-controls-v2'));if(stored?.version===2&&Array.isArray(stored.mappings)){for(const m of stored.mappings)if(validMapping(m))saved.set(m.device,m);if(typeof stored.selectedDevice==='string')preferred=stored.selectedDevice;}}catch{}
 try{const old=JSON.parse(localStorage.getItem('soundworks-pedal-v1'));if(validMapping(old)&&!saved.has(old.device))saved.set(old.device,old);}catch{}
 function persist(){try{localStorage.setItem('soundworks-controls-v2',JSON.stringify({version:2,selectedDevice:selectedId,mappings:[...saved.values()]}));}catch{}}
 function focused(){if(document.hidden)return false;if(document.hasFocus())return true;try{return window.parent!==window&&window.parent.document.hasFocus()&&!window.parent.document.hidden;}catch{return false;}}
 function pads(){try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p?.connected);}catch{return [];}}
 function current(){return pads().find(p=>String(p.index)===device.value);}
 function label(p){return /G29|c24f/i.test(p?.id||'')?'G29':p?.mapping==='standard'?'Gamepad':'Controle externo';}
 function stop(reason){enabled.checked=false;waitingRelease=false;onMode(false);send({mode:'manual',rpm:850,load:0.12,throttle:0});$('pedal-value').value='0%';$('pedal-meter').value=0;if(reason)message.textContent=reason;}
 function describe(p){const matches=mapping&&p?.id===mapping.device,standard=matches&&p?.mapping==='standard'&&mapping.kind==='button';$('pedal-binding').textContent=matches?(standard&&[6,7].includes(mapping.index)?mapping.index===7?'RT / R2 · configuração salva':'LT / L2 · configuração salva':(mapping.kind==='button'?'Botão ':'Eixo ')+mapping.index+' · calibração salva'):'Nenhum acelerador configurado';for(const [id,index]of [['pedal-quick-right',7],['pedal-quick-left',6]]){const b=$(id);b.disabled=p?.mapping!=='standard'||!Number.isFinite(p?.buttons?.[index]?.value);b.setAttribute?.('aria-pressed',String(!!standard&&mapping.index===index));}}
 function selectDevice(p){selectedId=p?.id||'';mapping=saved.get(selectedId)||null;released=null;describe(p);}
 function updateDevices(){
  const list=pads(),signature=list.map(p=>p.index+':'+p.id+':'+p.mapping+':'+p.axes.length+':'+p.buttons.length).join('|');if(signature===lastList)return;
  lastList=signature;const old=device.value,wasActive=enabled.checked,previous=selectedId;device.replaceChildren();for(const p of list){const o=document.createElement('option');o.value=String(p.index);o.textContent=label(p)+' · '+p.id;device.append(o);}
  if(!list.length){const o=document.createElement('option');o.value='';o.textContent='Conecte um gamepad ou volante';device.append(o);device.value='';}
  const chosen=list.find(p=>String(p.index)===old&&p.id===previous)||list.find(p=>p.id===preferred)||list.find(p=>/G29|c24f/i.test(p.id))||list[0];if(chosen)device.value=String(chosen.index);selectDevice(chosen);
  if(wasActive){stop('Controle desconectado ou lista alterada. Aceleração interrompida; confira o dispositivo e ative novamente.');return;}
  message.textContent=chosen?(mapping?'Configuração deste controle recuperada. Ative Usar acelerador.':chosen.mapping==='standard'?'Gamepad detectado. Use RT/R2 ou LT/L2, ou calibre outro botão/eixo.':'Controle detectado. Calibre o acelerador em duas etapas abaixo.'):'Conecte o controle e pressione um botão com esta página em foco.';
 }
 function activate(requireRelease=false){const p=current();if(!p||!mapping||p.id!==mapping.device){stop('Escolha um gatilho padrão ou calibre este dispositivo primeiro.');return;}
  waitingRelease=requireRelease&&throttle(p,mapping)>.05;enabled.checked=true;onMode(true,{label:label(p),device:p.id});send({mode:'pedal',throttle:waitingRelease||!focused()?0:throttle(p,mapping)});message.textContent=waitingRelease?'Solte o gatilho para armar o acelerador.':label(p)+' ativo. Gire a chave e acelere; soltar reduz o giro.';
 }
 device.addEventListener('change',()=>{stop();const p=current();selectDevice(p);preferred=selectedId;persist();message.textContent=mapping?'Configuração recuperada. Ative Usar acelerador.':'Escolha um gatilho ou calibre o acelerador deste dispositivo.';});
 for(const [id,side]of [['pedal-quick-right','right'],['pedal-quick-left','left']])$(id).addEventListener('click',()=>{try{const p=current();stop();mapping=standardTriggerMapping(p,side);selectedId=p.id;preferred=p.id;saved.set(p.id,mapping);persist();describe(p);$('pedal-binding').textContent=(side==='right'?'RT / R2':'LT / L2')+' · gatilho padrão';activate(true);}catch(error){message.textContent=error.message;}});
 $('pedal-release').addEventListener('click',()=>{stop();const p=current();if(!p){message.textContent='Pressione um botão no controle para o navegador reconhecê-lo.';return;}released={id:p.id,axes:Array.from(p.axes),buttons:Array.from(p.buttons,b=>({value:b.value}))};message.textContent='Posição solta registrada. Aperte só o gatilho, botão ou pedal escolhido até o fim e clique em Registrar fundo.';});
 $('pedal-press').addEventListener('click',()=>{try{const p=current();if(!released||!p)throw Error('Primeiro registre o acelerador solto.');mapping=calibrate(released,p);selectedId=p.id;preferred=p.id;saved.set(p.id,mapping);persist();describe(p);message.textContent='Acelerador calibrado. Solte e ative Usar acelerador.';}catch(error){message.textContent=error.message;}});
 enabled.addEventListener('change',()=>{if(!enabled.checked){stop('Controle manual ativo.');return;}activate();});
 function poll(now){updateDevices();const p=current(),raw=throttle(p,mapping);if(enabled.checked&&waitingRelease&&raw<=.05){waitingRelease=false;message.textContent='Acelerador armado. Gire a chave para ouvir o motor.';}
  const value=waitingRelease?0:raw;$('pedal-value').value=Math.round(value*100)+'%';$('pedal-meter').value=value;
  if(enabled.checked){if(!p||p.id!==mapping?.device)stop('Controle desconectado. Controle manual retomado na marcha lenta.');else if(now-lastSent>=25){send({mode:'pedal',throttle:focused()?value:0});lastSent=now;}}requestAnimationFrame(poll);
 }
 window.addEventListener('blur',()=>{if(enabled.checked&&!focused())send({mode:'pedal',throttle:0});});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled.checked)send({mode:'pedal',throttle:0});});
 window.addEventListener('gamepadconnected',()=>{lastList=null;updateDevices();});window.addEventListener('gamepaddisconnected',()=>{lastList=null;updateDevices();});
 message.textContent=navigator.getGamepads?'Conecte um gamepad ou volante e pressione um botão para reconhecê-lo.':'Este navegador não oferece leitura de controles. Tente Chrome ou Firefox.';
 describe(null);requestAnimationFrame(poll);
}
