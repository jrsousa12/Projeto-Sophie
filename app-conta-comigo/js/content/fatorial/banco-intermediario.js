// Banco à mão (Proposta A) — Fatorial, nível intermediário. Ver banco-basico.js.
export const BANCO_INTERMEDIARIO = [
  {
    id: 'fat-i1', revisada: false, skill: 'f-fracao', type: 'mc',
    prompt: 'A calculadora do celular dá <b>erro</b> ao calcular 100!, porque o número é gigante. Mesmo assim, a professora pediu o valor de <b>100! ÷ 98!</b>. Qual é o resultado?',
    options: ['9.900', '9.702', '100', '2', '970.200'],
    answer: '9.900',
    solution: '100! = 100 · 99 · 98!, então 100! ÷ 98! = 100 · 99 = <b>9.900</b>.<br>Armadilha: dividir 100 por 98 (dá 2 depois de “cortar”) ou expandir um fator a mais (100 · 99 · 98 = 970.200).',
  },
  {
    id: 'fat-i2', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Na fila do cinema estão <b>6 pessoas</b>, entre elas um casal que quer ficar <b>sempre junto</b>. De quantas maneiras a fila pode ser organizada?',
    options: ['240', '120', '720', '600', '48'],
    answer: '240',
    solution: 'Trate o casal como um bloco: são 5 “pessoas” na fila → 5! = 120.<br>Dentro do bloco, o casal pode trocar de lugar: 2! = 2.<br>Total: 120 · 2 = <b>240</b>.<br>Erro comum: esquecer a troca dentro do bloco (120).',
  },
  {
    id: 'fat-i3', revisada: false, skill: 'f-anagrama', type: 'num',
    prompt: 'Quantos anagramas da palavra <b>BOLA</b> começam com <b>vogal</b>?',
    answer: 12,
    solution: 'A 1ª letra pode ser O ou A: 2 opções.<br>As outras 3 letras ficam em qualquer ordem: 3! = 6.<br>Total: 2 · 6 = <b>12</b>.',
  },
  {
    id: 'fat-i4', revisada: false, skill: 'f-letras', type: 'mc',
    prompt: 'Numa lista de exercícios, Sophie precisa simplificar a expressão <span class="frac"><span>(n + 1)!</span><span>(n − 1)!</span></span>, com n ≥ 1. Qual é a forma simplificada?',
    options: ['n² + n', 'n + 1', 'n² − 1', 'n', '2'],
    answer: 'n² + n',
    solution: '(n + 1)! = (n + 1) · n · (n − 1)!. Cortando (n − 1)!, sobra (n + 1) · n = <b>n² + n</b>.<br>Armadilha: “cortar” os números e achar 2, ou parar um fator antes (n + 1).',
  },
  {
    id: 'fat-i5', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Uma estante vai receber <b>7 livros diferentes</b>, sendo <b>3 de Matemática</b>. A bibliotecária quer os 3 de Matemática <b>sempre juntos</b>. De quantas maneiras os livros podem ser arrumados?',
    options: ['720', '5.040', '120', '144', '36'],
    answer: '720',
    solution: 'Bloco de Matemática + 4 outros livros = 5 itens → 5! = 120.<br>Dentro do bloco: 3! = 6.<br>Total: 120 · 6 = <b>720</b>.<br>Erro comum: esquecer a ordem dentro do bloco (120).',
  },
  {
    id: 'fat-i6', revisada: false, skill: 'f-fracao', type: 'num',
    prompt: 'Num campeonato com <b>10 times</b>, o número de pódios diferentes (1º, 2º e 3º lugares) é dado por <span class="frac"><span>10!</span><span>7!</span></span>. Quantos pódios são possíveis?',
    answer: 720,
    solution: '10! ÷ 7! = 10 · 9 · 8 = <b>720</b>.<br>Dica: não precisa calcular 10! inteiro; basta expandir até chegar em 7! e cortar.',
  },
];
