// Memória do que a aluna já viu: o sorteio prefere inéditas e só repete ao esgotar.
import assert from 'node:assert/strict';
import { impressao, criarMemoria, escolherVersao, LIMITE } from '../app-conta-comigo/js/memoria.js';
import { criarSessao } from '../app-conta-comigo/js/content/sessao.js';
import { TRILHAS } from '../app-conta-comigo/js/content/index.js';
import { escolherTreino } from '../app-conta-comigo/js/treino.js';
import { montarProva } from '../app-conta-comigo/js/chefao.js';

// Impressão digital curta e estável.
assert.equal(impressao('5! = ?'), impressao('5! = ?'));
assert.notEqual(impressao('5! = ?'), impressao('6! = ?'));
assert.ok(impressao('x'.repeat(500)).length <= 7, 'impressão curta');

// Limite: acima de LIMITE, saem as vistas há mais tempo.
const m0 = criarMemoria();
for (let i = 0; i <= LIMITE + 9; i++) m0.marcar('q' + i, i);
assert.equal(Object.keys(m0.dados).length, LIMITE);
assert.equal(m0.quando('q0'), undefined, 'a mais antiga saiu');
assert.equal(m0.quando('q' + (LIMITE + 9)), LIMITE + 9, 'a mais nova ficou');

// Sem memória, nada muda; com tudo visto, fica com a vista há mais tempo.
let c = 0;
const ciclo = (k) => () => ({ prompt: 'v' + (c++ % k) });
assert.ok(escolherVersao(ciclo(3), null, new Set()).prompt);
const m1 = criarMemoria();
m1.marcar('v0', 30); m1.marcar('v1', 10); m1.marcar('v2', 20);
c = 0;
assert.equal(escolherVersao(ciclo(3), m1, new Set()).prompt, 'v1', 'repete a vista há mais tempo');
assert.equal(escolherVersao(ciclo(3), m1, new Set(['v1'])).prompt, 'v2', 'sem repetir dentro da rodada');

// Trilha de mentira: 2 tipos com 6 versões cada (12 no total), 4 questões por rodada.
// Com memória, 3 rodadas seguidas não repetem nada; a 4ª repete as mais antigas.
const contadores = [0, 0];
const tipo = (t) => () => ({ prompt: `tipo${t}-v${contadores[t]++ % 6}`, skill: 't' + t });
const sessao = criarSessao({ basico: [tipo(0), tipo(1)] }, 'teste');
const mem = criarMemoria();
const vistas = new Set();
for (let r = 0; r < 3; r++) {
  const qs = sessao('basico', 4, mem);
  assert.equal(qs.length, 4);
  for (const q of qs) {
    assert.ok(!vistas.has(q.prompt), `rodada ${r + 1}: repetiu ${q.prompt} com inéditas sobrando`);
    vistas.add(q.prompt);
    mem.marcar(q.prompt, r);
  }
}
assert.equal(vistas.size, 12, 'viu todas as versões');
const quarta = sessao('basico', 4, mem);
assert.ok(quarta.every((q) => mem.quando(q.prompt) === 0), '4ª rodada repete as da 1ª (vistas há mais tempo)');

// Conteúdo de verdade: com memória, a aluna vê bem menos repetidas em 6 rodadas.
function repetidas(comMemoria) {
  let rep = 0;
  for (const t of TRILHAS.filter((x) => x.ativa)) {
    for (const nivel of ['basico', 'intermediario', 'dificil']) {
      const m = criarMemoria();
      for (let r = 0; r < 6; r++) {
        for (const q of t.sessao(nivel, 10, comMemoria ? m : null)) {
          if (m.quando(q.prompt) != null) rep++;
          m.marcar(q.prompt, r);
        }
      }
    }
  }
  return rep;
}
const sem = repetidas(false);
const com = repetidas(true);
assert.ok(com * 2 < sem, `memória reduz as repetidas (sem: ${sem}, com: ${com})`);

// Treino e Chefão também aceitam a memória e preferem inéditas.
const S = { errors: [], skills: {}, vistos: {}, lessons: {}, tl: {}, best: {} };
const mt = criarMemoria();
const t1 = escolherTreino(S, TRILHAS, ['basico', 'intermediario', 'dificil'], 15, Math.random, mt);
assert.equal(t1.length, 15);
t1.forEach((q) => mt.marcar(q.prompt, 1));
const t2 = escolherTreino(S, TRILHAS, ['basico', 'intermediario', 'dificil'], 15, Math.random, mt);
assert.ok(t2.filter((q) => mt.quando(q.prompt) != null).length <= 3, 'treino seguinte quase sem repetidas');

const mc = criarMemoria();
const p1 = montarProva(TRILHAS, mc);
p1.forEach((q) => mc.marcar(q.prompt, 1));
const p2 = montarProva(TRILHAS, mc);
assert.equal(p2.length, p1.length);
assert.ok(p2.filter((q) => mc.quando(q.prompt) != null).length <= 2, 'Chefão seguinte quase sem repetidas');

console.log(`OK memória (repetidas em 6 rodadas: sem ${sem}, com ${com})`);
