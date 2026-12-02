// Lição f5: Fatorial com letras.
import { frac } from '../../../util.js';

export default {
  id: 'f5',
  titulo: 'Fatorial com letras',
  resumo: 'Simplificar expressões como (n + 1)! / n!.',
  cartoes: [
    {
      titulo: 'A mesma ideia, agora com letras',
      html: `
<p>Funciona igualzinho ao que você fez com números. Use sempre:</p>
<div class="formula">(n + 1)! = (n + 1) · n! <br> n! = n · (n − 1) · (n − 2)!</div>`,
    },
    {
      titulo: 'Exemplos resolvidos',
      html: `
<div class="exemplo">
${frac('(n + 1)!', 'n!')} = ${frac('(n + 1) · n!', 'n!')} = <b>n + 1</b><br><br>
${frac('n!', '(n − 2)!')} = ${frac('n · (n − 1) · (n − 2)!', '(n − 2)!')} = <b>n(n − 1)</b><br><br>
${frac('(n + 2)!', 'n!')} = ${frac('(n + 2)(n + 1) · n!', 'n!')} = <b>(n + 2)(n + 1)</b>
</div>`,
    },
    {
      pergunta: {
        skill: 'f-letras', type: 'mc',
        prompt: `Simplifique ${frac('n!', '(n − 1)!')}`,
        options: ['n', 'n − 1', '1', 'n!'],
        answer: 'n',
        solution: `${frac('n!', '(n − 1)!')} = ${frac('n · (n − 1)!', '(n − 1)!')} = <b>n</b>.`,
      },
    },
    {
      titulo: 'Até onde expandir?',
      html: `
<p>Olhe para o fatorial <b>menor</b> e vá “descendo” o maior, um número por vez, até chegar nele. Aí é só cortar.</p>
<p>Ex.: em ${frac('(n + 3)!', '(n + 1)!')}, desça (n + 3), (n + 2)… e pare no (n + 1)!: o resultado é (n + 3)(n + 2).</p>`,
    },
    {
      pergunta: {
        skill: 'f-letras', type: 'mc',
        prompt: `Simplifique ${frac('(n + 2)!', '(n + 1)!')}`,
        options: ['n + 2', 'n + 1', '1', '(n + 2)(n + 1)'],
        answer: 'n + 2',
        solution: `${frac('(n + 2)!', '(n + 1)!')} = ${frac('(n + 2) · (n + 1)!', '(n + 1)!')} = <b>n + 2</b>. Só um degrau separa os dois.`,
      },
    },
    {
      titulo: 'Atenção',
      html: `
<div class="armadilha"><b>⚠️ Atenção:</b> só existe fatorial de número natural. Se aparece (n − 2)!, então n precisa ser pelo menos 2.</div>`,
    },
  ],
  colinha: `
<ul>
  <li><b>(n + 1)! = (n + 1) · n!</b></li>
  <li>Desça o maior até chegar no menor e corte</li>
  <li>(n − 2)! só existe se n ≥ 2</li>
</ul>`,
  check: {
    skill: 'f-letras',
    type: 'mc',
    prompt: `Simplifique ${frac('(n + 1)!', '(n − 1)!')}`,
    options: ['(n + 1) · n', 'n + 1', '2', 'n'],
    answer: '(n + 1) · n',
    solution: `${frac('(n + 1)!', '(n − 1)!')} = ${frac('(n + 1) · n · (n − 1)!', '(n − 1)!')} = <b>(n + 1) · n</b>.`,
  },
};
