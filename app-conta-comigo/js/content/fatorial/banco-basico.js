// Banco à mão (Proposta A) — Fatorial, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/fatorial.js.
export const BANCO_BASICO = [
  {
    id: 'fat-b1', revisada: false, skill: 'f-aplicacao', type: 'mc',
    prompt: 'Sophie ganhou uma coleção com <b>5 livros diferentes</b> e vai arrumá-los lado a lado numa prateleira. De quantas maneiras diferentes ela pode organizar os livros?',
    options: ['120', '25', '15', '60', '5'],
    answer: '120',
    solution: 'Para o 1º lugar há 5 livros, para o 2º sobram 4, depois 3, 2 e 1.<br>5! = 5 · 4 · 3 · 2 · 1 = <b>120</b>.<br>Cuidado: 5 + 4 + 3 + 2 + 1 = 15 soma as opções em vez de multiplicar.',
  },
  {
    id: 'fat-b2', revisada: false, skill: 'f-aplicacao', type: 'num',
    prompt: 'Para desbloquear um aplicativo, a pessoa precisa tocar em <b>4 figuras</b> (🐶, 🐱, 🐟 e 🐦) numa certa ordem, usando todas e sem repetir nenhuma. Quantas sequências diferentes são possíveis?',
    answer: 24,
    solution: 'São 4 figuras para a 1ª posição, 3 para a 2ª, 2 para a 3ª e 1 para a última.<br>4! = 4 · 3 · 2 · 1 = <b>24</b>.',
  },
  {
    id: 'fat-b3', revisada: false, skill: 'f-zero', type: 'mc',
    prompt: 'A professora escreveu na lousa a expressão <b>0! + 1! + 2! + 3!</b> e pediu o valor. Qual é o resultado?',
    options: ['10', '9', '7', '6', '720'],
    answer: '10',
    solution: '0! = 1 (por definição), 1! = 1, 2! = 2 e 3! = 6.<br>1 + 1 + 2 + 6 = <b>10</b>.<br>Armadilha: achar que 0! = 0 dá 9; e (0 + 1 + 2 + 3)! = 6! = 720 não é a mesma coisa que somar os fatoriais.',
  },
  {
    id: 'fat-b4', revisada: false, skill: 'f-recursiva', type: 'mc',
    prompt: 'A calculadora do celular mostrou que <b>7! = 5.040</b>. Sem refazer tudo, Bia usou a relação n! = n · (n − 1)! para descobrir 8!. Qual valor ela encontrou?',
    options: ['40.320', '35.280', '45.360', '5.048', '10.080'],
    answer: '40.320',
    solution: '8! = 8 · 7! = 8 · 5.040 = <b>40.320</b>.<br>Erros comuns: multiplicar por 7 (35.280) ou por 9 (45.360), ou somar 8 em vez de multiplicar (5.048).',
  },
  {
    id: 'fat-b5', revisada: false, skill: 'f-anagrama', type: 'mc',
    prompt: 'Para criar um apelido secreto, Sophie vai embaralhar as letras da palavra <b>AMOR</b>, usando todas as letras uma vez. Quantos anagramas (contando o próprio AMOR) ela pode formar?',
    options: ['24', '16', '256', '12', '4'],
    answer: '24',
    solution: 'As 4 letras são diferentes, então os anagramas são as filas dessas letras.<br>4! = 4 · 3 · 2 · 1 = <b>24</b>.<br>Cuidado: 4⁴ = 256 deixaria repetir letras, o que não pode.',
  },
  {
    id: 'fat-b6', revisada: false, skill: 'f-aplicacao', type: 'num',
    prompt: 'Quatro amigas querem uma foto lado a lado em <b>todas as ordens possíveis</b>. Cada foto leva <b>10 segundos</b>. Quantos segundos elas vão levar para tirar todas as fotos?',
    answer: 240,
    solution: 'Número de ordens: 4! = 24.<br>Tempo: 24 · 10 = <b>240 segundos</b> (4 minutos).',
  },
];
