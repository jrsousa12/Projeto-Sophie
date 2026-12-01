// Conferência independente do banco à mão de Combinações: lista todos os casos (força bruta).
import { grupos, sequencias, de } from '../ajudantes/contagem.js';

const pares = (pts) => grupos(pts, 2);

export const CONFERE = {
  'cmb-b1': () => de(1, 3).flatMap((p) => de(1, 4).flatMap((r) => de(1, 2).map((b) => [p, r, b]))).length, // pão, recheio, bebida
  'cmb-b2': () => sequencias(de(0, 9), 3, true).length,
  'cmb-b3': () => grupos(de(1, 5), 2).length,
  'cmb-b4': () => sequencias(de(1, 8), 2).length,
  'cmb-b5': () => grupos(de(1, 6), 2).length,
  'cmb-b6': () => sequencias([1, 2, 3, 4, 5], 3).length,
  'cmb-i1': () => pares(de(1, 12)).length,
  'cmb-i2': () => grupos(de(1, 10), 3).length,
  'cmb-i3': () => grupos(de(1, 10), 4).length,
  'cmb-i4': () => grupos(de(1, 8), 3).filter((g) => g.includes(1)).length, // 1 = Sophie
  'cmb-i5': () => grupos(de(1, 20), 18).length,
  'cmb-i6': () => grupos(de(1, 8), 3).filter((g) => !(g.includes(1) && g.includes(2))).length,
  'cmb-d1': () => grupos(de(1, 10), 4).filter((g) => g.filter((x) => x <= 6).length === 2).length, // 1–6 meninos
  'cmb-d2': () => grupos(de(1, 9), 3).filter((g) => g.some((x) => x > 5)).length, // 6–9 meninas
  'cmb-d3': () => pares(de(0, 11)).filter(([a, b]) => (b - a) % 12 !== 1 && (b - a) % 12 !== 11).length,
  // pontos 1–5 na reta r, 6–9 na reta s: trio na mesma reta não é triângulo
  'cmb-d4': () => grupos(de(1, 9), 3).filter((g) => !g.every((x) => x <= 5) && !g.every((x) => x > 5)).length,
  'cmb-d5': () => grupos(de(1, 10), 6).filter((g) => g.filter((x) => x <= 2).length === 1).length, // 1–2 levantadoras
  // pontos 1–4 alinhados: retas diferentes = conjuntos de pontos por onde passam
  'cmb-d6': () => new Set(pares(de(1, 8)).map(([a, b]) => (a <= 4 && b <= 4 ? 'reta dos 4' : `${a}-${b}`))).size,
};
