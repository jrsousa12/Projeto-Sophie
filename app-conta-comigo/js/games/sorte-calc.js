// Simulador de Sorte: sorteios e contas (funções puras, testadas no Node).
const DADO = [1, 2, 3, 4, 5, 6];

// Cada experimento: resultados, probabilidade teórica de cada um e como sortear.
export const SIMULACOES = {
  moeda: { icon: '🪙', nome: 'Moeda', rotulos: ['Cara', 'Coroa'], teorica: [1 / 2, 1 / 2], sortear: (rnd) => Math.floor(rnd() * 2) },
  dado: { icon: '🎲', nome: 'Dado', rotulos: DADO.map(String), teorica: DADO.map(() => 1 / 6), sortear: (rnd) => Math.floor(rnd() * 6) },
  soma: {
    icon: '🎲🎲', nome: 'Soma de 2 dados',
    rotulos: Array.from({ length: 11 }, (_, i) => String(i + 2)),
    teorica: Array.from({ length: 11 }, (_, i) => (6 - Math.abs(i - 5)) / 36),
    sortear: (rnd) => Math.floor(rnd() * 6) + Math.floor(rnd() * 6),
  },
};

// Lança n vezes e devolve quantas vezes saiu cada resultado.
export function simular(sim, n, rnd = Math.random) {
  const cont = sim.teorica.map(() => 0);
  for (let i = 0; i < n; i++) cont[sim.sortear(rnd)]++;
  return cont;
}

// Frequências (de 0 a 1) e a maior diferença para a teoria.
export function comparar(sim, cont) {
  const n = cont.reduce((a, b) => a + b, 0) || 1;
  const freq = cont.map((c) => c / n);
  const dif = Math.max(...freq.map((f, i) => Math.abs(f - sim.teorica[i])));
  return { freq, dif };
}
