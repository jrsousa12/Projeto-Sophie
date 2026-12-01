// Lição c3: Arranjos simples.
import { frac } from '../../../util.js';

export default {
  id: 'c3',
  titulo: 'Arranjos simples',
  resumo: 'Escolher p de n quando a ordem importa.',
  html: `
<p>Um <b>arranjo</b> de n elementos tomados p a p é uma escolha <b>ordenada</b> de p elementos entre n.</p>
<p>Pelo princípio da contagem: n opções para o 1º lugar, n − 1 para o 2º, … até completar p lugares.</p>
<div class="formula">A(n, p) = n · (n − 1) · … (p fatores) = ${frac('n!', '(n − p)!')}</div>
<h3>Exemplo resolvido</h3>
<p>Numa corrida com 8 atletas, de quantas formas pode ficar o pódio (ouro, prata e bronze)?</p>
<div class="exemplo">
Ouro: 8 opções · Prata: 7 · Bronze: 6<br>
A(8, 3) = 8 · 7 · 6 = <b>336</b><br>
Pela fórmula: ${frac('8!', '5!')} = ${frac('8 · 7 · 6 · 5!', '5!')} = 336 ✓
</div>
<p>💡 Na prática, é mais rápido usar o princípio da contagem: <b>comece no n e desça p fatores</b>.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> no arranjo <u>não</u> se divide por nada. A divisão por p! é exclusiva da <b>combinação</b> (próxima lição).</div>`,
  check: {
    skill: 'c-arranjo', type: 'mc',
    prompt: 'Uma turma de 10 alunos vai eleger presidente e vice. Quantos resultados são possíveis?',
    options: ['90', '45', '20', '100'],
    answer: '90',
    solution: 'Os cargos são diferentes (arranjo): 10 opções para presidente e 9 para vice → 10 · 9 = <b>90</b>.',
  },
};
