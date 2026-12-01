// Lição p5: Dois dados e a tabela de dupla entrada.
import { frac } from '../../../util.js';

export default {
  id: 'p5',
  titulo: 'Dois dados e a tabela de dupla entrada',
  resumo: 'Com dois dados, são 36 resultados: monte a tabela e conte.',
  html: `
<p>Com dois dados (pense em um branco e um preto), cada resultado é um par: (1, 1), (1, 2), …, (6, 6). Pelo princípio da contagem, são 6 · 6 = <b>36</b>.</p>
<div class="formula">n(Ω) = 6 · 6 = 36 &nbsp;→&nbsp; P = ${frac('pares que servem', 36)}</div>
<p>Na tabela, cada casa mostra a soma dos dois dados:</p>
<div class="exemplo" style="overflow-x:auto">
<table class="tabela tabela-dados"><tr><th>+</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
${[1, 2, 3, 4, 5, 6].map((a) => `<tr><th>${a}</th>${[1, 2, 3, 4, 5, 6].map((b) => `<td>${a + b}</td>`).join('')}</tr>`).join('')}
</table>
</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Qual a chance de a soma dar 7?<br>
Pares: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 casos (é a diagonal da tabela!)<br>
P(soma 7) = ${frac(6, 36)} = <b>${frac(1, 6)}</b> — a soma mais provável de todas.
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> as somas de 2 a 12 <b>não</b> têm a mesma chance. Soma 2 só sai com (1,1), mas soma 7 sai de 6 jeitos. E (2,5) é diferente de (5,2)!</div>`,
  check: {
    skill: 'p-dados', type: 'mc',
    prompt: 'Lançando dois dados, qual a probabilidade de sair a soma 12?',
    answer: '1/36',
    options: ['1/36', '1/11', '1/12', '1/6'],
    solution: 'Só o par (6, 6) dá soma 12 → <b>1/36</b>. (1/11 seria tratar as 11 somas como igualmente prováveis.)',
  },
};
