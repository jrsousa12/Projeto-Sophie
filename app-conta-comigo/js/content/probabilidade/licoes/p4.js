// Lição p4: Evento complementar.
import { frac } from '../../../util.js';

export default {
  id: 'p4',
  titulo: 'Evento complementar',
  resumo: 'Às vezes é mais fácil calcular a chance de NÃO acontecer.',
  cartoes: [
    {
      titulo: 'Acontece ou não acontece',
      html: `
<p>Ou o evento acontece, ou não acontece. Por isso as duas chances somam 1 (100%):</p>
<div class="formula">P(não A) = 1 − P(A)</div>`,
    },
    {
      pergunta: {
        skill: 'p-complementar', type: 'mc',
        prompt: `A chance de Lia acertar um pênalti é ${frac(3, 5)}. Qual a chance de ela <b>errar</b>?`,
        options: ['2/5', '3/5', '5/3', '1/5'],
        answer: '2/5',
        solution: `P(errar) = 1 − ${frac(3, 5)} = ${frac(5, 5)} − ${frac(3, 5)} = <b>${frac(2, 5)}</b>.`,
      },
    },
    {
      titulo: 'O truque do “pelo menos um”',
      html: `
<p>Isso é muito útil em perguntas com “<b>pelo menos um</b>”: o contrário de “pelo menos uma cara” é “<b>nenhuma</b> cara”, que tem um caso só!</p>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
Três moedas. Qual a chance de sair <b>pelo menos uma cara</b>?<br>
n(Ω) = 2 · 2 · 2 = 8<br>
Contrário: nenhuma cara = (C, C, C) → 1 caso → P = ${frac(1, 8)}<br>
P(pelo menos uma cara) = 1 − ${frac(1, 8)} = <b>${frac(7, 8)}</b>
</div>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> não some ${frac(1, 2)} + ${frac(1, 2)} + ${frac(1, 2)} para “pelo menos uma cara”: dá ${frac(3, 2)}, mais que 1, o que é impossível! Probabilidade nunca passa de 100%.</div>`,
    },
    {
      pergunta: {
        skill: 'p-complementar', type: 'mc',
        prompt: 'Lançando <b>duas moedas</b>, qual a chance de sair <b>pelo menos uma cara</b>?',
        options: ['3/4', '1/4', '1/2', '1'],
        answer: '3/4',
        solution: `n(Ω) = 2 · 2 = 4. Nenhuma cara = (coroa, coroa): ${frac(1, 4)}. Então 1 − ${frac(1, 4)} = <b>${frac(3, 4)}</b>. (1 seria somar ${frac(1, 2)} + ${frac(1, 2)}.)`,
      },
    },
  ],
  colinha: `
<ul>
<li><b>P(não A) = 1 − P(A)</b></li>
<li>“Pelo menos um” = 1 − P(<b>nenhum</b>)</li>
<li>Probabilidade nunca passa de 1 (100%)</li>
</ul>`,
  check: {
    skill: 'p-complementar', type: 'mc',
    prompt: 'A chance de chover amanhã é 30%. Qual a chance de NÃO chover?',
    answer: '70%',
    options: ['70%', '30%', '0%', '130%'],
    solution: 'P(não chover) = 1 − 0,30 = 0,70 = <b>70%</b>.',
  },
};
