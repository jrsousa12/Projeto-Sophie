// Banco à mão (Proposta A) — Fatorial, nível difícil. Ver banco-basico.js.
export const BANCO_DIFICIL = [
  {
    id: 'fat-d1', revisada: true, skill: 'f-equacao', type: 'mc',
    prompt: 'Num desafio da olimpíada da escola, apareceu a equação <b>(n + 1)! = 20 · (n − 1)!</b>. Qual é o valor natural de n?',
    options: ['4', '5', '−5', '3', '20'],
    answer: '4',
    solution: '(n + 1)! = (n + 1) · n · (n − 1)!. Cortando (n − 1)!: (n + 1) · n = 20.<br>n² + n − 20 = 0 → n = 4 ou n = −5. Como n é natural, <b>n = 4</b>.<br>Confira: 5! = 120 e 20 · 3! = 120. ✔',
  },
  {
    id: 'fat-d2', revisada: true, skill: 'f-inverso', type: 'num',
    prompt: 'No festival da escola, a ordem de apresentação das bandas será sorteada. O organizador contou <b>5.040</b> ordens possíveis para as bandas inscritas. Quantas bandas se inscreveram?',
    answer: 7,
    solution: 'Procuramos n com n! = 5.040.<br>5! = 120, 6! = 720, 7! = 5.040. Logo, <b>7 bandas</b>.',
  },
  {
    id: 'fat-d3', revisada: true, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Seis amigos vão sentar lado a lado no cinema, mas <b>Lucas e Rafa brigaram</b> e <b>não podem</b> ficar um ao lado do outro. De quantas maneiras os seis podem se sentar?',
    options: ['480', '240', '720', '600', '360'],
    answer: '480',
    solution: 'Total sem restrição: 6! = 720.<br>Lucas e Rafa juntos (bloco): 5! · 2! = 240.<br>Separados: 720 − 240 = <b>480</b>.',
  },
  {
    id: 'fat-d4', revisada: true, skill: 'f-anagrama', type: 'mc',
    prompt: 'Quantos anagramas da palavra <b>PROVA</b> têm as <b>vogais juntas</b> (lado a lado, em qualquer ordem)?',
    options: ['48', '24', '120', '72', '12'],
    answer: '48',
    solution: 'As vogais O e A formam um bloco. Bloco + P, R, V = 4 itens → 4! = 24.<br>Dentro do bloco: OA ou AO → 2.<br>Total: 24 · 2 = <b>48</b>.',
  },
  {
    id: 'fat-d5', revisada: true, skill: 'f-equacao', type: 'num',
    prompt: 'Num grupo de n jogadores, o número de maneiras de escolher um capitão e um vice-capitão é <span class="frac"><span>n!</span><span>(n − 2)!</span></span>. O técnico contou <b>56</b> maneiras. Quantos jogadores há no grupo?',
    answer: 8,
    solution: 'n! ÷ (n − 2)! = n · (n − 1) = 56.<br>n² − n − 56 = 0 → n = 8 ou n = −7. Como n é natural, <b>n = 8</b>.<br>Confira: 8 · 7 = 56. ✔',
  },
  {
    id: 'fat-d6', revisada: true, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Para a foto da turma, <b>5 meninos e 3 meninas</b> vão ficar em fila, e as <b>meninas querem ficar juntas</b>. Quantas filas diferentes são possíveis?',
    options: ['4.320', '720', '40.320', '2.880', '1.440'],
    answer: '4.320',
    solution: 'Bloco das meninas + 5 meninos = 6 itens → 6! = 720.<br>Dentro do bloco: 3! = 6.<br>Total: 720 · 6 = <b>4.320</b>.<br>Erro comum: esquecer a ordem das meninas no bloco (720).',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'fat-d7', revisada: false, skill: 'f-anagrama', type: 'mc',
    prompt: 'Quantos anagramas da palavra <b>CAMPO</b> começam <b>e</b> terminam com consoante?',
    options: ['36', '120', '72', '18', '12'],
    answer: '36',
    solution: 'Consoantes: C, M, P (3). Para a 1ª letra há 3 opções e para a última sobram 2: 3 · 2 = 6.<br>As 3 letras restantes vão no meio: 3! = 6.<br>6 · 6 = <b>36</b>.',
  },
  {
    id: 'fat-d8', revisada: false, skill: 'f-equacao', type: 'mc',
    prompt: 'Qual é o valor natural de n na equação <b>(n + 1)! − n! = 96</b>?',
    options: ['4', '3', '5', '6', '8'],
    answer: '4',
    solution: '(n + 1)! − n! = (n + 1) · n! − n! = n · n!.<br>n · n! = 96 → testando: 4 · 4! = 4 · 24 = 96. Logo <b>n = 4</b>.<br>Conferindo: 5! − 4! = 120 − 24 = 96 ✔.',
  },
  {
    id: 'fat-d9', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: '<b>Três casais</b> vão sentar lado a lado numa fileira de 6 cadeiras no teatro, e cada casal quer ficar <b>junto</b>. De quantas maneiras eles podem sentar?',
    options: ['48', '720', '6', '24', '96'],
    answer: '48',
    solution: 'Cada casal vira um “bloco”: 3 blocos em fila → 3! = 6.<br>Dentro de cada bloco, o casal pode trocar de lugar: 2 · 2 · 2 = 8.<br>6 · 8 = <b>48</b>.<br>Cuidado: esquecer as trocas dentro do casal dá só 6.',
  },
  {
    id: 'fat-d10', revisada: false, skill: 'f-fracao', type: 'num',
    prompt: 'Calcule o valor de <b>(8! − 7!) ÷ 6!</b> sem calcular os fatoriais inteiros.',
    answer: 49,
    solution: '8! − 7! = 8 · 7! − 7! = 7 · 7! = 7 · 7 · 6!.<br>Dividindo por 6!: 7 · 7 = <b>49</b>.',
  },
  {
    id: 'fat-d11', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Na estante vão <b>3 livros de Matemática</b> e <b>4 de Português</b>, todos diferentes. A bibliotecária quer os livros de cada matéria <b>juntos</b>. Quantas arrumações são possíveis?',
    options: ['288', '144', '5.040', '24', '576'],
    answer: '288',
    solution: 'Os 2 blocos (Matemática e Português) podem ficar em 2! = 2 ordens.<br>Dentro do bloco de Matemática: 3! = 6. Dentro do de Português: 4! = 24.<br>2 · 6 · 24 = <b>288</b>.<br>Cuidado: esquecer a ordem dos blocos dá 144.',
  },
  {
    id: 'fat-d12', revisada: false, skill: 'f-anagrama', type: 'num',
    prompt: 'Em quantos anagramas da palavra <b>NUVEM</b> a letra <b>N</b> aparece <b>antes</b> da letra <b>M</b> (não precisam estar juntas)?',
    answer: 60,
    solution: 'Total de anagramas: 5! = 120.<br>Em cada anagrama, ou N vem antes de M, ou depois — trocando N e M de lugar, um caso vira o outro. Então é metade: 120 ÷ 2 = <b>60</b>.',
  },
];
