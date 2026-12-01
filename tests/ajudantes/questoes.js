// Ajudantes comuns dos testes de conteúdo.
import assert from 'node:assert/strict';
import { TIPOS, caminhos, casasDoEvento } from '../../app-conta-comigo/js/pecas/logica.js';
import { plain } from '../../app-conta-comigo/js/util.js';
import { lerFracao, mdc } from '../../app-conta-comigo/js/fracao.js';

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
    assert.ok(l.id && l.titulo && l.resumo && (l.html || l.cartoes), `lição ${l.id}: campos faltando`);
    const html = l.cartoes ? verificaCartoes(l) : l.html;
    for (const c of ['formula', 'exemplo', 'armadilha']) assert.ok(html.includes(`class="${c}"`), `lição ${l.id}: falta .${c}`);
    verificaMC(l.check, `lição ${l.id}`);
  }
}

// Peça interativa: tipo conhecido e dados que fazem sentido.
function verificaPeca(peca, onde) {
  assert.ok(TIPOS.includes(peca.tipo), `${onde}: peça desconhecida ${peca.tipo}`);
  if (peca.tipo === 'arvore') {
    assert.ok(peca.etapas.length >= 2 && peca.etapas.length <= 3, `${onde}: árvore com 2 ou 3 etapas`);
    assert.ok(caminhos(peca.etapas).length <= 24, `${onde}: árvore grande demais para o celular`);
  }
  if (peca.tipo === 'dados') {
    for (const d of peca.desafios) assert.ok(d.texto && casasDoEvento(d.teste).length > 0, `${onde}: desafio "${d.texto}" sem casas`);
  }
}

// Lição em cartões: 4 a 10 cartões, cada um com texto ou pergunta rápida (ao menos uma), e colinha.
function verificaCartoes(l) {
  assert.ok(l.cartoes.length >= 4 && l.cartoes.length <= 10, `lição ${l.id}: use de 4 a 10 cartões`);
  const perguntas = l.cartoes.filter((c) => c.pergunta);
  assert.ok(perguntas.length >= 1, `lição ${l.id}: falta pergunta rápida`);
  l.cartoes.forEach((c, i) => assert.ok(c.html || c.pergunta, `lição ${l.id}, cartão ${i + 1}: vazio`));
  l.cartoes.filter((c) => c.peca).forEach((c) => verificaPeca(c.peca, `lição ${l.id}`));
  perguntas.forEach((c, i) => verificaMC(c.pergunta, `lição ${l.id}, pergunta ${i + 1}`));
  assert.ok(l.colinha && l.colinha.length < 600, `lição ${l.id}: colinha faltando ou longa demais`);
  return l.cartoes.map((c) => c.html || '').join('');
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

// Chama cada gerador da lista várias vezes e aplica a conferência do mesmo nome:
// confs[nome](q, texto) deve devolver true. Falha se algum gerador ficar sem conferência.
export function conferePorGerador(lista, confs, vezes = 200) {
  let n = 0;
  for (const g of lista) {
    const c = confs[g.name];
    assert.ok(c, `gerador ${g.name} sem conferência independente`);
    for (let i = 0; i < vezes; i++) {
      const q = g();
      assert.ok(c(q, plain(q.prompt)), `${g.name}: resposta errada em "${plain(q.prompt)}" (${q.answer})`);
      n++;
    }
  }
  return n;
}

// Avalia expressões como "7 · 6!", "(n + 1) · n!", "(n + 2)(n + 1)" ou "n² − n" para um valor de n.
export function avaliar(expr, n) {
  let e = expr.replace(/·/g, '*').replace(/−/g, '-').replace(/²/g, '**2').replace(/\s+/g, '');
  e = e.replace(/\)\(/g, ')*(').replace(/(\d|n)\(/g, '$1*(').replace(/\)n/g, ')*n');
  while (e.includes('!')) e = e.replace(/(\d+|n|\([^()]*\))!/, 'f($1)');
  const f = (k) => (k <= 1 ? 1 : k * f(k - 1));
  return new Function('n', 'f', `return ${e};`)(n, f);
}

// Todos os anagramas (sem repetição) de uma palavra, por força bruta.
export function anagramas(w) {
  if (w.length <= 1) return [w];
  const out = new Set();
  for (let i = 0; i < w.length; i++) for (const r of anagramas(w.slice(0, i) + w.slice(i + 1))) out.add(w[i] + r);
  return [...out];
}
