import {routeFromDefinition,exhaustGeometry} from './exhaust.mjs?v=a93044d12ccf';
export function mountRoute(getDraft,onChange){
 const $=id=>document.getElementById(id);let route=[{type:'straight',lengthM:1.8}],invalid=null;
 function definition(){return {...getDraft(),exhaustBends:[],exhaustRoute:route};}
 function redraw(){try{const d=definition(),g=exhaustGeometry(d);invalid=null;$('exhaust-length').value=g.length;$('route-total').value=Number(g.length.toFixed(6));$('route-total-value').value=g.length.toLocaleString('pt-BR',{maximumFractionDigits:2})+' m';$('route-status').textContent=route.some(s=>s.type!=='straight')?'Percurso do projeto anterior preservado. Alterar o comprimento usa um trecho equivalente.':'Comprimento acústico do escape após o coletor. O perfil não altera este trecho.';}catch(error){invalid=error.message;$('route-status').textContent=error.message;}onChange();}
 $('route-total').addEventListener('change',()=>{const lengthM=Number($('route-total').value);if(!Number.isFinite(lengthM)||lengthM<.2||lengthM>20){invalid='Comprimento total: 0,20 a 20 m';$('route-status').textContent=invalid;onChange();return;}route=[{type:'straight',lengthM}];redraw();});
 return {fill(d){route=routeFromDefinition(d);redraw();},read(){if(invalid)throw Error(invalid);exhaustGeometry(definition());return structuredClone(route);},refresh:redraw};
}
