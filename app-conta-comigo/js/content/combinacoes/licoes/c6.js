// Lição c6: Problemas clássicos.
import { frac } from '../../../util.js';

export default {
  id: 'c6',
  titulo: 'Problemas clássicos',
  resumo: 'Apertos de mão, diagonais, comissões mistas e “pelo menos um”.',
  html: `
<h3>1) Apertos de mão</h3>
<p>Numa festa com 10 pessoas, todos se cumprimentam uma vez. Cada aperto é um <b>par</b> de pessoas (sem ordem):</p>
<div class="exemplo">C(10, 2) = ${frac('10 · 9', '2')} = <b>45 apertos</b></div>
<h3>2) Diagonais de um polígono</h3>
<p>Ligando 2 vértices quaisquer de um polígono de n lados, obtemos lados <b>ou</b> diagonais. Então:</p>
<div class="formula">Diagonais = C(n, 2) − n = ${frac('n(n − 3)', '2')}</div>
<div class="exemplo">Hexágono: C(6, 2) − 6 = 15 − 6 = <b>9</b></div>
<h3>3) Comissões mistas</h3>
<p>Há 5 homens e 4 mulheres. Quantas comissões com 2 homens <b>e</b> 1 mulher?</p>
<div class="exemplo">C(5, 2) · C(4, 1) = 10 · 4 = <b>40</b> &nbsp;(“e” → multiplica)</div>
<h3>4) “Pelo menos um”</h3>
<p>Comissões de 3 pessoas (dos mesmos 9) com <b>pelo menos 1 mulher</b>? Use o complementar: <b>total − nenhuma mulher</b>.</p>
<div class="exemplo">C(9, 3) − C(5, 3) = 84 − 10 = <b>74</b></div>
<h3>5) Pessoa obrigatória</h3>
<p>Comissão de 3 entre 8 pessoas, e a Ana <b>tem</b> que estar: ela já está dentro, então escolhemos as outras 2 entre as 7 restantes → C(7, 2) = <b>21</b>.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> em “pelo menos um”, não tente somar caso a caso sem cuidado. O caminho “total − nenhum” é mais curto e evita contar grupos repetidos.</div>`,
  check: {
    skill: 'c-problemas', type: 'mc',
    prompt: 'Quantas diagonais tem um pentágono?',
    options: ['5', '10', '20', '15'],
    answer: '5',
    solution: 'C(5, 2) − 5 = 10 − 5 = <b>5</b>. (10 são todos os segmentos entre vértices, mas 5 deles são lados.)',
  },
};
