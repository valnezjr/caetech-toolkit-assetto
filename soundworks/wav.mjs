export function wav24(audio,sampleRate=48000){
  if(!Number.isInteger(sampleRate)||sampleRate<32000||sampleRate>192000)throw Error('Sample rate inválido');
  const bytes=new Uint8Array(44+audio.length*3),v=new DataView(bytes.buffer);
  const text=(p,s)=>{for(let i=0;i<s.length;i++)bytes[p+i]=s.charCodeAt(i);};
  text(0,'RIFF');v.setUint32(4,bytes.length-8,true);text(8,'WAVE');text(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sampleRate,true);v.setUint32(28,sampleRate*3,true);v.setUint16(32,3,true);v.setUint16(34,24,true);text(36,'data');v.setUint32(40,audio.length*3,true);
  for(let i=0;i<audio.length;i++){if(!Number.isFinite(audio[i])||Math.abs(audio[i])>=1)throw Error('Amostra inválida/clipping');const n=Math.round(audio[i]*8388607),p=44+i*3;bytes[p]=n&255;bytes[p+1]=(n>>8)&255;bytes[p+2]=(n>>16)&255;}return bytes;
}
