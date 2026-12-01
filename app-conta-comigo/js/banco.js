// Banco à mão (Proposta A): questões fixas, escritas no estilo ENEM e revisadas pelo dono.
// Só entram no app as que têm revisada: true. Funções puras, testadas no Node (tests/banco.test.js).
//   Prática de cada nível: 1 ou 2 por rodada de 10.   Modo Chefão: 1 por trilha.
// Com `memoria` (js/memoria.js), prefere as inéditas; depois, as vistas há mais tempo.
import { shuffle, rnd } from './util.js';

export const NIVEIS_BANCO = ['basico', 'intermediario', 'dificil'];

// Questões do banco já aprovadas pelo dono numa trilha e nível.
export const prontas = (t, nivel) => (t.banco?.[nivel] || []).filter((q) => q.revisada === true);

// Sorteia até k questões da lista: inéditas primeiro (empate decidido ao acaso).
export function sortearBanco(lista, k, memoria = null, evitar = new Set()) {
  const quando = (q) => memoria?.quando(q.prompt) ?? -1;
  return shuffle(lista.filter((q) => !evitar.has(q.prompt)))
    .sort((a, b) => quando(a) - quando(b))
    .slice(0, k);
}

const preparar = (q, t, nivel) => ({ ...q, level: nivel, trilha: t.id, banco: true });

// Prática: troca k questões geradas por questões do banco, em lugares sorteados.
export function comBanco(qs, t, nivel, memoria = null, k = rnd(1, 2)) {
  const escolhidas = sortearBanco(prontas(t, nivel), k, memoria, new Set(qs.map((q) => q.prompt)));
  if (!escolhidas.length) return qs;
  const out = [...qs];
  const lugares = shuffle(out.map((_, i) => i)).slice(0, escolhidas.length);
  lugares.forEach((i, j) => (out[i] = preparar(escolhidas[j], t, nivel)));
  return out;
}

// Chefão: troca 1 questão da trilha (de um nível sorteado que tenha banco) por uma do banco.
export function umDoBanco(qs, t, memoria = null) {
  const evitar = new Set(qs.map((q) => q.prompt));
  for (const nivel of shuffle(NIVEIS_BANCO)) {
    const i = qs.findIndex((q) => q.level === nivel && !q.banco);
    const [q] = sortearBanco(prontas(t, nivel), 1, memoria, evitar);
    if (i < 0 || !q) continue;
    const out = [...qs];
    out[i] = preparar(q, t, nivel);
    return out;
  }
  return qs;
}
