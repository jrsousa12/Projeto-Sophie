// Combinações — geradores novos do nível intermediário (ampliação de variedade).
import { rnd, pick, fmt, comb, arr, cadeia } from '../../util.js';
import { contaC } from './exercicios-base.js';

function numerosDistintos() {
  const m = rnd(4, 9), k = rnd(2, 4);
  const digitos = Array.from({ length: m }, (_, i) => i + 1).join(', ');
  return {
    skill: 'c-arranjo', type: 'num',
    prompt: `Usando só os dígitos ${digitos}, quantos números de <b>${k} algarismos distintos</b> podemos formar?`,
    answer: arr(m, k),
    solution: `A ordem importa (12 é diferente de 21), então é arranjo: A(${m}, ${k}) = ${cadeia(m, m - k)} = <b>${fmt(arr(m, k))}</b>.`,
  };
}

function stifel() {
  const n = rnd(5, 9), p = rnd(1, 3);
  const v = comb(n, p) + comb(n, p + 1);
  return {
    skill: 'c-propriedade', type: 'num',
    prompt: `Calcule <b>C(${n}, ${p}) + C(${n}, ${p + 1})</b>`,
    answer: v,
    solution: `Calculando cada uma: C(${n}, ${p}) = ${comb(n, p)} e C(${n}, ${p + 1}) = ${comb(n, p + 1)}. Soma: <b>${v}</b>.<br>⚡ Atalho (relação de Stifel): C(${n}, ${p}) + C(${n}, ${p + 1}) = C(${n + 1}, ${p + 1}) = ${v}.`,
  };
}

function retasPontos() {
  const n = rnd(4, 12);
  const tri = Math.random() < 0.5;
  const p = tri ? 3 : 2;
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `São marcados ${n} pontos num plano, sem 3 deles alinhados. Quantos ${tri ? '<b>triângulos</b> podemos formar com vértices nesses pontos' : '<b>retas</b> diferentes passam por 2 desses pontos'}?`,
    answer: comb(n, p),
    solution: `${tri ? 'Cada triângulo é decidido por 3 pontos' : 'Cada reta é decidida por 2 pontos'}, e a ordem não importa${tri ? '' : ' (a reta AB é a mesma que BA)'} → combinação.<br>${contaC(n, p)}`,
  };
}

function campeonato() {
  const n = rnd(4, 16);
  if (Math.random() < 0.5) {
    return {
      skill: 'c-problemas', type: 'num',
      prompt: `Num campeonato com ${n} times, cada time enfrenta cada um dos outros <b>uma única vez</b>. Quantos jogos acontecem?`,
      answer: comb(n, 2),
      solution: `Cada jogo é um par de times, e A × B é o mesmo jogo que B × A → combinação.<br>${contaC(n, 2)}`,
    };
  }
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Num campeonato com ${n} times, cada time enfrenta cada um dos outros <b>duas vezes</b> (uma em casa e outra fora). Quantos jogos acontecem?`,
    answer: arr(n, 2),
    solution: `Agora A em casa contra B é diferente de B em casa contra A: a ordem importa → arranjo.<br>A(${n}, 2) = ${n} · ${n - 1} = <b>${arr(n, 2)}</b> (o dobro de C(${n}, 2) = ${comb(n, 2)}).`,
  };
}

// Erros típicos: usar combinação, elevar ao cubo e multiplicar n · 3.
const PROVAS = [(n) => `Numa corrida com ${n} atletas`, (n) => `Numa prova de natação com ${n} nadadores`,
  (n) => `Num torneio de xadrez com ${n} jogadores`, (n) => `Numa competição de skate com ${n} skatistas`];

function podioMC() {
  const n = rnd(5, 12);
  const certa = fmt(arr(n, 3));
  return {
    skill: 'c-arranjo', type: 'mc',
    prompt: `${pick(PROVAS)(n)}, quantos pódios diferentes (ouro, prata e bronze) são possíveis?`,
    options: [certa, fmt(comb(n, 3)), fmt(n ** 3), fmt(3 * n)],
    answer: certa,
    solution: `As medalhas são diferentes, então a ordem importa → arranjo, sem repetir atleta.<br>A(${n}, 3) = ${n} · ${n - 1} · ${n - 2} = <b>${certa}</b>.<br>C(${n}, 3) = ${comb(n, 3)} só contaria quem subiu no pódio, sem dizer quem ganhou o quê.`,
  };
}

export const NOVAS_INTERMEDIARIO = [numerosDistintos, stifel, retasPontos, campeonato, podioMC];
