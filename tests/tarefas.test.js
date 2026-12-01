// Tarefas do professor (js/tarefas.js): link de ida e volta, validação, sorteio da lista, metas e relatório.
import assert from 'node:assert/strict';
import { TRILHAS, SKILLS } from '../app-conta-comigo/js/content/index.js';
import * as T from '../app-conta-comigo/js/tarefas.js';

const base = 'https://exemplo.github.io/app/index.html';
const lista = { v: 1, i: 'abc1', k: 'l', tr: ['combinacoes', 'xyz'], nv: ['dificil', 'basico'], sk: ['nao-existe'], n: 99, p: '2026-12-04', r: 'Capricha!' };

// 1) Validação: limpa trilhas e níveis desconhecidos, ordena níveis, limita a quantidade, tira assuntos impossíveis.
const v = T.validar(lista, TRILHAS);
assert.deepEqual(v.tr, ['combinacoes']);
assert.deepEqual(v.nv, ['basico', 'dificil']);
assert.equal(v.n, T.QTD.max);
assert.deepEqual(v.sk, []);
assert.equal(T.validar({ ...lista, tr: [] }, TRILHAS), null, 'sem trilha não vale');
assert.equal(T.validar({ ...lista, v: 2 }, TRILHAS), null, 'versão desconhecida');
assert.equal(T.validar({ ...lista, p: 'amanhã' }, TRILHAS).p, '', 'prazo inválido vira sem prazo');
const meta = T.validar({ v: 1, i: 'm1', k: 'm', tr: ['fatorial', 'combinacoes'], nv: ['intermediario', 'dificil'], a: 30 }, TRILHAS);
assert.deepEqual([meta.tr, meta.nv, meta.a], [['fatorial'], ['intermediario'], T.META.max], 'meta: uma trilha, um nível, até 10');

// 2) Link de ida e volta (com acentos e emoji no recado).
const comRecado = { ...v, r: 'Força, você consegue! 💪' };
const link = T.linkTarefa(comRecado, base + '#/perfil');
assert.ok(link.startsWith(base + '#t='), link);
assert.deepEqual(T.lerLink(link, TRILHAS), comRecado);
assert.equal(T.lerLink(base + '#t=lixo', TRILHAS), null);
assert.equal(T.lerLink('sem link', TRILHAS), null);
assert.ok(link.length < 600, `link curto para o WhatsApp (${link.length})`);

// 3) Habilidades: toda trilha ativa, todo nível, só habilidades conhecidas.
const hab = T.habilidades(TRILHAS);
for (const t of TRILHAS.filter((x) => x.ativa)) for (const nv of ['basico', 'intermediario', 'dificil']) {
  assert.ok(hab[t.id][nv].length >= 3, `${t.id}/${nv} com poucas habilidades`);
  for (const s of hab[t.id][nv]) assert.ok(SKILLS[s], `habilidade sem nome: ${s}`);
}

// 4) Sorteio da lista: quantidade certa, sem repetir, só os níveis e assuntos pedidos.
const s1 = hab.fatorial.basico[0];
const comAssunto = T.validar({ ...lista, tr: ['fatorial'], nv: ['basico'], sk: [s1], n: 8 }, TRILHAS);
assert.deepEqual(comAssunto.sk, [s1]);
for (let k = 0; k < 20; k++) {
  const qs = T.sortearLista(comAssunto, TRILHAS);
  assert.ok(qs.length >= 5, `lista com assunto curta demais: ${qs.length}`);
  assert.ok(qs.every((q) => q.skill === s1 && q.level === 'basico'));
  assert.equal(new Set(qs.map((q) => q.prompt)).size, qs.length, 'questão repetida na lista');
}
const geral = T.validar({ ...lista, tr: ['fatorial', 'probabilidade'], nv: ['basico', 'dificil'], n: 12 }, TRILHAS);
const qs = T.sortearLista(geral, TRILHAS);
assert.equal(qs.length, 12);
assert.ok(qs.every((q) => ['basico', 'dificil'].includes(q.level) && ['fatorial', 'probabilidade'].includes(q.trilha)));
assert.ok(qs.findIndex((q) => q.level === 'dificil') > qs.findLastIndex((q) => q.level === 'basico'), 'do mais fácil ao mais difícil');

// 5) Na aluna: receber uma vez, cumprir lista e meta, situação e relatório.
const S = { tarefas: [] };
assert.equal(T.receber(S, v, '2026-12-01'), true);
assert.equal(T.receber(S, v, '2026-12-02'), false, 'o mesmo link duas vezes não duplica');
T.receber(S, meta, '2026-12-01');
assert.equal(T.pendentes(S).length, 2);
assert.equal(T.situacao(T.buscar(S, 'abc1'), '2026-12-03'), 'pendente');
assert.equal(T.situacao(T.buscar(S, 'abc1'), '2026-12-05'), 'atrasada');
assert.equal(T.situacao(T.buscar(S, 'm1'), '2030-01-01'), 'pendente', 'sem prazo nunca atrasa');

assert.deepEqual(T.rodadaPratica(S, 'fatorial', 'intermediario', 9, '2026-12-02'), [], 'meta de 10 não cumpre com 9');
assert.deepEqual(T.rodadaPratica(S, 'fatorial', 'basico', 10, '2026-12-02'), [], 'nível errado não cumpre');
assert.equal(T.rodadaPratica(S, 'fatorial', 'intermediario', 10, '2026-12-02').length, 1);
assert.equal(T.rodadaPratica(S, 'fatorial', 'intermediario', 10, '2026-12-03').length, 0, 'meta cumprida não premia de novo');

assert.equal(T.concluirLista(S, 'abc1', 14, 20, '2026-12-03').c, 14);
assert.equal(T.concluirLista(S, 'abc1', 20, 20, '2026-12-04'), null, 'refazer não muda a nota');
assert.equal(T.situacao(T.buscar(S, 'abc1'), '2027-01-01'), 'feita');
assert.equal(T.pendentes(S).length, 0);

const rel = T.paraRelatorio(S);
assert.equal(rel.length, 2);
assert.ok(rel.every((t) => !('r' in t)), 'o recado não volta no relatório');
assert.deepEqual([rel[0].ok, rel[0].c, rel[0].q], ['2026-12-03', 14, 20]);

// 6) Texto da tarefa.
assert.equal(T.descrever(meta, TRILHAS), 'Meta: acertar 10 de 10 no Intermediário de Fatorial');
assert.match(T.descrever(geral, TRILHAS), /^Lista: 12 questões de Fatorial e Probabilidade, nível Básico e Difícil$/);
assert.equal(T.textoPrazo(v), 'até 04/12');

console.log('OK tarefas: link, validação, sorteio da lista, metas, situação e relatório.');
