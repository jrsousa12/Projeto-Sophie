// Lição f1: O que é fatorial?

export default {
  id: 'f1',
  titulo: 'O que é fatorial?',
  resumo: 'A definição de n! e de onde ela vem.',
  cartoes: [
    {
      titulo: 'O que é?',
      html: `
<p>O <b>fatorial</b> de um número natural <i>n</i>, escrito <b>n!</b>, é a multiplicação de todos os números naturais de <i>n</i> até 1 (para <i>n</i> ≥ 2).</p>
<div class="formula">n! = n · (n − 1) · (n − 2) · … · 3 · 2 · 1</div>
<p>Os casos <b>0! = 1</b> e <b>1! = 1</b> são especiais: a gente vê por que na próxima lição.</p>`,
    },
    {
      titulo: 'De onde vem essa ideia?',
      html: `
<p>Imagine 3 livros (A, B e C) para arrumar em fila na estante. De quantas formas dá para fazer isso?</p>
<ul>
<li>Para a <b>1ª posição</b> há 3 opções;</li>
<li>para a <b>2ª</b>, sobram 2;</li>
<li>para a <b>3ª</b>, sobra 1.</li>
</ul>
<p>Total: 3 · 2 · 1 = <b>6</b> formas (ABC, ACB, BAC, BCA, CAB, CBA). Ou seja, <b>3! = 6</b>.</p>
<p><b>n! é o número de jeitos de organizar n objetos diferentes em fila.</b></p>`,
    },
    {
      titulo: 'Brinque com o n',
      html: `<p>Arraste o controle e veja quantos jeitos existem de arrumar os livros. Repare como o número dispara!</p>`,
      peca: { tipo: 'fatorial', inicio: 3, max: 10, objeto: '📚', nome: 'livros' },
    },
    {
      pergunta: {
        skill: 'f-calculo', type: 'mc',
        prompt: 'De quantas formas dá para pendurar <b>4 fotos diferentes</b> em fila na parede?',
        options: ['24', '16', '10', '4'],
        answer: '24',
        solution: 'São 4 opções para a 1ª posição, 3 para a 2ª, 2 para a 3ª e 1 para a última: 4 · 3 · 2 · 1 = 4! = <b>24</b>.',
      },
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">5! = 5 · 4 · 3 · 2 · 1 = 20 · 3 · 2 · 1 = 60 · 2 = <b>120</b></div>
<p>Tabela para ir decorando:</p>
<table class="tabela">
<tr><th>n</th><th>n!</th></tr>
<tr><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td></tr><tr><td>3</td><td>6</td></tr>
<tr><td>4</td><td>24</td></tr><tr><td>5</td><td>120</td></tr><tr><td>6</td><td>720</td></tr>
<tr><td>7</td><td>5.040</td></tr><tr><td>8</td><td>40.320</td></tr>
</table>
<p>Repare como cresce rápido: 10! já é 3.628.800!</p>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> o “!” vale só para o número imediatamente antes dele. <br>2 · 3! = 2 · 6 = <b>12</b>, e <u>não</u> 6! = 720.</div>`,
    },
    {
      pergunta: {
        skill: 'f-calculo', type: 'mc',
        prompt: 'Quanto vale <b>2 · 3!</b>?',
        options: ['12', '720', '6', '5'],
        answer: '12',
        solution: 'Primeiro o fatorial: 3! = 6. Depois a multiplicação: 2 · 6 = <b>12</b>. (720 seria 6!, como se o “!” valesse para 2 · 3.)',
      },
    },
  ],
  colinha: `
<ul>
<li><b>n! = n · (n − 1) · … · 2 · 1</b></li>
<li>n! = número de jeitos de arrumar <b>n coisas diferentes em fila</b></li>
<li>0! = 1 e 1! = 1</li>
<li>O “!” vale só para o número colado nele: 2 · 3! = 12</li>
</ul>`,
  check: {
    skill: 'f-calculo',
    type: 'mc',
    prompt: 'Quanto vale <b>4!</b>?',
    options: ['24', '10', '16', '4'],
    answer: '24',
    solution: '4! = 4 · 3 · 2 · 1 = <b>24</b>. (10 seria 4 + 3 + 2 + 1: fatorial é multiplicação, não soma!)',
  },
};
