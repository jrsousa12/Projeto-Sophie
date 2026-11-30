// Fatorial — geradores do nível difícil.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';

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

export const DIFICIL = [eqPassos, eqNN2, eqN2, simpSoma, fracGrande, filaJuntos, filaPrimeiro];
