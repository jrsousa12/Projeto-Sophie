// Lição p1: Experimento aleatório e espaço amostral.

export default {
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
};
