// Fatorial — lições (f1 já no formato em cartões; ver js/content/CLAUDE.md).
import { frac } from '../../util.js';

export const LICOES = [
  {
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
  },
  {
    id: 'f2',
    titulo: 'Por que 0! = 1?',
    resumo: 'Os casos especiais 0! e 1!.',
    html: `
<p>Repare no padrão: 5! = 5 · <b>4!</b>, 4! = 4 · <b>3!</b>… Em geral:</p>
<div class="formula">n! = n · (n − 1)!</div>
<p>Agora vamos andar “de trás pra frente”, dividindo:</p>
<div class="exemplo">
4! = 24<br>
3! = 24 ÷ 4 = 6<br>
2! = 6 ÷ 3 = 2<br>
1! = 2 ÷ 2 = <b>1</b><br>
0! = 1 ÷ 1 = <b>1</b>
</div>
<div class="formula">0! = 1 &nbsp;&nbsp; e &nbsp;&nbsp; 1! = 1</div>
<p>Outra forma de pensar: de quantas formas dá para organizar <b>nenhum</b> objeto? Só uma: a fila vazia. 😄</p>
<p>Isso vai ser muito importante nas <b>combinações</b>: a fórmula às vezes cai em 0!, e ele precisa valer 1 para a conta dar certo.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> 0! <u>não</u> é zero! 0! = 1.</div>`,
    check: {
      skill: 'f-zero',
      type: 'mc',
      prompt: 'Quanto vale <b>0! + 1!</b>?',
      options: ['2', '1', '0', 'Não existe'],
      answer: '2',
      solution: '0! = 1 e 1! = 1, então 0! + 1! = 1 + 1 = <b>2</b>.',
    },
  },
  {
    id: 'f3',
    titulo: 'Contas com fatorial',
    resumo: 'Somar, subtrair e multiplicar sem cair em pegadinha.',
    html: `
<p>A regra de ouro: <b>calcule cada fatorial separadamente</b>. Soma e multiplicação <u>não entram</u> dentro do fatorial.</p>
<div class="exemplo">
3! + 2! = 6 + 2 = <b>8</b> &nbsp;&nbsp;(e não 5! = 120)<br>
2! · 3! = 2 · 6 = <b>12</b> &nbsp;&nbsp;(e não 6! = 720)<br>
4! − 3! = 24 − 6 = <b>18</b> &nbsp;&nbsp;(e não 1! = 1)
</div>
<h3>Truque: colocar em evidência</h3>
<p>Quando os números são grandes, use esta igualdade para achar um fator comum:</p>
<div class="formula">n! = n · (n − 1)!</div>
<div class="exemplo">
5! + 4! = 5 · 4! + 4!<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4! · (5 + 1)<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 24 · 6 = <b>144</b>
</div>
<p>Esse truque é muito útil em questões de vestibular com 10!, 20!…, em que fazer a conta direta é impossível.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> a! + b! ≠ (a + b)! &nbsp;e&nbsp; a! · b! ≠ (a · b)!</div>`,
    check: {
      skill: 'f-operacoes',
      type: 'mc',
      prompt: 'Quanto vale <b>3! + 3!</b>?',
      options: ['12', '720', '36', '9'],
      answer: '12',
      solution: '3! = 6, então 3! + 3! = 6 + 6 = <b>12</b>. (720 seria 6!, que é a pegadinha.)',
    },
  },
  {
    id: 'f4',
    titulo: 'Frações com fatorial',
    resumo: 'Expandir o maior até aparecer o menor e cortar.',
    html: `
<p>Para simplificar uma fração com fatoriais, <b>expanda o fatorial maior até aparecer o menor</b> e depois corte.</p>
<div class="formula">${frac('a!', 'b!')} = a · (a − 1) · … · (b + 1) &nbsp;&nbsp;(com a &gt; b)</div>
<div class="exemplo">
${frac('10!', '8!')} = ${frac('10 · 9 · 8!', '8!')} = 10 · 9 = <b>90</b>
</div>
<p>Repare: não precisamos calcular 10! (que é 3.628.800). Só expandimos até o 8! e cortamos.</p>
<h3>Com dois fatoriais embaixo</h3>
<div class="exemplo">
${frac('7!', '5! · 2!')} = ${frac('7 · 6 · 5!', '5! · 2!')} = ${frac('42', '2')} = <b>21</b>
</div>
<p>👀 Guarde essa conta: ela é exatamente uma <b>combinação</b>, que você vai estudar na próxima trilha!</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> ${frac('10!', '8!')} ≠ ${frac('10', '8')}! &nbsp;e&nbsp; ${frac('6!', '3!')} ≠ 2! <br>O certo é ${frac('6!', '3!')} = 6 · 5 · 4 = 120.</div>`,
    check: {
      skill: 'f-fracao',
      type: 'mc',
      prompt: `Quanto vale ${frac('9!', '8!')}?`,
      options: ['9', '1', '72', '1,125'],
      answer: '9',
      solution: `${frac('9!', '8!')} = ${frac('9 · 8!', '8!')} = <b>9</b>.`,
    },
  },
  {
    id: 'f5',
    titulo: 'Fatorial com letras',
    resumo: 'Simplificar expressões como (n + 1)! / n!.',
    html: `
<p>A mesma ideia funciona com letras. Use sempre:</p>
<div class="formula">(n + 1)! = (n + 1) · n! <br> n! = n · (n − 1) · (n − 2)!</div>
<h3>Exemplos resolvidos</h3>
<div class="exemplo">
${frac('(n + 1)!', 'n!')} = ${frac('(n + 1) · n!', 'n!')} = <b>n + 1</b><br><br>
${frac('n!', '(n − 2)!')} = ${frac('n · (n − 1) · (n − 2)!', '(n − 2)!')} = <b>n(n − 1)</b><br><br>
${frac('(n + 2)!', 'n!')} = ${frac('(n + 2)(n + 1) · n!', 'n!')} = <b>(n + 2)(n + 1)</b>
</div>
<h3>Como saber até onde expandir?</h3>
<p>Olhe para o fatorial menor e vá “descendo” o maior, um número por vez, até chegar nele.</p>
<div class="armadilha"><b>⚠️ Atenção:</b> só existe fatorial de número natural. Se aparece (n − 2)!, então n precisa ser pelo menos 2.</div>`,
    check: {
      skill: 'f-letras',
      type: 'mc',
      prompt: `Simplifique ${frac('(n + 1)!', '(n − 1)!')}`,
      options: ['(n + 1) · n', 'n + 1', '2', 'n'],
      answer: '(n + 1) · n',
      solution: `${frac('(n + 1)!', '(n − 1)!')} = ${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')} = <b>(n + 1) · n</b>.`,
    },
  },
  {
    id: 'f6',
    titulo: 'Equações com fatorial',
    resumo: 'Simplificar, montar a equação e descartar o que não serve.',
    html: `
<div class="formula">Simplificar → montar a equação → resolver → descartar o que não é natural</div>
<p>Vamos resolver juntos: <b>${frac('(n + 1)!', '(n − 1)!')} = 56</b></p>
<div class="exemplo">
<b>1) Simplifique:</b> ${frac('(n + 1)!', '(n − 1)!')} = (n + 1) · n<br><br>
<b>2) Monte a equação:</b> (n + 1) · n = 56 &nbsp;→&nbsp; n² + n − 56 = 0<br><br>
<b>3) Bhaskara:</b> Δ = 1² − 4 · 1 · (−56) = 225, &nbsp;√Δ = 15<br>
n = ${frac('−1 ± 15', '2')} &nbsp;→&nbsp; n = 7 &nbsp;ou&nbsp; n = −8<br><br>
<b>4) Descarte:</b> n precisa ser natural, então <b>n = 7</b>.<br><br>
<b>5) Confira:</b> ${frac('8!', '6!')} = 8 · 7 = 56 ✓
</div>
<h3>⚡ Atalho dos consecutivos</h3>
<p>(n + 1) · n é o produto de <b>dois números consecutivos</b>. Quais consecutivos multiplicados dão 56? 7 · 8! Então n = 7.</p>
<h3>Outro tipo: n! = número</h3>
<p>Se n! = 120, vá multiplicando: 1 · 2 = 2, · 3 = 6, · 4 = 24, · 5 = <b>120</b>. Logo n = 5.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> sempre descarte soluções negativas (ou que gerem fatorial de número negativo). Elas aparecem na conta, mas não servem!</div>`,
    check: {
      skill: 'f-equacao',
      type: 'mc',
      prompt: `Se ${frac('n!', '(n − 1)!')} = 9, então n vale:`,
      options: ['9', '10', '8', '3'],
      answer: '9',
      solution: `${frac('n!', '(n − 1)!')} = ${frac('n · (n − 1)!', '(n − 1)!')} = n. Logo <b>n = 9</b>.`,
    },
  },
];
