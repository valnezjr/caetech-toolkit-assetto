(function(){"use strict";if(window.parent!==window){document.documentElement.dataset.toolkit="embedded";const t=document.createElement("style");t.textContent=`
html[data-toolkit=embedded] body{margin:0;max-width:none}
html[data-toolkit=embedded] .editor-chrome{border-radius:0}
/* Keep workspace tabs and actions created in .top; only the duplicate brand goes. */
html[data-toolkit=embedded] .editor-chrome>.top{min-height:0;padding:8px 12px;gap:8px}
html[data-toolkit=embedded] .top .header-brand{display:none}
html[data-toolkit=embedded] .editor-tools-bar{justify-content:flex-start;padding:8px 12px;gap:8px 16px}
html[data-toolkit=embedded] main{max-width:none;padding:12px;gap:12px}
html[data-toolkit=embedded] .project-sidebar{height:calc(100dvh - var(--builder-header-height,66px) - 24px);max-height:calc(100dvh - var(--builder-header-height,66px) - 24px)}
@media(min-width:1051px){html[data-toolkit=embedded] main{grid-template-columns:240px minmax(0,1fr)}}
@media(min-width:1280px){
html[data-toolkit=embedded] body.inspector-docked main{margin-right:320px}
html[data-toolkit=embedded] .contextual-inspector,html[data-toolkit=embedded] body.inspector-docked #simulation-panel{width:320px}
html[data-toolkit=embedded] body.inspector-docked #toggle-simulation{right:336px}
}
@media(max-width:720px){html[data-toolkit=embedded] main{padding:8px;gap:8px}}
`,document.head.append(t)}let d={connected:!1},a="",i="";function n(){if(a){const t=a==="infotainment"?"Multim\xEDdia":"Cluster",e=[...document.querySelectorAll("button")].find(o=>o.textContent.trim()===t);e&&(a="",e.click())}for(const t of document.querySelectorAll("button"))if(t.textContent.trim()==="Exportar ZIP"||t.dataset.toolkitExport){t.dataset.toolkitExport="true";const e=d.connected?"Salvar no Toolkit":"Baixar ZIP";t.textContent!==e&&(t.textContent=e),t.title=d.connected?"Adicionar ao cat\xE1logo e escolher onde aplicar":"Baixar a skin para importar depois"}}window.addEventListener("message",t=>{t.source!==window.parent||t.origin!==location.origin||t.data?.type!=="caetech-editor-context"||(d=t.data,d.screenType!==i&&(i=d.screenType,a=i==="upper"?"cluster":i),n())}),document.addEventListener("DOMContentLoaded",()=>{new MutationObserver(n).observe(document.body,{childList:!0,subtree:!0}),n()});const l=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(window.parent!==window&&/\.zip$/i.test(this.download)&&this.href.startsWith("blob:")){const t=this.download,e=this.href;fetch(e).then(o=>o.arrayBuffer()).then(o=>{if(o.byteLength>64*1024*1024)throw Error("A tela excede 64 MiB");window.parent.postMessage({type:"caetech-editor-export",name:t,bytes:o},location.origin,[o])}).catch(o=>{const r=document.getElementById("export-status");r&&(r.textContent="Falha ao enviar ao Toolkit: "+o.message)});return}return l.call(this)},window.addEventListener("message",t=>{if(t.source!==window.parent||t.origin!==location.origin||t.data?.type!=="caetech-editor-result")return;const e=document.getElementById("export-status");e&&(e.textContent=t.data.message)})})();
