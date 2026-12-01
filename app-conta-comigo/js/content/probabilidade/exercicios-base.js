// Probabilidade — geradores dos níveis básico e intermediário.
import { rnd, pick, shuffle, frac, fmt } from '../../util.js';
import { fracTexto, lerFracao } from '../../fracao.js';

// Questão com resposta em fração (aceita equivalentes, decimal e %).
export function pFrac(skill, prompt, num, den, conta) {
  const r = fracTexto(num, den);
  const { n, d } = lerFracao(r);
  const simpl = d === 1 ? fmt(n) : frac(fmt(n), fmt(d));
  const final = num === n && den === d ? simpl : `${frac(fmt(num), fmt(den))} = ${simpl}`;
  return { skill, type: 'frac', prompt, answer: r, solution: `${conta}<br>P = <b>${final}</b>` };
}

// Conta os pares (a, b) de dois dados que satisfazem `ok`.
export const paresDados = (ok) => {
  const out = [];
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (ok(a, b)) out.push(`(${a},${b})`);
  return out;
};

// ---------- BÁSICO ----------

function espaco() {
  const m = rnd(0, 4), d = rnd(m ? 0 : 1, m >= 3 ? 1 : 2);
  const partes = [m && `${m === 1 ? 'uma moeda' : `${m} moedas`}`, d && `${d === 1 ? 'um dado' : `${d} dados`}`].filter(Boolean);
  const fatores = [...Array(m).fill(2), ...Array(d).fill(6)];
  const v = fatores.reduce((a, b) => a * b, 1);
  return {
    skill: 'p-espaco', type: 'num',
    prompt: `${pick(['Lançamos', 'Jogamos', 'A Sophie lança'])} ${partes.join(' e ')} ao mesmo tempo. Quantos elementos tem o espaço amostral?`,
    answer: v,
    solution: fatores.length === 1
      ? `São ${v} resultados possíveis: n(Ω) = <b>${v}</b>`
      : `Cada objeto tem seus resultados e eles acontecem juntos → multiplica: ${fatores.join(' · ')} = <b>${v}</b>`,
  };
}

// Experimentos com 2 etapas de 2 resultados (para listar o espaço amostral).
const DUPLAS = [['uma moeda lançada duas vezes (K = cara, C = coroa)', 'K', 'C'], ['duas moedas (K = cara, C = coroa)', 'K', 'C'],
  ['um casal que terá 2 filhos (M = menino, F = menina)', 'M', 'F'], ['2 questões de certo (C) ou errado (E) respondidas no chute', 'C', 'E'],
  ['duas lâmpadas que podem estar acesas (A) ou desligadas (D)', 'A', 'D'], ['duas pessoas que respondem sim (S) ou não (N) a uma pesquisa', 'S', 'N'],
  ['duas rodadas de par (P) ou ímpar (I)', 'P', 'I'], ['dois semáforos que podem estar verdes (G) ou vermelhos (R)', 'G', 'R']];

function listarEspaco() {
  const [obj, a, b] = pick(DUPLAS);
  const certo = `{${a}${a}, ${a}${b}, ${b}${a}, ${b}${b}}`;
  return {
    skill: 'p-espaco', type: 'mc',
    prompt: `${pick(['Qual é o espaço amostral', 'Qual lista mostra todos os resultados possíveis'])} para ${obj}?`,
    answer: certo,
    options: [certo, `{${a}${a}, ${a}${b}, ${b}${b}}`, `{${a}, ${b}}`, `{${a}${a}, ${b}${b}}`],
    solution: `A ordem conta: ${a}${b} e ${b}${a} são resultados diferentes. Ω = <b>${certo}</b>, com 2 · 2 = 4 elementos.`,
  };
}

const EVENTOS_DADO = [
  ['um número par', (x) => x % 2 === 0],
  ['um número ímpar', (x) => x % 2 === 1],
  ['um número primo', (x) => [2, 3, 5].includes(x)],
  ['um múltiplo de 3', (x) => x % 3 === 0],
  ['um divisor de 6', (x) => 6 % x === 0],
];

function dado() {
  const k = rnd(1, 5);
  const [nome, ok] = pick([...EVENTOS_DADO, [`um número maior que ${k}`, (x) => x > k], [`um número menor que ${k + 1}`, (x) => x < k + 1], [`o número ${k}`, (x) => x === k]]);
  const fav = [1, 2, 3, 4, 5, 6].filter(ok);
  return pFrac('p-simples', `Ao lançar um dado comum, qual a probabilidade de sair ${nome}?`, fav.length, 6,
    `Casos favoráveis: {${fav.join(', ')}} → ${fav.length}. Casos possíveis: 6.`);
}

function urna() {
  const cores = shuffle([['vermelhas', 'vermelha'], ['azuis', 'azul'], ['verdes', 'verde'], ['amarelas', 'amarela']]).slice(0, rnd(2, 3));
  const qtd = cores.map(() => rnd(1, 9));
  const i = rnd(0, cores.length - 1), tot = qtd.reduce((a, b) => a + b, 0);
  const lista = cores.map((c, j) => `${qtd[j]} ${c[0]}`);
  return pFrac('p-simples', `Uma urna tem ${lista.slice(0, -1).join(', ')} e ${lista.at(-1)}. Sorteando uma bola, qual a probabilidade de ela ser ${cores[i][1]}?`, qtd[i], tot,
    `Casos possíveis: ${qtd.join(' + ')} = ${tot} bolas. Favoráveis: ${qtd[i]}.`);
}

const CARTAS = [
  ['um ás', 4, 'Há 4 ases (um de cada naipe).'], ['um rei', 4, 'Há 4 reis (um de cada naipe).'],
  ['uma dama', 4, 'Há 4 damas (uma de cada naipe).'], ['um valete', 4, 'Há 4 valetes (um de cada naipe).'],
  ['uma carta de copas', 13, 'Cada naipe tem 13 cartas.'], ['uma carta de ouros', 13, 'Cada naipe tem 13 cartas.'],
  ['uma carta de espadas', 13, 'Cada naipe tem 13 cartas.'], ['uma carta de paus', 13, 'Cada naipe tem 13 cartas.'],
  ['uma carta vermelha', 26, 'Copas e ouros são vermelhos: 13 + 13 = 26.'], ['uma carta preta', 26, 'Espadas e paus são pretos: 13 + 13 = 26.'],
  ['uma figura (valete, dama ou rei)', 12, '3 figuras em cada um dos 4 naipes: 3 · 4 = 12.'],
  ['o rei de espadas', 1, 'Só existe uma carta assim.'], ['o 7 de copas', 1, 'Só existe uma carta assim.'],
  ['um ás vermelho', 2, 'Só o ás de copas e o ás de ouros: 2 cartas.'], ['uma figura de copas', 3, 'Valete, dama e rei de copas: 3 cartas.'],
];

function carta() {
  const [nome, fav, why] = pick(CARTAS);
  const tirar = pick(['De um baralho comum de 52 cartas, tiramos uma ao acaso.', 'Embaralhamos um baralho comum de 52 cartas e viramos a carta de cima.']);
  return pFrac('p-simples', `${tirar} Qual a probabilidade de ser ${nome}?`, fav, 52, `${why} Casos possíveis: 52.`);
}

// ---------- INTERMEDIÁRIO ----------

// Começo das perguntas com dois dados (o texto “dois dados comuns” fica igual, para os testes).
export const doisDados = () => pick(['Lançando', 'Jogando', 'Ao lançar']) + ' dois dados comuns';

function somaDados() {
  const s = rnd(2, 12);
  const pares = paresDados((a, b) => a + b === s);
  return pFrac('p-dados', `${doisDados()}, qual a probabilidade de a soma ser ${s}?`, pares.length, 36,
    `Pares com soma ${s}: ${pares.join(', ')} → ${pares.length} casos em 6 · 6 = 36.`);
}

function dadosEvento() {
  const k = rnd(3, 10);
  const [nome, ok] = pick([
    ['saírem números iguais', (a, b) => a === b],
    [`a soma ser maior que ${k}`, (a, b) => a + b > k],
    ['o produto ser par', (a, b) => (a * b) % 2 === 0],
    ['sair pelo menos um 6', (a, b) => a === 6 || b === 6],
    ['os dois números serem pares', (a, b) => a % 2 === 0 && b % 2 === 0],
  ]);
  const pares = paresDados(ok);
  return pFrac('p-dados', `${doisDados()}, qual a probabilidade de ${nome}?`, pares.length, 36,
    `Contando na tabela de 36 casas: ${pares.length <= 12 ? pares.join(', ') + ' → ' : ''}${pares.length} casos favoráveis em 36.`);
}

function complementar() {
  if (Math.random() < 0.5) {
    const p = 5 * rnd(1, 19);
    return pFrac('p-complementar', `A probabilidade de um time vencer o próximo jogo é ${p}%. Qual a probabilidade de ele <b>não</b> vencer?`, 100 - p, 100,
      `P(não A) = 1 − P(A) = 100% − ${p}% = ${100 - p}%.`);
  }
  const k = rnd(1, 6);
  return pFrac('p-complementar', `Ao lançar um dado comum, qual a probabilidade de <b>não</b> sair o número ${k}?`, 5, 6,
    `P(sair ${k}) = ${frac(1, 6)} → P(não sair) = 1 − ${frac(1, 6)}.`);
}

function peloMenos() {
  const n = rnd(2, 6), t = 2 ** n, [lado, outro] = pick([['cara', 'coroa'], ['coroa', 'cara']]);
  return pFrac('p-complementar', `${pick([`Lançamos ${n} moedas.`, `Uma moeda é lançada ${n} vezes.`])} Qual a probabilidade de sair <b>pelo menos uma</b> ${lado}?`, t - 1, t,
    `Espaço amostral: 2<sup>${n}</sup> = ${t}. O contrário é “nenhuma ${lado}” (todas ${outro}): só 1 caso.<br>P = 1 − ${frac(1, t)}`);
}

// Dois resultados igualmente prováveis, duas vezes. Erros típicos: achar que são só 3 resultados (1/3, 2/3).
const DUAS_VEZES = [
  ['Lançando duas moedas', ['sair', 'saírem'], ['cara', 'uma', 'duas caras'], ['coroa', 'uma', 'duas coroas']],
  ['Lançando uma moeda duas vezes', ['sair', 'saírem'], ['cara', 'uma', 'duas caras'], ['coroa', 'uma', 'duas coroas']],
  ['Se um casal tiver 2 filhos (menino e menina com a mesma chance)', ['nascer', 'nascerem'], ['menino', 'um', 'dois meninos'], ['menina', 'uma', 'duas meninas']],
];
const DUAS_RESP = { misto: ['1/2', '1/3', '1/4', '2/3'], dois: ['1/4', '1/3', '1/2', '1/8'], pm: ['3/4', '2/3', '1/2', '1/4'] };

function duasMoedasMC() {
  const [ctx, [verbo, verbos], ...lados] = pick(DUAS_VEZES);
  const [[a, artA, doisA], [b, artB]] = pick([lados, [...lados].reverse()]);
  const tipo = pick(['misto', 'dois', 'pm']);
  const evento = { misto: `${verbo} ${artA} ${a} e ${artB} ${b} (em qualquer ordem)`, dois: `${verbos} ${doisA}`, pm: `${verbo} <b>pelo menos ${artA}</b> ${a}` }[tipo];
  const [answer] = DUAS_RESP[tipo];
  const porque = { misto: `servem 2 deles (${a}–${b} e ${b}–${a}) → ${frac(2, 4)}`, dois: `só 1 serve (${a}–${a}) → ${frac(1, 4)}`, pm: `só 1 não serve (${b}–${b}) → 1 − ${frac(1, 4)} = ${frac(3, 4)}` }[tipo];
  return {
    skill: 'p-dados', type: 'mc', prompt: `${ctx}, qual a probabilidade de ${evento}?`, answer, options: DUAS_RESP[tipo],
    solution: `São 4 resultados igualmente prováveis: ${a}–${a}, ${a}–${b}, ${b}–${a} e ${b}–${b}. Deles, ${porque} = <b>${answer}</b>. (Cuidado: ${a}–${b} e ${b}–${a} são resultados diferentes; quem acha que são só 3 resultados chega em 1/3 ou 2/3.)`,
  };
}

export const BASICO = [espaco, listarEspaco, dado, urna, carta];
export const INTERMEDIARIO = [somaDados, dadosEvento, complementar, peloMenos, duasMoedasMC];
