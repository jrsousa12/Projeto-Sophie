// Lição p3: Calculando P(A).
import { frac } from '../../../util.js';

export default {
  id: 'p3',
  titulo: 'Calculando P(A)',
  resumo: 'Probabilidade = casos favoráveis ÷ casos possíveis.',
  html: `
<p>Quando todos os resultados têm a <b>mesma chance</b> (moeda honesta, dado não viciado, bolas iguais), a probabilidade de um evento A é:</p>
<div class="formula">P(A) = ${frac('n(A)', 'n(Ω)')} = ${frac('casos favoráveis', 'casos possíveis')}</div>
<p>O resultado fica sempre entre <b>0</b> (impossível) e <b>1</b> (certo). Pode ser escrito em fração, decimal ou porcentagem: ${frac(1, 4)} = 0,25 = 25%.</p>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Uma urna tem 3 bolas vermelhas e 5 azuis. Qual a chance de sortear uma vermelha?<br>
Casos possíveis: 3 + 5 = 8 &nbsp;|&nbsp; Casos favoráveis: 3<br>
P(vermelha) = ${frac(3, 8)} = 0,375 = <b>37,5%</b>
</div>
<p>Sempre simplifique a fração: ${frac(3, 6)} = ${frac(1, 2)}.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> o denominador é o <b>total</b> de bolas (8), e não a quantidade das “outras” (5). ${frac(3, 5)} estaria errado!</div>`,
  check: {
    skill: 'p-simples', type: 'mc',
    prompt: 'Ao lançar um dado comum, qual a probabilidade de sair um número primo?',
    answer: '1/2',
    options: ['1/2', '1/3', '2/3', '4/6'],
    solution: 'Primos de 1 a 6: {2, 3, 5} → 3 casos favoráveis em 6. P = 3/6 = <b>1/2</b>. (Lembre: 1 não é primo.)',
  },
};
