// Trilha Probabilidade: formato, lições, sessões e conferência por força bruta (listando os resultados).
import assert from 'node:assert/strict';
import { GERADORES, LICOES, sessao } from '../app-conta-comigo/js/content/probabilidade.js';
import { getTrilha } from '../app-conta-comigo/js/content/index.js';
import { lerFracao } from '../app-conta-comigo/js/fracao.js';
import { verificaGeradores, verificaLicoes, verificaSessoes, grupos, plain, conferePorGerador } from './ajudantes/questoes.js';
import { NOVAS_BASICO } from '../app-conta-comigo/js/content/probabilidade/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from '../app-conta-comigo/js/content/probabilidade/novas-intermediario.js';
import { NOVAS_DIFICIL } from '../app-conta-comigo/js/content/probabilidade/novas-dificil.js';
import { contarVersoes, META } from '../ferramentas/variedade.js';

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
  for (const q of [...sessao('basico', 10), ...sessao('intermediario', 10), ...sessao('dificil', 14)]) {
    const t = plain(q.prompt);
    let m;
    if ((m = t.match(/^(?:Lançamos|Jogamos|A Sophie lança) (.+) ao mesmo tempo/))) {
      const qtd = (re, um) => { const x = m[1].match(re); return x ? (x[1] === um ? 1 : +x[1]) : 0; };
      const mo = qtd(/(uma|\d+) moedas?/, 'uma'), da = qtd(/(um|\d+) dados?/, 'um');
      let casos = [[]];
      for (let k = 0; k < mo + da; k++) casos = casos.flatMap((c) => Array.from({ length: k < mo ? 2 : 6 }, (_, r) => [...c, r]));
      assert.equal(q.answer, casos.length, t); conferidas++;
    }
    if ((m = t.match(/dado comum, qual a probabilidade de sair o número (\d)/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x === +m[1]), t);
    if ((m = t.match(/dado comum, qual a probabilidade de sair um número maior que (\d)\?/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x > +m[1]), t);
    if ((m = t.match(/dado comum, qual a probabilidade de não sair o número (\d)/))) confere(q.answer, prob([1, 2, 3, 4, 5, 6], (x) => x !== +m[1]), t);
    if ((m = t.match(/^Uma urna tem (.+)\. Sorteando uma bola, qual a probabilidade de ela ser (\w+)/))) {
      const singular = { vermelhas: 'vermelha', azuis: 'azul', verdes: 'verde', amarelas: 'amarela' };
      const cores = [...m[1].matchAll(/(\d+) (\w+)/g)].flatMap(([, k, c]) => Array(+k).fill(singular[c]));
      confere(q.answer, prob(cores, (c) => c === m[2]), t);
    }
    if ((m = t.match(/de 52 cartas, tiramos uma ao acaso. Qual a probabilidade de ser um ás\?/))) confere(q.answer, prob(baralho, (c) => c.v === 1), t);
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
    if ((m = t.match(/(?:duas moedas|duas vezes|2 filhos).*probabilidade de (?:sair|saírem|nascer|nascerem) (.+)\?$/))) {
      const duas = [[0, 0], [0, 1], [1, 0], [1, 1]]; // 1 = o lado citado primeiro
      const ok = m[1].includes('pelo menos') ? ([a, b]) => a || b : m[1].includes(' e ') ? ([a, b]) => a !== b : ([a, b]) => a && b;
      confere(q.answer, prob(duas, ok), t);
    }
    if (q.type === 'steps') {
      assert.equal(q.steps[0].answer, paresOrdenados(52).length / 2, t);
      confere(q.steps[2].answer, [q.steps[1].answer, q.steps[0].answer], t);
    }
  }
}
assert.ok(conferidas > 1500, `poucas conferências independentes (${conferidas}): algum enunciado mudou?`);

// Conferência independente dos geradores novos (listando os resultados)
const nums = (t) => (t.match(/\d+/g) || []).map(Number);
const igual = (resp, [num, den]) => { const { n, d } = lerFracao(String(resp)); return n * den === num * d; };
const FACES = [1, 2, 3, 4, 5, 6];
const eventoDado = (nome) => {
  let m;
  if (nome === 'um número par') return (x) => x % 2 === 0;
  if (nome === 'um número ímpar') return (x) => x % 2 === 1;
  if (nome === 'um número primo') return (x) => x === 2 || x === 3 || x === 5;
  if (nome === 'um múltiplo de 3') return (x) => x % 3 === 0;
  if (nome === 'um número de 1 a 6') return () => true;
  if ((m = nome.match(/^um número maior que (\d)$/))) return (x) => x > +m[1];
  if ((m = nome.match(/^um número menor que (\d)$/))) return (x) => x < +m[1];
  if ((m = nome.match(/^o número (\d)$/))) return (x) => x === +m[1];
  throw new Error('evento desconhecido: ' + nome);
};
const cartaEv = (nome) => ({
  'uma carta de copas': (c) => c.n === 'C', 'uma carta de espadas': (c) => c.n === 'E', 'uma carta vermelha': (c) => c.n === 'C' || c.n === 'O',
  'um rei': (c) => c.v === 13, 'um ás': (c) => c.v === 1, 'uma dama': (c) => c.v === 12, 'uma figura (valete, dama ou rei)': (c) => c.v > 10,
})[nome];
const permut = (n) => (n === 0 ? [[]] : permut(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
const dadoN = (n) => (n === 0 ? [[]] : dadoN(n - 1).flatMap((c) => FACES.map((f) => [...c, f])));
const confsP = {
  eventoContar: (q, t) => q.answer === FACES.filter(eventoDado(t.match(/“sair (.+)”/)[1])).length,
  roleta: (q, t) => { const [n, , , k] = nums(t); return igual(q.answer, prob(Array.from({ length: n }, (_, i) => i + 1), (x) => x % k === 0)); },
  letraPalavra: (q, t) => {
    const w = t.match(/palavra ([A-Z]+)/)[1], c = t.match(/a letra ([A-Z])\?/);
    return igual(q.answer, prob([...w], (x) => (c ? x === c[1] : 'AEIOU'.includes(x))));
  },
  certoImpossivel: (q, t) => igual(q.answer, prob(FACES, eventoDado(t.match(/de sair (.+)\?$/)[1]))),
  turma: (q, t) => igual(q.answer, [nums(t)[1], nums(t)[0]]),
  uniaoDado: (q, t) => { const [, a, b] = t.match(/de sair (.+) ou (.+)\?$/); return igual(q.answer, prob(FACES, (x) => eventoDado(a)(x) || eventoDado(b)(x))); },
  diferencaDados: (q, t) => { const d = t.includes('iguais') ? 0 : nums(t)[0]; return igual(q.answer, prob(dados2, ([a, b]) => Math.abs(a - b) === d)); },
  outrosDados: (q, t) => {
    const primo = (x) => x > 1 && [...Array(x).keys()].slice(2).every((i) => x % i);
    const k = nums(t)[0];
    const ok = t.includes('ímpar') ? ([a, b]) => (a * b) % 2 : t.includes('primo') ? ([a, b]) => primo(a + b) : t.includes('múltiplo de 3') ? ([a, b]) => (a + b) % 3 === 0
      : t.includes('menor que') ? ([a, b]) => a + b < k : ([a, b]) => a * b > k;
    return igual(q.answer, prob(dados2, ok));
  },
  peloMenosSeis: (q, t) => { const [n, k] = nums(t); return igual(q.answer, prob(dadoN(n), (c) => c.includes(k))); },
  moedasExatas: (q, t) => { const [n, k] = nums(t); return igual(q.answer, prob(Array.from({ length: 2 ** n }, (_, x) => x), (x) => x.toString(2).split('1').length - 1 === k)); },
  coresDiferentes: (q, t) => { const [a, b] = nums(t); return igual(q.answer, prob(subconjuntos(a + b, 2), ([i, j]) => (i < a) !== (j < a))); },
  pessoaNaComissao: (q, t) => { const [n, p] = nums(t); return igual(q.answer, [p, n]) && igual(q.answer, prob(subconjuntos(n, p), (s) => s.includes(0))); },
  filaLadoALado: (q, t) => igual(q.answer, prob(permut(nums(t)[0]), (p) => Math.abs(p.indexOf(0) - p.indexOf(1)) === 1)),
  exatamenteUma: (q, t) => {
    const [a, b] = nums(t), n = a + b, casos = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) casos.push([i, j]);
    return igual(q.answer, prob(casos, ([i, j]) => (i < a) !== (j < a)));
  },
  cartaOu: (q) => { const [, a, b] = q.prompt.match(/de ser (.+) <b>ou<\/b> (.+)\?$/); return igual(q.answer, prob(baralho, (c) => cartaEv(a)(c) || cartaEv(b)(c))); },
};
conferidas += conferePorGerador([...NOVAS_BASICO, ...NOVAS_INTERMEDIARIO, ...NOVAS_DIFICIL], confsP, 100);

// Banco sem repetição (PLANO.md, Etapa 2): todo tipo de Probabilidade gera pelo menos META versões diferentes.
for (const [nivel, gens] of Object.entries(GERADORES)) {
  for (const g of gens) {
    const v = contarVersoes(g);
    assert.ok(v >= META, `${nivel}/${g.name}: só ${v} versões (meta ${META}+; ver npm run variedade)`);
  }
}

// Trilha ativa no app não pode ter exemplos do molde.
if (getTrilha('probabilidade')?.ativa) {
  const textos = JSON.stringify([LICOES, Object.values(GERADORES).flat().map((g) => g())]);
  assert.ok(!textos.includes('[MODELO]'), 'a trilha está ativa, mas ainda tem exemplos [MODELO] do molde');
}

console.log(`OK probabilidade: ${total} questões e ${conferidas} conferências independentes.`);
