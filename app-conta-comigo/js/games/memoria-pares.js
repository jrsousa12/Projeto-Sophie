// Memória: sorteio dos pares de cada modo (função pura, testada no Node).
import { memoriaPares } from '../content/fatorial.js';
import { memoriaParesComb } from '../content/combinacoes/jogos.js';
import { shuffle } from '../util.js';

export const MODOS_MEMORIA = {
  fatorial: 'Fatorial',
  comb: 'Combinações',
  misto: 'Misturado',
};

export const PARES = 8; // 16 cartas (grade 4 × 4)

// PARES pares com valores todos diferentes; no misto, metade de fatorial e metade de combinações.
export function paresDoModo(modo) {
  if (modo === 'comb') return memoriaParesComb(PARES);
  if (modo === 'misto') {
    const fat = memoriaPares(PARES / 2);
    return shuffle([...fat, ...memoriaParesComb(PARES / 2, new Set(fat.map((p) => p.val)))]);
  }
  return memoriaPares(PARES);
}
