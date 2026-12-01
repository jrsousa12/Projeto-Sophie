// Lição c1: Princípio fundamental da contagem.

export default {
  id: 'c1',
  titulo: 'Princípio fundamental da contagem',
  resumo: 'Quando as escolhas são feitas em etapas, multiplique.',
  cartoes: [
    {
      titulo: 'A ideia',
      html: `
<p>Se uma decisão é feita em <b>etapas</b>, e cada etapa tem um certo número de opções, o total de possibilidades é o <b>produto</b> das opções de cada etapa.</p>
<div class="formula">Total = (opções da 1ª etapa) · (opções da 2ª etapa) · …</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<p>Sophia tem 3 camisetas, 2 calças e 2 tênis. Quantos looks diferentes ela consegue montar?</p>
<div class="exemplo">
Etapa 1 (camiseta): 3 opções<br>
Etapa 2 (calça): 2 opções<br>
Etapa 3 (tênis): 2 opções<br>
Total = 3 · 2 · 2 = <b>12 looks</b>
</div>
<p>Abra a árvore etapa por etapa e conte os galhos do fim:</p>`,
      peca: {
        tipo: 'arvore', unidade: 'looks',
        etapas: [
          { nome: 'Camiseta', itens: ['👕 azul', '👕 verde', '👕 branca'] },
          { nome: 'Calça', itens: ['👖 jeans', '👖 preta'] },
          { nome: 'Tênis', itens: ['👟 branco', '👟 preto'] },
        ],
      },
    },
    {
      pergunta: {
        skill: 'c-pfc', type: 'mc',
        prompt: 'Uma sorveteria tem <b>4 sabores</b> e <b>3 coberturas</b>. Quantos sorvetes diferentes, com 1 sabor e 1 cobertura, dá para montar?',
        options: ['12', '7', '4', '64'],
        answer: '12',
        solution: 'Escolher o sabor <b>e</b> a cobertura são etapas que acontecem juntas: 4 · 3 = <b>12</b>. (7 seria somar 4 + 3.)',
      },
    },
    {
      titulo: 'Com e sem repetição',
      html: `
<div class="exemplo">
Senhas de 3 dígitos (0 a 9), <b>podendo repetir</b>: 10 · 10 · 10 = <b>1.000</b><br>
Senhas de 3 dígitos <b>sem repetir</b>: 10 · 9 · 8 = <b>720</b> &nbsp;(cada dígito usado “sai” das opções)
</div>
<p>Reparou? O fatorial é um caso especial do princípio: organizar n objetos em fila é n · (n − 1) · … · 1 = n!.</p>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> etapas que acontecem <u>juntas</u> (“e”) se <b>multiplicam</b>. Alternativas que <u>se excluem</u> (“ou”) se <b>somam</b>. Ex.: ir de ônibus (3 linhas) <b>ou</b> de metrô (2 linhas) = 3 + 2 = 5 opções.</div>`,
    },
    {
      pergunta: {
        skill: 'c-pfc', type: 'mc',
        prompt: 'Para ir à escola, Lia pode pegar <b>uma</b> de 3 linhas de ônibus <b>ou</b> uma de 2 linhas de metrô. Quantas opções de caminho ela tem?',
        options: ['5', '6', '3', '2'],
        answer: '5',
        solution: 'Ela vai de ônibus <b>ou</b> de metrô: as alternativas se excluem, então se <b>somam</b>: 3 + 2 = <b>5</b>. (6 seria multiplicar, como se ela usasse os dois.)',
      },
    },
  ],
  colinha: `
<ul>
<li>Etapas que acontecem juntas (“e”): <b>multiplique</b></li>
<li>Alternativas que se excluem (“ou”): <b>some</b></li>
<li>Com repetição: 10 · 10 · 10; sem repetição: 10 · 9 · 8</li>
</ul>`,
  check: {
    skill: 'c-pfc', type: 'mc',
    prompt: 'Um restaurante oferece 4 entradas, 5 pratos principais e 3 sobremesas. Quantas refeições diferentes (uma de cada) são possíveis?',
    options: ['60', '12', '20', '15'],
    answer: '60',
    solution: 'São 3 etapas: 4 · 5 · 3 = <b>60</b>. (12 seria somar 4 + 5 + 3: não se soma quando as escolhas acontecem juntas!)',
  },
};
