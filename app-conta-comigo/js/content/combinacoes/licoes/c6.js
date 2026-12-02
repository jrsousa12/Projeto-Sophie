// Lição c6: Problemas clássicos.
import { frac } from '../../../util.js';

export default {
  id: 'c6',
  titulo: 'Problemas clássicos',
  resumo: 'Apertos de mão, diagonais, comissões mistas e “pelo menos um”.',
  cartoes: [
    {
      titulo: '1) Apertos de mão',
      html: `
<p>Numa festa com 10 pessoas, todos se cumprimentam uma vez. Cada aperto é um <b>par</b> de pessoas (sem ordem):</p>
<div class="exemplo">C(10, 2) = ${frac('10 · 9', '2')} = <b>45 apertos</b></div>`,
    },
    {
      titulo: '2) Diagonais de um polígono',
      html: `
<p>Ligando 2 vértices quaisquer de um polígono de n lados, obtemos lados <b>ou</b> diagonais. Então:</p>
<div class="formula">Diagonais = C(n, 2) − n = ${frac('n(n − 3)', '2')}</div>
<div class="exemplo">Hexágono: C(6, 2) − 6 = 15 − 6 = <b>9</b></div>`,
    },
    {
      pergunta: {
        skill: 'c-problemas', type: 'mc',
        prompt: 'Num campeonato com <b>6 times</b>, cada time joga <b>uma vez</b> contra cada um dos outros. Quantos jogos acontecem?',
        options: ['15', '30', '36', '12'],
        answer: '15',
        solution: `Cada jogo é um par de times (A × B é o mesmo jogo que B × A): C(6, 2) = ${frac('6 · 5', '2')} = <b>15</b>. (30 seria contar cada jogo duas vezes.)`,
      },
    },
    {
      titulo: '3) Comissões mistas',
      html: `
<p>Há 5 homens e 4 mulheres. Quantas comissões com 2 homens <b>e</b> 1 mulher?</p>
<div class="exemplo">C(5, 2) · C(4, 1) = 10 · 4 = <b>40</b> &nbsp;(“e” → multiplica)</div>`,
    },
    {
      titulo: '4) “Pelo menos um”',
      html: `
<p>Comissões de 3 pessoas (dos mesmos 9) com <b>pelo menos 1 mulher</b>? Use o complementar: <b>total − nenhuma mulher</b>.</p>
<div class="exemplo">C(9, 3) − C(5, 3) = 84 − 10 = <b>74</b></div>
<div class="armadilha"><b>⚠️ Armadilha:</b> em “pelo menos um”, não tente somar caso a caso sem cuidado. O caminho “total − nenhum” é mais curto e evita contar grupos repetidos.</div>`,
    },
    {
      titulo: '5) Pessoa obrigatória',
      html: `
<p>Comissão de 3 entre 8 pessoas, e a Ana <b>tem</b> que estar: ela já está dentro, então escolhemos as outras 2 entre as 7 restantes → C(7, 2) = <b>21</b>.</p>`,
    },
    {
      pergunta: {
        skill: 'c-problemas', type: 'mc',
        prompt: 'Uma equipe de 3 será escolhida entre <b>3 meninos e 3 meninas</b>. Quantas equipes têm <b>pelo menos 1 menina</b>?',
        options: ['19', '20', '9', '1'],
        answer: '19',
        solution: 'Total − nenhuma menina: C(6, 3) − C(3, 3) = 20 − 1 = <b>19</b>. (20 é o total, sem tirar a equipe só de meninos.)',
      },
    },
  ],
  colinha: `
<ul>
<li>Apertos de mão / jogos: <b>C(n, 2)</b></li>
<li>Diagonais: <b>C(n, 2) − n</b></li>
<li>“e” entre grupos: multiplique as combinações</li>
<li>“Pelo menos um”: <b>total − nenhum</b></li>
<li>Pessoa obrigatória: tire ela e escolha o resto</li>
</ul>`,
  check: {
    skill: 'c-problemas', type: 'mc',
    prompt: 'Quantas diagonais tem um pentágono?',
    options: ['5', '10', '20', '15'],
    answer: '5',
    solution: 'C(5, 2) − 5 = 10 − 5 = <b>5</b>. (10 são todos os segmentos entre vértices, mas 5 deles são lados.)',
  },
};
