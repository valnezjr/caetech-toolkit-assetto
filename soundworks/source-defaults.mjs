// Used only when creating/changing a family in the editor. Imports retain their source.
export function revisedSourceDefinition(d){
 const n=d.cylinders,a=d.architecture;let sourceCharacter='standard',width=d.pulseWidthDegrees;
 if(a==='wankel'){sourceCharacter='rotary';width=95;}
 else if(d.fuel==='diesel')return {...d};
 else if(d.strokes===2){sourceCharacter='twoStroke';width=95;}
 else if(a==='vr'){sourceCharacter='vr';width=n<=5?70:68;}
 else if(a==='w'){sourceCharacter='wide';width=n<=8?62:n<=12?57:52;}
 else if(a==='flat'){sourceCharacter=n<=4?'compact':'flat';width=n<=4?75.6:68;}
 else if(a==='v'){sourceCharacter=n<=4?'compact':n===6?'six':n===8?'standard':n===10?'ten':'multi';width=n===6?70:n===10?60:n>=12?55:75.6;}
 else{sourceCharacter=n<=4?'compact':'line';width=n===6?72:75.6;}
 return {...d,acousticModel:'dynamic-v1',sourceCharacter,pulseWidthDegrees:width};
}
