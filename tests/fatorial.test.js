// Trilha Fatorial: formato das questões, lições, sessões, jogos e conferência das respostas.
import assert from 'node:assert/strict';
import { GERADORES, LICOES, sessao, relampagoQ, memoriaPares } from '../js/content/fatorial.js';
import { fact } from '../js/util.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, plain } from './ajudantes/questoes.js';

const total = verificaGeradores(GERADORES);
verificaLicoes(LICOES);
verificaSessoes(sessao);

// Conferência independente das equações e frações do nível difícil
let conferidas = 0;
const confere = (a, b, t) => { assert.equal(a, b, t); conferidas++; };
for (let i = 0; i < 200; i++) {
  for (const q of sessao('dificil', 7)) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/n!\/\(\(n − 2\)!\) = (\d+)/))) confere(q.answer * (q.answer - 1), +m[1], t);
    if ((m = t.match(/\(n \+ 2\)! = (\d+) · n!/))) confere((q.answer + 2) * (q.answer + 1), +m[1], t);
    if ((m = t.match(/\(\(n \+ 1\)!\)\/\(\(n − 1\)!\) = (\d+)/))) confere((q.answer + 1) * q.answer, +m[1], t);
    if ((m = t.match(/^Calcule (\d+)!\/\((\d+)! · 2!\)$/))) confere(q.answer, fact(+m[1]) / (fact(+m[2]) * 2), t);
  }
}
assert.ok(conferidas > 400, `poucas conferências independentes (${conferidas}): algum enunciado mudou?`);

// Jogos
for (let i = 0; i < 500; i++) {
  const r = relampagoQ();
  assert.ok(Number.isInteger(r.a) && r.a > 0);
  const p = memoriaPares(6);
  assert.equal(p.length, 6);
  assert.equal(new Set(p.map((x) => x.val)).size, 6, 'memória com valores repetidos');
}

console.log(`OK fatorial: ${total} questões e ${conferidas} conferências independentes.`);
