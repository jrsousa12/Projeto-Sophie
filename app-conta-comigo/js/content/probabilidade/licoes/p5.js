// Lição p5: Dois dados e a tabela de dupla entrada.
import { frac } from '../../../util.js';

const D = [1, 2, 3, 4, 5, 6];

export default {
  id: 'p5',
  titulo: 'Dois dados e a tabela de dupla entrada',
  resumo: 'Com dois dados, são 36 resultados: monte a tabela e conte.',
  cartoes: [
    {
      titulo: '36 resultados',
      html: `
<p>Com dois dados (pense em um branco e um preto), cada resultado é um par: (1, 1), (1, 2), …, (6, 6). Pelo princípio da contagem, são 6 · 6 = <b>36</b>.</p>
<div class="formula">n(Ω) = 6 · 6 = 36 &nbsp;→&nbsp; P = ${frac('pares que servem', 36)}</div>`,
    },
    {
      titulo: 'A tabela das somas',
      html: `
<p>Na tabela, cada casa mostra a soma dos dois dados:</p>
<div class="exemplo" style="overflow-x:auto">
<table class="tabela tabela-dados"><tr><th>+</th>${D.map((b) => `<th>${b}</th>`).join('')}</tr>
${D.map((a) => `<tr><th>${a}</th>${D.map((b) => `<td>${a + b}</td>`).join('')}</tr>`).join('')}
</table>
</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
Qual a chance de a soma dar 7?<br>
Pares: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 casos (é a diagonal da tabela!)<br>
P(soma 7) = ${frac(6, 36)} = <b>${frac(1, 6)}</b>, a soma mais provável de todas.
</div>`,
    },
    {
      pergunta: {
        skill: 'p-dados', type: 'mc',
        prompt: 'Lançando dois dados, quantos pares dão <b>soma 8</b>?',
        options: ['5', '3', '4', '6'],
        answer: '5',
        solution: '(2,6), (3,5), (4,4), (5,3), (6,2) → <b>5</b> pares. (3 seria esquecer que (2,6) e (6,2) são diferentes.)',
      },
    },
    {
      titulo: 'Sua vez: marque na tabela',
      html: '<p>Toque nas casas em que o evento acontece e veja a probabilidade:</p>',
      peca: {
        tipo: 'dados',
        desafios: [
          { texto: 'a soma é 10', teste: (a, b) => a + b === 10 },
          { texto: 'a soma é maior que 9', teste: (a, b) => a + b > 9 },
          { texto: 'pelo menos um dado mostra 6', teste: (a, b) => a === 6 || b === 6 },
        ],
      },
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> as somas de 2 a 12 <b>não</b> têm a mesma chance. Soma 2 só sai com (1,1), mas soma 7 sai de 6 jeitos. E (2,5) é diferente de (5,2)!</div>`,
    },
    {
      pergunta: {
        skill: 'p-dados', type: 'mc',
        prompt: 'Lançando dois dados, qual a chance de os dois mostrarem o <b>mesmo número</b>?',
        options: ['1/6', '1/36', '1/11', '1/3'],
        answer: '1/6',
        solution: `Pares iguais: (1,1), (2,2), …, (6,6) → 6 casos. P = ${frac(6, 36)} = <b>${frac(1, 6)}</b>. (1/36 seria contar só um par.)`,
      },
    },
  ],
  colinha: `
<ul>
<li>Dois dados: <b>36</b> pares (6 · 6)</li>
<li>Conte os pares na tabela e divida por 36</li>
<li>(2,5) ≠ (5,2): os dois contam</li>
<li>Soma 7 é a mais provável (${frac(1, 6)})</li>
</ul>`,
  check: {
    skill: 'p-dados', type: 'mc',
    prompt: 'Lançando dois dados, qual a probabilidade de sair a soma 12?',
    answer: '1/36',
    options: ['1/36', '1/11', '1/12', '1/6'],
    solution: 'Só o par (6, 6) dá soma 12 → <b>1/36</b>. (1/11 seria tratar as 11 somas como igualmente prováveis.)',
  },
};
