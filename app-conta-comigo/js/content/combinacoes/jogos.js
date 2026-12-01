// Combinações — pares da Memória: C(n, p) ↔ valor.
import { comb, shuffle, C } from '../../util.js';

// Todas as C(n, p) com 4 ≤ n ≤ 10, 1 ≤ p ≤ n − 1 e valor até 210 (contas que dá para fazer de cabeça ou no papel).
const MEMORIA_POOL = [];
for (let n = 4; n <= 10; n++) {
  for (let p = 1; p < n; p++) {
    const val = comb(n, p);
    if (val <= 210) MEMORIA_POOL.push([C(n, p), val]);
  }
}

// Pares (expressão ↔ valor) com valores todos diferentes. "evitar" = valores já usados por outro modo.
export function memoriaParesComb(qtd = 6, evitar = new Set()) {
  const usados = new Set(evitar);
  const pares = [];
  for (const [expr, val] of shuffle(MEMORIA_POOL)) {
    if (usados.has(val)) continue;
    usados.add(val);
    pares.push({ expr, val });
    if (pares.length === qtd) break;
  }
  return pares;
}
