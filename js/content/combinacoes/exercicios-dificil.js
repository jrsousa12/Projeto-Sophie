// Combinações — geradores do nível difícil.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';
import { OPC_ORDEM } from './situacoes.js';
import { contaC } from './exercicios-base.js';

function mista() {
  const h = rnd(4, 7), m = rnd(3, 6), a = rnd(2, 3), b = rnd(1, 2);
  const v = comb(h, a) * comb(m, b);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Um grupo tem ${h} rapazes e ${m} moças. Quantas comissões podem ser formadas com <b>${a} rapazes e ${b} ${b === 1 ? 'moça' : 'moças'}</b>?`,
    answer: v,
    solution: `Escolha os rapazes <b>e</b> as moças (multiplica):<br>${contaC(h, a)}<br>${contaC(m, b)}<br>Total = ${comb(h, a)} · ${comb(m, b)} = <b>${fmt(v)}</b>`,
  };
}

function peloMenos() {
  const h = rnd(4, 6), m = rnd(3, 5), k = rnd(3, 4);
  const tot = comb(h + m, k), nenhuma = comb(h, k), v = tot - nenhuma;
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Há ${h} rapazes e ${m} moças. Quantas comissões de ${k} pessoas têm <b>pelo menos uma moça</b>?`,
    answer: v,
    solution: `Use o complementar: total − comissões sem nenhuma moça.<br>Total: ${contaC(h + m, k)}<br>Só rapazes: ${contaC(h, k)}<br>Pelo menos uma moça = ${fmt(tot)} − ${fmt(nenhuma)} = <b>${fmt(v)}</b>`,
  };
}

const POLIGONOS = { 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octógono', 9: 'eneágono', 10: 'decágono', 12: 'dodecágono', 20: 'icoságono' };

function diagonais() {
  const n = pick([5, 6, 7, 8, 9, 10, 12, 15, 20]);
  const nome = POLIGONOS[n] ? `um <b>${POLIGONOS[n]}</b> (${n} lados)` : `um polígono convexo de <b>${n} lados</b>`;
  const v = comb(n, 2) - n;
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Quantas diagonais tem ${nome}?`,
    answer: v,
    solution: `Segmentos ligando 2 vértices: C(${n}, 2) = ${fmt(comb(n, 2))}. Desses, ${n} são lados.<br>Diagonais = ${fmt(comb(n, 2))} − ${n} = <b>${fmt(v)}</b>`,
  };
}

function triangulos() {
  const n = rnd(7, 12), k = rnd(3, 4);
  const v = comb(n, 3) - comb(k, 3);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `São marcados ${n} pontos em um plano. Exatamente ${k} deles estão sobre uma mesma reta, e não há outros três pontos alinhados. Quantos triângulos podem ser formados com vértices nesses pontos?`,
    answer: v,
    solution: `Todo trio de pontos forma triângulo, exceto trios alinhados.<br>Trios: ${contaC(n, 3)}<br>Trios alinhados (não formam triângulo): C(${k}, 3) = ${comb(k, 3)}<br>Triângulos = ${fmt(comb(n, 3))} − ${comb(k, 3)} = <b>${fmt(v)}</b>`,
  };
}

function eqC2() {
  const m = rnd(5, 14), K = comb(m, 2);
  return {
    skill: 'c-formula', type: 'num',
    prompt: `Se <b>C(n, 2) = ${K}</b>, quanto vale n?`,
    answer: m,
    solution: `C(n, 2) = ${frac('n(n − 1)', '2')} = ${K} → n(n − 1) = ${2 * K}.<br>Dois consecutivos com produto ${2 * K}: ${m - 1} · ${m}. Logo <b>n = ${m}</b>.<br>(Por Bhaskara, a outra raiz é ${1 - m}, negativa.)`,
  };
}

function loteriaPassos() {
  const n = rnd(15, 25), p = rnd(3, 4);
  return {
    skill: 'c-problemas', type: 'steps',
    prompt: `Numa loteria, o apostador marca ${p} números entre 1 e ${n}. Quantos jogos diferentes existem?`,
    steps: [
      { type: 'mc', prompt: '<b>Passo 1:</b> a ordem em que os números são marcados importa?', options: OPC_ORDEM, answer: OPC_ORDEM[1] },
      { type: 'num', prompt: `<b>Passo 2:</b> calcule C(${n}, ${p}).`, answer: comb(n, p) },
    ],
    answer: comb(n, p),
    solution: `Marcar 1-2-3 é o mesmo jogo que 3-2-1 → combinação.<br>${contaC(n, p)}`,
  };
}

export const DIFICIL = [mista, peloMenos, diagonais, triangulos, eqC2, loteriaPassos];
