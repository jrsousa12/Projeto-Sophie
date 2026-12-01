// Trilha Combinações: formato, lições, sessões, situações do jogo e conferência por força bruta.
import assert from 'node:assert/strict';
import { GERADORES, LICOES, SITUACOES, sessao } from '../js/content/combinacoes.js';
import { memoriaParesComb } from '../js/content/combinacoes/jogos.js';
import { paresDoModo, MODOS_MEMORIA } from '../js/games/memoria-pares.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, grupos, plain } from './ajudantes/questoes.js';

const total = verificaGeradores(GERADORES);
verificaLicoes(LICOES);
verificaSessoes(sessao);

let conferidas = 0;
const confere = (a, b, t) => { assert.equal(a, b, t); conferidas++; };
for (let i = 0; i < 300; i++) {
  for (const q of [...sessao('basico', 5), ...sessao('intermediario', 6), ...sessao('dificil', 6)]) {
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
    assert.equal(pares.length, 6, modo);
    assert.equal(new Set(pares.map((x) => x.val)).size, 6, `memória ${modo} com valores repetidos`);
    if (modo === 'misto') assert.equal(pares.filter((x) => x.expr.startsWith('C(')).length, 3, 'misto sem 3 combinações');
  }
}

console.log(`OK combinações: ${total} questões e ${conferidas} conferências independentes.`);
