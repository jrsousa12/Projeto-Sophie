// Probabilidade — geradores do nível difícil.
import { rnd, pick, frac, fmt, comb } from '../../util.js';
import { fracTexto } from '../../fracao.js';
import { pFrac } from './exercicios-base.js';

const Cf = (n, p) => `C(${n}, ${p}) = ${fmt(comb(n, p))}`;

function urnaJunto() {
  const a = rnd(3, 7), b = rnd(2, 6), k = rnd(2, 3), n = a + b;
  return pFrac('p-comb', `Uma urna tem ${a} bolas brancas e ${b} pretas. Retirando ${k} bolas <b>de uma vez</b>, qual a probabilidade de todas serem brancas?`, comb(a, k), comb(n, k),
    `A ordem não importa → combinações.<br>Possíveis: ${Cf(n, k)}. Favoráveis: ${Cf(a, k)}.`);
}

function comite() {
  const h = rnd(3, 6), m = rnd(3, 6), k = 3, j = rnd(1, 2), n = h + m;
  const fav = comb(m, j) * comb(h, k - j);
  return pFrac('p-comb', `Um grupo tem ${h} homens e ${m} mulheres. Sorteando uma comissão de ${k} pessoas, qual a probabilidade de ela ter exatamente ${j} ${j === 1 ? 'mulher' : 'mulheres'}?`, fav, comb(n, k),
    `Possíveis: ${Cf(n, k)}.<br>Favoráveis: escolher ${j} entre as ${m} mulheres <b>e</b> ${k - j} entre os ${h} homens → C(${m}, ${j}) · C(${h}, ${k - j}) = ${comb(m, j)} · ${comb(h, k - j)} = ${fav}.`);
}

function semReposicao() {
  const a = rnd(2, 6), b = rnd(2, 6), n = a + b;
  const [ca, cb] = pick([['vermelha', 'azul'], ['azul', 'vermelha']]);
  const [qa, qb] = ca === 'vermelha' ? [a, b] : [b, a];
  return pFrac('p-reposicao', `Uma caixa tem ${a} bolas vermelhas e ${b} azuis. Retiramos duas bolas, uma depois da outra, <b>sem reposição</b>. Qual a probabilidade de a 1ª ser ${ca} e a 2ª ser ${cb}?`, qa * qb, n * (n - 1),
    `1ª ${ca}: ${frac(qa, n)}. Sem repor, sobram ${n - 1} bolas, e as ${qb} ${cb === 'azul' ? 'azuis' : 'vermelhas'} continuam lá: ${frac(qb, n - 1)}.<br>Multiplica: ${frac(qa, n)} · ${frac(qb, n - 1)} = ${frac(qa * qb, n * (n - 1))}`);
}

function comVsSem() {
  const a = rnd(2, 5), b = rnd(2, 5), n = a + b, rep = Math.random() < 0.5;
  const [num, den] = rep ? [a * a, n * n] : [a * (a - 1), n * (n - 1)];
  return pFrac('p-reposicao', `Uma urna tem ${a} bolas verdes e ${b} amarelas. Tiramos uma bola, ${rep ? '<b>devolvemos</b> à urna' : '<b>não devolvemos</b>'} e tiramos outra. Qual a probabilidade de as duas serem verdes?`, num, den,
    rep
      ? `Com reposição, a urna volta a ter ${n} bolas: ${frac(a, n)} · ${frac(a, n)} = ${frac(num, den)}`
      : `Sem reposição, sobram ${n - 1} bolas e ${a - 1} verdes: ${frac(a, n)} · ${frac(a - 1, n - 1)} = ${frac(num, den)}`);
}

const DUAS_CARTAS = [['dois ases', 4, 'há 4 ases'], ['dois reis', 4, 'há 4 reis'], ['duas damas', 4, 'há 4 damas'], ['dois valetes', 4, 'há 4 valetes'],
  ['duas cartas de copas', 13, 'há 13 cartas de copas'], ['duas cartas de espadas', 13, 'há 13 cartas de espadas'],
  ['duas cartas de ouros', 13, 'há 13 cartas de ouros'], ['duas cartas de paus', 13, 'há 13 cartas de paus'],
  ['duas figuras (valete, dama ou rei)', 12, 'há 12 figuras'], ['duas cartas vermelhas', 26, 'há 26 cartas vermelhas'], ['duas cartas pretas', 26, 'há 26 cartas pretas']];
const TIRAR2 = ['tiramos 2 cartas ao acaso', 'sorteamos 2 cartas de uma vez'];

function duasCartas() {
  const [nome, g, why] = pick(DUAS_CARTAS);
  return pFrac('p-comb', `De um baralho de 52 cartas, ${pick(TIRAR2)}. Qual a probabilidade de serem ${nome}?`, comb(g, 2), comb(52, 2),
    `Possíveis: C(52, 2) = ${frac('52 · 51', 2)} = 1.326. Favoráveis: ${why} → ${Cf(g, 2)}.`);
}

function peloMenosUma() {
  const a = rnd(2, 5), b = rnd(3, 6), k = 2, n = a + b;
  const nenhuma = comb(b, k), tot = comb(n, k);
  return pFrac('p-comb', `Numa turma com ${a} meninas e ${b} meninos, sorteiam-se 2 alunos para uma apresentação. Qual a probabilidade de ser sorteada <b>pelo menos uma</b> menina?`, tot - nenhuma, tot,
    `Use o complementar: “nenhuma menina” = só meninos → ${Cf(b, 2)}. Total: ${Cf(n, 2)}.<br>P = 1 − ${frac(nenhuma, tot)}`);
}

function loteria() {
  const N = rnd(15, 30), k = rnd(3, 5);
  return pFrac('p-comb', `Numa loteria, são sorteados ${k} números entre ${N}. Fazendo uma aposta simples (escolhendo ${k} números), qual a probabilidade de acertar todos?`, 1, comb(N, k),
    `A ordem dos números sorteados não importa: são C(${N}, ${k}) = ${fmt(comb(N, k))} resultados possíveis, e só 1 é o seu jogo.`);
}

// Passos guiados: duas cartas do mesmo valor (ex.: 2 ases).
function cartasPassos() {
  const [nome, g] = pick(DUAS_CARTAS);
  const fav = comb(g, 2), r = fracTexto(fav, 1326);
  return {
    skill: 'p-comb', type: 'steps',
    prompt: `${pick(['Tiramos 2 cartas de um baralho de 52.', 'Sorteamos 2 cartas de um baralho de 52 de uma vez.'])} Vamos calcular a chance de saírem <b>${nome}</b>, passo a passo.`,
    steps: [
      { type: 'num', prompt: 'Quantos são os casos possíveis, C(52, 2)?', answer: 1326 },
      { type: 'num', prompt: `Quantos são os casos favoráveis, C(${g}, 2)?`, answer: fav },
      { type: 'frac', prompt: 'Qual é a probabilidade? (pode responder com a fração simplificada)', answer: r },
    ],
    answer: r,
    solution: `Possíveis: C(52, 2) = ${frac('52 · 51', 2)} = 1.326. Favoráveis: ${Cf(g, 2)}.<br>P = ${frac(fav, '1.326')} = <b>${r}</b>`,
  };
}

function erroMC() {
  const a = rnd(3, 6), b = rnd(2, 5), n = a + b, certo = fracTexto(a * (a - 1), n * (n - 1));
  const ops = [certo, fracTexto(a * a, n * n), fracTexto(a * (a - 1), n * n), fracTexto(a, n)];
  if (new Set(ops).size < 4) return erroMC();
  return {
    skill: 'p-reposicao', type: 'mc',
    prompt: `Uma urna tem ${a} bolas brancas e ${b} pretas. Tirando duas bolas sem reposição, qual a probabilidade de as duas serem brancas?`,
    answer: certo, options: ops,
    solution: `${frac(a, n)} · ${frac(a - 1, n - 1)} = ${frac(a * (a - 1), n * (n - 1))} = <b>${certo}</b>. ${fracTexto(a * a, n * n)} seria com reposição, e ${fracTexto(a, n)} esquece a 2ª retirada.`,
  };
}

export const DIFICIL = [urnaJunto, comite, semReposicao, comVsSem, duasCartas, peloMenosUma, loteria, cartasPassos, erroMC];
