import {calibrate,throttle,validMapping} from './pedals.mjs?v=4c1d9f87301b';
export function mountPedals(send,onMode){
  const $=id=>document.getElementById(id),device=$('pedal-device'),enabled=$('pedal-enabled'),message=$('pedal-status');
  let mapping=null,released=null,lastList='',lastSent=0;
  try{const stored=JSON.parse(localStorage.getItem('soundworks-pedal-v1'));if(validMapping(stored))mapping=stored;}catch{}
  function focused(){if(document.hidden)return false;if(document.hasFocus())return true;try{return window.parent!==window&&window.parent.document.hasFocus()&&!window.parent.document.hidden;}catch{return false;}}
  function pads(){try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p?.connected);}catch{return [];}}
  function current(){return pads().find(p=>String(p.index)===device.value);}
  function stop(reason){enabled.checked=false;onMode(false);send({mode:'manual',rpm:850,load:0.12,throttle:0});$('pedal-value').value='0%';if(reason)message.textContent=reason;}
  function updateDevices(){const list=pads(),signature=list.map(p=>p.index+':'+p.id).join('|');if(signature===lastList)return;lastList=signature;const old=device.value;device.replaceChildren();for(const p of list){const o=document.createElement('option');o.value=p.index;o.textContent=p.id;device.append(o);}if(list.some(p=>String(p.index)===old))device.value=old;else{const g29=list.find(p=>/G29|c24f/i.test(p.id));if(g29)device.value=g29.index;}if(enabled.checked)stop('Dispositivos mudaram. Confira o pedal e ative novamente.');released=null;message.textContent=list.length?'Volante detectado. Calibre o acelerador abaixo, sem mover o volante.':'Pressione um botão do G29 com esta página em foco para o navegador reconhecê-lo.';}
  device.addEventListener('change',()=>{released=null;stop('Dispositivo alterado. Calibre o acelerador.');});
  $('pedal-release').addEventListener('click',()=>{stop();const p=current();if(!p){message.textContent='Nenhum dispositivo visível. Pressione um botão no G29.';return;}released={id:p.id,axes:Array.from(p.axes),buttons:Array.from(p.buttons,b=>({value:b.value}))};message.textContent='Posição solta registrada. Segure o acelerador até o fundo e clique em Registrar fundo. Não mova volante, freio ou embreagem.';});
  $('pedal-press').addEventListener('click',()=>{try{const p=current();if(!released||!p)throw Error('Primeiro registre o pedal solto.');mapping=calibrate(released,p);try{localStorage.setItem('soundworks-pedal-v1',JSON.stringify(mapping));}catch{}message.textContent='Acelerador calibrado ('+(mapping.kind==='axis'?'eixo ':'botão ')+mapping.index+'). Solte o pedal e ative Usar acelerador.';}catch(error){message.textContent=error.message;}});
  enabled.addEventListener('change',()=>{if(!enabled.checked){stop('Controle manual ativo.');return;}const p=current();if(!p||!mapping||p.id!==mapping.device){stop('Calibre o acelerador deste dispositivo primeiro.');return;}onMode(true);send({mode:'pedal',throttle:throttle(p,mapping)});message.textContent='Pedal ativo · aceleração livre. Soltar reduz o giro. Inicie o áudio para ouvir.';});
  function poll(now){updateDevices();const p=current(),value=throttle(p,mapping);$('pedal-value').value=Math.round(value*100)+'%';$('pedal-meter').value=value;if(enabled.checked){if(!p||p.id!==mapping?.device)stop('Volante desconectado. Controle manual retomado na marcha lenta.');else if(now-lastSent>=25){send({mode:'pedal',throttle:focused()?value:0});lastSent=now;}}requestAnimationFrame(poll);}
  window.addEventListener('blur',()=>{if(enabled.checked&&!focused())send({mode:'pedal',throttle:0});});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled.checked)send({mode:'pedal',throttle:0});});
  if(!navigator.getGamepads)message.textContent='Este navegador não oferece leitura de controles. Tente Chrome ou Firefox.';
  else message.textContent='Pressione um botão do G29 com esta página em foco para reconhecê-lo.';
  requestAnimationFrame(poll);
}
