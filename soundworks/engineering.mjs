import {sweptVolume,cycleDegrees} from './definition.mjs?v=663cf26b1cc8';
export function engineMetrics(d,rpm=3000){const volume=sweptVolume(d),rotary=d.architecture==='wankel';return {litres:volume/1000,perSourceCm3:volume/d.cylinders,strokeBore:rotary?null:d.strokeMm/d.boreMm,meanPistonSpeed:rotary?null:2*d.strokeMm/1000*rpm/60,eventHz:rpm*d.cylinders*6/cycleDegrees(d),intervalDegrees:cycleDegrees(d)/d.cylinders,sourceScale:Math.sqrt((volume/d.cylinders)/(Math.PI/4*83**2*92/1000))*(d.compression/9.5)**0.3};}
export const controlHelp=Object.freeze({
  'bore':'Aumenta o diâmetro do cilindro. A cilindrada sobe ao quadrado do diâmetro; no áudio, muda a escala da fonte e a radiação.',
  'stroke':'Aumenta o percurso do pistão. A cilindrada cresce proporcionalmente; no áudio atual, muda a escala da fonte. Não simula biela/virabrequim.',
  'compression':'Não muda a cilindrada. Neste núcleo, aumenta moderadamente a escala dos pulsos; não calcula pressão real, detonação ou potência.',
  'bank-angle':'Só altera os percursos automáticos dos dutos. Com comprimentos manuais, muda o desenho, mas não o timbre. A cadência depende também do virabrequim e dos munhões; o modelo não a deduz automaticamente do ângulo.',
  'pulse-width':'Pulso curto concentra a frente do som e amplia conteúdo de altas frequências; pulso longo suaviza a fonte. É uma aproximação acústica.',
  'idle':'Define o giro mínimo do motor e o ponto para onde o acelerador externo volta ao soltar. Menor RPM reduz a frequência dos disparos.',
  'redline':'Define o teto de giro da bancada e da exportação. Não é um modelo de corte de ignição ou resistência mecânica.',
  'muffler':'Mais abafamento reduz o nível e o conteúdo agudo do escape. Não representa câmaras/catalisadores físicos.',
  'turbo-size':'Maior porte enche e desacelera mais lentamente e muda as bandas do compressor. É um porte relativo, sem mapa real.',
  'rotor-volume':'Volume geométrico por rotor. O total é volume × rotores; não é uma equivalência de cilindrada com motores de pistão.',
  'runner-base':'Define o ponto de partida dos comprimentos automáticos. Dutos maiores mudam atrasos e ressonâncias; comprimentos manuais prevalecem.',
  'runner-diameter':'Muda a área dos primários e a junção acústica. Não calcula vazão/potência.',
  'exhaust-diameter':'Muda a área do escape em relação ao coletor. Comprimentos e seções do perfil determinam a propagação e as junções.',
  'exhaust-temp':'Muda a velocidade de propagação das ondas. Temperatura maior reduz o atraso para o mesmo percurso.'
});
