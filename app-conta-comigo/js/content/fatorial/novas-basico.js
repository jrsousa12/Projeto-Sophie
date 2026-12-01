// Fatorial — geradores novos do nível básico (ampliação de variedade).
import { fact, rnd, pick, fmt, cadeia } from '../../util.js';

// Palavras sem letras repetidas (anagramas = n!).
export const PALAVRAS = ['SOL', 'MAR', 'LUA', 'AMOR', 'GATO', 'PATO', 'BOLA', 'VIDA', 'LIVRO', 'PRATO', 'FILME',
  'CHUVA', 'NUVEM', 'PIANO', 'MUNDO', 'PEDRA', 'CINEMA', 'ESCOLA', 'BRASIL'];

// Múltipla escolha com os erros típicos: somar em vez de multiplicar, parar cedo e esquecer o n.
function fatMC() {
  const n = rnd(4, 7);
  const certa = fmt(fact(n));
  return {
    skill: 'f-calculo', type: 'mc',
    prompt: pick([`Quanto vale <b>${n}!</b>?`, `Qual é o valor de <b>${n}!</b>?`, `Marque o valor de <b>${n}!</b>.`,
      `<b>${n}!</b> (lê-se “${n} fatorial”) é igual a:`, `O fatorial de ${n}, ou seja, <b>${n}!</b>, vale:`]),
    options: [certa, fmt((n * (n + 1)) / 2), fmt(n * (n - 1)), fmt(fact(n - 1))],
    answer: certa,
    solution: `${n}! é o <b>produto</b> de ${n} até 1: ${cadeia(n, 0)} = <b>${certa}</b>.<br>Cuidado: somar (${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${(n * (n + 1)) / 2}) não é fatorial!`,
  };
}

function produtoFat() {
  const a = rnd(2, 4), b = rnd(2, 4);
  const v = fact(a) * fact(b);
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: pick([`Calcule <b>${a}! · ${b}!</b>`, `Quanto vale o produto <b>${a}! · ${b}!</b>?`]),
    answer: v,
    solution: `Calcule cada fatorial e depois multiplique: ${a}! = ${fact(a)} e ${b}! = ${fact(b)}.<br>${fact(a)} · ${fact(b)} = <b>${fmt(v)}</b><br>Atenção: ${a}! · ${b}! não é ${a * b}!.`,
  };
}

// Qual expressão vale n!? As erradas trocam o fator ou somam no lugar de multiplicar.
function igualA() {
  const n = rnd(4, 9);
  const certa = `${n} · ${n - 1}!`;
  return {
    skill: 'f-recursiva', type: 'mc',
    prompt: pick([`Qual expressão é igual a <b>${n}!</b>?`, `Qual destas expressões vale o mesmo que <b>${n}!</b>?`, `Marque a expressão equivalente a <b>${n}!</b>.`]),
    options: [certa, `${n} · ${n}!`, `${n - 1} · ${n - 1}!`, `${n} + ${n - 1}!`],
    answer: certa,
    solution: `${n}! = ${n} · ${n - 1} · ${n - 2} · … · 1. Depois do ${n}, o resto é exatamente ${n - 1}!.<br>Então <b>${n}! = ${n} · ${n - 1}!</b> (é multiplicação, não soma).`,
  };
}

function proximo() {
  const n = rnd(3, 8);
  const v = fact(n + 1);
  const dado = `<b>${n}! = ${fmt(fact(n))}</b>`;
  return {
    skill: 'f-recursiva', type: 'num',
    prompt: pick([`Sabendo que ${dado}, quanto vale <b>${n + 1}!</b>?`, `Se ${dado}, calcule <b>${n + 1}!</b>.`, `Use que ${dado} para descobrir <b>${n + 1}!</b>.`]),
    answer: v,
    solution: `Não precisa começar do zero: ${n + 1}! = ${n + 1} · ${n}!<br>${n + 1} · ${fmt(fact(n))} = <b>${fmt(v)}</b>`,
  };
}

function anagrama() {
  const w = pick(PALAVRAS);
  const n = w.length;
  return {
    skill: 'f-anagrama', type: 'num',
    prompt: `Quantos <b>anagramas</b> tem a palavra <b>${w}</b>? (Anagrama é qualquer troca de ordem das letras, mesmo sem sentido.)`,
    answer: fact(n),
    solution: `${w} tem ${n} letras, todas diferentes. Para a 1ª posição há ${n} opções, para a 2ª, ${n - 1}, e assim por diante.<br>Total = ${n}! = ${cadeia(n, 0)} = <b>${fmt(fact(n))}</b>`,
  };
}

export const NOVAS_BASICO = [fatMC, produtoFat, igualA, proximo, anagrama];
