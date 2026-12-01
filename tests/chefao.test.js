// Modo Chefão: sorteio da prova, correção no fim, nota por trilha e relógio (sem navegador).
import assert from 'node:assert/strict';
import { TEMPO, POR_NIVEL, montarProva, corrigirProva, restante, relogio } from '../app-conta-comigo/js/chefao.js';
import { respostaTexto } from '../app-conta-comigo/js/quiz.js';
import { TRILHAS } from '../app-conta-comigo/js/content/index.js';

const ativas = TRILHAS.filter((t) => t.ativa);
const porTrilha = Object.values(POR_NIVEL).reduce((a, b) => a + b, 0);
assert.equal(porTrilha, 5, '5 questões por trilha');
assert.equal(TEMPO, 25 * 60, '25 minutos');

for (let k = 0; k < 40; k++) {
  const qs = montarProva(TRILHAS);
  assert.equal(qs.length, porTrilha * ativas.length, 'prova com 15 questões');
  assert.equal(new Set(qs.map((q) => q.prompt)).size, qs.length, 'sem enunciado repetido');
  assert.ok(!qs.some((q) => q.type === 'steps'), 'sem questão passo a passo');
  for (const t of ativas) {
    for (const [nivel, n] of Object.entries(POR_NIVEL)) {
      assert.equal(qs.filter((q) => q.trilha === t.id && q.level === nivel).length, n, `${t.id}/${nivel}: ${n} questão(ões)`);
    }
  }
  for (const q of qs.filter((x) => x.options)) {
    assert.ok(q.options.map(String).includes(String(q.answer)), 'alternativa certa continua entre as opções');
  }

  // Tudo certo (escrito como o app mostra a resposta), tudo em branco e no limite de 75%.
  const certas = qs.map((q) => (q.type === 'num' ? respostaTexto(q) : String(q.answer)));
  const r = corrigirProva(qs, certas);
  assert.equal(r.acertos, qs.length, 'respostas certas são aceitas: ' + r.itens.filter((x) => !x.ok).map((x) => x.q.prompt).join(' | '));
  assert.ok(r.venceu);
  for (const t of ativas) assert.deepEqual(r.porTrilha[t.id], [5, 5], `nota de ${t.id}`);

  const branco = corrigirProva(qs, qs.map(() => '  '));
  assert.equal(branco.acertos, 0, 'em branco não conta');
  assert.ok(branco.itens.every((x) => x.dada === ''), 'em branco vira texto vazio');

  const onze = certas.map((c, i) => (i < 11 ? c : ''));
  assert.equal(corrigirProva(qs, onze).venceu, false, '11 de 15 não derrota o Chefão');
  const doze = certas.map((c, i) => (i < 12 ? c : ''));
  assert.equal(corrigirProva(qs, doze).venceu, true, '12 de 15 derrota o Chefão');
}

// Relógio: conta a partir do início e para no zero.
const ini = Date.now();
assert.equal(restante(ini, ini), TEMPO);
assert.equal(restante(ini, ini + 61_500), TEMPO - 61);
assert.equal(restante(ini, ini + 999_999_999), 0, 'tempo esgotado fica em zero');
assert.equal(relogio(1500), '25:00');
assert.equal(relogio(65), '01:05');

console.log('OK chefao: prova de 15 questões (5 por trilha, 1/2/2 por nível), correção no fim, 75% para vencer e relógio.');
