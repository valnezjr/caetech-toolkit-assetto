const clamp=x=>Math.max(0,Math.min(1,x));
export function channels(pad){return [...Array.from(pad.axes,(v,i)=>({kind:'axis',index:i,value:v})),...Array.from(pad.buttons,(b,i)=>({kind:'button',index:i,value:b.value}))];}
export function calibrate(released,pressed){
  if(!released||!pressed||released.id!==pressed.id)throw Error('Use o mesmo dispositivo nas duas etapas.');
  const before=channels(released),after=channels(pressed);let best=null;
  for(const a of after){const b=before.find(x=>x.kind===a.kind&&x.index===a.index);if(!b||!Number.isFinite(a.value)||!Number.isFinite(b.value))continue;const delta=Math.abs(a.value-b.value);if(delta>=0.35&&(!best||delta>best.delta))best={kind:a.kind,index:a.index,released:b.value,pressed:a.value,delta};}
  if(!best)throw Error('Não detectei movimento suficiente. Solte, registre e depois pressione totalmente o acelerador.');
  delete best.delta;return {...best,device:released.id,version:1};
}
export function validMapping(m){return !!m&&m.version===1&&typeof m.device==='string'&&['axis','button'].includes(m.kind)&&Number.isInteger(m.index)&&m.index>=0&&m.index<128&&Number.isFinite(m.released)&&Number.isFinite(m.pressed)&&Math.abs(m.pressed-m.released)>=0.35&&Math.abs(m.released)<=1&&Math.abs(m.pressed)<=1;}
export function throttle(pad,m){
  if(!validMapping(m)||!pad||pad.connected===false||pad.id!==m.device)return 0;
  const raw=m.kind==='axis'?pad.axes[m.index]:pad.buttons[m.index]?.value;
  if(!Number.isFinite(raw))return 0;const value=clamp((raw-m.released)/(m.pressed-m.released));return clamp((value-0.025)/0.95);
}
// Simple unloaded test bench response, not a calibrated engine torque model.
export function freeRev(rpm,pedal,dt,idle=850,redline=7500,definition=null){
 const step=Math.min(.05,Math.max(0,dt)),inertia=definition?.benchInertia??(definition?.fuel==='diesel'?1.6:1);
 if(definition?.fuel!=='diesel')return Math.max(idle,Math.min(redline,rpm+(clamp(pedal)*(redline-idle)*1.384-(rpm-idle)*1.25)*step/inertia));
 // Neutral bench model only: fuel command, coarse torque envelope and governor.
 const limit=definition.redline??redline,span=limit-idle,speed=Math.max(0,(rpm-idle)/span),command=clamp(pedal)**.85,torque=1.6*(.72+.28*(1-Math.min(1,Math.abs(speed-.4)/.6))),requested=clamp(pedal)**.9,governor=clamp((requested-speed)/.08);
 return Math.max(idle,Math.min(redline,rpm+(command*span*torque*governor-(rpm-idle)*.55)*step/inertia));
}

// W3C standard layout only: lower front triggers, left=6 and right=7.
export function standardTriggerMapping(pad,side='right'){
 const index=side==='right'?7:side==='left'?6:-1;
 if(!pad||pad.connected===false||pad.mapping!=='standard'||index<0||!Number.isFinite(pad.buttons?.[index]?.value))throw Error('Este controle não informa gatilhos padrão. Use a calibração de botão/eixo.');
 return {version:1,device:pad.id,kind:'button',index,released:0,pressed:1};
}

export function benchLoad(rpm,pedal,definition){
 const command=clamp(pedal);if(definition?.automation?.enabled)return command;if(definition?.fuel!=='diesel')return .12+.88*command;
 const span=definition.redline-definition.idle,speed=(rpm-definition.idle)/span,governor=clamp((command**.9-speed)/.08);
 return .12+.88*command*governor;
}
