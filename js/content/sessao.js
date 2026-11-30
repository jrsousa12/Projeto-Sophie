// Monta sessões de exercícios variados a partir dos geradores de uma trilha.
import { shuffle } from '../util.js';

export function criarSessao(GERADORES, trilha) {
  return function sessao(nivel, n = 10) {
    const gens = GERADORES[nivel];
    const out = [];
    const vistos = new Set();
    let fila = [];
    let tentativas = 0;
    while (out.length < n && tentativas < 300) {
      tentativas++;
      if (!fila.length) fila = shuffle(gens);
      const q = fila.pop()();
      if (vistos.has(q.prompt)) continue;
      vistos.add(q.prompt);
      q.level = nivel;
      q.trilha = trilha;
      out.push(q);
    }
    return out;
  };
}
