// Trilha Combinações: formato, lições, sessões, situações do jogo e conferência por força bruta.
import assert from 'node:assert/strict';
import { GERADORES, LICOES, SITUACOES, sessao } from '../app-conta-comigo/js/content/combinacoes.js';
import { memoriaParesComb } from '../app-conta-comigo/js/content/combinacoes/jogos.js';
import { paresDoModo, MODOS_MEMORIA, PARES } from '../app-conta-comigo/js/games/memoria-pares.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, grupos, plain, conferePorGerador } from './ajudantes/questoes.js';
import { NOVAS_BASICO } from '../app-conta-comigo/js/content/combinacoes/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from '../app-conta-comigo/js/content/combinacoes/novas-intermediario.js';
import { NOVAS_DIFICIL } from '../app-conta-comigo/js/content/combinacoes/novas-dificil.js';
import { fact, fmt } from '../app-conta-comigo/js/util.js';
import { contarVersoes, META } from '../ferramentas/variedade.js';

const total = verificaGeradores(GERADORES);
verificaLicoes(LICOES);
verificaSessoes(sessao);

let conferidas = 0;
const confere = (a, b, t) => { assert.equal(a, b, t); conferidas++; };
for (let i = 0; i < 300; i++) {
  for (const q of [...sessao('basico', 10), ...sessao('intermediario', 11), ...sessao('dificil', 11)]) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/^Calcule C\((\d+), (\d+)\)$/))) confere(q.answer, grupos(+m[1], +m[2]), t);
    if ((m = t.match(/reunião com (\d+) pessoas/))) confere(q.answer, grupos(+m[1], 2), t);
    if ((m = t.match(/diagonais tem .*?(\d+) lados/))) confere(q.answer, (+m[1] * (+m[1] - 3)) / 2, t);
    if ((m = t.match(/marcados (\d+) pontos em um plano. Exatamente (\d+)/))) confere(q.answer, grupos(+m[1], 3) - grupos(+m[2], 3), t);
    if ((m = t.match(/Há (\d+) rapazes e (\d+) moças. Quantas comissões de (\d+)/))) confere(q.answer, grupos(+m[1] + +m[2], +m[3]) - grupos(+m[1], +m[3]), t);
    if ((m = t.match(/Se C\(n, 2\) = (\d+)/))) confere(grupos(q.answer, 2), +m[1], t);
    if ((m = t.match(/corrida tem (\d+) atletas/))) confere(q.answer, +m[1] * (m[1] - 1) * (m[1] - 2), t);
  }
}
assert.ok(conferidas > 500, `poucas conferências independentes (${conferidas}): algum enunciado mudou?`);

// Conferência independente dos geradores novos (força bruta ou outra fórmula)
const nums = (t) => (t.match(/\d+/g) || []).map(Number);
const bits = (x) => { let b = 0; for (; x; x &= x - 1) b++; return b; };
const escolhas = (n, k, ok) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (bits(m) === k && ok(m)) c++; return c; };
function rotas(a, b, volta) {
  let c = 0;
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
    if (!volta) { c++; continue; }
    for (let j2 = 0; j2 < b; j2++) for (let i2 = 0; i2 < a; i2++) if (j2 !== j && i2 !== i) c++;
  }
  return c;
}
const confsC = {
  caminhos: (q, t) => q.answer === rotas(nums(t)[0], nums(t)[1], t.includes('ida e volta')),
  senhaRepete: (q, t) => {
    if (t.includes('verdadeiro ou falso')) return q.answer === 2 ** nums(t)[0];
    return q.answer === (t.includes('letras') ? 26 : t.includes('vogais') ? 5 : 10) ** nums(t)[0];
  },
  cMC: (q, t) => q.answer === fmt(grupos(nums(t)[0], nums(t)[1])),
  arranjoCalc: (q, t) => { const [n, p] = nums(t); return q.answer === fact(n) / fact(n - p); },
  complementarMC: (q, t) => {
    const [n, p] = nums(t), val = (o) => { const [a, b] = nums(o); return b > a ? 0 : grupos(a, b); };
    return q.options.filter((o) => val(o) === grupos(n, p)).join() === q.answer;
  },
  numerosDistintos: (q, t) => { const k = +t.match(/de (\d) algarismos/)[1], m = +t.match(/(\d), quantos/)[1]; return q.answer === fact(m) / fact(m - k); },
  stifel: (q, t) => q.answer === grupos(nums(t)[0] + 1, nums(t)[3]),
  retasPontos: (q, t) => q.answer === grupos(nums(t)[0], t.includes('triângulos') ? 3 : 2),
  campeonato: (q, t) => { const n = nums(t)[0]; return q.answer === (t.includes('duas vezes') ? n * n - n : grupos(n, 2)); },
  podioMC: (q, t) => { const n = nums(t)[0]; return q.answer === fmt(n * (n - 1) * (n - 2)); },
  comissaoPresidente: (q, t) => { const [n, p] = nums(t); return q.answer === n * grupos(n - 1, p - 1); },
  naoJuntas: (q, t) => { const [p, n] = nums(t); return q.answer === escolhas(n, p, (m) => (m & 3) !== 3); },
  maximoUma: (q, t) => { const [h, m, k] = nums(t); return q.answer === escolhas(h + m, k, (x) => bits(x >> h) <= 1); },
  eqA2: (q, t) => q.answer * (q.answer - 1) === nums(t)[1],
  ladosDiagonais: (q, t) => {
    const n = q.answer; let d = 0;
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) d++;
    return d === nums(t)[0];
  },
};
conferidas += conferePorGerador([...NOVAS_BASICO, ...NOVAS_INTERMEDIARIO, ...NOVAS_DIFICIL], confsC);

// Senhas (básico): outra fórmula (n! / (n − k)! em BigInt) ou potência, conforme pode repetir.
const fatB = (n) => (n <= 1 ? 1n : BigInt(n) * fatB(n - 1));
const contaSenhas = (n, k, rep) => (rep ? n ** k : Number(fatB(n) / fatB(n - k)));
const senha = GERADORES.basico.find((g) => g.name === 'senha');
conferidas += conferePorGerador([senha], {
  senha: (q, t) => {
    const n = t.includes('letras') ? 26 : t.includes('vogais') ? 5 : 10;
    return q.answer === contaSenhas(n, nums(t).find((x) => x >= 2 && x <= 5), t.includes('podendo repetir'));
  },
}, 60);

// Banco sem repetição (PLANO.md, Etapa 2): todo tipo de Combinações gera pelo menos META versões diferentes.
for (const [nivel, gens] of Object.entries(GERADORES)) {
  for (const g of gens) {
    const v = contarVersoes(g);
    assert.ok(v >= META, `${nivel}/${g.name}: só ${v} versões (meta ${META}+; ver npm run variedade)`);
  }
}

// Situações do jogo "Importa a ordem?"
assert.ok(SITUACOES.filter((x) => x.a).length >= 10 && SITUACOES.filter((x) => !x.a).length >= 10, 'situações desequilibradas');
assert.equal(new Set(SITUACOES.map((x) => x.s)).size, SITUACOES.length, 'situações repetidas');
assert.ok(SITUACOES.every((x) => x.why), 'situação sem explicação');

// Jogo da Memória: C(n, p) conferida por força bruta (contar subconjuntos) e valores sem repetir em todos os modos.
const subconjuntos = (n, p) => { let c = 0; for (let m = 0; m < 1 << n; m++) { let b = 0; for (let x = m; x; x >>= 1) b += x & 1; if (b === p) c++; } return c; };
for (let i = 0; i < 300; i++) {
  for (const { expr, val } of memoriaParesComb(6)) {
    const [, n, p] = expr.match(/^C\((\d+), (\d+)\)$/);
    confere(val, subconjuntos(+n, +p), expr);
  }
  for (const modo of Object.keys(MODOS_MEMORIA)) {
    const pares = paresDoModo(modo);
    assert.equal(pares.length, PARES, modo);
    assert.equal(new Set(pares.map((x) => x.val)).size, PARES, `memória ${modo} com valores repetidos`);
    if (modo === 'misto') assert.equal(pares.filter((x) => x.expr.startsWith('C(')).length, PARES / 2, 'misto sem metade de combinações');
  }
}

console.log(`OK combinações: ${total} questões e ${conferidas} conferências independentes.`);
