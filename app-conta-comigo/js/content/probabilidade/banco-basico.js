// Banco à mão (Proposta A) — Probabilidade, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/probabilidade.js.
import { frac } from '../../util.js';

export const BANCO_BASICO = [
  {
    id: 'prb-b1', revisada: false, skill: 'p-espaco', type: 'mc',
    prompt: 'Um casal planeja ter <b>3 filhos</b> e anota o sexo de cada um <b>na ordem de nascimento</b> (por exemplo, menino-menina-menina). Quantos elementos tem o espaço amostral?',
    options: ['8', '6', '4', '3', '9'],
    answer: '8',
    solution: 'Cada filho tem 2 possibilidades (M ou F): 2 · 2 · 2 = <b>8</b>.<br>MMM, MMF, MFM, FMM, MFF, FMF, FFM, FFF.<br>Erro comum: contar só “quantas meninas” (0, 1, 2 ou 3 → 4), esquecendo a ordem.',
  },
  {
    id: 'prb-b2', revisada: false, skill: 'p-simples', type: 'frac',
    prompt: 'Para o amigo secreto, os nomes dos <b>30 alunos</b> da turma vão numa caixa: <b>18 meninas e 12 meninos</b>. Qual é a probabilidade de o primeiro nome sorteado ser de um <b>menino</b>?',
    answer: '2/5',
    solution: `Casos favoráveis: 12 meninos. Casos possíveis: 30 alunos.<br>P = ${frac(12, 30)} = <b>${frac(2, 5)}</b> (40%).`,
  },
  {
    id: 'prb-b3', revisada: false, skill: 'p-simples', type: 'mc',
    prompt: 'No jogo de tabuleiro, Sophie lança um dado comum de 6 faces e só avança se sair um <b>número primo</b>. Qual é a probabilidade de ela avançar?',
    options: ['1/2', '2/3', '1/3', '1/6', '3/5'],
    answer: '1/2',
    solution: `Primos de 1 a 6: 2, 3 e 5 (o 1 <b>não</b> é primo).<br>P = ${frac(3, 6)} = <b>${frac(1, 2)}</b>.<br>Erro comum: contar o 1 como primo e chegar a ${frac(4, 6)} = ${frac(2, 3)}.`,
  },
  {
    id: 'prb-b4', revisada: false, skill: 'p-complementar', type: 'mc',
    prompt: 'A previsão do tempo informa que a chance de <b>chover</b> amanhã durante o passeio da escola é de <b>35%</b>. Qual é a chance de <b>não chover</b>?',
    options: ['65%', '35%', '50%', '75%', '135%'],
    answer: '65%',
    solution: 'Chover e não chover são eventos complementares: as chances somam 100%.<br>100% − 35% = <b>65%</b>.',
  },
  {
    id: 'prb-b5', revisada: false, skill: 'p-simples', type: 'frac',
    prompt: 'No bingo da festa junina, as bolas são numeradas de <b>1 a 20</b>. Qual é a probabilidade de a primeira bola sorteada ser um <b>múltiplo de 3</b>?',
    answer: '3/10',
    solution: `Múltiplos de 3 até 20: 3, 6, 9, 12, 15, 18 → 6 casos.<br>P = ${frac(6, 20)} = <b>${frac(3, 10)}</b>.`,
  },
  {
    id: 'prb-b6', revisada: false, skill: 'p-eventos', type: 'mc',
    prompt: 'Para decidir quem começa o jogo, duas amigas lançam <b>duas moedas</b> ao mesmo tempo. Qual é a probabilidade de sair <b>exatamente uma cara</b>?',
    options: ['1/2', '1/3', '1/4', '3/4', '2/3'],
    answer: '1/2',
    solution: `Espaço amostral: {CC, CK, KC, KK} (C = cara, K = coroa), 4 casos.<br>Exatamente uma cara: CK e KC → P = ${frac(2, 4)} = <b>${frac(1, 2)}</b>.<br>Armadilha: pensar em “0, 1 ou 2 caras” como 3 casos igualmente prováveis (${frac(1, 3)}).`,
  },
];
