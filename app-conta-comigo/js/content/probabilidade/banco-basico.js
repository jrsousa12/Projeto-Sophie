// Banco à mão (Proposta A) — Probabilidade, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/probabilidade.js.
import { frac } from '../../util.js';

export const BANCO_BASICO = [
  {
    id: 'prb-b1', revisada: true, skill: 'p-espaco', type: 'mc',
    prompt: 'Um casal planeja ter <b>3 filhos</b> e anota o sexo de cada um <b>na ordem de nascimento</b> (por exemplo, menino-menina-menina). Quantos elementos tem o espaço amostral?',
    options: ['8', '6', '4', '3', '9'],
    answer: '8',
    solution: 'Cada filho tem 2 possibilidades (M ou F): 2 · 2 · 2 = <b>8</b>.<br>MMM, MMF, MFM, FMM, MFF, FMF, FFM, FFF.<br>Erro comum: contar só “quantas meninas” (0, 1, 2 ou 3 → 4), esquecendo a ordem.',
  },
  {
    id: 'prb-b2', revisada: true, skill: 'p-simples', type: 'frac',
    prompt: 'Para o amigo secreto, os nomes dos <b>30 alunos</b> da turma vão numa caixa: <b>18 meninas e 12 meninos</b>. Qual é a probabilidade de o primeiro nome sorteado ser de um <b>menino</b>?',
    answer: '2/5',
    solution: `Casos favoráveis: 12 meninos. Casos possíveis: 30 alunos.<br>P = ${frac(12, 30)} = <b>${frac(2, 5)}</b> (40%).`,
  },
  {
    id: 'prb-b3', revisada: true, skill: 'p-simples', type: 'mc',
    prompt: 'No jogo de tabuleiro, Sophie lança um dado comum de 6 faces e só avança se sair um <b>número primo</b>. Qual é a probabilidade de ela avançar?',
    options: ['1/2', '2/3', '1/3', '1/6', '3/5'],
    answer: '1/2',
    solution: `Primos de 1 a 6: 2, 3 e 5 (o 1 <b>não</b> é primo).<br>P = ${frac(3, 6)} = <b>${frac(1, 2)}</b>.<br>Erro comum: contar o 1 como primo e chegar a ${frac(4, 6)} = ${frac(2, 3)}.`,
  },
  {
    id: 'prb-b4', revisada: true, skill: 'p-complementar', type: 'mc',
    prompt: 'A previsão do tempo informa que a chance de <b>chover</b> amanhã durante o passeio da escola é de <b>35%</b>. Qual é a chance de <b>não chover</b>?',
    options: ['65%', '35%', '50%', '75%', '135%'],
    answer: '65%',
    solution: 'Chover e não chover são eventos complementares: as chances somam 100%.<br>100% − 35% = <b>65%</b>.',
  },
  {
    id: 'prb-b5', revisada: true, skill: 'p-simples', type: 'frac',
    prompt: 'No bingo da festa junina, as bolas são numeradas de <b>1 a 20</b>. Qual é a probabilidade de a primeira bola sorteada ser um <b>múltiplo de 3</b>?',
    answer: '3/10',
    solution: `Múltiplos de 3 até 20: 3, 6, 9, 12, 15, 18 → 6 casos.<br>P = ${frac(6, 20)} = <b>${frac(3, 10)}</b>.`,
  },
  {
    id: 'prb-b6', revisada: true, skill: 'p-eventos', type: 'mc',
    prompt: 'Para decidir quem começa o jogo, duas amigas lançam <b>duas moedas</b> ao mesmo tempo. Qual é a probabilidade de sair <b>exatamente uma cara</b>?',
    options: ['1/2', '1/3', '1/4', '3/4', '2/3'],
    answer: '1/2',
    solution: `Espaço amostral: {CC, CK, KC, KK} (C = cara, K = coroa), 4 casos.<br>Exatamente uma cara: CK e KC → P = ${frac(2, 4)} = <b>${frac(1, 2)}</b>.<br>Armadilha: pensar em “0, 1 ou 2 caras” como 3 casos igualmente prováveis (${frac(1, 3)}).`,
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'prb-b7', revisada: false, skill: 'p-espaco', type: 'mc',
    prompt: 'Num jogo, Sophie lança <b>uma moeda e um dado</b> ao mesmo tempo e anota os dois resultados (por exemplo, cara e 4). Quantos elementos tem o espaço amostral?',
    options: ['12', '8', '36', '6', '2'],
    answer: '12',
    solution: 'A moeda tem 2 resultados e o dado tem 6. Cada resultado da moeda combina com cada um do dado.<br>2 · 6 = <b>12</b>.<br>Cuidado: somar (2 + 6 = 8) não lista os pares.',
  },
  {
    id: 'prb-b8', revisada: false, skill: 'p-simples', type: 'frac',
    prompt: 'Num saquinho há <b>4 balas de morango</b>, <b>5 de uva</b> e <b>3 de limão</b>, todas do mesmo tamanho. Sophie pega uma sem olhar. Qual é a probabilidade de ser de <b>limão</b>?',
    answer: '1/4',
    solution: `Total: 4 + 5 + 3 = 12 balas. De limão: 3.<br>P = ${frac(3, 12)} = <b>${frac(1, 4)}</b>.`,
  },
  {
    id: 'prb-b9', revisada: false, skill: 'p-complementar', type: 'mc',
    prompt: 'No jogo de tabuleiro, Sophie lança um dado comum e <b>perde a vez</b> se sair 6. Qual é a probabilidade de ela <b>não perder</b> a vez?',
    options: ['5/6', '1/6', '1/5', '2/3', '1/2'],
    answer: '5/6',
    solution: `P(sair 6) = ${frac(1, 6)}. O complementar é não sair 6:<br>P = 1 − ${frac(1, 6)} = <b>${frac(5, 6)}</b>.<br>Cuidado: ${frac(1, 5)} compara “6” com “não 6” (1 contra 5), e não com o total.`,
  },
  {
    id: 'prb-b10', revisada: false, skill: 'p-simples', type: 'mc',
    prompt: 'Uma roleta tem <b>8 partes iguais</b>, numeradas de 1 a 8. Girando a roleta, qual é a probabilidade de parar num número <b>maior que 5</b>?',
    options: ['3/8', '5/8', '1/2', '3/5', '1/8'],
    answer: '3/8',
    solution: `Maiores que 5: 6, 7 e 8 → 3 casos em 8.<br>P = <b>${frac(3, 8)}</b>.<br>Cuidado: ${frac(5, 8)} conta os números até 5; ${frac(3, 5)} divide pelos que não servem.`,
  },
  {
    id: 'prb-b11', revisada: false, skill: 'p-eventos', type: 'mc',
    prompt: 'No lançamento de um dado comum, considere o evento “sair um número <b>par e maior que 2</b>”. Quantos resultados formam esse evento?',
    options: ['2', '3', '4', '1', '6'],
    answer: '2',
    solution: 'Pares: 2, 4, 6. Maiores que 2: 3, 4, 5, 6.<br>Os dois ao mesmo tempo (“e”): {4, 6} → <b>2</b> resultados.<br>Cuidado: o 2 é par, mas não é maior que 2.',
  },
  {
    id: 'prb-b12', revisada: false, skill: 'p-simples', type: 'frac',
    prompt: 'As letras da palavra <b>MATEMATICA</b> foram escritas em fichas, uma letra em cada ficha, e colocadas num saco. Sorteando uma ficha, qual é a probabilidade de sair a letra <b>A</b>?',
    answer: '3/10',
    solution: `São 10 fichas (uma por letra) e a letra A aparece 3 vezes.<br>P = <b>${frac(3, 10)}</b>.`,
  },
];
