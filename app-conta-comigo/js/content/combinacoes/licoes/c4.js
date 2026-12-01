// Lição c4: Combinações simples.
import { frac } from '../../../util.js';

export default {
  id: 'c4',
  titulo: 'Combinações simples',
  resumo: 'Escolher p de n quando a ordem não importa.',
  html: `
<p>Uma <b>combinação</b> de n elementos tomados p a p é a escolha de um <b>grupo</b> de p elementos entre n, sem importar a ordem.</p>
<h3>De onde vem a fórmula?</h3>
<p>Quero escolher 3 amigos, entre 5, para ir a um show. Se a ordem importasse, seria A(5, 3) = 5 · 4 · 3 = 60.</p>
<p>Mas o grupo {Ana, Bia, Caio} aparece nesses 60 em todas as suas ordens: ABC, ACB, BAC, BCA, CAB, CBA → <b>3! = 6 vezes</b>.</p>
<div class="exemplo">Grupos diferentes = ${frac('60', '6')} = <b>10</b></div>
<p>Ou seja: <b>combinação = arranjo ÷ p!</b></p>
<div class="formula">C(n, p) = ${frac('n!', 'p! · (n − p)!')}</div>
<h3>Atalho de cálculo</h3>
<p>Em cima, comece no n e desça <b>p fatores</b>. Embaixo, coloque <b>p!</b>.</p>
<div class="exemplo">C(10, 3) = ${frac('10 · 9 · 8', '3 · 2 · 1')} = ${frac('720', '6')} = <b>120</b></div>
<div class="armadilha"><b>⚠️ Armadilha:</b> C(n, p) também é escrito como n em cima de p entre parênteses. Isso <u>não</u> é uma fração: é só outra notação para combinação!</div>`,
  check: {
    skill: 'c-formula', type: 'mc',
    prompt: 'Quanto vale <b>C(6, 2)</b>?',
    options: ['15', '30', '12', '3'],
    answer: '15',
    solution: `C(6, 2) = ${frac('6 · 5', '2 · 1')} = ${frac('30', '2')} = <b>15</b>. (30 seria o arranjo A(6, 2): faltou dividir por 2!)`,
  },
};
