// Lição p6: Probabilidade com combinações.
import { frac } from '../../../util.js';

export default {
  id: 'p6',
  titulo: 'Probabilidade com combinações',
  resumo: 'Quando a ordem não importa, conte os casos com C(n, p).',
  cartoes: [
    {
      titulo: 'Juntando os dois assuntos',
      html: `
<p>Quando escolhemos <b>vários elementos de uma vez</b> (cartas, bolas, pessoas), contamos os casos possíveis e os favoráveis com combinações.</p>
<div class="formula">P = ${frac('C(grupo bom, p)', 'C(total, p)')}</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
De um baralho de 52 cartas, tiramos 2. Qual a chance de serem <b>dois ases</b>?<br>
Possíveis: C(52, 2) = ${frac('52 · 51', 2)} = 1.326<br>
Favoráveis: C(4, 2) = ${frac('4 · 3', 2)} = 6 (há 4 ases)<br>
P = ${frac(6, '1.326')} = <b>${frac(1, 221)}</b> ≈ 0,45%
</div>`,
    },
    {
      pergunta: {
        skill: 'p-comb', type: 'mc',
        prompt: 'Uma urna tem <b>4 bolas azuis e 2 verdes</b>. Tirando 2 bolas de uma vez, qual a chance de as duas serem verdes?',
        options: ['1/15', '1/3', '1/9', '2/15'],
        answer: '1/15',
        solution: `Possíveis: C(6, 2) = 15. Favoráveis: C(2, 2) = 1. P = <b>${frac(1, 15)}</b>. (${frac(1, 9)} seria com reposição: ${frac(2, 6)} · ${frac(2, 6)}.)`,
      },
    },
    {
      titulo: 'E a Mega-Sena?',
      html: `
<div class="exemplo">
São sorteadas 6 dezenas entre 60. Com um jogo simples:<br>
P = ${frac(1, 'C(60, 6)')} = <b>${frac(1, '50.063.860')}</b> (mais ou menos 1 em 50 milhões 😅)
</div>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> use o <b>mesmo tipo</b> de contagem em cima e embaixo. Se em cima é combinação (ordem não importa), embaixo também precisa ser.</div>`,
    },
    {
      pergunta: {
        skill: 'p-comb', type: 'mc',
        prompt: 'Vão sortear <b>2 pessoas</b> entre 5 amigos para ganhar ingressos. Qual a chance de a <b>Ana</b> (uma das 5) ser sorteada?',
        options: ['2/5', '1/5', '1/10', '4/5'],
        answer: '2/5',
        solution: `Possíveis: C(5, 2) = 10. Favoráveis: Ana já está dentro, falta escolher 1 entre os outros 4 → C(4, 1) = 4. P = ${frac(4, 10)} = <b>${frac(2, 5)}</b>. (${frac(1, 5)} seria se só 1 pessoa fosse sorteada.)`,
      },
    },
  ],
  colinha: `
<ul>
<li>P = <b>C(grupo bom, p) ÷ C(total, p)</b></li>
<li>Mesmo tipo de contagem em cima e embaixo</li>
<li>Tirar “de uma vez” = sem reposição</li>
</ul>`,
  check: {
    skill: 'p-comb', type: 'mc',
    prompt: 'Uma urna tem 3 bolas brancas e 2 pretas. Tirando 2 bolas de uma vez, qual a chance de as duas serem brancas?',
    answer: '3/10',
    options: ['3/10', '3/5', '9/25', '2/5'],
    solution: 'Possíveis: C(5, 2) = 10. Favoráveis: C(3, 2) = 3. P = <b>3/10</b>. (9/25 seria com reposição.)',
  },
};
