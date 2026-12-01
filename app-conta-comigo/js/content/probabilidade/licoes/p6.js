// Lição p6: Probabilidade com combinações.
import { frac } from '../../../util.js';

export default {
  id: 'p6',
  titulo: 'Probabilidade com combinações',
  resumo: 'Quando a ordem não importa, conte os casos com C(n, p).',
  html: `
<p>Quando escolhemos <b>vários elementos de uma vez</b> (cartas, bolas, pessoas), contamos os casos possíveis e os favoráveis com combinações.</p>
<div class="formula">P = ${frac('C(grupo bom, p)', 'C(total, p)')}</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
De um baralho de 52 cartas, tiramos 2. Qual a chance de serem <b>dois ases</b>?<br>
Possíveis: C(52, 2) = ${frac('52 · 51', 2)} = 1.326<br>
Favoráveis: C(4, 2) = ${frac('4 · 3', 2)} = 6 (há 4 ases)<br>
P = ${frac(6, '1.326')} = <b>${frac(1, 221)}</b> ≈ 0,45%
</div>
<div class="exemplo">
<b>Mega-Sena:</b> são sorteadas 6 dezenas entre 60. Com um jogo simples:<br>
P = ${frac(1, 'C(60, 6)')} = <b>${frac(1, '50.063.860')}</b> (mais ou menos 1 em 50 milhões 😅)
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> use o <b>mesmo tipo</b> de contagem em cima e embaixo. Se em cima é combinação (ordem não importa), embaixo também precisa ser.</div>`,
  check: {
    skill: 'p-comb', type: 'mc',
    prompt: 'Uma urna tem 3 bolas brancas e 2 pretas. Tirando 2 bolas de uma vez, qual a chance de as duas serem brancas?',
    answer: '3/10',
    options: ['3/10', '3/5', '9/25', '2/5'],
    solution: 'Possíveis: C(5, 2) = 10. Favoráveis: C(3, 2) = 3. P = <b>3/10</b>. (9/25 seria com reposição.)',
  },
};
