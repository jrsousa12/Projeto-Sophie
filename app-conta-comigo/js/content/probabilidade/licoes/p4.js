// Lição p4: Evento complementar.
import { frac } from '../../../util.js';

export default {
  id: 'p4',
  titulo: 'Evento complementar',
  resumo: 'Às vezes é mais fácil calcular a chance de NÃO acontecer.',
  html: `
<p>Ou o evento acontece, ou não acontece. Por isso as duas chances somam 1 (100%):</p>
<div class="formula">P(não A) = 1 − P(A)</div>
<p>Isso é muito útil em perguntas com “<b>pelo menos um</b>”: o contrário de “pelo menos uma cara” é “<b>nenhuma</b> cara”, que tem um caso só!</p>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Três moedas. Qual a chance de sair <b>pelo menos uma cara</b>?<br>
n(Ω) = 2 · 2 · 2 = 8<br>
Contrário: nenhuma cara = (C, C, C) → 1 caso → P = ${frac(1, 8)}<br>
P(pelo menos uma cara) = 1 − ${frac(1, 8)} = <b>${frac(7, 8)}</b>
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> não some ${frac(1, 2)} + ${frac(1, 2)} + ${frac(1, 2)} para “pelo menos uma cara”: dá ${frac(3, 2)}, mais que 1, o que é impossível! Probabilidade nunca passa de 100%.</div>`,
  check: {
    skill: 'p-complementar', type: 'mc',
    prompt: 'A chance de chover amanhã é 30%. Qual a chance de NÃO chover?',
    answer: '70%',
    options: ['70%', '30%', '0%', '130%'],
    solution: 'P(não chover) = 1 − 0,30 = 0,70 = <b>70%</b>.',
  },
};
