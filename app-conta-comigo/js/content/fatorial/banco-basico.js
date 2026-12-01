// Banco à mão (Proposta A) — Fatorial, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/fatorial.js.
export const BANCO_BASICO = [
  {
    id: 'fat-b1', revisada: true, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Sophie ganhou uma coleção com <b>5 livros diferentes</b> e vai arrumá-los lado a lado numa prateleira. De quantas maneiras diferentes ela pode organizar os livros?',
    options: ['120', '25', '15', '60', '5'],
    answer: '120',
    solution: 'Para o 1º lugar há 5 livros, para o 2º sobram 4, depois 3, 2 e 1.<br>5! = 5 · 4 · 3 · 2 · 1 = <b>120</b>.<br>Cuidado: 5 + 4 + 3 + 2 + 1 = 15 soma as opções em vez de multiplicar.',
  },
  {
    id: 'fat-b2', revisada: true, skill: 'f-aplicacao', type: 'num',
    prompt: 'Para desbloquear um aplicativo, a pessoa precisa tocar em <b>4 figuras</b> (🐶, 🐱, 🐟 e 🐦) numa certa ordem, usando todas e sem repetir nenhuma. Quantas sequências diferentes são possíveis?',
    answer: 24,
    solution: 'São 4 figuras para a 1ª posição, 3 para a 2ª, 2 para a 3ª e 1 para a última.<br>4! = 4 · 3 · 2 · 1 = <b>24</b>.',
  },
  {
    id: 'fat-b3', revisada: true, skill: 'f-zero', type: 'mc',
    prompt: 'A professora escreveu na lousa a expressão <b>0! + 1! + 2! + 3!</b> e pediu o valor. Qual é o resultado?',
    options: ['10', '9', '7', '6', '720'],
    answer: '10',
    solution: '0! = 1 (por definição), 1! = 1, 2! = 2 e 3! = 6.<br>1 + 1 + 2 + 6 = <b>10</b>.<br>Armadilha: achar que 0! = 0 dá 9; e (0 + 1 + 2 + 3)! = 6! = 720 não é a mesma coisa que somar os fatoriais.',
  },
  {
    id: 'fat-b4', revisada: true, skill: 'f-recursiva', type: 'mc',
    prompt: 'A calculadora do celular mostrou que <b>7! = 5.040</b>. Sem refazer tudo, Bia usou a relação n! = n · (n − 1)! para descobrir 8!. Qual valor ela encontrou?',
    options: ['40.320', '35.280', '45.360', '5.048', '10.080'],
    answer: '40.320',
    solution: '8! = 8 · 7! = 8 · 5.040 = <b>40.320</b>.<br>Erros comuns: multiplicar por 7 (35.280) ou por 9 (45.360), ou somar 8 em vez de multiplicar (5.048).',
  },
  {
    id: 'fat-b5', revisada: true, skill: 'f-anagrama', type: 'mc',
    prompt: 'Para criar um apelido secreto, Sophie vai embaralhar as letras da palavra <b>AMOR</b>, usando todas as letras uma vez. Quantos anagramas (contando o próprio AMOR) ela pode formar?',
    options: ['24', '16', '256', '12', '4'],
    answer: '24',
    solution: 'As 4 letras são diferentes, então os anagramas são as filas dessas letras.<br>4! = 4 · 3 · 2 · 1 = <b>24</b>.<br>Cuidado: 4⁴ = 256 deixaria repetir letras, o que não pode.',
  },
  {
    id: 'fat-b6', revisada: true, skill: 'f-aplicacao', type: 'num',
    prompt: 'Quatro amigas querem uma foto lado a lado em <b>todas as ordens possíveis</b>. Cada foto leva <b>10 segundos</b>. Quantos segundos elas vão levar para tirar todas as fotos?',
    answer: 240,
    solution: 'Número de ordens: 4! = 24.<br>Tempo: 24 · 10 = <b>240 segundos</b> (4 minutos).',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'fat-b7', revisada: false, skill: 'f-calculo', type: 'mc',
    prompt: 'No jogo de perguntas da turma, a pergunta-relâmpago foi: <b>quanto vale 6!</b>? Qual resposta ganha o ponto?',
    options: ['720', '21', '36', '120', '5.040'],
    answer: '720',
    solution: '6! = 6 · 5 · 4 · 3 · 2 · 1 = <b>720</b>.<br>Armadilhas: somar (6 + 5 + 4 + 3 + 2 + 1 = 21), fazer 6 · 6 = 36, ou parar antes (5! = 120) ou passar do ponto (7! = 5.040).',
  },
  {
    id: 'fat-b8', revisada: false, skill: 'f-operacoes', type: 'mc',
    prompt: 'Na lista de revisão, Sophie encontrou a conta <b>5! − 3!</b>. Qual é o resultado?',
    options: ['114', '2', '126', '20', '6'],
    answer: '114',
    solution: '5! = 120 e 3! = 6.<br>120 − 6 = <b>114</b>.<br>Cuidado: (5 − 3)! = 2! = 2 não é a mesma coisa que 5! − 3!.',
  },
  {
    id: 'fat-b9', revisada: false, skill: 'f-zero', type: 'mc',
    prompt: 'Joana disse que “0! é zero, então <b>3! · 0!</b> dá zero”. Qual é o valor certo de 3! · 0!?',
    options: ['6', '0', '3', '7', '1'],
    answer: '6',
    solution: 'Por definição, 0! = 1. Então 3! · 0! = 6 · 1 = <b>6</b>.<br>Joana errou porque achou que 0! = 0.',
  },
  {
    id: 'fat-b10', revisada: false, skill: 'f-aplicacao', type: 'num',
    prompt: 'Sophie tem <b>6 tarefas de casa diferentes</b> e vai fazer uma depois da outra. Em quantas ordens diferentes ela pode fazer as tarefas?',
    answer: 720,
    solution: '1ª tarefa: 6 opções; 2ª: 5; depois 4, 3, 2 e 1.<br>6! = 6 · 5 · 4 · 3 · 2 · 1 = <b>720</b>.',
  },
  {
    id: 'fat-b11', revisada: false, skill: 'f-anagrama', type: 'mc',
    prompt: 'Quantos anagramas (contando a própria palavra) podem ser formados com as letras da palavra <b>PRATO</b>?',
    options: ['120', '25', '3.125', '60', '5'],
    answer: '120',
    solution: 'As 5 letras são diferentes: 5! = 5 · 4 · 3 · 2 · 1 = <b>120</b>.<br>Cuidado: 5⁵ = 3.125 deixaria repetir letras, e 5 · 5 = 25 não conta as ordens.',
  },
  {
    id: 'fat-b12', revisada: false, skill: 'f-recursiva', type: 'mc',
    prompt: 'Sabendo que <b>8! = 40.320</b>, Sophie quer descobrir 7! sem refazer a conta toda. Usando 8! = 8 · 7!, qual é o valor de 7!?',
    options: ['5.040', '40.312', '4.480', '322.560', '5.760'],
    answer: '5.040',
    solution: '8! = 8 · 7!, então 7! = 40.320 ÷ 8 = <b>5.040</b>.<br>Erros comuns: subtrair 8 (40.312), dividir por 9 (4.480) ou por 7 (5.760), ou multiplicar por 8 (322.560).',
  },
];
