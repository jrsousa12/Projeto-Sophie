// Modo Chefão: simulado cronometrado com as 3 trilhas (funções puras, testadas no Node)
// e a prova em andamento, guardada fora do progresso (chave conta-comigo-chefao).
import { shuffle } from './util.js';
import { corrigir } from './quiz.js';
import { umDoBanco } from './banco.js';

export const TEMPO = 25 * 60; // segundos
export const POR_NIVEL = { basico: 1, intermediario: 2, dificil: 2 }; // por trilha
export const POR_TRILHA = Object.values(POR_NIVEL).reduce((a, b) => a + b, 0); // 5
export const PARA_VENCER = 0.75; // 75% de acerto derrota o Chefão
export const XP_BONUS = 50;

// Sorteia a prova: em cada trilha ativa, 1 básica, 2 intermediárias e 2 difíceis.
// Questões passo a passo ficam de fora (elas corrigem cada passo na hora).
// Com `memoria`, prefere questões que a aluna ainda não viu. 1 por trilha vem do banco à mão.
// As alternativas já saem embaralhadas, para a ordem não mudar ao voltar na questão.
export function montarProva(trilhas, memoria = null) {
  const qs = [];
  for (const t of trilhas.filter((x) => x.ativa)) {
    let daTrilha = [];
    for (const [nivel, n] of Object.entries(POR_NIVEL)) {
      const simples = t.sessao(nivel, n + 6, memoria).filter((q) => q.type !== 'steps');
      daTrilha.push(...simples.slice(0, n));
    }
    daTrilha = umDoBanco(daTrilha, t, memoria); // 1 questão do banco à mão (se houver revisadas)
    qs.push(...daTrilha);
  }
  return shuffle(qs).map((q) => (q.options ? { ...q, options: shuffle(q.options) } : q));
}

export const vazia = (r) => r == null || String(r).trim() === '';

// Corrige tudo de uma vez. resps[i] = texto digitado ou alternativa escolhida.
export function corrigirProva(qs, resps) {
  const itens = qs.map((q, i) => {
    const dada = vazia(resps[i]) ? '' : String(resps[i]).trim();
    return { q, dada, ok: dada !== '' && corrigir(q, dada).ok };
  });
  const porTrilha = {};
  for (const { q, ok } of itens) {
    const v = (porTrilha[q.trilha] = porTrilha[q.trilha] || [0, 0]);
    v[0] += ok ? 1 : 0;
    v[1]++;
  }
  const acertos = itens.filter((x) => x.ok).length;
  return { itens, acertos, total: qs.length, porTrilha, venceu: acertos >= Math.ceil(PARA_VENCER * qs.length) };
}

// Tempo que falta (em segundos), a partir da hora de início em ms.
export const restante = (ini, agora = Date.now()) => Math.max(0, TEMPO - Math.floor((agora - ini) / 1000));

export const relogio = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/* ------------------------- prova em andamento ------------------------ */
const KEY = 'conta-comigo-chefao';

// p = { qs, resps, ini, atual }
export function guardarProva(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignora */ }
}

export function lerProva() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (p && Array.isArray(p.qs) && Array.isArray(p.resps) && p.ini) return p;
  } catch { /* ignora */ }
  return null;
}

export function limparProva() {
  try { localStorage.removeItem(KEY); } catch { /* ignora */ }
}
