// Probabilidade — geradores novos do nível difícil (ampliação de variedade).
import { rnd, pick, shuffle, fmt, comb } from '../../util.js';
import { pFrac } from './exercicios-base.js';

function coresDiferentes() {
  const a = rnd(2, 7), b = rnd(2, 7), n = a + b;
  return pFrac('p-comb', `Uma urna tem ${a} bolas vermelhas e ${b} azuis. Retirando 2 bolas <b>de uma vez</b>, qual a probabilidade de elas serem de <b>cores diferentes</b>?`, a * b, comb(n, 2),
    `Casos possíveis: C(${n}, 2) = ${comb(n, 2)}.<br>Favoráveis: uma vermelha e uma azul → C(${a}, 1) · C(${b}, 1) = ${a} · ${b} = ${a * b}.`);
}

function pessoaNaComissao() {
  const n = rnd(6, 12), p = rnd(2, 4);
  return pFrac('p-comb', `Um grupo de ${n} pessoas, entre elas a Ana, vai sortear uma comissão de ${p} pessoas. Qual a probabilidade de a <b>Ana fazer parte</b> da comissão?`, comb(n - 1, p - 1), comb(n, p),
    `Casos possíveis: C(${n}, ${p}) = ${fmt(comb(n, p))}.<br>Com a Ana dentro, falta escolher ${p - 1} entre as outras ${n - 1}: C(${n - 1}, ${p - 1}) = ${fmt(comb(n - 1, p - 1))}.<br>⚡ Atalho: são ${p} vagas para ${n} pessoas, então P = ${p}/${n}.`);
}

function filaLadoALado() {
  const n = rnd(4, 7), [a, b] = pick([['Ana', 'Bia'], ['Caio', 'Davi'], ['Sophie', 'Lia'], ['Rui', 'Téo']]);
  const onde = pick(['formam uma fila em ordem aleatória', `sentam-se ao acaso num banco com ${n} lugares`]);
  return pFrac('p-comb', `${n} amigos, entre eles ${a} e ${b}, ${onde}. Qual a probabilidade de <b>${a} e ${b} ficarem lado a lado</b>?`, 2, n,
    `Casos possíveis: ${n}! jeitos de arrumar.<br>Favoráveis: trate ${a} e ${b} como um bloco → (${n - 1})! jeitos, e × 2 porque os dois podem trocar dentro do bloco.<br>Dividindo: 2 · ${n - 1}! / ${n}! = 2/${n} (o ${n - 1}! cancela e sobra ${n} embaixo).`);
}

function exatamenteUma() {
  const a = rnd(2, 6), b = rnd(2, 6), n = a + b;
  return pFrac('p-reposicao', `Uma urna tem ${a} bolas vermelhas e ${b} brancas. Tiramos uma bola, <b>devolvemos</b> e tiramos outra. Qual a probabilidade de sair <b>exatamente uma</b> vermelha?`, 2 * a * b, n * n,
    `Há dois jeitos: vermelha e depois branca (${a}/${n} · ${b}/${n}) ou branca e depois vermelha (${b}/${n} · ${a}/${n}).<br>Somando: 2 · ${a * b}/${n * n} = ${2 * a * b}/${n * n}.`);
}

// Eventos de uma carta do baralho: [nome, condição sobre { v: 1–13, n: naipe }].
const CARTAS = [
  ['uma carta de copas', (c) => c.n === 'copas'],
  ['uma carta de espadas', (c) => c.n === 'espadas'],
  ['uma carta vermelha', (c) => c.n === 'copas' || c.n === 'ouros'],
  ['um rei', (c) => c.v === 13],
  ['um ás', (c) => c.v === 1],
  ['uma dama', (c) => c.v === 12],
  ['uma figura (valete, dama ou rei)', (c) => c.v >= 11],
];
const BARALHO = [];
for (let v = 1; v <= 13; v++) for (const n of ['copas', 'espadas', 'ouros', 'paus']) BARALHO.push({ v, n });

function cartaOu() {
  const [A, B] = shuffle(CARTAS).slice(0, 2);
  const nA = BARALHO.filter(A[1]).length, nB = BARALHO.filter(B[1]).length;
  const nAB = BARALHO.filter((c) => A[1](c) && B[1](c)).length;
  const U = BARALHO.filter((c) => A[1](c) || B[1](c)).length;
  return pFrac('p-eventos', `Tiramos uma carta de um baralho comum de 52 cartas. Qual a probabilidade de ser ${A[0]} <b>ou</b> ${B[0]}?`, U, 52,
    `Use P(A ou B) = P(A) + P(B) − P(A e B), para não contar duas vezes as cartas que estão nos dois grupos.<br>${A[0]}: ${nA} cartas; ${B[0]}: ${nB} cartas; as duas coisas ao mesmo tempo: ${nAB}.<br>Favoráveis: ${nA} + ${nB} − ${nAB} = ${U}. Casos possíveis: 52.`);
}

export const NOVAS_DIFICIL = [coresDiferentes, pessoaNaComissao, filaLadoALado, exatamenteUma, cartaOu];
