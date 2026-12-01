// Banco à mão (Proposta A): formato, gabarito conferido por força bruta e sorteio (prática e Chefão).
import assert from 'node:assert/strict';
import { TRILHAS, SKILLS } from '../app-conta-comigo/js/content/index.js';
import { prontas, sortearBanco, comBanco, umDoBanco, NIVEIS_BANCO } from '../app-conta-comigo/js/banco.js';
import { montarProva, POR_NIVEL } from '../app-conta-comigo/js/chefao.js';
import { criarMemoria } from '../app-conta-comigo/js/memoria.js';
import { lerFracao } from '../app-conta-comigo/js/fracao.js';
import { plain } from '../app-conta-comigo/js/util.js';
import { verificaFrac } from './ajudantes/questoes.js';
import { CONFERE as F } from './banco/fatorial.js';
import { CONFERE as C } from './banco/combinacoes.js';
import { CONFERE as P } from './banco/probabilidade.js';

const CONFERE = { ...F, ...C, ...P };
const PREFIXO = { fatorial: 'fat', combinacoes: 'cmb', probabilidade: 'prb' };
const LETRA = { basico: 'b', intermediario: 'i', dificil: 'd' };

// Valor de uma resposta: número ("5.040", "−5"), fração ("3/8") ou porcentagem ("65%").
function valor(txt) {
  const s = String(txt).trim().replace('−', '-');
  if (/^-?\d[\d.]*$/.test(s)) return [Number(s.replace(/\./g, '')), 1];
  if (/^\d+%$/.test(s)) return [Number(s.slice(0, -1)), 100];
  if (/^\d+\/\d+$/.test(s)) { const { n, d } = lerFracao(s); return [n, d]; }
  return null;
}
const igual = (a, b) => a && b && a[0] * b[1] === b[0] * a[1];
// Força bruta: número, lista de soluções de equação (precisa ser 1 só) ou chance { fav, tot }.
const bruto = (r) => (Array.isArray(r) ? (r.length === 1 ? [r[0], 1] : null) : typeof r === 'number' ? [r, 1] : [r.fav, r.tot]);

const ids = new Set();
let conferidas = 0;
for (const t of TRILHAS.filter((x) => x.ativa)) {
  for (const nivel of NIVEIS_BANCO) {
    const lista = t.banco?.[nivel] || [];
    assert.ok(lista.length >= 6, `${t.id}/${nivel}: banco com pelo menos 6 questões`);
    for (const q of lista) {
      const onde = `${q.id}: ${plain(q.prompt).slice(0, 60)}`;
      assert.ok(q.id.startsWith(`${PREFIXO[t.id]}-${LETRA[nivel]}`), `${onde}: id fora do padrão`);
      assert.ok(!ids.has(q.id), `${onde}: id repetido`);
      ids.add(q.id);
      assert.equal(typeof q.revisada, 'boolean', `${onde}: falta revisada: true/false`);
      assert.ok(SKILLS[q.skill], `${onde}: habilidade desconhecida ${q.skill}`);
      assert.ok(q.prompt.length > 60 && plain(q.solution).length > 20, `${onde}: enunciado ou resolução curtos`);
      assert.ok(['mc', 'num', 'frac'].includes(q.type), `${onde}: tipo ${q.type}`);
      const conf = CONFERE[q.id];
      assert.ok(conf, `${onde}: sem conferência em tests/banco/`);
      if (q.type === 'mc') {
        assert.equal(q.options.length, 5, `${onde}: precisa de 5 alternativas (estilo ENEM)`);
        assert.equal(new Set(q.options).size, 5, `${onde}: alternativas repetidas`);
        assert.ok(q.options.includes(q.answer), `${onde}: resposta fora das alternativas`);
      }
      if (q.type === 'num') assert.ok(Number.isInteger(q.answer) && q.answer >= 0, `${onde}: resposta ${q.answer}`);
      if (q.type === 'frac') verificaFrac(q, onde);
      // Gabarito: a força bruta bate com a resposta e com nenhuma outra alternativa.
      if (conf.opcoes) {
        for (let n = 2; n <= 7; n++) {
          const v = conf.valor(n);
          const batem = q.options.filter((o) => conf.opcoes[o](n) === v);
          if (n === 2) assert.ok(q.options.every((o) => conf.opcoes[o]), `${onde}: alternativa sem valor`);
          assert.deepEqual(batem, [q.answer], `${onde}: para n = ${n}, batem ${batem}`);
        }
      } else {
        const certo = bruto(conf());
        assert.ok(certo, `${onde}: conferência com mais de uma solução`);
        assert.ok(igual(valor(q.answer), certo), `${onde}: gabarito ${q.answer}, força bruta ${certo.join('/')}`);
        if (q.options) {
          const outras = q.options.filter((o) => o !== q.answer && igual(valor(o), certo));
          assert.deepEqual(outras, [], `${onde}: outra alternativa também está certa`);
        }
      }
      conferidas++;
    }
  }
}
assert.deepEqual(Object.keys(CONFERE).filter((id) => !ids.has(id)), [], 'conferência de questão que não existe');
assert.ok(conferidas >= 108, `só ${conferidas} questões conferidas`);

/* ---------------- sorteio: só as revisadas, inéditas primeiro ---------------- */
const fake = (n) => Array.from({ length: n }, (_, i) => ({ id: `x${i}`, revisada: i % 2 === 0, prompt: `Banco ${i}`, type: 'num', answer: i }));
const trilha = { id: 'teste', banco: { basico: fake(6), intermediario: [], dificil: fake(2) } };
assert.equal(prontas(trilha, 'basico').length, 3, 'só as revisadas entram');
assert.equal(prontas({ id: 'sem' }, 'basico').length, 0, 'trilha sem banco');

const geradas = (nivel, n = 10) => Array.from({ length: n }, (_, i) => ({ prompt: `Gerada ${i}`, level: nivel, trilha: 'teste' }));
for (let k = 0; k < 50; k++) {
  const qs = comBanco(geradas('basico'), trilha, 'basico');
  const doBanco = qs.filter((q) => q.banco);
  assert.equal(qs.length, 10, 'rodada continua com 10');
  assert.ok(doBanco.length >= 1 && doBanco.length <= 2, '1 ou 2 do banco por rodada');
  assert.ok(doBanco.every((q) => q.revisada && q.level === 'basico' && q.trilha === 'teste'), 'banco com nível e trilha');
  assert.equal(new Set(qs.map((q) => q.prompt)).size, 10, 'sem repetir na rodada');
}
assert.equal(comBanco(geradas('intermediario'), trilha, 'intermediario').filter((q) => q.banco).length, 0, 'nível sem revisadas: só geradas');

const mem = criarMemoria();
mem.marcar('Banco 0', 1);
mem.marcar('Banco 2', 2);
assert.equal(sortearBanco(prontas(trilha, 'basico'), 1, mem)[0].prompt, 'Banco 4', 'prefere a inédita');
mem.marcar('Banco 4', 3);
assert.equal(sortearBanco(prontas(trilha, 'basico'), 1, mem)[0].prompt, 'Banco 0', 'depois, a vista há mais tempo');

/* ---------------- Chefão: 1 do banco por trilha, sem mudar a prova ---------------- */
for (let k = 0; k < 30; k++) {
  const qs = umDoBanco([...geradas('basico', 1), ...geradas('intermediario', 2).map((q, i) => ({ ...q, prompt: `I${i}` })), ...geradas('dificil', 2).map((q, i) => ({ ...q, prompt: `D${i}` }))], trilha);
  assert.equal(qs.length, 5, 'Chefão: 5 por trilha');
  assert.equal(qs.filter((q) => q.banco).length, 1, 'Chefão: exatamente 1 do banco');
  for (const [nivel, n] of Object.entries(POR_NIVEL)) assert.equal(qs.filter((q) => q.level === nivel).length, n, `Chefão: ${nivel} mantém ${n}`);
}
const aprovadas = TRILHAS.map((t) => ({ ...t, banco: Object.fromEntries(NIVEIS_BANCO.map((n) => [n, t.banco[n].map((q) => ({ ...q, revisada: true }))])) }));
const prova = montarProva(aprovadas);
assert.equal(prova.length, 15, 'Chefão com banco: 15 questões');
for (const t of aprovadas) assert.equal(prova.filter((q) => q.trilha === t.id && q.banco).length, 1, `${t.id}: 1 do banco no Chefão`);

const revisadas = TRILHAS.flatMap((t) => NIVEIS_BANCO.flatMap((n) => prontas(t, n))).length;
console.log(`OK banco: ${conferidas} questões à mão conferidas por força bruta (${revisadas} aprovadas pelo dono); sorteio na prática e no Chefão.`);
