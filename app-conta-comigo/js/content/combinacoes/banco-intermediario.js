// Banco à mão (Proposta A) — Combinações, nível intermediário. Ver banco-basico.js.
export const BANCO_INTERMEDIARIO = [
  {
    id: 'cmb-i1', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'Numa reunião de pais com <b>12 pessoas</b>, cada uma cumprimentou todas as outras com <b>um aperto de mão</b>. Quantos apertos de mão aconteceram?',
    options: ['66', '132', '144', '78', '24'],
    answer: '66',
    solution: 'Cada aperto de mão é um par de pessoas, sem ordem:<br>C(12, 2) = <span class="frac"><span>12 · 11</span><span>2</span></span> = <b>66</b>.<br>Erro comum: 12 · 11 = 132 conta cada aperto duas vezes.',
  },
  {
    id: 'cmb-i2', revisada: false, skill: 'c-problemas', type: 'num',
    prompt: 'A turma tem <b>10 alunos</b> interessados em organizar a festa junina. A professora vai formar uma <b>comissão de 3 alunos</b>. Quantas comissões diferentes são possíveis?',
    answer: 120,
    solution: 'Comissão: a ordem não importa.<br>C(10, 3) = <span class="frac"><span>10 · 9 · 8</span><span>3!</span></span> = <span class="frac"><span>720</span><span>6</span></span> = <b>120</b>.',
  },
  {
    id: 'cmb-i3', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'Na rifa da formatura, cada aposta é feita escolhendo <b>4 números diferentes de 1 a 10</b> (a ordem não importa). Quantas apostas diferentes existem?',
    options: ['210', '5.040', '10.000', '252', '40'],
    answer: '210',
    solution: 'C(10, 4) = <span class="frac"><span>10 · 9 · 8 · 7</span><span>4!</span></span> = <span class="frac"><span>5.040</span><span>24</span></span> = <b>210</b>.<br>Erro comum: esquecer de dividir por 4! (5.040), contando a mesma aposta várias vezes.',
  },
  {
    id: 'cmb-i4', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Dos <b>8 alunos</b> do grupo de teatro, <b>3</b> vão representar a escola num festival. Sophie é a protagonista, então <b>ela precisa estar no grupo</b>. Quantos grupos diferentes são possíveis?',
    options: ['21', '56', '35', '28', '42'],
    answer: '21',
    solution: 'Sophie já está garantida; faltam escolher 2 entre os outros 7:<br>C(7, 2) = <span class="frac"><span>7 · 6</span><span>2</span></span> = <b>21</b>.<br>Erros comuns: ignorar a condição (C(8, 3) = 56) ou escolher 3 entre os 7 (35).',
  },
  {
    id: 'cmb-i5', revisada: false, skill: 'c-propriedade', type: 'mc',
    prompt: 'Calcular <b>C(20, 18)</b> pela fórmula parece trabalhoso. Usando a propriedade das combinações complementares, qual é o valor?',
    options: ['190', '380', '1.140', '20', '18'],
    answer: '190',
    solution: 'Escolher 18 para entrar é o mesmo que escolher 2 para ficar de fora: C(20, 18) = C(20, 2).<br>C(20, 2) = <span class="frac"><span>20 · 19</span><span>2</span></span> = <b>190</b>.',
  },
  {
    id: 'cmb-i6', revisada: false, skill: 'c-restricao', type: 'num',
    prompt: 'A pizzaria oferece <b>8 sabores</b> e a pizza grande leva <b>3 sabores diferentes</b>. O pizzaiolo avisa: <b>calabresa e frango não podem ir juntos</b> na mesma pizza. Quantas pizzas diferentes podem ser feitas?',
    answer: 50,
    solution: 'Sem restrição: C(8, 3) = 56.<br>Pizzas com calabresa e frango juntos: falta 1 sabor entre os outros 6 → 6.<br>Permitidas: 56 − 6 = <b>50</b>.',
  },
];
