// Offline lab only. Fits existing controls; does not modify synthesis or defaults.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {engineFor} from '../../render-tools.mjs';
import {spectrum} from '../../analysis.mjs';
import {geometryRunners} from '../../definition.mjs';
import {validate,VERSION} from '../../core.mjs';
import {wav24} from '../../wav.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),fixtures=JSON.parse(fs.readFileSync(path.join(here,'fixtures.json'),'utf8'));
const at=process.argv.indexOf('--out'),out=at>=0?path.resolve(process.argv[at+1]):path.join(here,'attempt-01');
if(fixtures.coreVersion!==VERSION)throw Error('Laboratory fixtures require the original core revision.');
fs.mkdirSync(out,{recursive:false});
const weights=[.15,.2,.3,.5,.8,1,1,1,1,.8,.6,.4],clone=x=>structuredClone(x),rate=48000;
let seed=0x19f12abc;const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
function features(audio){const s=spectrum(audio,rate);return fixtures.centers.map(hz=>{let power=0,n=0;for(let i=1;i<s.bins.length;i++){const f=i*s.binHz;if(f>=hz/Math.SQRT2&&f<hz*Math.SQRT2){power+=10**(s.bins[i]/10);n++;}}return 10*Math.log10(Math.max(1e-16,power/Math.max(1,n)));});}
function distance(a,b){let delta=0,sum=0;for(let i=0;i<a.length;i++){delta+=(a[i]-b[i])*weights[i];sum+=weights[i];}delta/=sum;let sq=0;for(let i=0;i<a.length;i++)sq+=(a[i]-b[i]-delta)**2*weights[i];return Math.sqrt(sq/sum);}
function probe(c,p){const e=engineFor(c,rate);e.rpm=p.rpm;e.load=p.load;for(let i=0;i<9600;i++)e.sample(p.rpm,p.load);e.tone.limited=0;const a=new Float32Array(12288);let peak=0,power=0;for(let i=0;i<a.length;i++){const x=e.sample(p.rpm,p.load);a[i]=x;peak=Math.max(peak,Math.abs(x));power+=x*x;}const f=features(a);return {distanceDb:distance(f,p.referenceFeatures),features:f,peak,rms:Math.sqrt(power/a.length),limitedFraction:e.tone.limited/a.length};}
function evaluate(c,points){const measurements=points.map(p=>({...p,referenceFeatures:undefined,...probe(c,p)}));return {score:measurements.reduce((s,m)=>s+m.distanceDb,0)/measurements.length,measurements};}
const ranges={openness:[0,1],resonance:[.15,.8],presence:[-.8,1],tone:[-.7,.8],body:[0,.8],muffle:[0,.55],organic:[.35,.95]};
function candidate(base,local=false){const c=clone(base);for(const [key,[lo,hi]]of Object.entries(ranges)){let x=local?c.tone[key]+(random()-.5)*(hi-lo)*.35:lo+random()*(hi-lo);c.tone[key]=Math.max(lo,Math.min(hi,x));}const d=c.definition;
 const move=(x,lo,hi)=>Math.max(lo,Math.min(hi,local?x*Math.exp((random()-.5)*.4):lo+random()*(hi-lo)));
 d.runnerBaseLength=move(d.runnerBaseLength??.32,.14,.8);d.runnerLengths=geometryRunners(d);d.exhaustLength=move(d.exhaustLength,1,3.2);delete d.exhaustRoute;delete d.runnerBeziers;d.exhaustProfile='custom';
 d.pulseWidthDegrees=move(d.pulseWidthDegrees,45,110);
 d.intake.runnerLength=move(d.intake.runnerLength,.1,.65);d.intake.shortLength=Math.max(.08,Math.min(d.intake.shortLength,d.intake.runnerLength*.75));d.intake.plenumVolume=move(d.intake.plenumVolume,1,6);d.intake.resonance=move(d.intake.resonance,.1,.85);d.intake.profile='custom';
 c.mixer.intake.gainDb=move(c.mixer.intake.gainDb??0,-12,10);validate(d);return c;}
function audition(c){const e=engineFor(c,rate),duration=8,frames=rate*duration,a=new Float32Array(frames);e.rpm=c.definition.idle;e.load=.12;let peak=0,power=0;for(let i=0;i<rate;i++)e.sample(e.rpm,.12);for(let i=0;i<frames;i++){const t=i/rate,up=Math.max(0,Math.min(1,(t-.7)/4.5)),rpm=t<5.2?c.definition.idle+(c.definition.redline*.9-c.definition.idle)*up:c.definition.redline*.9-(c.definition.redline*.9-c.definition.idle)*Math.min(1,(t-5.2)/2.8),load=t<.7?.12:t<5.2?.85:.12;const x=e.sample(rpm,load)*Math.min(1,i/480,(frames-1-i)/480);a[i]=x;peak=Math.max(peak,Math.abs(x));power+=x*x;}return {audio:a,peak,rms:Math.sqrt(power/frames)};}
const report={schema:1,coreVersion:VERSION,status:'experimental-measurements-not-listening-approval',method:fixtures.method,referenceMediaIncluded:false,heldOutPointCountPerEngine:1,search:{seed:'0x19f12abc',coarseCandidates:32,localCandidates:24},limitations:['RPM inferred from audio orders with visual plausibility checks, not synchronized telemetry.','Load assumed; no measured throttle or torque.','Cabin, binaural microphones, wind, road and codec are mixed in references.','Overlapping broad frequency bands are not independent, LUFS, harmonic order tracking or a fidelity percentage.','Validation point is from the same recording; no independent-recording validation.','Timing and firing-order uncertainty are retained in each case notes.','Only existing controls are changed; no cabin convolution, sample reuse or DSP fixes.'],cases:[]};
for(const entry of fixtures.cases){const baseline=clone(entry.config),train=entry.reference.points.filter(p=>p.role==='train'),test=entry.reference.points.filter(p=>p.role==='holdout');let best=clone(baseline),bestScore=evaluate(best,train).score;
 for(let i=0;i<56;i++){const c=candidate(i<32?baseline:best,i>=32),score=evaluate(c,train).score;if(score<bestScore){best=c;bestScore=score;}if(i%8===0)console.log(entry.id,i,'train spectral distance',bestScore.toFixed(2),'dB');}
 best.name=best.name.replace(' · LAB',' · ajuste experimental LAB');best.lab={...best.lab,fit:'bounded spectral-shape search with existing controls; not a physical calibration'};
 const baselineTrain=evaluate(baseline,train),optimizedTrain=evaluate(best,train),baselineTest=evaluate(baseline,test),optimizedTest=evaluate(best,test),a=audition(baseline),b=audition(best),maxPeak=Math.max(a.peak,b.peak),monitorGain=Math.min(6.4,.9/Math.max(maxPeak,1e-8));
 for(const [name,c,wav]of [['baseline',baseline,a],['fit',best,b]]){fs.writeFileSync(path.join(out,entry.id+'-'+name+'.json'),JSON.stringify(c,null,2),{flag:'wx'});for(let i=0;i<wav.audio.length;i++)wav.audio[i]*=monitorGain;fs.writeFileSync(path.join(out,entry.id+'-'+name+'.wav'),wav24(wav.audio,rate),{flag:'wx'});}
 report.cases.push({id:entry.id,reference:entry.reference,baselineTrain,optimizedTrain,baselineTest,optimizedTest,audition:{seconds:8,sampleRate:rate,bits:24,commonGainForBoth:monitorGain,gainNote:'Same monitor-style gain for baseline and fit; not reference loudness matching. Not included in imported JSON.',trajectory:'0-.7s idle; .7-5.2s rise to 90% redline at assumed load .85; 5.2-8s coast at .12. Illustrative, not reference telemetry.'}});
 console.log(entry.id,'HOLDOUT',baselineTest.score.toFixed(2),'->',optimizedTest.score.toFixed(2));
}
report.generatedFiles=fs.readdirSync(out).map(name=>({name,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')}));fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(report,null,2),{flag:'wx'});console.log('Completed:',out);
