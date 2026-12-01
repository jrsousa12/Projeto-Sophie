// Lição f2: Por que 0! = 1?

export default {
  id: 'f2',
  titulo: 'Por que 0! = 1?',
  resumo: 'Os casos especiais 0! e 1!.',
  cartoes: [
    {
      titulo: 'O padrão escondido',
      html: `
<p>Repare no padrão: 5! = 5 · <b>4!</b>, 4! = 4 · <b>3!</b>… Cada fatorial é o número vezes o fatorial do número anterior. Em geral:</p>
<div class="formula">n! = n · (n − 1)!</div>`,
    },
    {
      titulo: 'Andando de trás pra frente',
      html: `
<p>Se cada passo para cima multiplica, cada passo para baixo <b>divide</b>:</p>
<div class="exemplo">
4! = 24<br>
3! = 24 ÷ 4 = 6<br>
2! = 6 ÷ 3 = 2<br>
1! = 2 ÷ 2 = <b>1</b><br>
0! = 1 ÷ 1 = <b>1</b>
</div>
<div class="formula">0! = 1 &nbsp;&nbsp; e &nbsp;&nbsp; 1! = 1</div>`,
    },
    {
      pergunta: {
        skill: 'f-zero', type: 'mc',
        prompt: 'Sabendo que 5! = 120, quanto vale <b>4!</b>?',
        options: ['24', '115', '600', '6'],
        answer: '24',
        solution: 'Descendo um degrau, dividimos: 4! = 5! ÷ 5 = 120 ÷ 5 = <b>24</b>. (115 seria 120 − 5, e 600 seria 120 · 5.)',
      },
    },
    {
      titulo: 'Outra forma de pensar',
      html: `
<p>De quantas formas dá para organizar <b>nenhum</b> objeto? Só uma: a fila vazia. 😄</p>
<p>Isso vai ser muito importante nas <b>combinações</b>: a fórmula às vezes cai em 0!, e ele precisa valer 1 para a conta dar certo.</p>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> 0! <u>não</u> é zero! 0! = 1.</div>`,
    },
    {
      pergunta: {
        skill: 'f-zero', type: 'mc',
        prompt: 'Quanto vale <b>5 · 0!</b>?',
        options: ['5', '0', '1', '6'],
        answer: '5',
        solution: '0! = 1, então 5 · 0! = 5 · 1 = <b>5</b>. (0 seria pensar que 0! = 0, que é a pegadinha!)',
      },
    },
  ],
  colinha: `
<ul>
  <li><b>n! = n · (n − 1)!</b> (descendo, divide)</li>
  <li><b>0! = 1</b> e <b>1! = 1</b></li>
  <li>0! não é zero!</li>
</ul>`,
  check: {
    skill: 'f-zero',
    type: 'mc',
    prompt: 'Quanto vale <b>0! + 1!</b>?',
    options: ['2', '1', '0', 'Não existe'],
    answer: '2',
    solution: '0! = 1 e 1! = 1, então 0! + 1! = 1 + 1 = <b>2</b>.',
  },
};
