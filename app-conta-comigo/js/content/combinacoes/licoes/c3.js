// Lição c3: Arranjos simples.
import { frac } from '../../../util.js';

export default {
  id: 'c3',
  titulo: 'Arranjos simples',
  resumo: 'Escolher p de n quando a ordem importa.',
  cartoes: [
    {
      titulo: 'O que é um arranjo',
      html: `
<p>Um <b>arranjo</b> de n elementos tomados p a p é uma escolha <b>ordenada</b> de p elementos entre n.</p>
<p>Pelo princípio da contagem: n opções para o 1º lugar, n − 1 para o 2º, … até completar p lugares.</p>
<div class="formula">A(n, p) = n · (n − 1) · … (p fatores) = ${frac('n!', '(n − p)!')}</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<p>Numa corrida com 8 atletas, de quantas formas pode ficar o pódio (ouro, prata e bronze)?</p>
<div class="exemplo">
Ouro: 8 opções · Prata: 7 · Bronze: 6<br>
A(8, 3) = 8 · 7 · 6 = <b>336</b><br>
Pela fórmula: ${frac('8!', '5!')} = ${frac('8 · 7 · 6 · 5!', '5!')} = 336 ✓
</div>`,
    },
    {
      titulo: 'O jeito rápido',
      html: `
<p>💡 Na prática, é mais rápido usar o princípio da contagem: <b>comece no n e desça p fatores</b>.</p>
<div class="exemplo">A(5, 2) = 5 · 4 = <b>20</b> &nbsp;(2 fatores)<br>A(6, 3) = 6 · 5 · 4 = <b>120</b> &nbsp;(3 fatores)</div>`,
    },
    {
      pergunta: {
        skill: 'c-arranjo', type: 'mc',
        prompt: 'Quanto vale <b>A(7, 2)</b>?',
        options: ['42', '21', '14', '49'],
        answer: '42',
        solution: 'Comece no 7 e desça 2 fatores: 7 · 6 = <b>42</b>. (21 seria dividir por 2, como na combinação; 49 seria 7 · 7, repetindo.)',
      },
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> no arranjo <u>não</u> se divide por nada. A divisão por p! é exclusiva da <b>combinação</b> (próxima lição).</div>`,
    },
    {
      pergunta: {
        skill: 'c-arranjo', type: 'mc',
        prompt: 'Quantos números de <b>3 algarismos distintos</b> dá para formar com os algarismos 1, 2, 3, 4 e 5?',
        options: ['60', '10', '125', '15'],
        answer: '60',
        solution: 'Ordem importa (123 ≠ 321) e não pode repetir: 5 · 4 · 3 = <b>60</b>. (125 seria com repetição, 5 · 5 · 5; 10 seria a combinação.)',
      },
    },
  ],
  colinha: `
<ul>
<li>Arranjo: a <b>ordem importa</b></li>
<li><b>A(n, p)</b>: comece no n e desça p fatores</li>
<li>No arranjo <b>não</b> se divide por p!</li>
</ul>`,
  check: {
    skill: 'c-arranjo', type: 'mc',
    prompt: 'Uma turma de 10 alunos vai eleger presidente e vice. Quantos resultados são possíveis?',
    options: ['90', '45', '20', '100'],
    answer: '90',
    solution: 'Os cargos são diferentes (arranjo): 10 opções para presidente e 9 para vice → 10 · 9 = <b>90</b>.',
  },
};
