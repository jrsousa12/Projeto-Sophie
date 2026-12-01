// Fatorial — geradores novos do nível difícil (ampliação de variedade).
import { fact, rnd, pick, fmt, frac } from '../../util.js';
import { PALAVRAS } from './novas-basico.js';

function razao() {
  const a = rnd(4, 9);
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `Calcule ${frac(a + '!', (a - 1) + '! + ' + (a - 2) + '!')}`,
    answer: a - 1,
    solution: `Escreva tudo em função de ${a - 2}!:<br>${a}! = ${a} · ${a - 1} · ${a - 2}! &nbsp;e&nbsp; ${a - 1}! + ${a - 2}! = ${a - 2}! · (${a - 1} + 1) = ${a - 2}! · ${a}<br>${frac(a + ' · ' + (a - 1) + ' · ' + (a - 2) + '!', (a - 2) + '! · ' + a)} = <b>${a - 1}</b>`,
  };
}

function eqN3() {
  const m = rnd(5, 13), K = (m - 1) * (m - 2);
  return {
    skill: 'f-equacao', type: 'num',
    prompt: `Resolva: ${frac('(n − 1)!', '(n − 3)!')} = ${K}. Quanto vale n?`,
    answer: m,
    solution: `${frac('(n − 1)!', '(n − 3)!')} = ${frac('(n − 1)(n − 2) · (n − 3)!', '(n − 3)!')} = (n − 1)(n − 2)<br>Dois números consecutivos com produto ${K}: ${m - 2} · ${m - 1}.<br>Então n − 1 = ${m - 1} → <b>n = ${m}</b><br>(Por Bhaskara: n² − 3n + 2 − ${K} = 0 dá n = ${m} ou n = ${3 - m}, que é negativo.)`,
  };
}

function eqSoma() {
  const m = rnd(3, 12), K = m + 2;
  return {
    skill: 'f-equacao', type: 'num',
    prompt: `Resolva: <b>(n + 1)! + n! = ${K} · n!</b>. Quanto vale n?`,
    answer: m,
    solution: `Escreva (n + 1)! = (n + 1) · n! e coloque n! em evidência:<br>n! · (n + 1 + 1) = ${K} · n! → n + 2 = ${K}<br><b>n = ${m}</b>`,
  };
}

function anagramaJuntas() {
  const w = pick(PALAVRAS.filter((p) => p.length >= 5));
  const n = w.length, x = w[0], y = w[1];
  if (Math.random() < 0.5) {
    return {
      skill: 'f-anagrama', type: 'num',
      prompt: `Quantos anagramas da palavra <b>${w}</b> têm as letras <b>${x}</b> e <b>${y}</b> juntas, <b>nessa ordem</b> (${x}${y})?`,
      answer: fact(n - 1),
      solution: `Trate “${x}${y}” como um bloco só. Ficam ${n - 1} “peças” para organizar: ${n - 1}! = <b>${fmt(fact(n - 1))}</b>.<br>Como a ordem dentro do bloco já está fixa, não multiplica por 2.`,
    };
  }
  return {
    skill: 'f-anagrama', type: 'num',
    prompt: `Quantos anagramas da palavra <b>${w}</b> têm as letras <b>${x}</b> e <b>${y}</b> juntas, <b>em qualquer ordem</b>?`,
    answer: 2 * fact(n - 1),
    solution: `Trate ${x} e ${y} como um bloco só: ${n - 1} peças → ${n - 1}! = ${fmt(fact(n - 1))}.<br>Dentro do bloco elas podem trocar (${x}${y} ou ${y}${x}): × 2.<br>Total = 2 · ${n - 1}! = <b>${fmt(2 * fact(n - 1))}</b>`,
  };
}

function blocos() {
  const a = rnd(2, 4), b = rnd(2, 4);
  const v = 2 * fact(a) * fact(b);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `Uma prateleira vai receber ${a} livros de Matemática e ${b} de História, todos diferentes. De quantas formas podemos arrumá-los se os livros de <b>cada matéria ficam juntos</b>?`,
    answer: v,
    solution: `1) Os dois blocos (Matemática e História) podem trocar de lugar: 2! = 2.<br>2) Dentro do bloco de Matemática: ${a}! = ${fact(a)}.<br>3) Dentro do bloco de História: ${b}! = ${fact(b)}.<br>Total = 2 · ${fact(a)} · ${fact(b)} = <b>${fmt(v)}</b>`,
  };
}

export const NOVAS_DIFICIL = [razao, eqN3, eqSoma, anagramaJuntas, blocos];
