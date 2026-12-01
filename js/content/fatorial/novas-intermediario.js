// Fatorial — geradores novos do nível intermediário (ampliação de variedade).
import { fact, rnd, pick, fmt, cadeia, frac } from '../../util.js';
import { PALAVRAS } from './novas-basico.js';

function anagramaFixo() {
  const w = pick(PALAVRAS.filter((p) => p.length >= 4));
  const n = w.length;
  if (Math.random() < 0.5) {
    return {
      skill: 'f-anagrama', type: 'num',
      prompt: `Quantos anagramas da palavra <b>${w}</b> começam com a letra <b>${w[0]}</b>?`,
      answer: fact(n - 1),
      solution: `A 1ª letra já está fixa (${w[0]}). Sobram ${n - 1} letras para trocar de lugar livremente.<br>Total = ${n - 1}! = ${cadeia(n - 1, 0)} = <b>${fmt(fact(n - 1))}</b>`,
    };
  }
  const ult = w[n - 1];
  return {
    skill: 'f-anagrama', type: 'num',
    prompt: `Quantos anagramas da palavra <b>${w}</b> começam com <b>${w[0]}</b> e terminam com <b>${ult}</b>?`,
    answer: fact(n - 2),
    solution: `Duas posições já estão fixas: ${w[0]} no começo e ${ult} no fim. Sobram ${n - 2} letras para o meio.<br>Total = ${n - 2}! = <b>${fmt(fact(n - 2))}</b>`,
  };
}

// Cada variação traz erros típicos: esquecer um fator, cortar tudo ou somar no lugar de multiplicar.
const LETRAS2 = [
  { e: 'n · (n − 1)!', a: 'n!', erradas: ['(n − 1)!', 'n² − n', '(n² − n)!'], why: 'n vezes (n − 1)! é o próprio n!, pela regra n! = n · (n − 1)!.' },
  { e: '(n + 1) · n!', a: '(n + 1)!', erradas: ['n!', '(n + 2)!', '(n² + n)!'], why: '(n + 1) · n! = (n + 1) · n · (n − 1) · … · 1 = (n + 1)!.' },
  { e: frac('n!', 'n'), a: '(n − 1)!', erradas: ['1', 'n − 1', '(n − 1) · n!'], why: `${frac('n · (n − 1)!', 'n')}, e o n cancela.` },
  { e: '(n + 1)! − n!', a: 'n · n!', erradas: ['1', 'n!', '(n + 1) · n!'], why: '(n + 1)! = (n + 1) · n!. Colocando n! em evidência: n! · (n + 1 − 1) = n · n!.' },
  { e: frac('(n + 2)!', '(n + 1)!'), a: 'n + 2', erradas: ['n + 1', '1', '(n + 2)(n + 1)'], why: `${frac('(n + 2) · (n + 1)!', '(n + 1)!')}, e o (n + 1)! cancela.` },
];

function letrasMC2() {
  const v = pick(LETRAS2);
  return {
    skill: 'f-letras', type: 'mc',
    prompt: `Simplifique: ${v.e}`,
    options: [v.a, ...v.erradas],
    answer: v.a,
    solution: `${v.why}<br>Resultado: <b>${v.a}</b>`,
  };
}

function inversoMenos() {
  const m = rnd(4, 8), v = fact(m - 1);
  return {
    skill: 'f-inverso', type: 'num',
    prompt: `Se <b>(n − 1)! = ${fmt(v)}</b>, quanto vale n?`,
    answer: m,
    solution: `Primeiro descubra qual número tem fatorial ${fmt(v)}: ${cadeia(m - 1, 0)} = ${fmt(v)}, então n − 1 = ${m - 1}.<br>Logo <b>n = ${m}</b> (não esqueça de somar 1 no fim!).`,
  };
}

const PILHAS = [['cartas numeradas', 'empilhadas'], ['bandeiras diferentes', 'penduradas lado a lado'], ['fotos', 'colocadas em sequência num álbum'], ['tarefas', 'feitas uma depois da outra']];

// Erros típicos: somar as opções, elevar ao quadrado e contar só os objetos.
function ordensMC() {
  const n = rnd(4, 6);
  const [obj, como] = pick(PILHAS);
  const certa = fmt(fact(n));
  return {
    skill: 'f-aplicacao', type: 'mc',
    prompt: `De quantas ordens diferentes ${n} ${obj} podem ser ${como}?`,
    options: [certa, fmt((n * (n + 1)) / 2), fmt(n * n), fmt(n)],
    answer: certa,
    solution: `Para o 1º lugar há ${n} opções; para o 2º, ${n - 1}; e assim até 1. Pelo princípio multiplicativo: ${cadeia(n, 0)} = ${n}! = <b>${certa}</b>.`,
  };
}

function diferenca2() {
  const b = rnd(3, 5), a = b + 2;
  const v = fact(a) - fact(b);
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: `Calcule <b>${a}! − ${b}!</b>`,
    answer: v,
    solution: `Escreva ${a}! = ${a} · ${a - 1} · ${b}! e coloque ${b}! em evidência:<br>${b}! · (${a} · ${a - 1} − 1) = ${fact(b)} · ${a * (a - 1) - 1} = <b>${fmt(v)}</b><br>(Conferindo: ${fmt(fact(a))} − ${fact(b)} = ${fmt(v)}.)`,
  };
}

export const NOVAS_INTERMEDIARIO = [anagramaFixo, letrasMC2, inversoMenos, ordensMC, diferenca2];
