// Jogos de Probabilidade: Monte o Espaço Amostral e Simulador de Sorte (cálculos, sem navegador).
import assert from 'node:assert/strict';
import { EXPERIMENTOS, espaco, adicionar, conferir, escrever } from '../app-conta-comigo/js/games/espaco-dados.js';
import { SIMULACOES, simular, comparar } from '../app-conta-comigo/js/games/sorte-calc.js';

// Espaço amostral: tamanho conferido à mão, sem usar o código do jogo.
const esperado = { dado: 6, moedas2: 4, moedas3: 8, filhos: 4, moedadado: 12, roleta: 9, chapa: 6, sorvete: 6, urna: 3 };
assert.deepEqual(Object.fromEntries(EXPERIMENTOS.map((e) => [e.id, espaco(e).length])), esperado);
const ids = new Set(EXPERIMENTOS.map((e) => e.id));
assert.equal(ids.size, EXPERIMENTOS.length, 'ids repetidos');
assert.ok(EXPERIMENTOS.length >= 5, 'precisa de pelo menos 5 experimentos (5 rodadas)');

// Montar a lista: repetido, impossível e completo.
const exp = (id) => EXPERIMENTOS.find((e) => e.id === id);
const sorvete = exp('sorvete'), lista = [];
assert.equal(adicionar(sorvete, lista, ['Uva', 'Coco']), 'ok');
assert.equal(adicionar(sorvete, lista, ['Coco', 'Uva']), 'repetido', 'sem ordem: trocar a ordem é o mesmo');
assert.equal(adicionar(sorvete, lista, ['Uva', 'Uva']), 'invalido', 'sem repetição de sabor');
assert.equal(escrever(sorvete, ['Uva', 'Coco']), '{Uva, Coco}');
assert.deepEqual(conferir(sorvete, lista), { total: 6, faltam: 5 });
const moedas = exp('moedas2'), l2 = [];
assert.equal(adicionar(moedas, l2, ['Cara', 'Coroa']), 'ok');
assert.equal(adicionar(moedas, l2, ['Coroa', 'Cara']), 'ok', 'com ordem: é outro resultado');
assert.equal(escrever(moedas, ['Cara', 'Coroa']), '(Cara, Coroa)');
for (const r of espaco(moedas)) adicionar(moedas, l2, r);
assert.equal(conferir(moedas, l2).faltam, 0);
assert.equal(adicionar(exp('chapa'), [], ['Ana', 'Ana']), 'invalido');

// Simulador: probabilidades teóricas somam 1 e a soma de 2 dados bate com a força bruta.
for (const [id, s] of Object.entries(SIMULACOES)) {
  assert.equal(s.rotulos.length, s.teorica.length, id);
  assert.ok(Math.abs(s.teorica.reduce((a, b) => a + b, 0) - 1) < 1e-12, id);
}
const somas = Array(11).fill(0);
for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) somas[a + b - 2]++;
somas.forEach((c, i) => assert.ok(Math.abs(SIMULACOES.soma.teorica[i] - c / 36) < 1e-12, `soma ${i + 2}`));

// Sorteio com semente fixa: o total bate e, com muitos lançamentos, a frequência se aproxima da teoria.
let semente = 7;
const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
for (const [id, s] of Object.entries(SIMULACOES)) {
  const cont = simular(s, 60000, rnd);
  assert.equal(cont.reduce((a, b) => a + b, 0), 60000, id);
  const { freq, dif } = comparar(s, cont);
  assert.ok(dif < 0.01, `${id}: diferença ${dif}`);
  assert.ok(Math.abs(freq.reduce((a, b) => a + b, 0) - 1) < 1e-9, id);
}
assert.equal(comparar(SIMULACOES.moeda, [3, 7]).dif.toFixed(2), '0.20');

console.log(`OK jogos de probabilidade: ${EXPERIMENTOS.length} experimentos e ${Object.keys(SIMULACOES).length} simulações.`);
