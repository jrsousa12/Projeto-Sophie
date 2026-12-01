// Lição f4: Frações com fatorial.
import { frac } from '../../../util.js';

export default {
  id: 'f4',
  titulo: 'Frações com fatorial',
  resumo: 'Expandir o maior até aparecer o menor e cortar.',
  cartoes: [
    {
      titulo: 'Expanda e corte',
      html: `
<p>Para simplificar uma fração com fatoriais, <b>expanda o fatorial maior até aparecer o menor</b> e depois corte.</p>
<div class="formula">${frac('a!', 'b!')} = a · (a − 1) · … · (b + 1) &nbsp;&nbsp;(com a &gt; b)</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
${frac('10!', '8!')} = ${frac('10 · 9 · 8!', '8!')} = 10 · 9 = <b>90</b>
</div>
<p>Repare: não precisamos calcular 10! (que é 3.628.800). Só expandimos até o 8! e cortamos.</p>`,
    },
    {
      pergunta: {
        skill: 'f-fracao', type: 'mc',
        prompt: `Quanto vale ${frac('12!', '10!')}?`,
        options: ['132', '2', '1,2', '12'],
        answer: '132',
        solution: `${frac('12!', '10!')} = ${frac('12 · 11 · 10!', '10!')} = 12 · 11 = <b>132</b>. (2 seria 12 − 10, e 1,2 seria 12 ÷ 10: não dá para dividir “por dentro” do fatorial.)`,
      },
    },
    {
      titulo: 'Com dois fatoriais embaixo',
      html: `
<p>Expanda o de cima até aparecer o <b>maior</b> de baixo, corte e faça o resto da conta:</p>
<div class="exemplo">
${frac('7!', '5! · 2!')} = ${frac('7 · 6 · 5!', '5! · 2!')} = ${frac('42', '2')} = <b>21</b>
</div>
<p>👀 Guarde essa conta: ela é exatamente uma <b>combinação</b>, que você vai estudar na próxima trilha!</p>`,
    },
    {
      pergunta: {
        skill: 'f-fracao', type: 'mc',
        prompt: `Quanto vale ${frac('5!', '3! · 2!')}?`,
        options: ['10', '20', '60', '5'],
        answer: '10',
        solution: `${frac('5!', '3! · 2!')} = ${frac('5 · 4 · 3!', '3! · 2!')} = ${frac('20', '2')} = <b>10</b>. (20 seria esquecer de dividir pelo 2!.)`,
      },
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> ${frac('10!', '8!')} ≠ ${frac('10', '8')}! &nbsp;e&nbsp; ${frac('6!', '3!')} ≠ 2! <br>O certo é ${frac('6!', '3!')} = 6 · 5 · 4 = 120.</div>`,
    },
  ],
  colinha: `
<ul>
  <li>Expanda o <b>maior</b> até aparecer o <b>menor</b> e corte</li>
  <li>${frac('10!', '8!')} = 10 · 9 = 90</li>
  <li>Não dá para dividir “por dentro”: ${frac('6!', '3!')} ≠ 2!</li>
</ul>`,
  check: {
    skill: 'f-fracao',
    type: 'mc',
    prompt: `Quanto vale ${frac('9!', '8!')}?`,
    options: ['9', '1', '72', '1,125'],
    answer: '9',
    solution: `${frac('9!', '8!')} = ${frac('9 · 8!', '8!')} = <b>9</b>.`,
  },
};
