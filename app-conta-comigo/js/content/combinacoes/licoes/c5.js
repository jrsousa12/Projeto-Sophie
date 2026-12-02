// Lição c5: Propriedades e atalhos.
import { frac } from '../../../util.js';

export default {
  id: 'c5',
  titulo: 'Propriedades e atalhos',
  resumo: 'C(n, 0), C(n, 1) e as combinações complementares.',
  cartoes: [
    {
      titulo: 'Casos de cabeça',
      html: `
<div class="exemplo">
C(n, 0) = 1 &nbsp;→ só um jeito de não escolher ninguém<br>
C(n, n) = 1 &nbsp;→ só um jeito de escolher todo mundo<br>
C(n, 1) = n &nbsp;→ escolher 1 entre n
</div>`,
    },
    {
      pergunta: {
        skill: 'c-propriedade', type: 'mc',
        prompt: 'Quanto vale <b>C(9, 9) + C(9, 1)</b>?',
        options: ['10', '9', '18', '1'],
        answer: '10',
        solution: 'C(9, 9) = 1 (escolher todos) e C(9, 1) = 9. Somando: 1 + 9 = <b>10</b>.',
      },
    },
    {
      titulo: 'Combinações complementares',
      html: `
<div class="formula">C(n, p) = C(n, n − p)</div>
<p>Por quê? Escolher os <b>p que vão</b> é o mesmo que escolher os <b>n − p que ficam</b>.</p>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
C(20, 18) parece difícil… mas é igual a C(20, 2):<br>
C(20, 2) = ${frac('20 · 19', '2')} = <b>190</b>
</div>
<p>💡 Sempre que o p for grande, troque por n − p antes de fazer a conta.</p>`,
    },
    {
      pergunta: {
        skill: 'c-propriedade', type: 'mc',
        prompt: 'Qual destas é igual a <b>C(12, 9)</b>?',
        options: ['C(12, 3)', 'C(9, 12)', 'C(12, 1)', 'C(3, 9)'],
        answer: 'C(12, 3)',
        solution: 'Complementar: C(12, 9) = C(12, 12 − 9) = <b>C(12, 3)</b>. Escolher 9 que vão é o mesmo que escolher 3 que ficam.',
      },
    },
    {
      titulo: 'Lembra do 0!?',
      html: `
<div class="armadilha"><b>⚠️ Lembra do 0! = 1?</b> É ele que faz a fórmula funcionar em C(n, n) = ${frac('n!', 'n! · 0!')} = 1. Se 0! fosse zero, a conta dividiria por zero!</div>`,
    },
  ],
  colinha: `
<ul>
<li><b>C(n, 0) = C(n, n) = 1</b> e <b>C(n, 1) = n</b></li>
<li><b>C(n, p) = C(n, n − p)</b>: escolher quem vai = escolher quem fica</li>
<li>p grande? Troque por n − p antes da conta</li>
</ul>`,
  check: {
    skill: 'c-propriedade', type: 'mc',
    prompt: 'Quanto vale <b>C(15, 13)</b>?',
    options: ['105', '210', '15', '2'],
    answer: '105',
    solution: `C(15, 13) = C(15, 2) = ${frac('15 · 14', '2')} = <b>105</b>.`,
  },
};
