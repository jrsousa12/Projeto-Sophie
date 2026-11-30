// Verificação automática do conteúdo: roda com `npm test`.
import { GERADORES, LICOES, sessao, relampagoQ, memoriaPares } from '../js/content/fatorial.js';
import { fact, plain } from '../js/util.js';
import assert from 'node:assert/strict';

const verificaMC = (q, onde) => {
  assert.equal(q.options.length, 4, `${onde}: precisa de 4 alternativas`);
  assert.equal(new Set(q.options).size, 4, `${onde}: alternativas repetidas ${q.options}`);
  assert.ok(q.options.includes(String(q.answer)), `${onde}: resposta fora das alternativas`);
};

let total = 0;
for (const [nivel, gens] of Object.entries(GERADORES)) {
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

for (const l of LICOES) verificaMC(l.check, `lição ${l.id}`);

for (const n of ['basico', 'intermediario', 'dificil']) {
  const s = sessao(n, 10);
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
