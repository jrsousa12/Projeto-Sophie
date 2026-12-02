// Trilha Fatorial: formato das questões, lições, sessões, jogos e conferência das respostas.
import assert from 'node:assert/strict';
import { GERADORES, LICOES, sessao, relampagoQ, memoriaPares } from '../app-conta-comigo/js/content/fatorial.js';
import { fact, fmt } from '../app-conta-comigo/js/util.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, plain, conferePorGerador, avaliar, anagramas } from './ajudantes/questoes.js';
import { NOVAS_BASICO } from '../app-conta-comigo/js/content/fatorial/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from '../app-conta-comigo/js/content/fatorial/novas-intermediario.js';
import { NOVAS_DIFICIL } from '../app-conta-comigo/js/content/fatorial/novas-dificil.js';
import { contarVersoes, META } from '../ferramentas/variedade.js';

const total = verificaGeradores(GERADORES);
verificaLicoes(LICOES);
verificaSessoes(sessao);

// Conferência independente das equações e frações do nível difícil
let conferidas = 0;
const confere = (a, b, t) => { assert.equal(a, b, t); conferidas++; };
for (let i = 0; i < 200; i++) {
  for (const q of sessao('dificil', 12)) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/n!\/\(\(n − 2\)!\) = (\d+)/))) confere(q.answer * (q.answer - 1), +m[1], t);
    if ((m = t.match(/\(n \+ 2\)! = (\d+) · n!/))) confere((q.answer + 2) * (q.answer + 1), +m[1], t);
    if ((m = t.match(/\(\(n \+ 1\)!\)\/\(\(n − 1\)!\) = (\d+)/))) confere((q.answer + 1) * q.answer, +m[1], t);
    if ((m = t.match(/^(?:Calcule|Simplifique e calcule) (\d+)!\/\((?:(\d+)! · 2!|2! · (\d+)!)\)$/))) confere(q.answer, fact(+m[1]) / (fact(+(m[2] || m[3])) * 2), t);
  }
}
assert.ok(conferidas > 400, `poucas conferências independentes (${conferidas}): algum enunciado mudou?`);

// Conferência independente dos geradores novos (força bruta ou outra conta)
const nums = (t) => (t.match(/\d+/g) || []).map(Number);
const palavra = (t) => t.match(/palavra ([A-Z]+)/)[1];
const blocoMemo = new Map();
function blocosBruto(a, b) { // permutações de a livros M e b livros H com cada matéria junta
  const k = a + ',' + b;
  if (!blocoMemo.has(k)) {
    const itens = [...Array(a)].map((_, i) => 'M' + i).concat([...Array(b)].map((_, i) => 'H' + i));
    let c = 0;
    const perm = (resto, seq) => {
      if (!resto.length) { const s = seq.map((x) => x[0]).join(''); if (/^(M+H+|H+M+)$/.test(s)) c++; return; }
      resto.forEach((x, i) => perm(resto.filter((_, j) => j !== i), [...seq, x]));
    };
    perm(itens, []);
    blocoMemo.set(k, c);
  }
  return blocoMemo.get(k);
}
const soUmaCerta = (q, valor, n) => q.options.filter((o) => avaliar(o, n) === valor).join() === q.answer;
const confs = {
  fatMC: (q, t) => q.answer === fmt(fact(nums(t)[0])),
  produtoFat: (q, t) => q.answer === fact(nums(t)[0]) * fact(nums(t)[1]),
  igualA: (q, t) => soUmaCerta(q, fact(nums(t)[0]), 0),
  proximo: (q, t) => q.answer === fact(nums(t).at(-1)),
  anagrama: (q, t) => q.answer === anagramas(palavra(t)).length,
  anagramaFixo: (q, t) => {
    const w = palavra(t), [, ini, fim] = t.match(/começam com (?:a letra )?([A-Z])(?: e terminam com ([A-Z]))?/);
    return q.answer === anagramas(w).filter((x) => x[0] === ini && (!fim || x.at(-1) === fim)).length;
  },
  letrasMC2: (q, t) => [5, 6, 7].every((n) => soUmaCerta(q, avaliar(t.slice(t.indexOf(': ') + 2), n), n)),
  inversoMenos: (q, t) => fact(q.answer - 1) === +t.match(/= ([\d.]+)/)[1].replace(/\./g, ''),
  ordensMC: (q, t) => q.answer === fmt(fact(nums(t)[0])),
  diferenca2: (q, t) => q.answer === fact(nums(t)[0]) - fact(nums(t)[1]),
  razao: (q, t) => { const [a, b, c] = nums(t); return q.answer === fact(a) / (fact(b) + fact(c)); },
  eqN3: (q, t) => (q.answer - 1) * (q.answer - 2) === nums(t).at(-1),
  eqSoma: (q, t) => {
    const n = q.answer, K = +t.match(/= (\d+) · n!/)[1], s = t.includes('! − n!') ? -1 : 1;
    return fact(n + 1) + s * fact(n) === K * fact(n);
  },
  anagramaJuntas: (q, t) => {
    const [, x, y] = t.match(/letras ([A-Z]) e ([A-Z])/), ordem = t.includes('nessa ordem');
    return q.answer === anagramas(palavra(t)).filter((w) => w.includes(x + y) || (!ordem && w.includes(y + x))).length;
  },
  blocos: (q, t) => q.answer === blocosBruto(nums(t)[0], nums(t)[1]),
};
const novas = conferePorGerador([...NOVAS_BASICO, ...NOVAS_INTERMEDIARIO, ...NOVAS_DIFICIL], confs);
conferidas += novas;

// Jogos
for (let i = 0; i < 500; i++) {
  const r = relampagoQ();
  assert.ok(Number.isInteger(r.a) && r.a > 0);
  const p = memoriaPares(8);
  assert.equal(p.length, 8);
  assert.equal(new Set(p.map((x) => x.val)).size, 8, 'memória com valores repetidos');
}

// Banco sem repetição (PLANO.md, Etapa 2): todo tipo do Fatorial gera pelo menos META versões diferentes.
for (const [nivel, gens] of Object.entries(GERADORES)) {
  for (const g of gens) {
    const v = contarVersoes(g);
    assert.ok(v >= META, `${nivel}/${g.name}: só ${v} versões (meta ${META}+; ver npm run variedade)`);
  }
}

console.log(`OK fatorial: ${total} questões e ${conferidas} conferências independentes.`);
