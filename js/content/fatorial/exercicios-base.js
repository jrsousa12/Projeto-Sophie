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
    prompt: `Calcule <b>${n}!</b>`,
    answer: v,
    solution: `${n}! = ${cadeia(n, 0)} = <b>${fmt(v)}</b>`,
  };
}

function zeroUm() {
  if (Math.random() < 0.5) {
    return {
      skill: 'f-zero', type: 'mc',
      prompt: 'Quanto vale <b>0!</b>?',
      options: ['1', '0', 'Não existe', '10'],
      answer: '1',
      solution: 'Por definição, <b>0! = 1</b>. Faz sentido pelo padrão n! = n · (n − 1)!: como 1! = 1 · 0!, temos 0! = 1 ÷ 1 = 1.',
    };
  }
  const n = rnd(2, 5);
  return {
    skill: 'f-zero', type: 'num',
    prompt: `Calcule <b>${n}! + 1! + 0!</b>`,
    answer: fact(n) + 2,
    solution: `${n}! = ${fact(n)}, 1! = 1 e 0! = 1 (não é zero!). Soma: ${fact(n)} + 1 + 1 = <b>${fact(n) + 2}</b>.`,
  };
}

function somaArmadilha() {
  const a = rnd(2, 4);
  let b;
  do b = rnd(2, 4); while (b === a);
  const fa = fact(a), fb = fact(b);
  const certa = fmt(fa + fb);
  return {
    skill: 'f-operacoes', type: 'mc',
    prompt: `<b>${a}! + ${b}!</b> é igual a:`,
    options: quatroDistintos([certa, fmt(fact(a + b)), fmt(fa * fb), fmt(a + b)]),
    answer: certa,
    solution: `Calcule cada fatorial separadamente: ${a}! = ${fa} e ${b}! = ${fb}. Logo ${a}! + ${b}! = ${fa} + ${fb} = <b>${certa}</b>.<br>Cuidado: ${a}! + ${b}! ≠ ${a + b}! (que vale ${fmt(fact(a + b))}).`,
  };
}

function produtoArmadilha() {
  const k = rnd(2, 3), n = rnd(3, 4);
  const certa = fmt(k * fact(n));
  return {
    skill: 'f-operacoes', type: 'mc',
    prompt: `Quanto vale <b>${k} · ${n}!</b>?`,
    options: quatroDistintos([certa, fmt(fact(k * n)), fmt(fact(n) ** k), fmt(k + fact(n))]),
    answer: certa,
    solution: `O “!” vale só para o ${n}: ${n}! = ${fact(n)}. Então ${k} · ${n}! = ${k} · ${fact(n)} = <b>${certa}</b>.<br>Não confunda com (${k} · ${n})! = ${k * n}!.`,
  };
}

function recursiva() {
  const n = rnd(4, 9);
  return {
    skill: 'f-recursiva', type: 'num',
    prompt: `Complete: <b>${n}! = ${n} · ___!</b>`,
    answer: n - 1,
    solution: `${n}! = ${n} · ${n - 1} · ${n - 2} · … · 1. Tudo que vem depois do ${n} é exatamente ${n - 1}!. Logo ${n}! = ${n} · <b>${n - 1}</b>!`,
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
  const a = rnd(4, 8);
  const c = a >= 6 ? rnd(2, 3) : 2;
  const b = a - c;
  const v = fact(a) / (fact(b) * fact(c));
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `Calcule ${frac(a + '!', b + '! · ' + c + '!')}`,
    answer: v,
    solution: `${frac(a + '!', b + '! · ' + c + '!')} = ${frac(cadeia(a, b) + ' · ' + b + '!', b + '! · ' + c + '!')} = ${frac(fmt(prod(a, b)), fact(c))} = <b>${fmt(v)}</b><br>👀 Essa conta é a combinação C(${a}, ${c}) — você vai ver na próxima trilha!`,
  };
}

function inverso() {
  const n = rnd(3, 7), v = fact(n);
  const passos = [];
  let p = 1;
  for (let i = 2; i <= n; i++) { p *= i; passos.push(`· ${i} = ${fmt(p)}`); }
  return {
    skill: 'f-inverso', type: 'num',
    prompt: `Se <b>n! = ${fmt(v)}</b>, quanto vale n?`,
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
];
// Cada variação traz os 3 erros típicos dela: um fator a menos, cortar tudo e um fator a mais.
function letrasMC() {
  const v = pick(LETRAS);
  return {
    skill: 'f-letras', type: 'mc',
    prompt: `Simplifique: ${v.e}`,
    options: [v.a, ...v.erradas],
    answer: v.a,
    solution: `Expanda o maior até aparecer o menor: ${v.e} = ${v.why}<br>Resultado: <b>${v.a}</b>`,
  };
}

function diferenca() {
  const a = rnd(3, 6);
  const v = fact(a + 1) - fact(a);
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: `Calcule <b>${a + 1}! − ${a}!</b>`,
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
