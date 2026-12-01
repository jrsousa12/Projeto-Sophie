// Banco à mão (Proposta A) — Combinações, nível básico. Questões fixas, no estilo ENEM.
// Só entram no app as que têm revisada: true (o dono aprova pelo relatorios/banco.md).
// Múltipla escolha com 5 alternativas; as erradas são erros típicos. Conferência: tests/banco/combinacoes.js.
export const BANCO_BASICO = [
  {
    id: 'cmb-b1', revisada: true, skill: 'c-pfc', type: 'mc',
    prompt: 'A lanchonete da escola monta combos com <b>1 pão</b> (3 tipos), <b>1 recheio</b> (4 tipos) e <b>1 bebida</b> (2 tipos). Quantos combos diferentes podem ser montados?',
    options: ['24', '9', '12', '14', '48'],
    answer: '24',
    solution: 'Pelo princípio fundamental da contagem, multiplicamos as escolhas de cada etapa:<br>3 · 4 · 2 = <b>24</b>.<br>Erro comum: somar as opções (3 + 4 + 2 = 9).',
  },
  {
    id: 'cmb-b2', revisada: true, skill: 'c-pfc', type: 'num',
    prompt: 'O cadeado da mala de Sophie tem <b>3 rodinhas</b>, cada uma com os algarismos de <b>0 a 9</b> (pode repetir algarismo). Quantos segredos diferentes o cadeado aceita?',
    answer: 1000,
    solution: 'Cada rodinha tem 10 opções, e uma não depende da outra:<br>10 · 10 · 10 = <b>1.000</b>.',
  },
  {
    id: 'cmb-b3', revisada: true, skill: 'c-formula', type: 'mc',
    prompt: 'Num grupo de <b>5 amigos</b>, <b>2</b> serão escolhidos para ir buscar o lanche. Quantas duplas diferentes podem ser formadas?',
    options: ['10', '20', '25', '7', '5'],
    answer: '10',
    solution: 'A ordem não importa (a dupla Ana e Bia é a mesma que Bia e Ana), então é combinação:<br>C(5, 2) = <span class="frac"><span>5 · 4</span><span>2!</span></span> = <b>10</b>.<br>Erro comum: contar como se a ordem importasse (5 · 4 = 20).',
  },
  {
    id: 'cmb-b4', revisada: true, skill: 'c-arranjo', type: 'mc',
    prompt: 'No grêmio estudantil, <b>8 alunos</b> se candidataram e serão escolhidos um <b>presidente</b> e um <b>vice-presidente</b>. De quantas maneiras isso pode acontecer?',
    options: ['56', '28', '64', '15', '16'],
    answer: '56',
    solution: 'Os cargos são diferentes, então a ordem importa (arranjo):<br>8 opções para presidente e 7 para vice → 8 · 7 = <b>56</b>.<br>Erro comum: usar combinação (28) e esquecer que presidente ≠ vice.',
  },
  {
    id: 'cmb-b5', revisada: true, skill: 'c-formula', type: 'num',
    prompt: 'A sorveteria tem <b>6 sabores</b>. O pote pequeno leva <b>2 sabores diferentes</b>. Quantos potes diferentes podem ser montados?',
    answer: 15,
    solution: 'A ordem dos sabores no pote não importa: combinação.<br>C(6, 2) = <span class="frac"><span>6 · 5</span><span>2</span></span> = <b>15</b>.',
  },
  {
    id: 'cmb-b6', revisada: true, skill: 'c-arranjo', type: 'mc',
    prompt: 'Usando os algarismos <b>1, 2, 3, 4 e 5</b>, quantos números de <b>3 algarismos distintos</b> podem ser formados?',
    options: ['60', '125', '10', '120', '15'],
    answer: '60',
    solution: 'Centena: 5 opções; dezena: 4 (não repete); unidade: 3.<br>5 · 4 · 3 = <b>60</b>.<br>Cuidado: 5 · 5 · 5 = 125 permitiria repetir algarismos.',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'cmb-b7', revisada: false, skill: 'c-pfc', type: 'mc',
    prompt: 'Para o passeio, Sophie separou <b>4 camisetas</b>, <b>3 bermudas</b> e <b>2 pares de tênis</b>. Quantos looks diferentes (1 de cada) ela pode montar?',
    options: ['24', '9', '12', '6', '36'],
    answer: '24',
    solution: 'Pelo princípio multiplicativo: 4 · 3 · 2 = <b>24</b> looks.<br>Cuidado: somar (4 + 3 + 2 = 9) conta as peças, não os looks.',
  },
  {
    id: 'cmb-b8', revisada: false, skill: 'c-arranjo', type: 'num',
    prompt: 'Na corrida da escola, <b>6 alunos</b> disputam o pódio (ouro, prata e bronze). Quantos pódios diferentes podem acontecer?',
    answer: 120,
    solution: 'Ouro: 6 opções; prata: 5; bronze: 4. A ordem importa (ouro ≠ prata).<br>6 · 5 · 4 = <b>120</b>.',
  },
  {
    id: 'cmb-b9', revisada: false, skill: 'c-formula', type: 'mc',
    prompt: 'No torneio de futsal, <b>7 times</b> jogam em turno único: cada dupla de times se enfrenta <b>uma vez</b>. Quantos jogos acontecem?',
    options: ['21', '42', '49', '14', '7'],
    answer: '21',
    solution: 'Um jogo é uma dupla de times, e A × B é o mesmo jogo que B × A: a ordem não importa.<br>C(7, 2) = (7 · 6) ÷ 2 = <b>21</b>.<br>Cuidado: 7 · 6 = 42 conta cada jogo duas vezes.',
  },
  {
    id: 'cmb-b10', revisada: false, skill: 'c-pfc', type: 'num',
    prompt: 'O código do armário tem <b>2 letras</b> (de A a E) seguidas de <b>1 algarismo</b> (de 0 a 9), e pode repetir letra. Quantos códigos diferentes existem?',
    answer: 250,
    solution: '1ª letra: 5 opções; 2ª letra: 5 (pode repetir); algarismo: 10.<br>5 · 5 · 10 = <b>250</b>.',
  },
  {
    id: 'cmb-b11', revisada: false, skill: 'c-formula', type: 'mc',
    prompt: 'Sophie tem <b>6 livros</b> que ainda não leu e vai escolher <b>3</b> para levar na viagem. Quantas escolhas diferentes ela pode fazer?',
    options: ['20', '120', '18', '6', '720'],
    answer: '20',
    solution: 'Levar os livros A, B e C é a mesma coisa que levar C, B e A: a ordem não importa.<br>C(6, 3) = (6 · 5 · 4) ÷ (3 · 2 · 1) = 120 ÷ 6 = <b>20</b>.<br>Cuidado: 6 · 5 · 4 = 120 conta a ordem.',
  },
  {
    id: 'cmb-b12', revisada: false, skill: 'c-propriedade', type: 'mc',
    prompt: 'A cantina tem <b>8 frutas</b> e a salada vai levar <b>5 delas</b>. Escolher as 5 que entram é o mesmo que escolher as 3 que ficam de fora. Quantas saladas diferentes podem ser feitas?',
    options: ['56', '336', '40', '6.720', '13'],
    answer: '56',
    solution: 'C(8, 5) = C(8, 3) = (8 · 7 · 6) ÷ (3 · 2 · 1) = 336 ÷ 6 = <b>56</b>.<br>Cuidado: 8 · 7 · 6 = 336 conta a ordem; 8 · 5 = 40 não tem sentido aqui.',
  },
];
