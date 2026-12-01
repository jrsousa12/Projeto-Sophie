// Probabilidade — lições (p1 já no formato em cartões; ver js/content/CLAUDE.md).
// Estrutura obrigatória do html: explicação → .formula → .exemplo → .armadilha (ver js/content/CLAUDE.md).
import { frac } from '../../util.js';

export const LICOES = [
  {
    id: 'p1',
    titulo: 'Experimento aleatório e espaço amostral',
    resumo: 'Antes de calcular chances, liste tudo o que pode acontecer.',
    cartoes: [
      {
        titulo: 'Experimento aleatório',
        html: `
<p>Um <b>experimento aleatório</b> é algo que, repetido nas mesmas condições, pode dar resultados diferentes: lançar uma moeda, rolar um dado, sortear uma bola de uma urna.</p>
<p>O <b>espaço amostral</b> (letra Ω, “ômega”) é o conjunto de <b>todos</b> os resultados possíveis. O número de elementos dele é n(Ω).</p>
<div class="formula">Ω = { todos os resultados possíveis } &nbsp;→&nbsp; n(Ω) = quantos são</div>`,
      },
      {
        titulo: 'Exemplo resolvido',
        html: `
<div class="exemplo">
Uma moeda: Ω = {cara, coroa} → n(Ω) = 2<br>
Um dado: Ω = {1, 2, 3, 4, 5, 6} → n(Ω) = 6<br>
Duas moedas: Ω = {(K, K), (K, C), (C, K), (C, C)} → n(Ω) = 4<br>
Pelo princípio da contagem: 3 moedas → 2 · 2 · 2 = <b>8 resultados</b>
</div>`,
      },
      {
        pergunta: {
          skill: 'p-espaco', type: 'mc',
          prompt: 'Lançamos <b>3 moedas</b>. Quantos elementos tem o espaço amostral?',
          options: ['8', '6', '3', '9'],
          answer: '8',
          solution: 'Cada moeda tem 2 resultados e elas caem juntas: 2 · 2 · 2 = <b>8</b>. (6 seria 3 · 2; 3 seria contar só as moedas.)',
        },
      },
      {
        titulo: 'Dois dados: 36 resultados',
        html: `<p>Com dois dados, o 1º tem 6 resultados e o 2º também: 6 · 6 = <b>36</b>. Cada casa da tabela é um resultado (1º dado, 2º dado). Toque nas casas do evento:</p>`,
        peca: {
          tipo: 'dados',
          desafios: [
            { texto: 'a soma é 7', teste: (a, b) => a + b === 7 },
            { texto: 'os dois números são iguais', teste: (a, b) => a === b },
            { texto: 'a soma é 4', teste: (a, b) => a + b === 4 },
          ],
        },
      },
      {
        titulo: 'Cuidado com a pegadinha',
        html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> (cara, coroa) e (coroa, cara) são resultados <b>diferentes</b>! Pense nas moedas com cores diferentes: a azul deu cara e a vermelha deu coroa não é o mesmo que o contrário.</div>`,
      },
    ],
    colinha: `
<ul>
  <li><b>Ω</b> = todos os resultados possíveis; <b>n(Ω)</b> = quantos são</li>
  <li>Coisas que acontecem juntas: multiplique (2 moedas: 2 · 2 = 4; 2 dados: 6 · 6 = 36)</li>
  <li>(cara, coroa) e (coroa, cara) são resultados diferentes</li>
</ul>`,
    check: {
      skill: 'p-espaco', type: 'mc',
      prompt: 'Lançamos uma moeda e um dado ao mesmo tempo. Quantos elementos tem o espaço amostral?',
      answer: '12',
      options: ['12', '8', '6', '36'],
      solution: 'Moeda (2) e dado (6) acontecem juntos → 2 · 6 = <b>12</b> resultados.',
    },
  },
  {
    id: 'p2',
    titulo: 'Eventos',
    resumo: 'Evento é uma parte do espaço amostral: o que você quer que aconteça.',
    html: `
<p>Um <b>evento</b> é qualquer subconjunto do espaço amostral. No dado, “sair número par” é o evento A = {2, 4, 6}.</p>
<ul>
<li><b>Evento certo:</b> é o próprio Ω (sempre acontece). Ex.: “sair número menor que 7” no dado.</li>
<li><b>Evento impossível:</b> é o conjunto vazio ∅ (nunca acontece). Ex.: “sair 8” no dado.</li>
<li><b>Evento complementar</b> de A (Ā ou “não A”): tudo o que está em Ω e <b>não</b> está em A.</li>
</ul>
<div class="formula">A ∪ Ā = Ω &nbsp;&nbsp;e&nbsp;&nbsp; n(A) + n(Ā) = n(Ω)</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Dado: Ω = {1, 2, 3, 4, 5, 6}<br>
A = “sair um número maior que 4” = {5, 6} → n(A) = 2<br>
Ā = “sair um número menor ou igual a 4” = {1, 2, 3, 4} → n(Ā) = 4<br>
Conferindo: 2 + 4 = 6 = n(Ω) ✔️
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> o contrário de “maior que 4” é “<b>menor ou igual</b> a 4”, e não “menor que 4”. O 4 não pode sumir!</div>`,
    check: {
      skill: 'p-eventos', type: 'mc',
      prompt: 'No lançamento de um dado comum, o evento “sair um número maior que 6” é:',
      answer: 'impossível',
      options: ['impossível', 'certo', 'complementar', 'provável'],
      solution: 'O dado só vai até 6, então esse evento nunca acontece: é o conjunto vazio → <b>impossível</b>.',
    },
  },
  {
    id: 'p3',
    titulo: 'Calculando P(A)',
    resumo: 'Probabilidade = casos favoráveis ÷ casos possíveis.',
    html: `
<p>Quando todos os resultados têm a <b>mesma chance</b> (moeda honesta, dado não viciado, bolas iguais), a probabilidade de um evento A é:</p>
<div class="formula">P(A) = ${frac('n(A)', 'n(Ω)')} = ${frac('casos favoráveis', 'casos possíveis')}</div>
<p>O resultado fica sempre entre <b>0</b> (impossível) e <b>1</b> (certo). Pode ser escrito em fração, decimal ou porcentagem: ${frac(1, 4)} = 0,25 = 25%.</p>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Uma urna tem 3 bolas vermelhas e 5 azuis. Qual a chance de sortear uma vermelha?<br>
Casos possíveis: 3 + 5 = 8 &nbsp;|&nbsp; Casos favoráveis: 3<br>
P(vermelha) = ${frac(3, 8)} = 0,375 = <b>37,5%</b>
</div>
<p>Sempre simplifique a fração: ${frac(3, 6)} = ${frac(1, 2)}.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> o denominador é o <b>total</b> de bolas (8), e não a quantidade das “outras” (5). ${frac(3, 5)} estaria errado!</div>`,
    check: {
      skill: 'p-simples', type: 'mc',
      prompt: 'Ao lançar um dado comum, qual a probabilidade de sair um número primo?',
      answer: '1/2',
      options: ['1/2', '1/3', '2/3', '4/6'],
      solution: 'Primos de 1 a 6: {2, 3, 5} → 3 casos favoráveis em 6. P = 3/6 = <b>1/2</b>. (Lembre: 1 não é primo.)',
    },
  },
  {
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
  },
  {
    id: 'p5',
    titulo: 'Dois dados e a tabela de dupla entrada',
    resumo: 'Com dois dados, são 36 resultados: monte a tabela e conte.',
    html: `
<p>Com dois dados (pense em um branco e um preto), cada resultado é um par: (1, 1), (1, 2), …, (6, 6). Pelo princípio da contagem, são 6 · 6 = <b>36</b>.</p>
<div class="formula">n(Ω) = 6 · 6 = 36 &nbsp;→&nbsp; P = ${frac('pares que servem', 36)}</div>
<p>Na tabela, cada casa mostra a soma dos dois dados:</p>
<div class="exemplo" style="overflow-x:auto">
<table class="tabela tabela-dados"><tr><th>+</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
${[1, 2, 3, 4, 5, 6].map((a) => `<tr><th>${a}</th>${[1, 2, 3, 4, 5, 6].map((b) => `<td>${a + b}</td>`).join('')}</tr>`).join('')}
</table>
</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Qual a chance de a soma dar 7?<br>
Pares: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 casos (é a diagonal da tabela!)<br>
P(soma 7) = ${frac(6, 36)} = <b>${frac(1, 6)}</b> — a soma mais provável de todas.
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> as somas de 2 a 12 <b>não</b> têm a mesma chance. Soma 2 só sai com (1,1), mas soma 7 sai de 6 jeitos. E (2,5) é diferente de (5,2)!</div>`,
    check: {
      skill: 'p-dados', type: 'mc',
      prompt: 'Lançando dois dados, qual a probabilidade de sair a soma 12?',
      answer: '1/36',
      options: ['1/36', '1/11', '1/12', '1/6'],
      solution: 'Só o par (6, 6) dá soma 12 → <b>1/36</b>. (1/11 seria tratar as 11 somas como igualmente prováveis.)',
    },
  },
  {
    id: 'p6',
    titulo: 'Probabilidade com combinações',
    resumo: 'Quando a ordem não importa, conte os casos com C(n, p).',
    html: `
<p>Quando escolhemos <b>vários elementos de uma vez</b> (cartas, bolas, pessoas), contamos os casos possíveis e os favoráveis com combinações.</p>
<div class="formula">P = ${frac('C(grupo bom, p)', 'C(total, p)')}</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
De um baralho de 52 cartas, tiramos 2. Qual a chance de serem <b>dois ases</b>?<br>
Possíveis: C(52, 2) = ${frac('52 · 51', 2)} = 1.326<br>
Favoráveis: C(4, 2) = ${frac('4 · 3', 2)} = 6 (há 4 ases)<br>
P = ${frac(6, '1.326')} = <b>${frac(1, 221)}</b> ≈ 0,45%
</div>
<div class="exemplo">
<b>Mega-Sena:</b> são sorteadas 6 dezenas entre 60. Com um jogo simples:<br>
P = ${frac(1, 'C(60, 6)')} = <b>${frac(1, '50.063.860')}</b> (mais ou menos 1 em 50 milhões 😅)
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> use o <b>mesmo tipo</b> de contagem em cima e embaixo. Se em cima é combinação (ordem não importa), embaixo também precisa ser.</div>`,
    check: {
      skill: 'p-comb', type: 'mc',
      prompt: 'Uma urna tem 3 bolas brancas e 2 pretas. Tirando 2 bolas de uma vez, qual a chance de as duas serem brancas?',
      answer: '3/10',
      options: ['3/10', '3/5', '9/25', '2/5'],
      solution: 'Possíveis: C(5, 2) = 10. Favoráveis: C(3, 2) = 3. P = <b>3/10</b>. (9/25 seria com reposição.)',
    },
  },
];
