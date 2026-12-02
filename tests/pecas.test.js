// Peças interativas das lições (js/pecas/logica.js): contas conferidas por caminhos independentes.
import assert from 'node:assert/strict';
import { passosFatorial, caminhos, contaArvore, casasDoEvento, simplificar, conferirDados } from '../app-conta-comigo/js/pecas/logica.js';

// n!: multiplicação um a um e a conta por extenso.
let p = 1;
for (let n = 0; n <= 10; n++) {
  if (n > 0) p *= n;
  assert.equal(passosFatorial(n).valor, p, `${n}!`);
}
assert.equal(passosFatorial(5).conta, '5 · 4 · 3 · 2 · 1');
assert.equal(passosFatorial(10).texto, '3.628.800');

// Árvore: 3 · 2 · 2 = 12 caminhos, todos diferentes.
const etapas = [{ itens: ['a', 'b', 'c'] }, { itens: ['x', 'y'] }, { itens: ['1', '2'] }];
const cs = caminhos(etapas);
assert.equal(cs.length, 12);
assert.equal(new Set(cs.map((c) => c.join())).size, 12);
assert.deepEqual(contaArvore(etapas, 2), { conta: '3 · 2 = 6', total: 6 });
assert.deepEqual(contaArvore(etapas, 1), { conta: '3', total: 3 });

// Dois dados: contagem à mão de eventos conhecidos.
assert.equal(casasDoEvento(() => true).length, 36);
assert.deepEqual(casasDoEvento((a, b) => a + b === 7), ['1,6', '2,5', '3,4', '4,3', '5,2', '6,1']);
assert.equal(casasDoEvento((a, b) => a === b).length, 6);
assert.equal(casasDoEvento((a, b) => a + b === 4).length, 3);
assert.deepEqual(simplificar(6, 36), [1, 6]);
assert.deepEqual(simplificar(0, 36), [0, 1]);

// Conferência das casas marcadas.
const soma4 = (a, b) => a + b === 4;
assert.equal(conferirDados(new Set(['1,3', '2,2', '3,1']), soma4).ok, true);
const r = conferirDados(new Set(['1,3', '6,6']), soma4);
assert.deepEqual([r.ok, r.sobra, r.falta.length], [false, ['6,6'], 2]);

console.log('OK pecas: n! crescendo, árvore de possibilidades e tabela de dois dados.');
