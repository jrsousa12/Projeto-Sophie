// Fatorial — perguntas do Relâmpago e pares da Memória.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';

// Pergunta rápida para o Fatorial Relâmpago.
export function relampagoQ() {
  const t = rnd(0, 2);
  if (t === 0) {
    const n = rnd(0, 6);
    return { p: `${n}!`, a: fact(n) };
  }
  if (t === 1) {
    const b = rnd(2, 8), d = rnd(1, 2), a = b + d;
    return { p: frac(a + '!', b + '!'), a: prod(a, b) };
  }
  const k = rnd(2, 3), n = rnd(2, 4);
  return { p: `${k} · ${n}!`, a: k * fact(n) };
}

const MEMORIA_POOL = [
  ['0!', 1], ['2!', 2], ['3!', 6], ['4!', 24], ['5!', 120], ['6!', 720],
  [frac('7!', '6!'), 7], [frac('8!', '7!'), 8], [frac('10!', '9!'), 10],
  [frac('5!', '3!'), 20], [frac('6!', '4!'), 30], [frac('7!', '5!'), 42],
  [frac('9!', '7!'), 72], [frac('4!', '2!'), 12], ['3! + 2!', 8],
  ['4! − 3!', 18], ['2 · 3!', 12], [frac('5!', '4!'), 5], ['0! + 1!', 2],
];

// 6 pares (expressão ↔ valor) com valores todos diferentes.
export function memoriaPares(qtd = 6) {
  const usados = new Set();
  const pares = [];
  for (const [expr, val] of shuffle(MEMORIA_POOL)) {
    if (usados.has(val)) continue;
    usados.add(val);
    pares.push({ expr, val });
    if (pares.length === qtd) break;
  }
  return pares;
}
