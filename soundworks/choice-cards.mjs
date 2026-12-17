const drawings={
 ohv:'M7 10h38 M12 10v15m26-15v15 M8 25h8m18 0h8 M12 25l7 14m19-14-7 14 M18 40h15 M22 36v8m8-8v8',
 dohc:'M7 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M31 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M14 20v15m24-15v15 M9 37h10m14 0h10',
 sohc:'M18 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M26 20v5 M10 26h32 M14 26v11m24-11v11 M9 39h10m14 0h10',
 carb:'M9 6h32L29 22v5l12 15H9l12-15v-5z M4 24h15m-8-6v6 M35 13h10v18H35',
 mechanical:'M7 24a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M17 24l5-5 M27 24h14v13m-5 0h10 M17 14V5',
 head:'M6 30h40v10H6z M12 30V13m12 17V13m12 17V13 M7 10h34 M9 17h6m6 0h6m6 0h6',
 fuel:'M8 39h34 M13 39V25h24v14 M25 5v11m-6 0h12l-6 8z M18 29l-3 4m10-4v5m7-5 3 4',
 filter:'M4 25h12 M16 12h26v26H16z M21 16v18m6-18v18m6-18v18m5-18v18 M42 25h7',
 cone:'M4 25h12l27-14v28L16 25 M23 21v8m7-12v16m7-19v22',
 open:'M5 24h12l24-13v27L17 25 M42 11v27',
 single:'M4 20h42v10H4z M10 30v12m10-12v12m10-12v12m10-12v12 M25 6v14',
 dual:'M4 14h17v12H4z M29 14h17v12H29z M8 26v15m9-15v15m16-15v15m9-15v15 M21 19h8',
 itb:'M7 8v30m12-30v30m12-30v30m12-30v30 M3 15h8m4 0h8m4 0h8m4 0h8 M3 38h8m4 0h8m4 0h8m4 0h8',
 pipe:'M3 21h12v-6h21v6h12 M3 29h12v6h21v-6h12 M18 25h16',
 chamber:'M2 23h10V12h28v11h8 M2 29h10v11h28V29h8 M21 12v18m9-7v18',
 reverse:'M2 22h11V12h27v10h8 M13 34h20V22H20v19h20V29h8',
 none:'M3 25h44 M12 12l26 26',
 vvt:'M12 25a13 13 0 1 0 26 0a13 13 0 1 0-26 0 M25 25V8m0 17 10 6 M4 12l8-6m-8 6h8m-8 0V4',
 valves:'M8 40h34 M13 37V14m12 23V14m12 23V14 M8 10h10m2 0h10m2 0h10',
 ports:'M9 8h32v33H9z M9 19h9v10H9m23-10h9v10h-9 M18 34h14'
};
const config={
 'auto-head':{icon:'head',tips:{ohv:'Comando no bloco; varetas acionam as válvulas.','direct-ohc':'Comando no cabeçote com acionamento direto.',sohc:'Um comando por cabeçote.',dohc:'Dois comandos por cabeçote, para admissão e escape.',ports:'O movimento do pistão ou rotor abre as janelas.'}},
 'auto-valves':{icon:'valves',tips:{1:'Modelo por janelas, sem válvulas convencionais.',2:'Duas válvulas; no uniflow, ambas de escape.',3:'Três válvulas por cilindro.',4:'Quatro válvulas; no uniflow, todas de escape.',5:'Cinco válvulas por cilindro.'}},
 'auto-vvt':{icon:'vvt',tips:{none:'Tempos de abertura fixos.',intake:'Varia a fase do comando de admissão.',all:'Varia a fase dos comandos; no OHV, do eixo compartilhado.'}},
 'auto-fuelSystem':{icon:'fuel',tips:{carb1:'Mistura ar e combustível por um corpo.',carbEco:'Carburador com proposta econômica.',carb2:'Dois corpos de passagem de ar.',dcoe:'Carburador de fluxo lateral.',carb4:'Quatro corpos de passagem de ar.',mechanical:'Combustível dosado por sistema mecânico.',single:'Um ponto de injeção antes dos dutos.',multi:'Injeção nos dutos de cada cilindro.',direct:'Combustível injetado na câmara de combustão.'}},
 'intake-manifold':{icon:'single',tips:{single:'Cilindros compartilham um volume de ar.',dual:'Dois conjuntos dividem o percurso de admissão.',itb:'Uma borboleta por fonte; sem plenum compartilhado.'}},
 'intake-filter':{icon:'filter',tips:{closed:'Caixa fechada reduz a exposição do ruído de aspiração.',panel:'Filtro de painel dentro de uma caixa.',cone:'Filtro cônico mais exposto ao som da aspiração.',open:'Cornetas sem caixa de filtro, com aspiração mais aberta.'}},
 'auto-cat':{icon:'pipe',tips:{none:'Sem atenuação adicional de catalisador.',reactor:'Tratamento simplificado pelo modelo sonoro.',two:'Catalisador de duas vias.',three:'Catalisador de três vias.',high:'Três vias com menor atenuação no modelo.'}},
 'auto-muffler1':{icon:'chamber',tips:{none:'Sem este estágio de silenciamento.',chambered:'O som passa por câmaras e defletores.',reverse:'O percurso muda de direção dentro do abafador.',straight:'Passagem direta com absorção ao redor.'}},
 'auto-muffler2':{icon:'chamber',tips:{none:'Sem segundo estágio de silenciamento.',chambered:'Mais câmaras e defletores no percurso.',reverse:'Outro estágio com percurso reverso.',straight:'Segundo estágio de passagem direta.'}}
};
const svgNS='http://www.w3.org/2000/svg';
export function mountChoiceCards(){const records=[];
 for(const [id,info]of Object.entries(config)){const select=document.getElementById(id);if(!select?.options)continue;const label=select.closest('label'),heading=label?.querySelector('span');if(!label)continue;const group=document.createElement('div');group.id='choice-group-'+id;group.className='illustrated-choices choice-selector';group.dataset.control=id;group.setAttribute('role','radiogroup');group.setAttribute('aria-label',heading?.textContent||id);const cards=[];
 for(const option of select.options){const button=document.createElement('button');button.type='button';button.className='choice-card';button.setAttribute('role','radio');button.dataset.choiceValue=option.value;let icon=info.icon;if(id==='auto-head'&&['ohv','sohc','dohc'].includes(option.value))icon=option.value;if(id==='auto-fuelSystem'&&(option.value.startsWith('carb')||option.value==='dcoe'))icon='carb';if(option.value==='mechanical')icon='mechanical';if(id==='intake-manifold')icon=option.value;if(id==='intake-filter')icon=option.value==='cone'?'cone':option.value==='open'?'open':'filter';if(option.value==='none')icon='none';if(option.value==='ports')icon='ports';if(option.value==='reverse')icon='reverse';if(option.value==='straight')icon='pipe';const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 52 48');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svgNS,'path');let drawing=drawings[icon]||drawings.head;if(id==='auto-valves'&&Number(option.value)>1){const n=Number(option.value);drawing='M5 41h42 '+Array.from({length:n},(_,j)=>{const x=7+(j+.5)*38/n;return `M${x} 12v25m-3-27h6`;}).join(' ');}path.setAttribute('d',drawing);svg.append(path);const text=document.createElement('span');text.className='choice-copy';const title=document.createElement('strong'),hint=document.createElement('small');title.textContent=option.textContent;hint.textContent=info.tips[option.value]||'Escolha um ponto de partida e compare o resultado.';text.append(title,hint);button.append(svg,text);group.append(button);cards.push({button,option});button.addEventListener('click',()=>{if(button.disabled)return;select.value=option.value;select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));refresh();});}
 group.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(e.key))return;const available=cards.filter(c=>!c.button.disabled),index=available.findIndex(c=>c.option.value===select.value);if(!available.length)return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?available.length-1:(index+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+available.length)%available.length;available[next].button.click();available[next].button.focus();});select.hidden=true;label.classList.add('choice-label');label.insertAdjacentElement('afterend',group);records.push({select,cards,group,key:''});
 }
 function refresh(){for(const r of records){const key=r.select.value+'|'+r.select.disabled+'|'+Array.from(r.select.options,o=>o.disabled?'1':'0').join('');if(key===r.key)continue;r.key=key;for(const {button,option}of r.cards){const selected=r.select.value===option.value;button.setAttribute('aria-checked',String(selected));button.disabled=r.select.disabled||option.disabled;button.hidden=option.disabled||(r.select.disabled&&!selected);button.tabIndex=selected&&!button.disabled?0:-1;}if(!r.cards.some(c=>c.button.tabIndex===0)){const first=r.cards.find(c=>!c.button.disabled);if(first)first.button.tabIndex=0;}r.group.setAttribute('aria-disabled',String(r.select.disabled));}}
 document.addEventListener('input',refresh);document.addEventListener('change',refresh);document.addEventListener('click',refresh);refresh();return {refresh};
}
