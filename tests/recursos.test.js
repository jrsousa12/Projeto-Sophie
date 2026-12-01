// Recursos do app fora das trilhas: cópia de segurança e escolha do treino inteligente.
import assert from 'node:assert/strict';
import { gerarCodigo, lerCodigo } from '../app-conta-comigo/js/backup.js';
import { escolherTreino, niveisLiberados, trilhasDoTreino, prioridade } from '../app-conta-comigo/js/treino.js';
import { TRILHAS, NIVEIS } from '../app-conta-comigo/js/content/index.js';

const N = Object.keys(NIVEIS);
const vazio = () => ({ name: 'Sophie', xp: 0, best: {}, tl: {}, lessons: {}, skills: {}, vistos: {}, errors: [] });

// 1) Cópia de segurança: ida e volta, compactada e sem compactar.
const estado = { ...vazio(), xp: 1234, medals: { faxina: '2026-11-30' }, errors: [{ q: { prompt: 'Quanto é 3!? <b>é</b> ção', skill: 'f-calculo' }, dada: '9', at: 1, hits: 0 }] };
const cod = await gerarCodigo(estado);
assert.match(cod, /^CC2-[A-Za-z0-9_-]+$/, 'código compactado começa com CC2-');
assert.deepEqual((await lerCodigo(cod)).estado, estado, 'CC2 volta igual');
assert.deepEqual((await lerCodigo(' ' + cod.slice(0, 20) + '\n' + cod.slice(20) + ' ')).estado, estado, 'espaços e quebras de linha são ignorados');
const guardado = globalThis.CompressionStream;
globalThis.CompressionStream = undefined;
const cod1 = await gerarCodigo(estado);
globalThis.CompressionStream = guardado;
assert.match(cod1, /^CC1-/, 'sem compactação começa com CC1-');
assert.deepEqual((await lerCodigo(cod1)).estado, estado, 'CC1 volta igual');
for (const ruim of ['', 'oi', 'CC2-abc', cod.slice(0, cod.length - 30), 'CC1-' + Buffer.from('{"s":{"x":1}}').toString('base64url')]) {
  await assert.rejects(lerCodigo(ruim), (e) => e.message.length > 10, `código inválido recusado: ${ruim.slice(0, 15)}`);
}

// 2) Treino: níveis liberados e trilhas escolhidas.
assert.deepEqual(niveisLiberados(vazio(), 'fatorial', N), ['basico']);
assert.deepEqual(niveisLiberados({ ...vazio(), best: { fatorial: { basico: 5 } } }, 'fatorial', N), ['basico', 'intermediario']);
assert.deepEqual(niveisLiberados({ ...vazio(), best: { fatorial: { basico: 8, intermediario: 6 } } }, 'fatorial', N), N);
assert.deepEqual(trilhasDoTreino(vazio(), TRILHAS).map((t) => t.id), ['fatorial'], 'sem histórico: só a primeira trilha');
const comecou = { ...vazio(), lessons: { probabilidade: { p1: true } }, tl: { combinacoes: { basico: [3, 5] } } };
assert.deepEqual(trilhasDoTreino(comecou, TRILHAS).map((t) => t.id).sort(), ['combinacoes', 'probabilidade']);

// 3) Prioridade: habilidade com mais erro e vista há mais tempo vem antes.
const agora = Date.now();
const p = { ...vazio(), skills: { a: [1, 10], b: [10, 10] }, vistos: { a: agora, b: agora } };
assert.ok(prioridade(p, 'a', agora, 0) > prioridade(p, 'b', agora, 0), 'mais erros = mais prioridade');
const v = { ...vazio(), skills: { a: [5, 10], b: [5, 10] }, vistos: { a: agora - 10 * 864e5, b: agora } };
assert.ok(prioridade(v, 'a', agora, 0) > prioridade(v, 'b', agora, 0), 'visto há mais tempo = mais prioridade');

// 4) Escolha: 15 questões, até 4 do caderno (meia XP), sem repetir enunciado.
for (let k = 0; k < 30; k++) {
  const s = { ...vazio(), lessons: { fatorial: { f1: true }, combinacoes: { c1: true } }, best: { fatorial: { basico: 7 } } };
  s.errors = Array.from({ length: 7 }, (_, i) => ({ q: { prompt: `erro ${i}`, skill: 'f-calculo', level: 'basico', trilha: 'fatorial' }, dada: '', at: i, hits: i % 2 }));
  const qs = escolherTreino(s, TRILHAS, N);
  assert.equal(qs.length, 15, 'treino tem 15 questões');
  assert.equal(qs.filter((q) => q.review).length, 4, 'até 4 do caderno de erros');
  assert.equal(new Set(qs.map((q) => q.prompt)).size, 15, 'sem enunciado repetido');
  assert.ok(qs.every((q) => q.level && q.trilha && q.skill), 'toda questão tem nível, trilha e habilidade');
  assert.ok(qs.every((q) => ['fatorial', 'combinacoes'].includes(q.trilha)), 'só trilhas começadas');
  assert.ok(!qs.some((q) => q.level === 'dificil'), 'difícil ainda bloqueado');
  assert.equal(escolherTreino(vazio(), TRILHAS, N).length, 15, 'sem histórico também dá 15');
}

console.log('OK recursos: cópia de segurança (CC1 e CC2, códigos ruins recusados) e treino inteligente.');
