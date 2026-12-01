// Probabilidade — geradores novos do nível intermediário (ampliação de variedade).
import { rnd, pick, shuffle, fmt } from '../../util.js';
import { pFrac, paresDados, doisDados } from './exercicios-base.js';
import { eventosDado } from './novas-basico.js';

const FACES = [1, 2, 3, 4, 5, 6];

function uniaoDado() {
  const [[na, a], [nb, b]] = shuffle(eventosDado()).slice(0, 2);
  const A = FACES.filter(a), B = FACES.filter(b);
  const AB = FACES.filter((x) => a(x) && b(x)), U = FACES.filter((x) => a(x) || b(x));
  return pFrac('p-eventos', `Ao lançar um dado comum, qual a probabilidade de sair ${na} <b>ou</b> ${nb}?`, U.length, 6,
    `A = {${A.join(', ')}} e B = {${B.join(', ')}}. “A ou B” junta os dois, sem contar repetido: {${U.join(', ')}} → ${U.length} casos.<br>(Pela fórmula: P(A) + P(B) − P(A e B) = ${A.length}/6 + ${B.length}/6 − ${AB.length}/6 = ${U.length}/6.)`);
}

function diferencaDados() {
  const d = rnd(0, 5);
  const pares = paresDados((x, y) => Math.abs(x - y) === d);
  const nome = d === 0 ? 'os dois números serem iguais' : `a diferença entre o maior e o menor número ser ${d}`;
  return pFrac('p-dados', `${doisDados()}, qual a probabilidade de ${nome}?`, pares.length, 36,
    `Na tabela de 36 casas, os casos favoráveis são: ${pares.join(', ')} → ${pares.length} casos em 36.`);
}

function outrosDados() {
  const k = rnd(4, 7), m = rnd(8, 15);
  const [nome, ok] = pick([
    ['o produto ser ímpar', (x, y) => (x * y) % 2 === 1],
    ['a soma ser um número primo', (x, y) => [2, 3, 5, 7, 11].includes(x + y)],
    ['a soma ser um múltiplo de 3', (x, y) => (x + y) % 3 === 0],
    [`a soma ser menor que ${k}`, (x, y) => x + y < k],
    [`o produto ser maior que ${m}`, (x, y) => x * y > m],
  ]);
  const pares = paresDados(ok);
  return pFrac('p-dados', `Lançando dois dados comuns, qual a probabilidade de ${nome}?`, pares.length, 36,
    `Contando na tabela de 36 casas: ${pares.length <= 15 ? pares.join(', ') + ' → ' : ''}${pares.length} casos favoráveis em 36.`);
}

function peloMenosSeis() {
  const n = rnd(2, 3), k = rnd(1, 6);
  const tot = 6 ** n, nenhum = 5 ** n;
  return pFrac('p-complementar', pick([`Lançando um dado comum ${n} vezes, qual a probabilidade de sair o número ${k} <b>pelo menos uma vez</b>?`, `Lançando ${n} dados comuns ao mesmo tempo, qual a probabilidade de sair o número ${k} em <b>pelo menos um</b> deles?`]), tot - nenhum, tot,
    `Mais fácil pelo complementar: P(nunca sair ${k}) = ${Array(n).fill('5/6').join(' · ')} = ${nenhum}/${fmt(tot)}.<br>P(pelo menos uma vez) = 1 − ${nenhum}/${fmt(tot)} = ${fmt(tot - nenhum)}/${fmt(tot)}.`);
}

function moedasExatas() {
  const n = rnd(3, 4), k = rnd(1, n - 1);
  const lado = pick(['caras', 'coroas']);
  const [L, O] = lado === 'caras' ? ['K', 'C'] : ['C', 'K'];
  const fav = [];
  for (let m = 0; m < 1 << n; m++) {
    const s = Array.from({ length: n }, (_, i) => (m >> i & 1 ? L : O));
    if (s.filter((x) => x === L).length === k) fav.push(s.join(''));
  }
  return pFrac('p-eventos', `${pick([`Lançamos ${n} moedas.`, `Uma moeda é lançada ${n} vezes.`])} Qual a probabilidade de sair <b>exatamente ${k}</b> ${k === 1 ? lado.slice(0, -1) : lado}?`, fav.length, 2 ** n,
    `O espaço amostral tem 2${n === 3 ? '³' : '⁴'} = ${2 ** n} resultados. Com exatamente ${k} ${k === 1 ? lado.slice(0, -1) : lado} (K = cara, C = coroa): ${fav.join(', ')} → ${fav.length} casos.`);
}

export const NOVAS_INTERMEDIARIO = [uniaoDado, diferencaDados, outrosDados, peloMenosSeis, moedasExatas];
