// Verificação automática do conteúdo: roda com `npm test`.
import { GERADORES, LICOES, sessao, relampagoQ, memoriaPares } from '../js/content/fatorial.js';
import * as CB from '../js/content/combinacoes.js';
import { fact, plain } from '../js/util.js';
import assert from 'node:assert/strict';

const verificaMC = (q, onde) => {
  const n = q.options.length === 2 ? 2 : 4; // "a ordem importa?" tem 2 alternativas
  assert.equal(q.options.length, n, `${onde}: precisa de 4 alternativas`);
  assert.equal(new Set(q.options).size, n, `${onde}: alternativas repetidas ${q.options}`);
  assert.ok(q.options.includes(String(q.answer)), `${onde}: resposta fora das alternativas`);
};

let total = 0;
for (const [nivel, gens] of [...Object.entries(GERADORES), ...Object.entries(CB.GERADORES)]) {
  for (const g of gens) {
    for (let i = 0; i < 300; i++) {
      const q = g();
      const onde = `${nivel}/${g.name}: ${plain(q.prompt)}`;
      assert.ok(q.skill && q.prompt && q.solution, `${onde}: campos faltando`);
      if (q.type === 'mc') verificaMC(q, onde);
      else if (q.type === 'num') assert.ok(Number.isInteger(q.answer) && q.answer >= 0, `${onde}: resposta ${q.answer}`);
      else if (q.type === 'steps') {
        for (const s of q.steps) {
          if (s.type === 'mc') verificaMC(s, onde);
          else assert.ok(Number.isInteger(s.answer));
        }
      } else assert.fail(`${onde}: tipo desconhecido`);
      total++;
    }
  }
}

// Conferências independentes de alguns geradores
for (let i = 0; i < 200; i++) {
  for (const q of sessao('dificil', 7)) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/\(n!\)\/\(\(n − 2\)!\) = (\d+)/))) assert.equal(q.answer * (q.answer - 1), Number(m[1]));
    if ((m = t.match(/\(n \+ 2\)! = (\d+) · n!/))) assert.equal((q.answer + 2) * (q.answer + 1), Number(m[1]));
    if ((m = t.match(/\(\(n \+ 1\)!\)\/\(\(n − 1\)!\) = (\d+)/))) assert.equal((q.answer + 1) * q.answer, Number(m[1]));
    if ((m = t.match(/^\((\d+)!\)\/\((\d+)! · 2!\)$/)))
      assert.equal(q.answer, fact(+m[1]) / (fact(+m[2]) * 2));
  }
}

for (const l of [...LICOES, ...CB.LICOES]) verificaMC(l.check, `lição ${l.id}`);

// Conferências independentes da trilha de combinações (por força bruta)
const memo = new Map();
function grupos(n, p) { // conta subconjuntos de tamanho p enumerando todos
  const k = n + ',' + p;
  if (memo.has(k)) return memo.get(k);
  if (n > 16) { // grande demais para enumerar: usa o triângulo de Pascal
    const v = p === 0 || p === n ? 1 : grupos(n - 1, p - 1) + grupos(n - 1, p);
    memo.set(k, v);
    return v;
  }
  let c = 0;
  for (let m = 0; m < 1 << n; m++) { let b = 0; for (let x = m; x; x &= x - 1) b++; if (b === p) c++; }
  memo.set(k, c);
  return c;
}
for (let i = 0; i < 300; i++) {
  for (const q of [...CB.sessao('basico', 5), ...CB.sessao('intermediario', 6), ...CB.sessao('dificil', 6)]) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/^Calcule C\((\d+), (\d+)\)$/))) assert.equal(q.answer, grupos(+m[1], +m[2]), t);
    if ((m = t.match(/reunião com (\d+) pessoas/))) assert.equal(q.answer, grupos(+m[1], 2), t);
    if ((m = t.match(/diagonais tem .*?(\d+) lados/))) assert.equal(q.answer, (+m[1] * (+m[1] - 3)) / 2, t);
    if ((m = t.match(/^(\d+) pontos em um plano. Exatamente (\d+)/)) || (m = t.match(/marcados (\d+) pontos em um plano. Exatamente (\d+)/)))
      assert.equal(q.answer, grupos(+m[1], 3) - grupos(+m[2], 3), t);
    if ((m = t.match(/Há (\d+) rapazes e (\d+) moças. Quantas comissões de (\d+)/)))
      assert.equal(q.answer, grupos(+m[1] + +m[2], +m[3]) - grupos(+m[1], +m[3]), t);
    if ((m = t.match(/Se C\(n, 2\) = (\d+)/))) assert.equal(grupos(q.answer, 2), +m[1], t);
    if ((m = t.match(/corrida tem (\d+) atletas/))) assert.equal(q.answer, +m[1] * (m[1] - 1) * (m[1] - 2), t);
  }
}
const sit = CB.SITUACOES;
assert.ok(sit.filter((x) => x.a).length >= 10 && sit.filter((x) => !x.a).length >= 10, 'situações equilibradas');
assert.equal(new Set(sit.map((x) => x.s)).size, sit.length, 'situações repetidas');

for (const n of ['basico', 'intermediario', 'dificil']) for (const ss of [sessao, CB.sessao]) {
  const s = ss(n, 10);
  assert.equal(s.length, 10);
  assert.equal(new Set(s.map((q) => q.prompt)).size, 10, `${n}: sessão com repetidas`);
}

for (let i = 0; i < 500; i++) {
  const r = relampagoQ();
  assert.ok(Number.isInteger(r.a) && r.a > 0);
  const p = memoriaPares(6);
  assert.equal(p.length, 6);
  assert.equal(new Set(p.map((x) => x.val)).size, 6);
}

console.log(`OK: ${total} questões geradas e verificadas.`);
