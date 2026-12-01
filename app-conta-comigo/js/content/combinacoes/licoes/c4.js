// Lição c4: Combinações simples.
import { frac } from '../../../util.js';

export default {
  id: 'c4',
  titulo: 'Combinações simples',
  resumo: 'Escolher p de n quando a ordem não importa.',
  cartoes: [
    {
      titulo: 'O que é uma combinação',
      html: `
<p>Uma <b>combinação</b> de n elementos tomados p a p é a escolha de um <b>grupo</b> de p elementos entre n, sem importar a ordem.</p>`,
    },
    {
      titulo: 'De onde vem a fórmula?',
      html: `
<p>Quero escolher 3 amigos, entre 5, para ir a um show. Se a ordem importasse, seria A(5, 3) = 5 · 4 · 3 = 60.</p>
<p>Mas o grupo {Ana, Bia, Caio} aparece nesses 60 em todas as suas ordens: ABC, ACB, BAC, BCA, CAB, CBA → <b>3! = 6 vezes</b>.</p>
<div class="exemplo">Grupos diferentes = ${frac('60', '6')} = <b>10</b></div>`,
    },
    {
      titulo: 'A fórmula',
      html: `
<p>Ou seja: <b>combinação = arranjo ÷ p!</b></p>
<div class="formula">C(n, p) = ${frac('n!', 'p! · (n − p)!')}</div>`,
    },
    {
      pergunta: {
        skill: 'c-formula', type: 'mc',
        prompt: 'Sabendo que A(6, 3) = 120, quanto vale <b>C(6, 3)</b>?',
        options: ['20', '120', '40', '720'],
        answer: '20',
        solution: 'Combinação = arranjo ÷ p!: C(6, 3) = 120 ÷ 3! = 120 ÷ 6 = <b>20</b>. (40 seria dividir só por 3, e não por 3!.)',
      },
    },
    {
      titulo: 'Atalho de cálculo',
      html: `
<p>Em cima, comece no n e desça <b>p fatores</b>. Embaixo, coloque <b>p!</b>.</p>
<div class="exemplo">C(10, 3) = ${frac('10 · 9 · 8', '3 · 2 · 1')} = ${frac('720', '6')} = <b>120</b></div>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> C(n, p) também é escrito como n em cima de p entre parênteses. Isso <u>não</u> é uma fração: é só outra notação para combinação!</div>`,
    },
    {
      pergunta: {
        skill: 'c-formula', type: 'mc',
        prompt: 'De quantas formas dá para escolher <b>2 sabores</b> de pizza entre 5 para uma pizza meio a meio?',
        options: ['10', '20', '25', '7'],
        answer: '10',
        solution: `Meio calabresa e meio queijo é a mesma pizza que meio queijo e meio calabresa: combinação. C(5, 2) = ${frac('5 · 4', '2')} = <b>10</b>. (20 seria o arranjo.)`,
      },
    },
  ],
  colinha: `
<ul>
<li>Combinação: a ordem <b>não</b> importa</li>
<li><b>C(n, p) = A(n, p) ÷ p!</b></li>
<li>Em cima, desça p fatores a partir do n; embaixo, p!</li>
</ul>`,
  check: {
    skill: 'c-formula', type: 'mc',
    prompt: 'Quanto vale <b>C(6, 2)</b>?',
    options: ['15', '30', '12', '3'],
    answer: '15',
    solution: `C(6, 2) = ${frac('6 · 5', '2 · 1')} = ${frac('30', '2')} = <b>15</b>. (30 seria o arranjo A(6, 2): faltou dividir por 2!)`,
  },
};
