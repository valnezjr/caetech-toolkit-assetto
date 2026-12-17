import {availableCranks,crankProfile,applyCrank,crankOrders,firingSummary} from './crankshaft.mjs?v=a93044d12ccf';
export function mountFiring({read,apply,error}){
 const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
 const add=(root,tag,attrs,text)=>{const e=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;root.append(e);return e;};
 const change=id=>{try{apply(applyCrank(read(),id));}catch(e){error(e.message);}};
 $('crank-free').addEventListener('click',()=>change('custom'));
 $('firing-order-apply').addEventListener('click',()=>{try{const d=read(),orders=crankOrders(d),n=Number($('firing-order-choice').value);if(!orders[n])throw Error('Escolha uma ordem disponível.');apply({...d,firingOrder:orders[n].slice()});}catch(e){error(e.message);}});
 function render(d){$('firing-order-error').textContent='';const rotary=d.architecture==='wankel',profiles=availableCranks(d),profile=crankProfile(d.crankshaftProfile),summary=firingSummary(d);
  $('crank-section').hidden=rotary;$('ignition-title').textContent=rotary?'Ordem dos rotores':d.fuel==='diesel'?'Ordem de combustão':'Ordem de ignição';
  $('crank-options').replaceChildren();for(const p of profiles){const b=document.createElement('button');b.className='illustrated-choice crank-choice';b.setAttribute('type','button');b.setAttribute('data-crank-profile',p.id);b.setAttribute('aria-pressed',String(p.id===d.crankshaftProfile));const icon=document.createElementNS(NS,'svg');icon.setAttribute('viewBox','0 0 128 76');const angles=[...new Set(p.journals)];add(icon,'circle',{cx:64,cy:36,r:24,fill:'none',stroke:'currentColor','stroke-width':1,opacity:.35});for(const a of angles){const r=a*Math.PI/180;add(icon,'path',{d:`M64 36L${64+24*Math.sin(r)} ${36-24*Math.cos(r)}`,stroke:'currentColor','stroke-width':3});}const text=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=p.label;small.textContent=p.id==='v8-cross'?'Quatro direções de manivela · 90°':p.id==='v8-flat'?'Manivelas no mesmo plano · 180°':p.parametric?(p.kind==='shared'?'Bielas das duas bancadas no mesmo pino':p.kind==='regular'?'Pinos próprios · disparos uniformes':'Intervalos alternados em 4 tempos'):'Posições das manivelas em graus';text.append(strong,small);b.append(icon,text);b.addEventListener('click',()=>change(p.id));$('crank-options').append(b);}
  $('crank-free').setAttribute('aria-pressed',String(!profile));$('crank-selected').textContent=profile?profile.label+(profile.parametric?' · referência cinemática':' · perfil mecânico selecionado'):'Configuração atual · eventos livres';
  $('crank-help').textContent=profiles.length?'O virabrequim define as posições de ponto morto superior (PMS). A ordem escolhe qual cilindro entra em combustão em cada posição. As opções respeitam o ciclo selecionado. Pinos individuais permitem compensar a inclinação das bancadas; compartilhados vinculam a cadência ao ângulo do V. Referências cinemáticas, sem cálculo de massas, contrapesos, balanceamento ou viabilidade de fabricação.':'Ainda não há perfil mecânico pronto para esta disposição/ciclo/numeração. A configuração atual continua com os eventos da base; edite-os no modo livre, sem tratá-los como um virabrequim validado.';
  $('crank-journals').textContent=profile?(profile.parametric?'Direções dos pinos por cilindro (referência 0° na bancada A): ':'M = manivela. Posições ao longo do eixo: ')+profile.journals.map(x=>+x.toFixed(2)+'°').join(' · '):'Selecione um perfil para ver as posições das manivelas.';
  const orders=crankOrders(d);$('firing-order-picker').hidden=!orders.length;$('firing-order-choice').replaceChildren();orders.forEach((order,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=order.join(' → ');$('firing-order-choice').append(o);if(order.join()===d.firingOrder.join())$('firing-order-choice').value=String(i);});
  $('firing-order-chain').textContent=d.firingOrder.join(' → ')+' ↺';$('firing-order-help').textContent=profile?'As opções respeitam os pontos de combustão deste virabrequim. A numeração é a mostrada no motor; não corresponde automaticamente à de uma montadora.':'Esta é a sequência dos cilindros mostrados no motor. Trocar a ordem mantém os instantes; editar os instantes é outro ajuste.';
  $('firing-cycle-help').textContent=rotary?'Eixo excêntrico · repetição de 360° por rotor. Não é um virabrequim de pistões.':summary.cycle+'° = '+summary.turns+' '+(summary.turns===1?'volta':'voltas')+' do virabrequim por ciclo. 0° é a referência do primeiro disparo, não o ângulo entre bancadas.';
  $('firing-rhythm').textContent=(summary.regular?'Ritmo regular':'Ritmo irregular')+' · '+(summary.regular?'um disparo a cada '+summary.intervals[0]+'°':summary.intervals.map(x=>+x.toFixed(2)+'°').join(' / '));
  const svg=$('crank-visual');svg.replaceChildren();svg.setAttribute('viewBox',profile&&profile.journals.length>4?'0 0 360 '+(Math.ceil(profile.journals.length/4)*90+40):'0 0 360 140');add(svg,'title',{},profile?'Vista de ponta e posições das manivelas':'Perfil mecânico não selecionado');
  if(profile){
   add(svg,'circle',{cx:45,cy:60,r:28,fill:'none',stroke:'var(--color-border-strong)'});
   profile.journals.forEach((angle,i)=>{
    const r=angle*Math.PI/180,x=profile.journals.length>4?110+(i%4)*70:115+i*210/Math.max(1,profile.journals.length-1),y=60+(profile.journals.length>4?Math.floor(i/4)*90:0);
    add(svg,'path',{d:`M45 60L${45+23*Math.sin(r)} ${60-23*Math.cos(r)}`,stroke:'var(--color-accent)','stroke-width':2});
    add(svg,'text',{x,y:y-31,'text-anchor':'middle',fill:'var(--color-text-muted)','font-size':12},(profile.parametric&&profile.kind!=='shared'?'C':'M')+(i+1));
    add(svg,'circle',{cx:x,cy:y,r:15,fill:'none',stroke:'var(--color-border-strong)'});
    add(svg,'path',{d:`M${x} ${y}L${x+12*Math.sin(r)} ${y-12*Math.cos(r)}`,stroke:'var(--color-accent)','stroke-width':3});
    add(svg,'text',{x,y:y+35,'text-anchor':'middle',fill:'var(--color-text)','font-size':12},+angle.toFixed(1)+'°');
   });
   add(svg,'text',{x:45,y:125,'text-anchor':'middle',fill:'var(--color-text-muted)','font-size':10},'Vista de ponta');
  }
  svg.hidden=!profile;
 }
 return {render};
}
