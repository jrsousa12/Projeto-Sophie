// Lição c5: Propriedades e atalhos.
import { frac } from '../../../util.js';

export default {
  id: 'c5',
  titulo: 'Propriedades e atalhos',
  resumo: 'C(n, 0), C(n, 1) e as combinações complementares.',
  html: `
<h3>Casos que você calcula de cabeça</h3>
<div class="exemplo">
C(n, 0) = 1 &nbsp;→ só um jeito de não escolher ninguém<br>
C(n, n) = 1 &nbsp;→ só um jeito de escolher todo mundo<br>
C(n, 1) = n &nbsp;→ escolher 1 entre n
</div>
<h3>Combinações complementares</h3>
<div class="formula">C(n, p) = C(n, n − p)</div>
<p>Por quê? Escolher os <b>p que vão</b> é o mesmo que escolher os <b>n − p que ficam</b>.</p>
<div class="exemplo">
C(20, 18) parece difícil… mas é igual a C(20, 2):<br>
C(20, 2) = ${frac('20 · 19', '2')} = <b>190</b>
</div>
<p>💡 Sempre que o p for grande, troque por n − p antes de fazer a conta.</p>
<div class="armadilha"><b>⚠️ Lembra do 0! = 1?</b> É ele que faz a fórmula funcionar em C(n, n) = ${frac('n!', 'n! · 0!')} = 1.</div>`,
  check: {
    skill: 'c-propriedade', type: 'mc',
    prompt: 'Quanto vale <b>C(15, 13)</b>?',
    options: ['105', '210', '15', '2'],
    answer: '105',
    solution: `C(15, 13) = C(15, 2) = ${frac('15 · 14', '2')} = <b>105</b>.`,
  },
};
