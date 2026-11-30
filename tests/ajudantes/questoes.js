// Ajudantes comuns dos testes de conteúdo.
import assert from 'node:assert/strict';
import { plain } from '../../js/util.js';
import { lerFracao, mdc } from '../../js/fracao.js';

// Resposta em fração: texto simplificado, entre 0 e 1 (ex.: '1/2', '0', '1').
export function verificaFrac(q, onde) {
  const { n, d } = lerFracao(q.answer);
  assert.ok(Number.isInteger(n) && Number.isInteger(d) && d > 0, `${onde}: fração ilegível ${q.answer}`);
  assert.ok(n >= 0 && n <= d, `${onde}: probabilidade fora de 0 a 1: ${q.answer}`);
  assert.equal(mdc(n, d) === 1 || n === 0, true, `${onde}: fração não simplificada ${q.answer}`);
}

// Múltipla escolha: 4 alternativas distintas (ou 2 no "a ordem importa?") e a resposta entre elas.
export function verificaMC(q, onde) {
  const n = q.options.length === 2 ? 2 : 4;
  assert.equal(q.options.length, n, `${onde}: precisa de 4 alternativas`);
  assert.equal(new Set(q.options).size, n, `${onde}: alternativas repetidas ${q.options}`);
  assert.ok(q.options.includes(String(q.answer)), `${onde}: resposta fora das alternativas`);
}

// Gera muitas questões de cada gerador e confere o formato. Devolve quantas conferiu.
export function verificaGeradores(GERADORES, vezes = 300) {
  let total = 0;
  for (const [nivel, gens] of Object.entries(GERADORES)) {
    for (const g of gens) {
      for (let i = 0; i < vezes; i++) {
        const q = g();
        const onde = `${nivel}/${g.name}: ${plain(q.prompt)}`;
        assert.ok(q.skill && q.prompt && q.solution, `${onde}: campos faltando`);
        if (q.type === 'mc') verificaMC(q, onde);
        else if (q.type === 'num') assert.ok(Number.isInteger(q.answer) && q.answer >= 0, `${onde}: resposta ${q.answer}`);
        else if (q.type === 'frac') verificaFrac(q, onde);
        else if (q.type === 'steps') {
          for (const s of q.steps) {
            if (s.type === 'mc') verificaMC(s, onde);
            else if (s.type === 'frac') verificaFrac(s, onde);
            else assert.ok(Number.isInteger(s.answer), `${onde}: passo sem resposta inteira`);
          }
        } else assert.fail(`${onde}: tipo desconhecido`);
        total++;
      }
    }
  }
  return total;
}

// Lições: o teste rápido de cada uma segue as regras de múltipla escolha.
export function verificaLicoes(LICOES) {
  for (const l of LICOES) {
    assert.ok(l.id && l.titulo && l.html, `lição ${l.id}: campos faltando`);
    for (const c of ['formula', 'exemplo', 'armadilha']) assert.ok(l.html.includes(`class="${c}"`), `lição ${l.id}: falta .${c}`);
    verificaMC(l.check, `lição ${l.id}`);
  }
}

// Sessões de 10 questões sem repetição em cada nível.
export function verificaSessoes(sessao) {
  for (const n of ['basico', 'intermediario', 'dificil']) {
    const s = sessao(n, 10);
    assert.equal(s.length, 10, `${n}: sessão incompleta`);
    assert.equal(new Set(s.map((q) => q.prompt)).size, 10, `${n}: sessão com repetidas`);
  }
}

// Conta subconjuntos de tamanho p enumerando todos (conferência independente de C(n, p)).
const memo = new Map();
export function grupos(n, p) {
  const k = n + ',' + p;
  if (memo.has(k)) return memo.get(k);
  let c;
  if (n > 16) c = p === 0 || p === n ? 1 : grupos(n - 1, p - 1) + grupos(n - 1, p); // triângulo de Pascal
  else {
    c = 0;
    for (let m = 0; m < 1 << n; m++) { let b = 0; for (let x = m; x; x &= x - 1) b++; if (b === p) c++; }
  }
  memo.set(k, c);
  return c;
}

export { plain };
