// Probabilidade — geradores novos do nível básico (ampliação de variedade).
import { rnd, pick } from '../../util.js';
import { pFrac } from './exercicios-base.js';

const FACES = [1, 2, 3, 4, 5, 6];

// Eventos de um dado: [nome, condição]. Também usados na união de eventos (intermediário).
export function eventosDado() {
  const k = rnd(2, 5);
  return [
    ['um número par', (x) => x % 2 === 0],
    ['um número ímpar', (x) => x % 2 === 1],
    ['um número primo', (x) => [2, 3, 5].includes(x)],
    ['um múltiplo de 3', (x) => x % 3 === 0],
    [`um número maior que ${k}`, (x) => x > k],
    [`um número menor que ${k}`, (x) => x < k],
  ];
}

function eventoContar() {
  const [nome, ok] = pick(eventosDado());
  const fav = FACES.filter(ok);
  return {
    skill: 'p-eventos', type: 'num',
    prompt: `Ao lançar um dado comum, ${pick(['quantos elementos tem o evento', 'quantos resultados formam o evento'])} “sair ${nome}”?`,
    answer: fav.length,
    solution: `O espaço amostral é {1, 2, 3, 4, 5, 6}. O evento é a parte dele que nos interessa: {${fav.join(', ')}}.<br>São <b>${fav.length}</b> elementos.`,
  };
}

function roleta() {
  const n = rnd(8, 20), k = rnd(2, 5);
  const fav = Array.from({ length: n }, (_, i) => i + 1).filter((x) => x % k === 0);
  return pFrac('p-simples', `Uma roleta tem ${n} setores iguais, numerados de 1 a ${n}. Girando a roleta, qual a probabilidade de ela parar num <b>múltiplo de ${k}</b>?`, fav.length, n,
    `Múltiplos de ${k} até ${n}: {${fav.join(', ')}} → ${fav.length} casos favoráveis. Casos possíveis: ${n}.`);
}

const PALAVRAS = ['BANANA', 'ARARA', 'MATEMATICA', 'PROBABILIDADE', 'CARACOL', 'ABACATE'];

function letraPalavra() {
  const w = pick(PALAVRAS);
  const letras = [...new Set(w)];
  if (Math.random() < 0.4) {
    const fav = [...w].filter((c) => 'AEIOU'.includes(c)).length;
    return pFrac('p-simples', `Sorteamos ao acaso uma das letras da palavra <b>${w}</b> (cada posição tem a mesma chance). Qual a probabilidade de sair uma <b>vogal</b>?`, fav, w.length,
      `${w} tem ${w.length} letras, e ${fav} delas são vogais. Atenção: letras repetidas contam cada vez que aparecem.`);
  }
  const c = pick(letras);
  const fav = [...w].filter((x) => x === c).length;
  return pFrac('p-simples', `Sorteamos ao acaso uma das letras da palavra <b>${w}</b> (cada posição tem a mesma chance). Qual a probabilidade de sair a letra <b>${c}</b>?`, fav, w.length,
    `${w} tem ${w.length} letras, e a letra ${c} aparece ${fav} ${fav === 1 ? 'vez' : 'vezes'}. Casos possíveis: ${w.length}.`);
}

// Evento certo (P = 1) ou impossível (P = 0). Erros típicos: trocar 0 e 1, ou usar 1/6 e 1/7.
function certoImpossivel() {
  const k = rnd(7, 9);
  const [nome, ok] = pick([
    [`um número menor que ${k}`, (x) => x < k],
    ['um número de 1 a 6', () => true],
    [`o número ${k}`, (x) => x === k],
    [`um número maior que 6`, (x) => x > 6],
    ['um número maior que 0', () => true],
    ['o número 0', () => false],
  ]);
  const certo = FACES.filter(ok).length === 6;
  const answer = certo ? '1' : '0';
  return {
    skill: 'p-eventos', type: 'mc',
    prompt: `${pick(['Ao lançar um dado comum', 'Jogando um dado comum, de faces 1 a 6'])}, qual a probabilidade de sair ${nome}?`,
    options: certo ? ['1', '0', '1/6', '5/6'] : ['0', '1', '1/6', `1/${k}`],
    answer,
    solution: certo
      ? `Todos os 6 resultados servem: é um <b>evento certo</b>. P = 6/6 = <b>1</b>.`
      : `Nenhum dos resultados {1, 2, 3, 4, 5, 6} serve: é um <b>evento impossível</b>. P = 0/6 = <b>0</b>.`,
  };
}

const GRUPOS = [['usam óculos', 'use óculos'], ['praticam esporte', 'pratique esporte'], ['têm um animal de estimação', 'tenha um animal de estimação'], ['nasceram no primeiro semestre', 'tenha nascido no primeiro semestre']];

function turma() {
  const N = rnd(20, 40), k = rnd(3, N - 3);
  const [grupo, verbo] = pick(GRUPOS);
  return pFrac('p-simples', `Numa turma de ${N} alunos, ${k} ${grupo}. Sorteando um aluno ao acaso, qual a probabilidade de que ele ${verbo}?`, k, N,
    `Casos favoráveis: ${k} alunos. Casos possíveis: ${N} alunos.`);
}

export const NOVAS_BASICO = [eventoContar, roleta, letraPalavra, certoImpossivel, turma];
