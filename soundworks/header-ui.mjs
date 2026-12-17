import {pathLength,straightCubic} from './bezier.mjs?v=a93044d12ccf';
// Read-only bridge for saved projects. The curve drawing UI was replaced by profiles.
export function mountHeader(){
 let paths;
 return {get enabled(){return !!paths;},fill(d){paths=d.runnerBeziers?structuredClone(d.runnerBeziers):undefined;},
  clear(){paths=undefined;},resize(n,lengths){if(!paths)return;while(paths.length<n)paths.push([straightCubic(lengths[paths.length]||.4)]);paths.length=n;},
  read(){if(!paths)return undefined;for(const p of paths){const length=pathLength(p);if(length<.1||length>3)throw Error('Cada primário deve ter 0,10–3 m');}return structuredClone(paths);},
  lengths(){return paths?.map(pathLength);}};
}
