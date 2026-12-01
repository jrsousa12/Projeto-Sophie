// Memória: sorteio dos pares de cada modo (função pura, testada no Node).
import { memoriaPares } from '../content/fatorial.js';
import { memoriaParesComb } from '../content/combinacoes/jogos.js';
import { shuffle } from '../util.js';

export const MODOS_MEMORIA = {
  fatorial: 'Fatorial',
  comb: 'Combinações',
  misto: 'Misturado',
};

// 6 pares com valores todos diferentes; no misto, 3 de fatorial e 3 de combinações.
export function paresDoModo(modo) {
  if (modo === 'comb') return memoriaParesComb(6);
  if (modo === 'misto') {
    const fat = memoriaPares(3);
    return shuffle([...fat, ...memoriaParesComb(3, new Set(fat.map((p) => p.val)))]);
  }
  return memoriaPares(6);
}
