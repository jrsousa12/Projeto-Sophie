// Fatorial — geradores do nível difícil.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';

function eqPassos() {
  const m = rnd(3, 9), K = m * (m + 1);
  return {
    skill: 'f-equacao', type: 'steps',
    prompt: `${pick(['Resolva a equação', 'Encontre n natural tal que', 'Para qual n natural vale'])} ${frac('(n + 1)!', '(n − 1)!')} = ${K}`,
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
    prompt: pick([`Resolva: ${frac('n!', '(n − 2)!')} = ${K}. Quanto vale n?`, `Qual é o valor natural de n em ${frac('n!', '(n − 2)!')} = ${K}?`]),
    answer: m,
    solution: `${frac('n!', '(n − 2)!')} = ${frac('n · (n − 1) · (n − 2)!', '(n − 2)!')} = n(n − 1)<br>n(n − 1) = ${K} → n² − n − ${K} = 0<br>Δ = 1 + 4 · ${K} = ${1 + 4 * K} → √Δ = ${2 * m - 1}<br>n = ${frac('1 ± ' + (2 * m - 1), '2')} → n = ${m} ou n = ${1 - m} (negativo, descarta)<br><b>n = ${m}</b> &nbsp;(atalho: ${m - 1} · ${m} = ${K})`,
  };
}

function eqN2() {
  const m = rnd(2, 8), K = (m + 2) * (m + 1);
  return {
    skill: 'f-equacao', type: 'num',
    prompt: pick([`Resolva: <b>(n + 2)! = ${K} · n!</b>. Quanto vale n?`, `Descubra n natural tal que <b>(n + 2)! = ${K} · n!</b>.`, `Se <b>(n + 2)! = ${K} · n!</b>, qual é o valor de n?`]),
    answer: m,
    solution: `Divida os dois lados por n!: ${frac('(n + 2)!', 'n!')} = ${K}<br>${frac('(n + 2)(n + 1) · n!', 'n!')} = (n + 2)(n + 1) = ${K}<br>Dois consecutivos com produto ${K}: ${m + 1} · ${m + 2}. Então n + 1 = ${m + 1} → <b>n = ${m}</b>.<br>(Por Bhaskara: n² + 3n + 2 − ${K} = 0 dá n = ${m} ou n = ${-(m + 3)}, que é negativo.)`,
  };
}

// (a! + (a + 1)!) ÷ a! = a + 2  ou  ((a + 1)! − a!) ÷ a! = a: evidência em vez de calcular os fatoriais.
function simpSoma() {
  const a = rnd(5, 10);
  const soma = Math.random() < 0.6;
  const [num, sinal, answer] = soma ? [a + '! + ' + (a + 1) + '!', '1 + ', a + 2] : [(a + 1) + '! − ' + a + '!', '−1 + ', a];
  const exp = soma ? a + '! + ' + (a + 1) + ' · ' + a + '!' : (a + 1) + ' · ' + a + '! − ' + a + '!';
  return {
    skill: 'f-operacoes', type: 'num',
    prompt: `${pick(['Calcule', 'Simplifique e calcule'])} ${frac(num, a + '!')}`,
    answer,
    solution: `Escreva ${a + 1}! = ${a + 1} · ${a}! e coloque ${a}! em evidência:<br>${frac(exp, a + '!')} = ${frac(a + '! · (' + (soma ? '1 + ' + (a + 1) : (a + 1) + ' − 1') + ')', a + '!')} = ${soma ? '1 + ' + (a + 1) : (a + 1) + ' − 1'} = <b>${answer}</b>`,
  };
}

function fracGrande() {
  const a = rnd(10, 17);
  const v = (a * (a - 1)) / 2;
  const den = pick([(a - 2) + '! · 2!', '2! · ' + (a - 2) + '!']);
  return {
    skill: 'f-fracao', type: 'num',
    prompt: `${pick(['Calcule', 'Simplifique e calcule'])} ${frac(a + '!', den)}`,
    answer: v,
    solution: `${frac(a + '!', (a - 2) + '! · 2!')} = ${frac(a + ' · ' + (a - 1) + ' · ' + (a - 2) + '!', (a - 2) + '! · 2')} = ${frac(a * (a - 1), 2)} = <b>${fmt(v)}</b>`,
  };
}

const DUPLAS = [['Ana', 'Bia', 'juntas'], ['Caio', 'Davi', 'juntos'], ['Lia', 'Pedro', 'juntos'], ['Malu', 'Nina', 'juntas']];
const CENAS = ['vão tirar uma foto lado a lado', 'vão se sentar numa fileira do cinema'];

function filaJuntos() {
  const n = rnd(4, 7);
  const v = 2 * fact(n - 1);
  const [x, y, juntos] = pick(DUPLAS);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `${n} amigos, entre eles ${x} e ${y}, ${pick(CENAS)}. De quantas formas eles podem se organizar se <b>${x} e ${y} querem ficar ${juntos}</b>?`,
    answer: v,
    solution: `Trate ${x} e ${y} como um <b>bloco só</b>. Aí temos ${n - 1} “elementos” para organizar: ${n - 1}! = ${fmt(fact(n - 1))} formas.<br>Dentro do bloco, a dupla pode trocar de lugar (${x} e ${y} ou ${y} e ${x}): 2! = 2.<br>Total = 2 · ${n - 1}! = 2 · ${fmt(fact(n - 1))} = <b>${fmt(v)}</b>`,
  };
}

function filaPrimeiro() {
  const n = rnd(4, 8);
  const v = fact(n - 1);
  return {
    skill: 'f-aplicacao', type: 'num',
    prompt: `${n} pessoas vão formar uma fila, mas <b>${pick(['a mais velha precisa ser a primeira', 'a mais nova precisa ser a última', 'a Júlia quer ser a primeira', 'o Léo quer ficar por último'])}</b>. Quantas filas diferentes são possíveis?`,
    answer: v,
    solution: `Uma posição da ponta já está decidida (só 1 opção). Sobram ${n - 1} pessoas para as outras ${n - 1} posições: ${n - 1}! = ${cadeia(n - 1, 0)} = <b>${fmt(v)}</b>`,
  };
}

export const DIFICIL = [eqPassos, eqNN2, eqN2, simpSoma, fracGrande, filaJuntos, filaPrimeiro];
