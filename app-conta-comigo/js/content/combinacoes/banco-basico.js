// Banco à mão (Proposta A) — Combinações, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/combinacoes.js.
export const BANCO_BASICO = [
  {
    id: 'cmb-b1', revisada: false, skill: 'c-pfc', type: 'mc',
    prompt: 'A lanchonete da escola monta combos com <b>1 pão</b> (3 tipos), <b>1 recheio</b> (4 tipos) e <b>1 bebida</b> (2 tipos). Quantos combos diferentes podem ser montados?',
    options: ['24', '9', '12', '14', '48'],
    answer: '24',
    solution: 'Pelo princípio fundamental da contagem, multiplicamos as escolhas de cada etapa:<br>3 · 4 · 2 = <b>24</b>.<br>Erro comum: somar as opções (3 + 4 + 2 = 9).',
  },
  {
    id: 'cmb-b2', revisada: false, skill: 'c-pfc', type: 'num',
    prompt: 'O cadeado da mala de Sophie tem <b>3 rodinhas</b>, cada uma com os algarismos de <b>0 a 9</b> (pode repetir algarismo). Quantos segredos diferentes o cadeado aceita?',
    answer: 1000,
    solution: 'Cada rodinha tem 10 opções, e uma não depende da outra:<br>10 · 10 · 10 = <b>1.000</b>.',
  },
  {
    id: 'cmb-b3', revisada: false, skill: 'c-formula', type: 'mc',
    prompt: 'Num grupo de <b>5 amigos</b>, <b>2</b> serão escolhidos para ir buscar o lanche. Quantas duplas diferentes podem ser formadas?',
    options: ['10', '20', '25', '7', '5'],
    answer: '10',
    solution: 'A ordem não importa (a dupla Ana e Bia é a mesma que Bia e Ana), então é combinação:<br>C(5, 2) = <span class="frac"><span>5 · 4</span><span>2!</span></span> = <b>10</b>.<br>Erro comum: contar como se a ordem importasse (5 · 4 = 20).',
  },
  {
    id: 'cmb-b4', revisada: false, skill: 'c-arranjo', type: 'mc',
    prompt: 'No grêmio estudantil, <b>8 alunos</b> se candidataram e serão escolhidos um <b>presidente</b> e um <b>vice-presidente</b>. De quantas maneiras isso pode acontecer?',
    options: ['56', '28', '64', '15', '16'],
    answer: '56',
    solution: 'Os cargos são diferentes, então a ordem importa (arranjo):<br>8 opções para presidente e 7 para vice → 8 · 7 = <b>56</b>.<br>Erro comum: usar combinação (28) e esquecer que presidente ≠ vice.',
  },
  {
    id: 'cmb-b5', revisada: false, skill: 'c-formula', type: 'num',
    prompt: 'A sorveteria tem <b>6 sabores</b>. O pote pequeno leva <b>2 sabores diferentes</b>. Quantos potes diferentes podem ser montados?',
    answer: 15,
    solution: 'A ordem dos sabores no pote não importa: combinação.<br>C(6, 2) = <span class="frac"><span>6 · 5</span><span>2</span></span> = <b>15</b>.',
  },
  {
    id: 'cmb-b6', revisada: false, skill: 'c-arranjo', type: 'mc',
    prompt: 'Usando os algarismos <b>1, 2, 3, 4 e 5</b>, quantos números de <b>3 algarismos distintos</b> podem ser formados?',
    options: ['60', '125', '10', '120', '15'],
    answer: '60',
    solution: 'Centena: 5 opções; dezena: 4 (não repete); unidade: 3.<br>5 · 4 · 3 = <b>60</b>.<br>Cuidado: 5 · 5 · 5 = 125 permitiria repetir algarismos.',
  },
];
