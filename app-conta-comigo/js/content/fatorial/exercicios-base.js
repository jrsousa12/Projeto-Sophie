// Fatorial — geradores dos níveis básico e intermediário.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';

function quatroDistintos(lista) {
  const out = [];
  for (const x of lista) if (!out.includes(x)) out.push(x);
  return out.slice(0, 4);
}

// ---------- BÁSICO ----------

function calcN() {
  const n = rnd(2, 7);
  const v = fact(n);
  return {
    skill: 'f-calculo', type: 'num',
    prompt: pick([`Calcule <b>${n}!</b>`, `Quanto vale <b>${n}!</b>?`, `Qual é o valor de <b>${n}!</b> (fatorial de ${n})?`, `Escreva o resultado de <b>${n}!</b>.`]),
    answer: v,
    solution: `${n}! = ${cadeia(n, 0)} = <b>${fmt(v)}</b>`,
  };
}

const ZERO_MC = [
  { e: '0!', a: '1', erradas: ['0', 'Não existe', '10'], why: 'Por definição, <b>0! = 1</b>. Faz sentido pelo padrão n! = n · (n − 1)!: como 1! = 1 · 0!, temos 0! = 1 ÷ 1 = 1.' },
  { e: '1!', a: '1', erradas: ['0', '2', 'Não existe'], why: '1! é o produto de 1 até 1, ou seja, <b>1! = 1</b>.' },
  { e: '0! + 1!', a: '2', erradas: ['1', '0', '3'], why: '0! = 1 (não é zero!) e 1! = 1. Soma: 1 + 1 = <b>2</b>.' },
];
// Somas e produtos com 0!: o erro típico é achar que 0! = 0.
const ZERO_NUM = [
  (n) => [`${n}! + 1! + 0!`, fact(n) + 2, `${n}! = ${fact(n)}, 1! = 1 e 0! = 1 (não é zero!). Soma: ${fact(n)} + 1 + 1`],
  (n) => [`${n}! · 0!`, fact(n), `${n}! = ${fact(n)} e 0! = 1 (não é zero!). Produto: ${fact(n)} · 1`],
  (n) => [`${n}! − 0!`, fact(n) - 1, `${n}! = ${fact(n)} e 0! = 1 (não é zero!). Diferença: ${fact(n)} − 1`],
];

function zeroUm() {
  if (Math.random() < 0.25) {
    const v = pick(ZERO_MC);
    return {
      skill: 'f-zero', type: 'mc',
      prompt: `Quanto vale <b>${v.e}</b>?`,
      options: [v.a, ...v.erradas],
      answer: v.a,
      solution: v.why,
    };
  }
  const [e, v, why] = pick(ZERO_NUM)(rnd(2, 6));
  return {
    skill: 'f-zero', type: 'num',
    prompt: `Calcule <b>${e}</b>`,
    answer: v,
    solution: `${why} = <b>${fmt(v)}</b>.`,
  };
}

function somaArmadilha() {
  const a = rnd(2, 5);
  let b;
  do b = rnd(2, 5); while (b === a);
  const fa = fact(a), fb = fact(b);
  const certa = fmt(fa + fb);
  return {
    skill: 'f-operacoes', type: 'mc',
    prompt: pick([`<b>${a}! + ${b}!</b> é igual a:`, `Quanto vale <b>${a}! + ${b}!</b>?`]),
    options: quatroDistintos([certa, fmt(fact(a + b)), fmt(fa * fb), fmt(a + b)]),
    answer: certa,
    solution: `Calcule cada fatorial separadamente: ${a}! = ${fa} e ${b}! = ${fb}. Logo ${a}! + ${b}! = ${fa} + ${fb} = <b>${certa}</b>.<br>Cuidado: ${a}! + ${b}! ≠ ${a + b}! (que vale ${fmt(fact(a + b))}).`,
  };
}

function produtoArmadilha() {
  const k = rnd(2, 3), n = rnd(3, 5);
  const certa = fmt(k * fact(n));
  return {
    skill: 'f-operacoes', type: 'mc',
    prompt: pick([`Quanto vale <b>${k} · ${n}!</b>?`, `O resultado de <b>${k} · ${n}!</b> é:`, `Calcule <b>${k} · ${n}!</b> e marque a alternativa certa.`]),
    options: quatroDistintos([certa, fmt(fact(k * n)), fmt(fact(n) ** k), fmt(k + fact(n))]),
    answer: certa,
    solution: `O “!” vale só para o ${n}: ${n}! = ${fact(n)}. Então ${k} · ${n}! = ${k} · ${fact(n)} = <b>${certa}</b>.<br>Não confunda com (${k} · ${n})! = ${k * n}!.`,
  };
}

// Três lacunas diferentes na mesma regra n! = n · (n − 1)!.
function recursiva() {
  const n = rnd(4, 9);
  const [lacuna, answer] = pick([
    [`${n}! = ${n} · ___!`, n - 1],
    [`${n}! = ___ · ${n - 1}!`, n],
    [`${n} · ${n - 1}! = ___!`, n],
  ]);
  return {
    skill: 'f-recursiva', type: 'num',
    prompt: `Complete: <b>${lacuna}</b>`,
    answer,
    solution: `${n}! = ${n} · ${n - 1} · ${n - 2} · … · 1. Tudo que vem depois do ${n} é exatamente ${n - 1}!.<br>Logo <b>${n}! = ${n} · ${n - 1}!</b>, e a lacuna vale <b>${answer}</b>.`,
  };
}

// ---------- INTERMEDIÁRIO ----------

function fracSimples() {
  const b = rnd(3, 10), d = rnd(1, 3), a = b + d;
  const v = prod(a, b);
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `Calcule ${frac(a + '!', b + '!')}`,
    answer: v,
    solution: `Expanda o ${a}! até aparecer o ${b}!:<br>${frac(a + '!', b + '!')} = ${frac(cadeia(a, b) + ' · ' + b + '!', b + '!')} = ${d > 1 ? cadeia(a, b) + ' = ' : ''}<b>${fmt(v)}</b>`,
  };
}

function fracDupla() {
  const a = rnd(4, 9);
  const c = a >= 5 ? rnd(2, 3) : 2;
  const b = a - c;
  const v = fact(a) / (fact(b) * fact(c));
  const den = pick([b + '! · ' + c + '!', c + '! · ' + b + '!']);
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `${pick(['Calcule', 'Simplifique e calcule'])} ${frac(a + '!', den)}`,
    answer: v,
    solution: `${frac(a + '!', den)} = ${frac(cadeia(a, b) + ' · ' + b + '!', den)} = ${frac(fmt(prod(a, b)), fact(c))} = <b>${fmt(v)}</b><br>👀 Essa conta é a combinação C(${a}, ${c}) — você vai ver na próxima trilha!`,
  };
}

function inverso() {
  const n = rnd(3, 8), v = fact(n);
  const passos = [];
  let p = 1;
  for (let i = 2; i <= n; i++) { p *= i; passos.push(`· ${i} = ${fmt(p)}`); }
  return {
    skill: 'f-inverso', type: 'num',
    prompt: pick([`Se <b>n! = ${fmt(v)}</b>, quanto vale n?`, `Descubra n sabendo que <b>n! = ${fmt(v)}</b>.`, `Qual número natural n satisfaz <b>n! = ${fmt(v)}</b>?`]),
    answer: n,
    solution: `Vá multiplicando até chegar em ${fmt(v)}: 1 ${passos.join(', ')}.<br>Paramos no ${n}, então <b>n = ${n}</b>.`,
  };
}

const LETRAS = [
  { e: frac('(n + 1)!', 'n!'), a: 'n + 1', erradas: ['n', '1', '(n + 1)n'], why: `${frac('(n + 1) · n!', 'n!')}, e o n! cancela.` },
  { e: frac('n!', '(n − 1)!'), a: 'n', erradas: ['n − 1', '1', 'n(n − 1)'], why: `${frac('n · (n − 1)!', '(n − 1)!')}, e o (n − 1)! cancela.` },
  { e: frac('(n + 2)!', 'n!'), a: '(n + 2)(n + 1)', erradas: ['n + 2', '2', '(n + 2)(n + 1)n'], why: `${frac('(n + 2)(n + 1) · n!', 'n!')}, e o n! cancela.` },
  { e: frac('n!', '(n − 2)!'), a: 'n(n − 1)', erradas: ['n − 2', 'n', 'n(n − 1)(n − 2)'], why: `${frac('n(n − 1) · (n − 2)!', '(n − 2)!')}, e o (n − 2)! cancela.` },
  { e: frac('(n + 1)!', '(n − 1)!'), a: '(n + 1)n', erradas: ['n + 1', '2', '(n + 1)n(n − 1)'], why: `${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')}, e o (n − 1)! cancela.` },
  { e: frac('(n + 3)!', '(n + 1)!'), a: '(n + 3)(n + 2)', erradas: ['n + 3', '2', '(n + 3)(n + 2)(n + 1)'], why: `${frac('(n + 3)(n + 2) · (n + 1)!', '(n + 1)!')}, e o (n + 1)! cancela.` },
];
// Cada variação traz os 3 erros típicos dela: um fator a menos, cortar tudo e um fator a mais.
function letrasMC() {
  const v = pick(LETRAS);
  return {
    skill: 'f-letras', type: 'mc',
    prompt: pick([`Simplifique: ${v.e}`, `Qual é a forma simplificada de ${v.e}?`, `A expressão ${v.e} é igual a:`]),
    options: [v.a, ...v.erradas],
    answer: v.a,
    solution: `Expanda o maior até aparecer o menor: ${v.e} = ${v.why}<br>Resultado: <b>${v.a}</b>`,
  };
}

function diferenca() {
  const a = rnd(2, 7);
  const v = fact(a + 1) - fact(a);
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: pick([`Calcule <b>${a + 1}! − ${a}!</b>`, `Quanto vale <b>${a + 1}! − ${a}!</b>?`, `Calcule <b>${a + 1}! − ${a}!</b> sem calcular cada fatorial (dica: evidência).`]),
    answer: v,
    solution: `Coloque ${a}! em evidência:<br>${a + 1}! − ${a}! = ${a + 1} · ${a}! − ${a}! = ${a}! · (${a + 1} − 1) = ${fact(a)} · ${a} = <b>${fmt(v)}</b>`,
  };
}

const CONTEXTOS_FILA = [
  ['amigos', 'se sentar em', 'cadeiras enfileiradas'],
  ['livros diferentes', 'ser arrumados em', 'uma prateleira'],
  ['atletas', 'chegar em', 'uma corrida (sem empates)'],
  ['músicas', 'ser tocadas em', 'uma playlist, em sequência'],
];

function fila() {
  const n = rnd(4, 7);
  const [obj, verbo, lugar] = pick(CONTEXTOS_FILA);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `De quantas formas diferentes ${n} ${obj} podem ${verbo} ${lugar}?`,
    answer: fact(n),
    solution: `1ª posição: ${n} opções, 2ª: ${n - 1}, 3ª: ${n - 2}… até 1.<br>Total = ${cadeia(n, 0)} = ${n}! = <b>${fmt(fact(n))}</b>`,
  };
}

// ---------- DIFÍCIL ----------

export const BASICO = [calcN, zeroUm, somaArmadilha, produtoArmadilha, recursiva];
export const INTERMEDIARIO = [fracSimples, fracDupla, inverso, letrasMC, diferenca, fila];
