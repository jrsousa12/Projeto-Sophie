// Banco à mão (Proposta A) — Fatorial, nível intermediário. Ver banco-basico.js.
export const BANCO_INTERMEDIARIO = [
  {
    id: 'fat-i1', revisada: true, skill: 'f-fracao', type: 'mc',
    prompt: 'A calculadora do celular dá <b>erro</b> ao calcular 100!, porque o número é gigante. Mesmo assim, a professora pediu o valor de <b>100! ÷ 98!</b>. Qual é o resultado?',
    options: ['9.900', '9.702', '100', '2', '970.200'],
    answer: '9.900',
    solution: '100! = 100 · 99 · 98!, então 100! ÷ 98! = 100 · 99 = <b>9.900</b>.<br>Armadilha: dividir 100 por 98 (dá 2 depois de “cortar”) ou expandir um fator a mais (100 · 99 · 98 = 970.200).',
  },
  {
    id: 'fat-i2', revisada: true, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Na fila do cinema estão <b>6 pessoas</b>, entre elas um casal que quer ficar <b>sempre junto</b>. De quantas maneiras a fila pode ser organizada?',
    options: ['240', '120', '720', '600', '48'],
    answer: '240',
    solution: 'Trate o casal como um bloco: são 5 “pessoas” na fila → 5! = 120.<br>Dentro do bloco, o casal pode trocar de lugar: 2! = 2.<br>Total: 120 · 2 = <b>240</b>.<br>Erro comum: esquecer a troca dentro do bloco (120).',
  },
  {
    id: 'fat-i3', revisada: true, skill: 'f-anagrama', type: 'num',
    prompt: 'Quantos anagramas da palavra <b>BOLA</b> começam com <b>vogal</b>?',
    answer: 12,
    solution: 'A 1ª letra pode ser O ou A: 2 opções.<br>As outras 3 letras ficam em qualquer ordem: 3! = 6.<br>Total: 2 · 6 = <b>12</b>.',
  },
  {
    id: 'fat-i4', revisada: true, skill: 'f-letras', type: 'mc',
    prompt: 'Numa lista de exercícios, Sophie precisa simplificar a expressão <span class="frac"><span>(n + 1)!</span><span>(n − 1)!</span></span>, com n ≥ 1. Qual é a forma simplificada?',
    options: ['n² + n', 'n + 1', 'n² − 1', 'n', '2'],
    answer: 'n² + n',
    solution: '(n + 1)! = (n + 1) · n · (n − 1)!. Cortando (n − 1)!, sobra (n + 1) · n = <b>n² + n</b>.<br>Armadilha: “cortar” os números e achar 2, ou parar um fator antes (n + 1).',
  },
  {
    id: 'fat-i5', revisada: true, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Uma estante vai receber <b>7 livros diferentes</b>, sendo <b>3 de Matemática</b>. A bibliotecária quer os 3 de Matemática <b>sempre juntos</b>. De quantas maneiras os livros podem ser arrumados?',
    options: ['720', '5.040', '120', '144', '36'],
    answer: '720',
    solution: 'Bloco de Matemática + 4 outros livros = 5 itens → 5! = 120.<br>Dentro do bloco: 3! = 6.<br>Total: 120 · 6 = <b>720</b>.<br>Erro comum: esquecer a ordem dentro do bloco (120).',
  },
  {
    id: 'fat-i6', revisada: true, skill: 'f-fracao', type: 'num',
    prompt: 'Num campeonato com <b>10 times</b>, o número de pódios diferentes (1º, 2º e 3º lugares) é dado por <span class="frac"><span>10!</span><span>7!</span></span>. Quantos pódios são possíveis?',
    answer: 720,
    solution: '10! ÷ 7! = 10 · 9 · 8 = <b>720</b>.<br>Dica: não precisa calcular 10! inteiro; basta expandir até chegar em 7! e cortar.',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'fat-i7', revisada: false, skill: 'f-fracao', type: 'mc',
    prompt: 'No livro, aparece a expressão <b>12! ÷ (10! · 2!)</b>. Sem calcular 12! inteiro, qual é o valor dela?',
    options: ['66', '132', '6', '1', '12'],
    answer: '66',
    solution: '12! = 12 · 11 · 10!, então 12! ÷ 10! = 12 · 11 = 132.<br>Dividindo por 2! = 2: 132 ÷ 2 = <b>66</b>.<br>Armadilha: esquecer o 2! dá 132; “cortar” 12 com 10 e 2 não vale.',
  },
  {
    id: 'fat-i8', revisada: false, skill: 'f-aplicacao', type: 'num',
    prompt: 'Cinco amigas vão tirar uma foto lado a lado. Sophie e Ana querem ficar <b>nas pontas</b> (uma em cada ponta). Quantas fotos diferentes são possíveis?',
    answer: 12,
    solution: 'Pontas: Sophie e Ana podem trocar de lugar → 2 maneiras.<br>As 3 amigas do meio: 3! = 6.<br>2 · 6 = <b>12</b>.',
  },
  {
    id: 'fat-i9', revisada: false, skill: 'f-anagrama', type: 'mc',
    prompt: 'Quantos anagramas da palavra <b>CINEMA</b> começam com <b>C</b> e terminam com <b>A</b>?',
    options: ['24', '720', '120', '48', '30'],
    answer: '24',
    solution: 'C fica fixo no começo e A no fim. Sobram 4 letras (I, N, E, M) para os 4 lugares do meio.<br>4! = <b>24</b>.<br>Cuidado: 6! = 720 é o total sem restrição; 5! = 120 fixa só uma letra.',
  },
  {
    id: 'fat-i10', revisada: false, skill: 'f-letras', type: 'mc',
    prompt: 'Sophie precisa simplificar a expressão <b>n! ÷ (n − 2)!</b>, para n ≥ 2. Qual é a forma simplificada?',
    options: ['n² − n', 'n² + n', 'n − 2', 'n² − 1', 'n² − 2n'],
    answer: 'n² − n',
    solution: 'n! = n · (n − 1) · (n − 2)!, então n! ÷ (n − 2)! = n · (n − 1) = <b>n² − n</b>.<br>Armadilha: “cortar” o n e ficar com n − 2.',
  },
  {
    id: 'fat-i11', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Na apresentação da escola, <b>4 meninos e 3 meninas</b> vão entrar em fila <b>alternando</b> menino e menina (começando por menino). Quantas filas diferentes são possíveis?',
    options: ['144', '5.040', '12', '288', '24'],
    answer: '144',
    solution: 'A fila é M F M F M F M. Os meninos ocupam os 4 lugares de menino: 4! = 24. As meninas, os 3 de menina: 3! = 6.<br>24 · 6 = <b>144</b>.<br>Cuidado: somar (24 + 6) não vale; 7! = 5.040 ignora a alternância.',
  },
  {
    id: 'fat-i12', revisada: false, skill: 'f-equacao', type: 'num',
    prompt: 'Num desafio, apareceu a equação <b>(n + 2)! ÷ n! = 30</b>. Qual é o valor natural de n?',
    answer: 4,
    solution: '(n + 2)! = (n + 2) · (n + 1) · n!, então (n + 2) · (n + 1) = 30.<br>30 = 6 · 5, logo n + 2 = 6 e <b>n = 4</b>.',
  },
];
