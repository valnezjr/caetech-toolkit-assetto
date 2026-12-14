// Bidirectional network. Same gas/temperature at junctions: admittance ∝ area.
export class BankNetwork {
  constructor(d,geometry,rate,Delay){
    this.nodes=[];this.pipes=[];this.outlets=[];this.injections=[];this.count=d.cylinders;this.balance=d.bankBalance;
    const c=Math.sqrt(1.34*287*d.exhaustKelvin),node=(type,id=-1)=>{const n={type,id,ports:[]};this.nodes.push(n);return n;};
    const pipe=(a,b,length,diameter,forwardLoss=0.98,backLoss=0.98)=>{const p={forward:new Delay(length/c*rate),back:new Delay(length/c*rate),a:{area:diameter**2,input:0,output:0},b:{area:diameter**2,input:0,output:0},forwardLoss,backLoss};a.ports.push(p.a);b.ports.push(p.b);this.pipes.push(p);return p;};
    const banks=[node('junction'),node('junction')];
    for(let i=0;i<d.cylinders;i++)pipe(node('source',i),banks[d.bankMap[i]],d.runnerLengths[i],d.runnerDiameter,0.97,0.97);
    if(d.exhaustTopology==='merged-banks'){
      const merge=node('junction');for(let i=0;i<2;i++)pipe(banks[i],merge,d.bankLengths[i],d.bankDiameters[i]);let tailStart=merge;
      if(d.collectorLength>0){tailStart=node('junction');pipe(merge,tailStart,d.collectorLength,d.collectorDiameter);}
      const out=node('outlet');this.outlets.push(out);this.injections.push(pipe(tailStart,out,geometry.length,d.exhaustDiameter,0.96,1));
    }else{for(let i=0;i<2;i++){const branch=node('junction');pipe(banks[i],branch,d.bankLengths[i],d.bankDiameters[i]);let tailStart=branch;if(d.collectorLength>0){tailStart=node('junction');pipe(branch,tailStart,d.collectorLength,d.collectorDiameter);}const out=node('outlet');this.outlets.push(out);this.injections.push(pipe(tailStart,out,geometry.length,d.exhaustDiameter,0.96,1));}}
  }
  sample(sources,transient,resonance){for(const p of this.pipes){p.a.input=p.back.read();p.b.input=p.forward.read();}for(const n of this.nodes){if(n.type==='source'){const p=n.ports[0];p.output=sources[n.id]+(0.4+0.5*resonance)*p.input;}else if(n.type==='outlet'){const p=n.ports[0];p.output=-(0.5+0.44*resonance)*p.input;}else{let sum=0,area=0;for(const p of n.ports){sum+=p.area*p.input;area+=p.area;}const pressure=2*sum/area;for(const p of n.ports)p.output=pressure-p.input;}}
    for(const p of this.pipes){p.forward.write(p.a.output*p.forwardLoss);p.back.write(p.b.output*p.backLoss);}if(transient!==0)for(const p of this.injections){const at=(p.forward.pos-1+p.forward.data.length)%p.forward.data.length;p.forward.data[at]+=transient/this.injections.length;}
    if(this.outlets.length===2)return this.outlets[0].ports[0].input*(1-this.balance)/2+this.outlets[1].ports[0].input*(1+this.balance)/2;return this.outlets[0].ports[0].input;
  }
}
