// Combinações — geradores dos níveis básico e intermediário.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../../util.js';
import { OPC_ORDEM, SITUACOES } from './situacoes.js';

// Conta de C(n, p) pelo atalho: p fatores descendo em cima, p! embaixo.
export function contaC(n, p) {
  if (p === 0) return `C(${n}, 0) = <b>1</b>`;
  const v = comb(n, p);
  if (p === 1) return `C(${n}, 1) = ${frac(n, '1')} = <b>${fmt(v)}</b>`;
  return `C(${n}, ${p}) = ${frac(cadeia(n, n - p), cadeia(p, 0))} = ${frac(fmt(prod(n, n - p)), fmt(fact(p)))} = <b>${fmt(v)}</b>`;
}

// ---------- BÁSICO ----------

function pfc() {
  const a = rnd(2, 5), b = rnd(2, 4), c = rnd(2, 3);
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Uma pessoa tem ${a} camisetas, ${b} bermudas e ${c} pares de tênis. Quantos looks diferentes ela pode montar usando uma peça de cada tipo?`,
    answer: a * b * c,
    solution: `São 3 etapas que acontecem juntas → multiplica: ${a} · ${b} · ${c} = <b>${a * b * c}</b>`,
  };
}

// Alfabetos das senhas: quantos símbolos há e até quantas posições a conta fica boa à mão.
const ALFABETOS = [
  { n: 10, k: [2, 5], nome: (k) => `senhas de ${k} dígitos (de 0 a 9)`, simb: 'dígitos' },
  { n: 26, k: [2, 4], nome: (k) => `códigos de ${k} letras (usando as 26 letras do alfabeto)`, simb: 'letras' },
  { n: 5, k: [2, 4], nome: (k) => `códigos de ${k} vogais (A, E, I, O, U)`, simb: 'vogais' },
];

function senha() {
  const a = pick(ALFABETOS), k = rnd(...a.k), rep = Math.random() < 0.5;
  const v = rep ? a.n ** k : prod(a.n, a.n - k);
  const fatores = rep ? Array(k).fill(a.n).join(' · ') : cadeia(a.n, a.n - k);
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Quantos ${a.nome(k)} existem ${rep ? `<b>podendo repetir</b> ${a.simb}` : `<b>sem repetir</b> ${a.simb}`}?`,
    answer: v,
    solution: rep
      ? `Cada posição tem ${a.n} opções: ${fatores} = <b>${fmt(v)}</b>`
      : `Cada símbolo usado sai das opções: ${fatores} = <b>${fmt(v)}</b>`,
  };
}

function ordemMC() {
  const x = pick(SITUACOES);
  return {
    skill: 'c-ordem', type: 'mc',
    prompt: `${x.s}. A ordem importa?`,
    options: OPC_ORDEM,
    answer: OPC_ORDEM[x.a ? 0 : 1],
    solution: `${x.why} → <b>${x.a ? 'arranjo' : 'combinação'}</b>.`,
  };
}

function cSimples() {
  const n = rnd(5, 12), p = rnd(2, Math.min(4, n - 2));
  return {
    skill: 'c-formula', type: 'num',
    prompt: `Calcule <b>C(${n}, ${p})</b>`,
    answer: comb(n, p),
    solution: contaC(n, p),
  };
}

function cProp() {
  const n = rnd(5, 30);
  const casos = [
    [0, 1, 'Só existe um jeito de não escolher ninguém.'],
    [n, 1, 'Só existe um jeito de escolher todos.'],
    [1, n, `Escolher 1 entre ${n}: ${n} opções.`],
    [n - 1, n, `Escolher ${n - 1} que vão é o mesmo que escolher 1 que fica: C(${n}, ${n - 1}) = C(${n}, 1) = ${n}.`],
  ];
  const [p, v, why] = pick(casos);
  return {
    skill: 'c-propriedade', type: 'num',
    prompt: `Quanto vale <b>C(${n}, ${p})</b>?`,
    answer: v,
    solution: `${why} Resposta: <b>${v}</b>`,
  };
}

// ---------- INTERMEDIÁRIO ----------

const CARGOS = [
  [(n) => `Um clube com ${n} sócios`, 'um presidente e um tesoureiro'],
  [(n) => `Um time com ${n} jogadores`, 'um capitão e um vice-capitão'],
  [(n) => `Uma banda com ${n} músicos`, 'um líder e um porta-voz'],
];

function arranjo() {
  if (Math.random() < 0.5) {
    const n = rnd(5, 14);
    return {
      skill: 'c-arranjo', type: 'num',
      prompt: `Uma corrida tem ${n} atletas. De quantas formas diferentes pode ficar o pódio (1º, 2º e 3º lugares)?`,
      answer: arr(n, 3),
      solution: `As posições são diferentes → arranjo.<br>A(${n}, 3) = ${cadeia(n, n - 3)} = <b>${fmt(arr(n, 3))}</b>`,
    };
  }
  const n = rnd(5, 14), [quem, cargos] = pick(CARGOS);
  return {
    skill: 'c-arranjo', type: 'num',
    prompt: `${quem(n)} vai escolher ${cargos}. Quantos resultados são possíveis?`,
    answer: arr(n, 2),
    solution: `Cargos diferentes → arranjo.<br>A(${n}, 2) = ${n} · ${n - 1} = <b>${fmt(arr(n, 2))}</b>`,
  };
}

const CONTEXTOS_GRUPO = [
  (n, p) => `De quantas formas uma comissão de ${p} alunos pode ser escolhida numa turma de ${n}?`,
  (n, p) => `Uma sorveteria tem ${n} sabores. Quantas taças diferentes com ${p} sabores distintos podem ser montadas?`,
  (n, p) => `Você vai escolher ${p} livros, entre ${n}, para levar na viagem. Quantas escolhas são possíveis?`,
  (n, p) => `Uma prova tem ${n} questões e você deve escolher ${p} para responder. De quantas formas pode escolher?`,
];

function comissao() {
  const n = rnd(6, 12), p = rnd(2, 4);
  return {
    skill: 'c-problemas', type: 'num',
    prompt: pick(CONTEXTOS_GRUPO)(n, p),
    answer: comb(n, p),
    solution: `A ordem não importa → combinação.<br>${contaC(n, p)}`,
  };
}

function apertos() {
  const n = rnd(4, 20);
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Numa reunião com ${n} pessoas, cada uma cumprimenta todas as outras com um aperto de mão, uma única vez. Quantos apertos de mão acontecem?`,
    answer: comb(n, 2),
    solution: `Cada aperto é um par de pessoas, sem ordem → C(${n}, 2).<br>${contaC(n, 2)}`,
  };
}

function propSim() {
  const n = rnd(10, 30), q = n <= 15 ? pick([2, 3]) : 2, p = n - q;
  return {
    skill: 'c-propriedade', type: 'num',
    prompt: `Calcule <b>C(${n}, ${p})</b>`,
    answer: comb(n, q),
    solution: `Use as complementares: C(${n}, ${p}) = C(${n}, ${n} − ${p}) = C(${n}, ${q}).<br>${contaC(n, q)}`,
  };
}

function decisao() {
  const n = rnd(5, 14);
  const A = arr(n, 2), Cv = comb(n, 2);
  const ehA = Math.random() < 0.5;
  const prompt = ehA
    ? `Entre ${n} alunos, serão escolhidos um <b>representante</b> e um <b>vice-representante</b>. Quantas escolhas são possíveis?`
    : `Entre ${n} alunos, serão escolhidos <b>2 representantes</b> com a mesma função. Quantas escolhas são possíveis?`;
  return {
    skill: 'c-ordem', type: 'mc',
    prompt,
    options: [fmt(A), fmt(Cv), fmt(n * n), fmt(n + 2)],
    answer: fmt(ehA ? A : Cv),
    solution: ehA
      ? `Cargos diferentes → a ordem importa → arranjo: ${n} · ${n - 1} = <b>${A}</b>.`
      : `Mesma função → a ordem não importa → combinação: ${frac(n + ' · ' + (n - 1), '2')} = <b>${Cv}</b>.`,
  };
}

function fixa() {
  const n = rnd(7, 10), p = rnd(3, 4);
  if (Math.random() < 0.5) {
    return {
      skill: 'c-restricao', type: 'num',
      prompt: `Uma comissão de ${p} pessoas será escolhida entre ${n}. Quantas comissões são possíveis se a <b>Ana obrigatoriamente faz parte</b>?`,
      answer: comb(n - 1, p - 1),
      solution: `A Ana já está dentro. Falta escolher ${p - 1} entre as ${n - 1} outras pessoas.<br>${contaC(n - 1, p - 1)}`,
    };
  }
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Uma comissão de ${p} pessoas será escolhida entre ${n}. Quantas comissões são possíveis se o <b>Caio não pode participar</b>?`,
    answer: comb(n - 1, p),
    solution: `Tire o Caio do grupo: sobram ${n - 1} pessoas para escolher ${p}.<br>${contaC(n - 1, p)}`,
  };
}

// ---------- DIFÍCIL ----------

export const BASICO = [pfc, senha, ordemMC, cSimples, cProp];
export const INTERMEDIARIO = [arranjo, comissao, apertos, propSim, decisao, fixa];
