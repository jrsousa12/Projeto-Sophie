// Trilha 1 — Fatorial: lições, geradores de exercícios e jogos.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac } from '../util.js';

export const SKILLS = {
  'f-calculo': 'Calcular fatorial',
  'f-zero': '0! e 1!',
  'f-operacoes': 'Somas, produtos e diferenças',
  'f-recursiva': 'n! = n · (n − 1)!',
  'f-fracao': 'Simplificar frações com fatorial',
  'f-letras': 'Fatorial com letras (n)',
  'f-inverso': 'Descobrir n a partir de n!',
  'f-equacao': 'Equações com fatorial',
  'f-aplicacao': 'Problemas de filas (permutações)',
};

/* ------------------------------------------------------------------ */
/* LIÇÕES                                                              */
/* ------------------------------------------------------------------ */

export const LICOES = [
  {
    id: 'f1',
    titulo: 'O que é fatorial?',
    resumo: 'A definição de n! e de onde ela vem.',
    html: `
<p>O <b>fatorial</b> de um número natural <i>n</i>, escrito <b>n!</b>, é a multiplicação de todos os números naturais de <i>n</i> até 1.</p>
<div class="formula">n! = n · (n − 1) · (n − 2) · … · 3 · 2 · 1</div>
<h3>De onde vem essa ideia?</h3>
<p>Imagine 3 livros (A, B e C) para arrumar em fila na estante. De quantas formas dá para fazer isso?</p>
<ul>
  <li>Para a <b>1ª posição</b> há 3 opções;</li>
  <li>para a <b>2ª</b>, sobram 2;</li>
  <li>para a <b>3ª</b>, sobra 1.</li>
</ul>
<p>Total: 3 · 2 · 1 = <b>6</b> formas (ABC, ACB, BAC, BCA, CAB, CBA). Ou seja, <b>3! = 6</b>.</p>
<p>Por isso o fatorial aparece tanto em contagem: <b>n! é o número de jeitos de organizar n objetos diferentes em fila.</b></p>
<h3>Exemplo resolvido</h3>
<div class="exemplo">5! = 5 · 4 · 3 · 2 · 1 = 20 · 3 · 2 · 1 = 60 · 2 = <b>120</b></div>
<h3>Tabela para ir decorando</h3>
<table class="tabela">
  <tr><th>n</th><th>n!</th></tr>
  <tr><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td></tr><tr><td>3</td><td>6</td></tr>
  <tr><td>4</td><td>24</td></tr><tr><td>5</td><td>120</td></tr><tr><td>6</td><td>720</td></tr>
  <tr><td>7</td><td>5.040</td></tr><tr><td>8</td><td>40.320</td></tr>
</table>
<p>Repare como cresce rápido: 10! já é 3.628.800!</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> o “!” vale só para o número imediatamente antes dele. <br>2 · 3! = 2 · 6 = <b>12</b>, e <u>não</u> 6! = 720.</div>`,
    check: {
      skill: 'f-calculo',
      type: 'mc',
      prompt: 'Quanto vale <b>4!</b>?',
      options: ['24', '10', '16', '4'],
      answer: '24',
      solution: '4! = 4 · 3 · 2 · 1 = <b>24</b>. (10 seria 4 + 3 + 2 + 1: fatorial é multiplicação, não soma!)',
    },
  },
  {
    id: 'f2',
    titulo: 'Por que 0! = 1?',
    resumo: 'Os casos especiais 0! e 1!.',
    html: `
<p>Repare no padrão: 5! = 5 · <b>4!</b>, 4! = 4 · <b>3!</b>… Em geral:</p>
<div class="formula">n! = n · (n − 1)!</div>
<p>Agora vamos andar “de trás pra frente”, dividindo:</p>
<div class="exemplo">
4! = 24<br>
3! = 24 ÷ 4 = 6<br>
2! = 6 ÷ 3 = 2<br>
1! = 2 ÷ 2 = <b>1</b><br>
0! = 1 ÷ 1 = <b>1</b>
</div>
<div class="formula">0! = 1 &nbsp;&nbsp; e &nbsp;&nbsp; 1! = 1</div>
<p>Outra forma de pensar: de quantas formas dá para organizar <b>nenhum</b> objeto? Só uma: a fila vazia. 😄</p>
<p>Isso vai ser muito importante nas <b>combinações</b>: a fórmula às vezes cai em 0!, e ele precisa valer 1 para a conta dar certo.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> 0! <u>não</u> é zero! 0! = 1.</div>`,
    check: {
      skill: 'f-zero',
      type: 'mc',
      prompt: 'Quanto vale <b>0! + 1!</b>?',
      options: ['2', '1', '0', 'Não existe'],
      answer: '2',
      solution: '0! = 1 e 1! = 1, então 0! + 1! = 1 + 1 = <b>2</b>.',
    },
  },
  {
    id: 'f3',
    titulo: 'Contas com fatorial',
    resumo: 'Somar, subtrair e multiplicar sem cair em pegadinha.',
    html: `
<p>A regra de ouro: <b>calcule cada fatorial separadamente</b>. Soma e multiplicação <u>não entram</u> dentro do fatorial.</p>
<div class="exemplo">
3! + 2! = 6 + 2 = <b>8</b> &nbsp;&nbsp;(e não 5! = 120)<br>
2! · 3! = 2 · 6 = <b>12</b> &nbsp;&nbsp;(e não 6! = 720)<br>
4! − 3! = 24 − 6 = <b>18</b> &nbsp;&nbsp;(e não 1! = 1)
</div>
<h3>Truque: colocar em evidência</h3>
<p>Quando os números são grandes, use n! = n · (n − 1)! para achar um fator comum:</p>
<div class="exemplo">
5! + 4! = 5 · 4! + 4!<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4! · (5 + 1)<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 24 · 6 = <b>144</b>
</div>
<p>Esse truque é muito útil em questões de vestibular com 10!, 20!…, em que fazer a conta direta é impossível.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> a! + b! ≠ (a + b)! &nbsp;e&nbsp; a! · b! ≠ (a · b)!</div>`,
    check: {
      skill: 'f-operacoes',
      type: 'mc',
      prompt: 'Quanto vale <b>3! + 3!</b>?',
      options: ['12', '720', '36', '9'],
      answer: '12',
      solution: '3! = 6, então 3! + 3! = 6 + 6 = <b>12</b>. (720 seria 6!, que é a pegadinha.)',
    },
  },
  {
    id: 'f4',
    titulo: 'Frações com fatorial',
    resumo: 'Expandir o maior até aparecer o menor e cortar.',
    html: `
<p>Para simplificar uma fração com fatoriais, <b>expanda o fatorial maior até aparecer o menor</b> e depois corte.</p>
<div class="exemplo">
${frac('10!', '8!')} = ${frac('10 · 9 · 8!', '8!')} = 10 · 9 = <b>90</b>
</div>
<p>Repare: não precisamos calcular 10! (que é 3.628.800). Só expandimos até o 8! e cortamos.</p>
<h3>Com dois fatoriais embaixo</h3>
<div class="exemplo">
${frac('7!', '5! · 2!')} = ${frac('7 · 6 · 5!', '5! · 2!')} = ${frac('42', '2')} = <b>21</b>
</div>
<p>👀 Guarde essa conta: ela é exatamente uma <b>combinação</b>, que você vai estudar na próxima trilha!</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> ${frac('10!', '8!')} ≠ ${frac('10', '8')}! &nbsp;e&nbsp; ${frac('6!', '3!')} ≠ 2! <br>O certo é ${frac('6!', '3!')} = 6 · 5 · 4 = 120.</div>`,
    check: {
      skill: 'f-fracao',
      type: 'mc',
      prompt: `Quanto vale ${frac('9!', '8!')}?`,
      options: ['9', '1', '72', '1,125'],
      answer: '9',
      solution: `${frac('9!', '8!')} = ${frac('9 · 8!', '8!')} = <b>9</b>.`,
    },
  },
  {
    id: 'f5',
    titulo: 'Fatorial com letras',
    resumo: 'Simplificar expressões como (n + 1)! / n!.',
    html: `
<p>A mesma ideia funciona com letras. Use sempre:</p>
<div class="formula">(n + 1)! = (n + 1) · n! <br> n! = n · (n − 1) · (n − 2)!</div>
<h3>Exemplos resolvidos</h3>
<div class="exemplo">
${frac('(n + 1)!', 'n!')} = ${frac('(n + 1) · n!', 'n!')} = <b>n + 1</b><br><br>
${frac('n!', '(n − 2)!')} = ${frac('n · (n − 1) · (n − 2)!', '(n − 2)!')} = <b>n(n − 1)</b><br><br>
${frac('(n + 2)!', 'n!')} = ${frac('(n + 2)(n + 1) · n!', 'n!')} = <b>(n + 2)(n + 1)</b>
</div>
<h3>Como saber até onde expandir?</h3>
<p>Olhe para o fatorial menor e vá “descendo” o maior, um número por vez, até chegar nele.</p>
<div class="armadilha"><b>⚠️ Atenção:</b> só existe fatorial de número natural. Se aparece (n − 2)!, então n precisa ser pelo menos 2.</div>`,
    check: {
      skill: 'f-letras',
      type: 'mc',
      prompt: `Simplifique ${frac('(n + 1)!', '(n − 1)!')}`,
      options: ['(n + 1) · n', 'n + 1', '2', 'n'],
      answer: '(n + 1) · n',
      solution: `${frac('(n + 1)!', '(n − 1)!')} = ${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')} = <b>(n + 1) · n</b>.`,
    },
  },
  {
    id: 'f6',
    titulo: 'Equações com fatorial',
    resumo: 'Simplificar, montar a equação e descartar o que não serve.',
    html: `
<p>Vamos resolver juntos: <b>${frac('(n + 1)!', '(n − 1)!')} = 56</b></p>
<div class="exemplo">
<b>1) Simplifique:</b> ${frac('(n + 1)!', '(n − 1)!')} = (n + 1) · n<br><br>
<b>2) Monte a equação:</b> (n + 1) · n = 56 &nbsp;→&nbsp; n² + n − 56 = 0<br><br>
<b>3) Bhaskara:</b> Δ = 1² − 4 · 1 · (−56) = 225, &nbsp;√Δ = 15<br>
n = ${frac('−1 ± 15', '2')} &nbsp;→&nbsp; n = 7 &nbsp;ou&nbsp; n = −8<br><br>
<b>4) Descarte:</b> n precisa ser natural, então <b>n = 7</b>.<br><br>
<b>5) Confira:</b> ${frac('8!', '6!')} = 8 · 7 = 56 ✓
</div>
<h3>⚡ Atalho dos consecutivos</h3>
<p>(n + 1) · n é o produto de <b>dois números consecutivos</b>. Quais consecutivos multiplicados dão 56? 7 · 8! Então n = 7.</p>
<h3>Outro tipo: n! = número</h3>
<p>Se n! = 120, vá multiplicando: 1 · 2 = 2, · 3 = 6, · 4 = 24, · 5 = <b>120</b>. Logo n = 5.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> sempre descarte soluções negativas (ou que gerem fatorial de número negativo). Elas aparecem na conta, mas não servem!</div>`,
    check: {
      skill: 'f-equacao',
      type: 'mc',
      prompt: `Se ${frac('n!', '(n − 1)!')} = 9, então n vale:`,
      options: ['9', '10', '8', '3'],
      answer: '9',
      solution: `${frac('n!', '(n − 1)!')} = ${frac('n · (n − 1)!', '(n − 1)!')} = n. Logo <b>n = 9</b>.`,
    },
  },
];

/* ------------------------------------------------------------------ */
/* GERADORES DE EXERCÍCIOS                                             */
/* ------------------------------------------------------------------ */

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
  { e: frac('(n + 1)!', 'n!'), a: 'n + 1', why: `${frac('(n + 1) · n!', 'n!')}, e o n! cancela.` },
  { e: frac('n!', '(n − 1)!'), a: 'n', why: `${frac('n · (n − 1)!', '(n − 1)!')}, e o (n − 1)! cancela.` },
  { e: frac('(n + 2)!', 'n!'), a: '(n + 2)(n + 1)', why: `${frac('(n + 2)(n + 1) · n!', 'n!')}, e o n! cancela.` },
  { e: frac('n!', '(n − 2)!'), a: 'n(n − 1)', why: `${frac('n(n − 1) · (n − 2)!', '(n − 2)!')}, e o (n − 2)! cancela.` },
  { e: frac('(n + 1)!', '(n − 1)!'), a: '(n + 1)n', why: `${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')}, e o (n − 1)! cancela.` },
];
const LETRAS_DISTRATORES = ['n + 1', 'n', '(n + 2)(n + 1)', 'n(n − 1)', '(n + 1)n', '1', '2', 'n!'];

function letrasMC() {
  const v = pick(LETRAS);
  const outros = shuffle(LETRAS_DISTRATORES.filter((x) => x !== v.a)).slice(0, 3);
  return {
    skill: 'f-letras', type: 'mc',
    prompt: `Simplifique: ${v.e}`,
    options: [v.a, ...outros],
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

function eqPassos() {
  const m = rnd(3, 9), K = m * (m + 1);
  return {
    skill: 'f-equacao', type: 'steps',
    prompt: `Resolva a equação ${frac('(n + 1)!', '(n − 1)!')} = ${K}`,
    steps: [
      {
        type: 'mc',
        prompt: `<b>Passo 1:</b> simplifique ${frac('(n + 1)!', '(n − 1)!')}`,
        options: ['(n + 1) · n', 'n + 1', '(n + 1) · n · (n − 1)', '2'],
        answer: '(n + 1) · n',
      },
      { type: 'num', prompt: `<b>Passo 2:</b> então (n + 1) · n = ${K}. Quanto vale n?`, answer: m },
    ],
    answer: m,
    answerText: `n = ${m}`,
    solution: `1) ${frac('(n + 1)!', '(n − 1)!')} = ${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')} = (n + 1) · n<br>2) (n + 1) · n = ${K} → n² + n − ${K} = 0<br>3) Δ = 1 + 4 · ${K} = ${1 + 4 * K} → √Δ = ${2 * m + 1}<br>4) n = ${frac('−1 ± ' + (2 * m + 1), '2')} → n = ${m} ou n = ${-(m + 1)}<br>5) n precisa ser natural: <b>n = ${m}</b><br>⚡ Atalho: consecutivos com produto ${K} → ${m} · ${m + 1}.`,
  };
}

function eqNN2() {
  const m = rnd(4, 12), K = m * (m - 1);
  return {
    skill: 'f-equacao', type: 'num',
    prompt: `Resolva: ${frac('n!', '(n − 2)!')} = ${K}. Quanto vale n?`,
    answer: m,
    solution: `${frac('n!', '(n − 2)!')} = ${frac('n · (n − 1) · (n − 2)!', '(n − 2)!')} = n(n − 1)<br>n(n − 1) = ${K} → n² − n − ${K} = 0<br>Δ = 1 + 4 · ${K} = ${1 + 4 * K} → √Δ = ${2 * m - 1}<br>n = ${frac('1 ± ' + (2 * m - 1), '2')} → n = ${m} ou n = ${1 - m} (negativo, descarta)<br><b>n = ${m}</b> &nbsp;(atalho: ${m - 1} · ${m} = ${K})`,
  };
}

function eqN2() {
  const m = rnd(2, 8), K = (m + 2) * (m + 1);
  return {
    skill: 'f-equacao', type: 'num',
    prompt: `Resolva: <b>(n + 2)! = ${K} · n!</b>. Quanto vale n?`,
    answer: m,
    solution: `Divida os dois lados por n!: ${frac('(n + 2)!', 'n!')} = ${K}<br>${frac('(n + 2)(n + 1) · n!', 'n!')} = (n + 2)(n + 1) = ${K}<br>Dois consecutivos com produto ${K}: ${m + 1} · ${m + 2}. Então n + 1 = ${m + 1} → <b>n = ${m}</b>.<br>(Por Bhaskara: n² + 3n + 2 − ${K} = 0 dá n = ${m} ou n = ${-(m + 3)}, que é negativo.)`,
  };
}

function simpSoma() {
  const a = rnd(5, 10);
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: `Calcule ${frac(a + '! + ' + (a + 1) + '!', a + '!')}`,
    answer: a + 2,
    solution: `Escreva ${a + 1}! = ${a + 1} · ${a}! e coloque ${a}! em evidência:<br>${frac(a + '! + ' + (a + 1) + ' · ' + a + '!', a + '!')} = ${frac(a + '! · (1 + ' + (a + 1) + ')', a + '!')} = 1 + ${a + 1} = <b>${a + 2}</b>`,
  };
}

function fracGrande() {
  const a = rnd(10, 16);
  const v = (a * (a - 1)) / 2;
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `Calcule ${frac(a + '!', (a - 2) + '! · 2!')}`,
    answer: v,
    solution: `${frac(a + '!', (a - 2) + '! · 2!')} = ${frac(a + ' · ' + (a - 1) + ' · ' + (a - 2) + '!', (a - 2) + '! · 2')} = ${frac(a * (a - 1), 2)} = <b>${fmt(v)}</b>`,
  };
}

function filaJuntos() {
  const n = rnd(4, 7);
  const v = 2 * fact(n - 1);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `${n} amigos, entre eles Ana e Bia, vão tirar uma foto lado a lado. De quantas formas eles podem se organizar se <b>Ana e Bia querem ficar juntas</b>?`,
    answer: v,
    solution: `Trate Ana e Bia como um <b>bloco só</b>. Aí temos ${n - 1} “elementos” para organizar: ${n - 1}! = ${fmt(fact(n - 1))} formas.<br>Dentro do bloco, elas podem trocar de lugar (AB ou BA): 2! = 2.<br>Total = 2 · ${n - 1}! = 2 · ${fmt(fact(n - 1))} = <b>${fmt(v)}</b>`,
  };
}

function filaPrimeiro() {
  const n = rnd(5, 7);
  const v = fact(n - 1);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `${n} pessoas vão formar uma fila, mas <b>a mais velha precisa ser a primeira</b>. Quantas filas diferentes são possíveis?`,
    answer: v,
    solution: `A 1ª posição já está decidida (só 1 opção). Sobram ${n - 1} pessoas para as outras ${n - 1} posições: ${n - 1}! = ${cadeia(n - 1, 0)} = <b>${fmt(v)}</b>`,
  };
}

export const GERADORES = {
  basico: [calcN, zeroUm, somaArmadilha, produtoArmadilha, recursiva],
  intermediario: [fracSimples, fracDupla, inverso, letrasMC, diferenca, fila],
  dificil: [eqPassos, eqNN2, eqN2, simpSoma, fracGrande, filaJuntos, filaPrimeiro],
};

// Monta uma sessão de n questões variadas de um nível.
export function sessao(nivel, n = 10) {
  const gens = GERADORES[nivel];
  const out = [];
  const vistos = new Set();
  let fila = [];
  let tentativas = 0;
  while (out.length < n && tentativas < 200) {
    tentativas++;
    if (!fila.length) fila = shuffle(gens);
    const q = fila.pop()();
    if (vistos.has(q.prompt)) continue;
    vistos.add(q.prompt);
    q.level = nivel;
    q.trilha = 'fatorial';
    out.push(q);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* JOGOS                                                               */
/* ------------------------------------------------------------------ */

// Pergunta rápida para o Fatorial Relâmpago.
export function relampagoQ() {
  const t = rnd(0, 2);
  if (t === 0) {
    const n = rnd(0, 6);
    return { p: `${n}!`, a: fact(n) };
  }
  if (t === 1) {
    const b = rnd(2, 8), d = rnd(1, 2), a = b + d;
    return { p: frac(a + '!', b + '!'), a: prod(a, b) };
  }
  const k = rnd(2, 3), n = rnd(2, 4);
  return { p: `${k} · ${n}!`, a: k * fact(n) };
}

const MEMORIA_POOL = [
  ['0!', 1], ['2!', 2], ['3!', 6], ['4!', 24], ['5!', 120], ['6!', 720],
  [frac('7!', '6!'), 7], [frac('8!', '7!'), 8], [frac('10!', '9!'), 10],
  [frac('5!', '3!'), 20], [frac('6!', '4!'), 30], [frac('7!', '5!'), 42],
  [frac('9!', '7!'), 72], [frac('4!', '2!'), 12], ['3! + 2!', 8],
  ['4! − 3!', 18], ['2 · 3!', 12], [frac('5!', '4!'), 5], ['0! + 1!', 2],
];

// 6 pares (expressão ↔ valor) com valores todos diferentes.
export function memoriaPares(qtd = 6) {
  const usados = new Set();
  const pares = [];
  for (const [expr, val] of shuffle(MEMORIA_POOL)) {
    if (usados.has(val)) continue;
    usados.add(val);
    pares.push({ expr, val });
    if (pares.length === qtd) break;
  }
  return pares;
}
