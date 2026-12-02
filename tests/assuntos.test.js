// App do professor (painel-professor/js/assuntos.js): os 3 assuntos com mais erros e o link da tarefa.
import assert from 'node:assert/strict';
import { maisErros, ondeEsta, linkAssunto, lerLink, secaoAssuntos } from '../painel-professor/js/assuntos.js';
import { TRILHAS, SKILLS } from '../app-conta-comigo/js/content/index.js';
import { habilidades } from '../app-conta-comigo/js/tarefas.js';

// 1) Mais erros primeiro; no empate, o menor acerto; sem erro fica de fora; no máximo 3.
const sk = { a: [8, 10], b: [1, 3], c: [5, 5], d: [0, 2], e: [3, 9], f: [10, 14] };
assert.deepEqual(maisErros(sk).map((s) => s.k), ['e', 'f', 'd']);
assert.deepEqual(maisErros(sk, 10).map((s) => s.k), ['e', 'f', 'd', 'b', 'a']);
assert.equal(maisErros({ c: [5, 5] }).length, 0);
assert.equal(maisErros(undefined).length, 0);
assert.deepEqual(maisErros({ x: [1, 4] })[0], { k: 'x', c: 1, t: 4, erros: 3, p: 25 });

// 2) Cada habilidade dos geradores é achada em pelo menos uma trilha e um nível.
const HAB = habilidades(TRILHAS);
for (const [t, niveis] of Object.entries(HAB)) {
  for (const sks of Object.values(niveis)) {
    for (const s of sks) {
      const o = ondeEsta(s, HAB);
      assert.ok(o.tr.includes(t) && o.nv.length, `habilidade ${s} sem lugar`);
    }
  }
}
assert.deepEqual(ondeEsta('nao-existe', HAB), { tr: [], nv: [] });

// 3) Link de ida e volta, com nome acentuado e espaço.
const h = linkAssunto('Ana Júlia', 'x-y');
assert.ok(h.startsWith('#/tarefas?'));
assert.deepEqual(lerLink(h), { al: 'Ana Júlia', sk: 'x-y' });
assert.equal(lerLink('#/tarefas'), null);
assert.equal(lerLink(undefined), null);

// 4) Seção do relatório: com erros mostra os botões; sem erros, a frase de parabéns.
const umaSk = Object.values(HAB)[0].basico[0];
const html = secaoAssuntos({ n: 'Sophie', sk: { [umaSk]: [1, 4] } }, SKILLS);
assert.match(html, /Mandar tarefa sobre isso/);
assert.match(html, /3 erros em 4 tentativas · acerto 25%/);
assert.ok(html.includes(linkAssunto('Sophie', umaSk)));
assert.match(secaoAssuntos({ n: 'S', sk: {} }, SKILLS), /Nenhum erro registrado/);

console.log('OK assuntos: mais erros, onde está cada habilidade, link da tarefa e seção do relatório');
