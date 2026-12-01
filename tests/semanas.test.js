// App do professor (painel-professor/js/semanas.js): acerto por semana juntando vários relatórios.
import assert from 'node:assert/strict';
import { juntarDias, porSemana, tendencia, secaoSemanas } from '../painel-professor/js/semanas.js';

// 1) Juntar: o relatório mais novo vale para o mesmo dia; dias de relatórios antigos continuam.
const r1 = { t: 1, d: { '2026-10-05': [10, 5, 20], '2026-11-20': [4, 1, 5] } };
const r2 = { t: 2, d: { '2026-11-20': [8, 6, 9], '2026-11-30': [10, 9, 12] } };
assert.deepEqual(juntarDias([r2, r1]), { '2026-10-05': [10, 5, 20], '2026-11-20': [8, 6, 9], '2026-11-30': [10, 9, 12] });

// 2) Semanas de segunda a domingo; 01/12/2026 é terça, então a semana atual começa em 30/11.
const ate = new Date(2026, 11, 1, 15).getTime();
const s = porSemana(juntarDias([r1, r2]), ate);
assert.equal(s.length, 8);
assert.equal(s.at(-1).inicio, '2026-11-30');
assert.equal(s[0].inicio, '2026-10-12');
assert.deepEqual([s.at(-1).a, s.at(-1).c, s.at(-1).m], [10, 9, 12]);
assert.equal(s.at(-3).inicio, '2026-11-16');
assert.equal(s.at(-3).a, 8, 'sexta, 20/11, cai na semana de 16/11');
assert.equal(s.at(-2).a, 0, 'semana de 23/11 sem atividade');
assert.equal(s.reduce((a, x) => a + x.a, 0), 18, '05/10 fica fora das 8 semanas');
// domingo fecha a semana dele (não a seguinte)
assert.equal(porSemana({ '2026-11-29': [3, 3, 1] }, ate).at(-2).a, 3);

// 3) Tendência: só com as duas últimas semanas preenchidas.
const sem = (c1, c2) => [{ a: 10, c: c1 }, { a: 10, c: c2 }];
assert.equal(tendencia(s), '');
assert.match(tendencia(sem(5, 8)), /Subiu 30 pontos/);
assert.match(tendencia(sem(8, 5)), /Caiu 30 pontos/);
assert.match(tendencia(sem(7, 7)), /estável/);

// 4) HTML: 8 colunas, rótulo "esta" na semana atual; mensagem quando não há nada.
const html = secaoSemanas([r1, { ...r2, t: ate }]);
assert.equal((html.match(/class="semana"/g) || []).length, 8);
assert.match(html, /<small>esta<\/small>/);
assert.match(html, /90%/);
assert.match(secaoSemanas([{ t: ate, d: {} }]), /Ainda sem questões/);
console.log('semanas: OK');
