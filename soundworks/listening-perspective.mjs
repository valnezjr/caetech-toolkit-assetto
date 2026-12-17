// Observation after the source/master; never modifies manifold dimensions.
// Cabin is a procedural audition approximation, NOT a measured vehicle IR.
export class ListeningPerspective {
 constructor(rate,options={}){this.rate=rate;this.low=0;this.body=0;this.mix=0;this.target=0;this.a=1-Math.exp(-2*Math.PI*1900/rate);this.b=1-Math.exp(-2*Math.PI*180/rate);this.smooth=1-Math.exp(-1/(.04*rate));this.configure(options);}
 configure(options={}){const mode=options.mode??'source';if(!['source','cabin-approx'].includes(mode))throw Error('Perspectiva inválida');this.target=mode==='cabin-approx'?1:0;this.mode=mode;}
 sample(x){this.low+=this.a*(x-this.low);this.body+=this.b*(x-this.body);this.mix+=(this.target-this.mix)*this.smooth;return x*(1-this.mix)+(.74*this.low+.12*this.body+.04*x)*this.mix;}
}
