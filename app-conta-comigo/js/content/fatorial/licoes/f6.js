// Lição f6: Equações com fatorial.
import { frac } from '../../../util.js';

export default {
  id: 'f6',
  titulo: 'Equações com fatorial',
  resumo: 'Simplificar, montar a equação e descartar o que não serve.',
  cartoes: [
    {
      titulo: 'O roteiro',
      html: `
<p>Toda equação com fatorial segue o mesmo caminho:</p>
<div class="formula">Simplificar → montar a equação → resolver → descartar o que não é natural</div>
<p>Vamos resolver juntos: <b>${frac('(n + 1)!', '(n − 1)!')} = 56</b></p>`,
    },
    {
      titulo: 'Passos 1 e 2',
      html: `
<div class="exemplo">
<b>1) Simplifique:</b> ${frac('(n + 1)!', '(n − 1)!')} = (n + 1) · n<br><br>
<b>2) Monte a equação:</b> (n + 1) · n = 56 &nbsp;→&nbsp; n² + n − 56 = 0
</div>`,
    },
    {
      titulo: 'Passos 3, 4 e 5',
      html: `
<div class="exemplo">
<b>3) Bhaskara:</b> Δ = 1² − 4 · 1 · (−56) = 225, &nbsp;√Δ = 15<br>
n = ${frac('−1 ± 15', '2')} &nbsp;→&nbsp; n = 7 &nbsp;ou&nbsp; n = −8<br><br>
<b>4) Descarte:</b> n precisa ser natural, então <b>n = 7</b>.<br><br>
<b>5) Confira:</b> ${frac('8!', '6!')} = 8 · 7 = 56 ✓
</div>`,
    },
    {
      pergunta: {
        skill: 'f-equacao', type: 'mc',
        prompt: 'Por que descartamos a raiz <b>n = −8</b>?',
        options: ['Porque não existe fatorial de número negativo', 'Porque −8 não satisfaz a equação do 2º grau', 'Porque n tem que ser par', 'Porque sempre se escolhe a raiz maior'],
        answer: 'Porque não existe fatorial de número negativo',
        solution: 'O −8 resolve a equação do 2º grau, mas (−8 + 1)! = (−7)! não existe: fatorial é só para números naturais. Por isso <b>n = 7</b>.',
      },
    },
    {
      titulo: '⚡ Atalhos',
      html: `
<p><b>Consecutivos:</b> (n + 1) · n é o produto de dois números seguidos. Quais dão 56? 7 · 8! Então n = 7, sem Bhaskara.</p>
<p><b>n! = número:</b> se n! = 120, vá multiplicando: 1 · 2 = 2, · 3 = 6, · 4 = 24, · 5 = <b>120</b>. Logo n = 5.</p>`,
    },
    {
      pergunta: {
        skill: 'f-equacao', type: 'mc',
        prompt: 'Se <b>n! = 24</b>, quanto vale n?',
        options: ['4', '24', '6', '12'],
        answer: '4',
        solution: 'Multiplicando: 1 · 2 = 2, · 3 = 6, · 4 = <b>24</b>. Logo <b>n = 4</b>.',
      },
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> sempre descarte soluções negativas (ou que gerem fatorial de número negativo). Elas aparecem na conta, mas não servem!</div>`,
    },
  ],
  colinha: `
<ul>
  <li>Simplificar → montar → resolver → <b>descartar</b></li>
  <li>(n + 1) · n = 56 → consecutivos 7 · 8 → n = 7</li>
  <li>Raiz negativa não serve: não existe fatorial de negativo</li>
</ul>`,
  check: {
    skill: 'f-equacao',
    type: 'mc',
    prompt: `Se ${frac('n!', '(n − 1)!')} = 9, então n vale:`,
    options: ['9', '10', '8', '3'],
    answer: '9',
    solution: `${frac('n!', '(n − 1)!')} = ${frac('n · (n − 1)!', '(n − 1)!')} = n. Logo <b>n = 9</b>.`,
  },
};
