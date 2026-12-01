// Lição f3: Contas com fatorial.

export default {
  id: 'f3',
  titulo: 'Contas com fatorial',
  resumo: 'Somar, subtrair e multiplicar sem cair em pegadinha.',
  cartoes: [
    {
      titulo: 'A regra de ouro',
      html: `
<p><b>Calcule cada fatorial separadamente.</b> Soma e multiplicação <u>não entram</u> dentro do fatorial.</p>
<div class="exemplo">
3! + 2! = 6 + 2 = <b>8</b> &nbsp;&nbsp;(e não 5! = 120)<br>
2! · 3! = 2 · 6 = <b>12</b> &nbsp;&nbsp;(e não 6! = 720)<br>
4! − 3! = 24 − 6 = <b>18</b> &nbsp;&nbsp;(e não 1! = 1)
</div>`,
    },
    {
      pergunta: {
        skill: 'f-operacoes', type: 'mc',
        prompt: 'Quanto vale <b>2! + 4!</b>?',
        options: ['26', '720', '48', '6'],
        answer: '26',
        solution: '2! = 2 e 4! = 24, então 2! + 4! = 2 + 24 = <b>26</b>. (720 seria 6!, como se desse para somar dentro do fatorial.)',
      },
    },
    {
      titulo: 'Truque: colocar em evidência',
      html: `
<p>Quando os números são grandes, use esta igualdade para achar um fator comum:</p>
<div class="formula">n! = n · (n − 1)!</div>
<div class="exemplo">
5! + 4! = 5 · 4! + 4!<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4! · (5 + 1)<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 24 · 6 = <b>144</b>
</div>
<p>Esse truque salva em questões de vestibular com 10!, 20!…, em que fazer a conta direta é impossível.</p>`,
    },
    {
      pergunta: {
        skill: 'f-operacoes', type: 'mc',
        prompt: 'Colocando em evidência, <b>6! − 5!</b> é igual a:',
        options: ['5 · 5!', '1!', '6 · 5!', '5!'],
        answer: '5 · 5!',
        solution: '6! − 5! = 6 · 5! − 1 · 5! = 5! · (6 − 1) = <b>5 · 5!</b> (que dá 600). (1! seria subtrair dentro do fatorial.)',
      },
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> a! + b! ≠ (a + b)! &nbsp;e&nbsp; a! · b! ≠ (a · b)!</div>`,
    },
  ],
  colinha: `
<ul>
  <li>Calcule <b>cada fatorial separado</b>: 3! + 2! = 6 + 2 = 8</li>
  <li>a! + b! ≠ (a + b)! e a! · b! ≠ (a · b)!</li>
  <li>Números grandes: evidência. 5! + 4! = 4! · (5 + 1)</li>
</ul>`,
  check: {
    skill: 'f-operacoes',
    type: 'mc',
    prompt: 'Quanto vale <b>3! + 3!</b>?',
    options: ['12', '720', '36', '9'],
    answer: '12',
    solution: '3! = 6, então 3! + 3! = 6 + 6 = <b>12</b>. (720 seria 6!, que é a pegadinha.)',
  },
};
