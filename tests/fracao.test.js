// Respostas em fração (js/fracao.js): equivalentes, decimal e porcentagem arredondados, dica de simplificar.
import assert from 'node:assert/strict';
import { corrigirFracao, fracTexto, textoFracao } from '../app-conta-comigo/js/fracao.js';

const aceita = { '1/2': ['1/2', '2/4', '0,5', '0.5', '50%', '50,0%', ' 1 / 2 '], '1/3': ['1/3', '0,33', '0,333', '33,3%', '33,33%'], '3/8': ['0,375', '0,38', '37,5%'], '1/221': ['0,0045', '0,45%', '2/442'], '1/50.063.860': ['1/50063860', '1/50.063.860'], '1': ['1', '100%', '6/6'], '0': ['0', '0%'] };
const recusa = { '1/2': ['1/3', '2', '5%', 'meio', '1//2', '1/0', ''], '1/3': ['0,3', '33%', '3/1'], '1/221': ['0,00', '0%', '0,01'], '1': ['0,9'] };
let n = 0;
for (const [certa, lista] of Object.entries(aceita)) for (const x of lista) { assert.ok(corrigirFracao(certa, x).ok, `${certa} devia aceitar "${x}"`); n++; }
for (const [certa, lista] of Object.entries(recusa)) for (const x of lista) { assert.ok(!corrigirFracao(certa, x).ok, `${certa} devia recusar "${x}"`); n++; }

assert.match(corrigirFracao('1/2', '2/4').dica, /simplificar/);
assert.equal(corrigirFracao('1/2', '1/2').dica, '');
assert.equal(fracTexto(6, 36), '1/6');
assert.equal(fracTexto(1, 50063860), '1/50.063.860');
assert.equal(fracTexto(4, 4), '1');
assert.equal(textoFracao('1/4'), '1/4 (ou 0,25 ou 25%)');
assert.equal(textoFracao('1/3'), '1/3');

console.log(`OK fração: ${n} respostas conferidas.`);
