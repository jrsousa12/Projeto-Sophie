// Lição p3: Calculando P(A).
import { frac } from '../../../util.js';

export default {
  id: 'p3',
  titulo: 'Calculando P(A)',
  resumo: 'Probabilidade = casos favoráveis ÷ casos possíveis.',
  cartoes: [
    {
      titulo: 'A fórmula',
      html: `
<p>Quando todos os resultados têm a <b>mesma chance</b> (moeda honesta, dado não viciado, bolas iguais), a probabilidade de um evento A é:</p>
<div class="formula">P(A) = ${frac('n(A)', 'n(Ω)')} = ${frac('casos favoráveis', 'casos possíveis')}</div>`,
    },
    {
      titulo: 'De 0 a 1',
      html: `
<p>O resultado fica sempre entre <b>0</b> (impossível) e <b>1</b> (certo). Pode ser escrito em fração, decimal ou porcentagem: ${frac(1, 4)} = 0,25 = 25%.</p>`,
    },
    {
      pergunta: {
        skill: 'p-simples', type: 'mc',
        prompt: 'Qual destes números <b>não</b> pode ser uma probabilidade?',
        options: ['1,2', '0', '1', '0,5'],
        answer: '1,2',
        solution: 'Probabilidade vai de 0 a 1 (0% a 100%). <b>1,2</b> = 120% passa do certo: impossível!',
      },
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
Uma urna tem 3 bolas vermelhas e 5 azuis. Qual a chance de sortear uma vermelha?<br>
Casos possíveis: 3 + 5 = 8 &nbsp;|&nbsp; Casos favoráveis: 3<br>
P(vermelha) = ${frac(3, 8)} = 0,375 = <b>37,5%</b>
</div>
<p>Sempre simplifique a fração: ${frac(3, 6)} = ${frac(1, 2)}.</p>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> o denominador é o <b>total</b> de bolas (8), e não a quantidade das “outras” (5). ${frac(3, 5)} estaria errado!</div>`,
    },
    {
      pergunta: {
        skill: 'p-simples', type: 'mc',
        prompt: 'Uma urna tem <b>2 bolas vermelhas e 6 azuis</b>. Qual a chance de sortear uma vermelha?',
        options: ['1/4', '1/3', '3/4', '1/2'],
        answer: '1/4',
        solution: `Total: 2 + 6 = 8. P = ${frac(2, 8)} = <b>${frac(1, 4)}</b>. (1/3 seria dividir pelas azuis, 2/6: a pegadinha!)`,
      },
    },
  ],
  colinha: `
<ul>
<li><b>P(A) = favoráveis ÷ possíveis</b></li>
<li>Sempre entre 0 e 1 (0% a 100%)</li>
<li>Embaixo vai o <b>total</b>, não “os outros”</li>
<li>Simplifique a fração</li>
</ul>`,
  check: {
    skill: 'p-simples', type: 'mc',
    prompt: 'Ao lançar um dado comum, qual a probabilidade de sair um número primo?',
    answer: '1/2',
    options: ['1/2', '1/3', '2/3', '4/6'],
    solution: 'Primos de 1 a 6: {2, 3, 5} → 3 casos favoráveis em 6. P = 3/6 = <b>1/2</b>. (Lembre: 1 não é primo.)',
  },
};
