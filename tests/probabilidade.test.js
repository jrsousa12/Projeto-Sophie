// Trilha Probabilidade: formato, lições, sessões e conferência por força bruta (listando os resultados).
import assert from 'node:assert/strict';
import { GERADORES, LICOES, sessao } from '../js/content/probabilidade.js';
import { getTrilha } from '../js/content/index.js';
import { lerFracao } from '../js/fracao.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, grupos, plain } from './ajudantes/questoes.js';

const total = verificaGeradores(GERADORES);
verificaLicoes(LICOES);
verificaSessoes(sessao);

// Ajudantes de força bruta.
const subconjuntos = (n, k) => { const out = []; for (let m = 0; m < 1 << n; m++) { const s = []; for (let i = 0; i < n; i++) if (m >> i & 1) s.push(i); if (s.length === k) out.push(s); } return out; };
const prob = (casos, ok) => [casos.filter(ok).length, casos.length];
const dados2 = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) dados2.push([a, b]);
const baralho = []; for (let v = 1; v <= 13; v++) for (const n of 'CEOP') baralho.push({ v, n }); // C=copas, E=espadas, O=ouros, P=paus
const paresOrdenados = (n) => { const out = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) out.push([i, j]); return out; };

let conferidas = 0;
const confere = (resposta, [num, den], t) => {
  const { n, d } = lerFracao(resposta);
  assert.equal(n * den, num * d, `${t}: resposta ${resposta}, força bruta ${num}/${den}`);
  conferidas++;
};
for (let i = 0; i < 200; i++) {
  for (const q of [...sessao('basico', 5), ...sessao('intermediario', 5), ...sessao('dificil', 9)]) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/^Lançamos (.+) ao mesmo tempo/))) {
      const qtd = (re, um) => { const x = m[1].match(re); return x ? (x[1] === um ? 1 : +x[1]) : 0; };
      const mo = qtd(/(uma|\d+) moedas?/, 'uma'), da = qtd(/(um|\d+) dados?/, 'um');
      let casos = [[]];
      for (let k = 0; k < mo + da; k++) casos = casos.flatMap((c) => Array.from({ length: k < mo ? 2 : 6 }, (_, r) => [...c, r]));
      assert.equal(q.answer, casos.length, t); conferidas++;
    }
    if ((m = t.match(/dado comum, qual a probabilidade de sair o número (\d)/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x === +m[1]), t);
    if ((m = t.match(/dado comum, qual a probabilidade de sair um número maior que (\d)/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x > +m[1]), t);
    if ((m = t.match(/dado comum, qual a probabilidade de não sair o número (\d)/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x !== +m[1]), t);
    if ((m = t.match(/^Uma urna tem (.+)\. Sorteando uma bola, qual a probabilidade de ela ser (\w+)/))) {
      const singular = { vermelhas: 'vermelha', azuis: 'azul', verdes: 'verde', amarelas: 'amarela' };
      const cores = [...m[1].matchAll(/(\d+) (\w+)/g)].flatMap(([, k, c]) => Array(+k).fill(singular[c]));
      confere(q.answer, prob(cores, (c) => c === m[2]), t);
    }
    if ((m = t.match(/de 52 cartas, tiramos uma ao acaso. Qual a probabilidade de ser um ás/))) confere(q.answer, prob(baralho, (c) => c.v === 1), t);
    if ((m = t.match(/dois dados comuns, qual a probabilidade de a soma ser (\d+)\?/))) confere(q.answer, prob(dados2, ([a, b]) => a + b === +m[1]), t);
    if ((m = t.match(/dois dados comuns, qual a probabilidade de a soma ser maior que (\d+)/))) confere(q.answer, prob(dados2, ([a, b]) => a + b > +m[1]), t);
    if ((m = t.match(/dois dados comuns, qual a probabilidade de sair pelo menos um 6/))) confere(q.answer, prob(dados2, ([a, b]) => a === 6 || b === 6), t);
    if ((m = t.match(/^Lançamos (\d) moedas. Qual a probabilidade de sair pelo menos uma/))) {
      const casos = Array.from({ length: 2 ** +m[1] }, (_, x) => x);
      confere(q.answer, prob(casos, (x) => x !== 0), t);
    }
    if ((m = t.match(/tem (\d+) bolas brancas e (\d+) pretas. Retirando (\d) bolas de uma vez/))) confere(q.answer, prob(subconjuntos(+m[1] + +m[2], +m[3]), (s) => s.every((b) => b < +m[1])), t);
    if ((m = t.match(/tem (\d+) homens e (\d+) mulheres. Sorteando uma comissão de (\d) pessoas, qual a probabilidade de ela ter exatamente (\d)/))) {
      const h = +m[1];
      confere(q.answer, prob(subconjuntos(h + +m[2], +m[3]), (s) => s.filter((x) => x >= h).length === +m[4]), t);
    }
    if ((m = t.match(/tem (\d+) bolas vermelhas e (\d+) azuis. Retiramos duas bolas.*1ª ser (\w+) e a 2ª ser (\w+)/))) {
      const cor = (i) => (i < +m[1] ? 'vermelha' : 'azul');
      confere(q.answer, prob(paresOrdenados(+m[1] + +m[2]), ([i, j]) => cor(i) === m[3] && cor(j) === m[4]), t);
    }
    if ((m = t.match(/tem (\d+) bolas verdes e (\d+) amarelas. Tiramos uma bola, (devolvemos|não devolvemos)/))) {
      const n = +m[1] + +m[2], casos = m[3] === 'devolvemos' ? Array.from({ length: n * n }, (_, x) => [x % n, Math.floor(x / n)]) : paresOrdenados(n);
      confere(q.answer, prob(casos, ([i, j]) => i < +m[1] && j < +m[1]), t);
    }
    if ((m = t.match(/tiramos 2 cartas ao acaso. Qual a probabilidade de serem (dois ases|duas cartas de copas)/))) {
      const ok = m[1] === 'dois ases' ? (c) => c.v === 1 : (c) => c.n === 'C';
      confere(q.answer, prob(paresOrdenados(52), ([i, j]) => ok(baralho[i]) && ok(baralho[j])), t);
    }
    if ((m = t.match(/com (\d+) meninas e (\d+) meninos, sorteiam-se 2 alunos/))) confere(q.answer, prob(subconjuntos(+m[1] + +m[2], 2), (s) => s.some((x) => x < +m[1])), t);
    if ((m = t.match(/são sorteados (\d) números entre (\d+)/))) confere(q.answer, [1, grupos(+m[2], +m[1])], t);
    if ((m = t.match(/tem (\d+) bolas brancas e (\d+) pretas. Tirando duas bolas sem reposição/))) confere(q.answer, prob(paresOrdenados(+m[1] + +m[2]), ([i, j]) => i < +m[1] && j < +m[1]), t);
    if (q.type === 'steps') {
      assert.equal(q.steps[0].answer, paresOrdenados(52).length / 2, t);
      confere(q.steps[2].answer, [q.steps[1].answer, q.steps[0].answer], t);
    }
  }
}
assert.ok(conferidas > 1500, `poucas conferências independentes (${conferidas}): algum enunciado mudou?`);

// Trilha ativa no app não pode ter exemplos do molde.
if (getTrilha('probabilidade')?.ativa) {
  const textos = JSON.stringify([LICOES, Object.values(GERADORES).flat().map((g) => g())]);
  assert.ok(!textos.includes('[MODELO]'), 'a trilha está ativa, mas ainda tem exemplos [MODELO] do molde');
}

console.log(`OK probabilidade: ${total} questões e ${conferidas} conferências independentes.`);
