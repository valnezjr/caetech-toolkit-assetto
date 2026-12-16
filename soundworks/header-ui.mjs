import {mountBezier} from './bezier-ui.mjs?v=748db03ddaff';
import {pathLength,straightCubic} from './bezier.mjs?v=748db03ddaff';
export function mountHeader(onChange){
  const $=id=>document.getElementById(id);let paths=[],selected=0,invalid=null;
  const editor=mountBezier($('header-bezier'),(p,error)=>{paths[selected]=p;invalid=error?.message||null;buttons();onChange();},{maxLength:3,label:'Primário do coletor'});
  function buttons(){const group=$('header-cylinders');group.replaceChildren();paths.forEach((p,i)=>{const b=document.createElement('button');b.className='style-chip';b.textContent=(i+1)+' · '+Math.round(pathLength(p)*1000)+' mm';b.setAttribute('aria-pressed',String(i===selected));b.addEventListener('click',()=>{selected=i;editor.fill(paths[i]);buttons();});group.append(b);});}
  $('header-bezier-enabled').addEventListener('change',()=>{onChange();});
  $('header-copy').addEventListener('click',()=>{const path=editor.read();paths=paths.map(()=>structuredClone(path));buttons();onChange();});
  return {get enabled(){return $('header-bezier-enabled').checked;},fill(d){paths=d.runnerBeziers?structuredClone(d.runnerBeziers):d.runnerLengths.map(l=>[straightCubic(l)]);selected=0;invalid=null;$('header-bezier-enabled').checked=!!d.runnerBeziers;editor.fill(paths[0]);buttons();},resize(n,lengths){while(paths.length<n)paths.push([straightCubic(lengths[paths.length]||0.4)]);paths.length=n;selected=Math.min(selected,n-1);editor.fill(paths[selected]);buttons();},read(){if(!this.enabled)return undefined;if(invalid)throw Error(invalid);for(const p of paths){const length=pathLength(p);if(length<0.1||length>3)throw Error('Cada primário deve ter 0,10–3 m');}return structuredClone(paths);},lengths(){return paths.map(pathLength);}};
}
