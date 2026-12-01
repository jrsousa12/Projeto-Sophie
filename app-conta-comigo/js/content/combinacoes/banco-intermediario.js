// Banco à mão (Proposta A) — Combinações, nível intermediário. Ver banco-basico.js.
export const BANCO_INTERMEDIARIO = [
  {
    id: 'cmb-i1', revisada: true, skill: 'c-problemas', type: 'mc',
    prompt: 'Numa reunião de pais com <b>12 pessoas</b>, cada uma cumprimentou todas as outras com <b>um aperto de mão</b>. Quantos apertos de mão aconteceram?',
    options: ['66', '132', '144', '78', '24'],
    answer: '66',
    solution: 'Cada aperto de mão é um par de pessoas, sem ordem:<br>C(12, 2) = <span class="frac"><span>12 · 11</span><span>2</span></span> = <b>66</b>.<br>Erro comum: 12 · 11 = 132 conta cada aperto duas vezes.',
  },
  {
    id: 'cmb-i2', revisada: true, skill: 'c-problemas', type: 'num',
    prompt: 'A turma tem <b>10 alunos</b> interessados em organizar a festa junina. A professora vai formar uma <b>comissão de 3 alunos</b>. Quantas comissões diferentes são possíveis?',
    answer: 120,
    solution: 'Comissão: a ordem não importa.<br>C(10, 3) = <span class="frac"><span>10 · 9 · 8</span><span>3!</span></span> = <span class="frac"><span>720</span><span>6</span></span> = <b>120</b>.',
  },
  {
    id: 'cmb-i3', revisada: true, skill: 'c-problemas', type: 'mc',
    prompt: 'Na rifa da formatura, cada aposta é feita escolhendo <b>4 números diferentes de 1 a 10</b> (a ordem não importa). Quantas apostas diferentes existem?',
    options: ['210', '5.040', '10.000', '252', '40'],
    answer: '210',
    solution: 'C(10, 4) = <span class="frac"><span>10 · 9 · 8 · 7</span><span>4!</span></span> = <span class="frac"><span>5.040</span><span>24</span></span> = <b>210</b>.<br>Erro comum: esquecer de dividir por 4! (5.040), contando a mesma aposta várias vezes.',
  },
  {
    id: 'cmb-i4', revisada: true, skill: 'c-restricao', type: 'mc',
    prompt: 'Dos <b>8 alunos</b> do grupo de teatro, <b>3</b> vão representar a escola num festival. Sophie é a protagonista, então <b>ela precisa estar no grupo</b>. Quantos grupos diferentes são possíveis?',
    options: ['21', '56', '35', '28', '42'],
    answer: '21',
    solution: 'Sophie já está garantida; faltam escolher 2 entre os outros 7:<br>C(7, 2) = <span class="frac"><span>7 · 6</span><span>2</span></span> = <b>21</b>.<br>Erros comuns: ignorar a condição (C(8, 3) = 56) ou escolher 3 entre os 7 (35).',
  },
  {
    id: 'cmb-i5', revisada: true, skill: 'c-propriedade', type: 'mc',
    prompt: 'Calcular <b>C(20, 18)</b> pela fórmula parece trabalhoso. Usando a propriedade das combinações complementares, qual é o valor?',
    options: ['190', '380', '1.140', '20', '18'],
    answer: '190',
    solution: 'Escolher 18 para entrar é o mesmo que escolher 2 para ficar de fora: C(20, 18) = C(20, 2).<br>C(20, 2) = <span class="frac"><span>20 · 19</span><span>2</span></span> = <b>190</b>.',
  },
  {
    id: 'cmb-i6', revisada: true, skill: 'c-restricao', type: 'num',
    prompt: 'A pizzaria oferece <b>8 sabores</b> e a pizza grande leva <b>3 sabores diferentes</b>. O pizzaiolo avisa: <b>calabresa e frango não podem ir juntos</b> na mesma pizza. Quantas pizzas diferentes podem ser feitas?',
    answer: 50,
    solution: 'Sem restrição: C(8, 3) = 56.<br>Pizzas com calabresa e frango juntos: falta 1 sabor entre os outros 6 → 6.<br>Permitidas: 56 − 6 = <b>50</b>.',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'cmb-i7', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'Numa circunferência foram marcados <b>6 pontos</b>. Quantos triângulos diferentes podem ser desenhados com vértices nesses pontos?',
    options: ['20', '120', '18', '216', '15'],
    answer: '20',
    solution: 'Um triângulo é um grupo de 3 pontos (a ordem não importa), e 3 pontos de uma circunferência nunca estão alinhados.<br>C(6, 3) = 120 ÷ 6 = <b>20</b>.<br>Cuidado: 6 · 5 · 4 = 120 conta o mesmo triângulo 6 vezes; C(6, 2) = 15 conta segmentos.',
  },
  {
    id: 'cmb-i8', revisada: false, skill: 'c-arranjo', type: 'num',
    prompt: 'A senha do celular de Sophie tem <b>4 algarismos diferentes</b> (de 0 a 9). Quantas senhas assim existem?',
    answer: 5040,
    solution: 'A ordem importa (1234 ≠ 4321) e não pode repetir.<br>10 · 9 · 8 · 7 = <b>5.040</b>.',
  },
  {
    id: 'cmb-i9', revisada: false, skill: 'c-problemas', type: 'num',
    prompt: 'Sophie tem <b>7 amigas</b> e vai convidar <b>4</b> para dormir na casa dela. Quantos grupos diferentes de convidadas ela pode formar?',
    answer: 35,
    solution: 'O grupo é o mesmo em qualquer ordem: é combinação.<br>C(7, 4) = C(7, 3) = (7 · 6 · 5) ÷ (3 · 2 · 1) = <b>35</b>.',
  },
  {
    id: 'cmb-i10', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Uma comissão de <b>4 alunos</b> será escolhida entre <b>9</b>. Ana e Bia são as organizadoras e <b>precisam estar</b> na comissão. Quantas comissões são possíveis?',
    options: ['21', '126', '35', '42', '7'],
    answer: '21',
    solution: 'Ana e Bia já estão dentro. Faltam 2 vagas para os 7 alunos restantes.<br>C(7, 2) = (7 · 6) ÷ 2 = <b>21</b>.<br>Cuidado: C(9, 4) = 126 ignora a exigência.',
  },
  {
    id: 'cmb-i11', revisada: false, skill: 'c-ordem', type: 'mc',
    prompt: 'O clube de leitura tem <b>7 membros</b> e vai escolher um <b>presidente</b>, um <b>vice</b> e um <b>tesoureiro</b> (pessoas diferentes). De quantas maneiras a diretoria pode ser formada?',
    options: ['210', '35', '343', '21', '5.040'],
    answer: '210',
    solution: 'Aqui a ordem <b>importa</b>: ser presidente é diferente de ser tesoureiro.<br>7 · 6 · 5 = <b>210</b>.<br>Armadilha: C(7, 3) = 35 trata os cargos como iguais; 7³ = 343 deixaria a mesma pessoa ter dois cargos.',
  },
  {
    id: 'cmb-i12', revisada: false, skill: 'c-pfc', type: 'mc',
    prompt: 'Quantos números de <b>3 algarismos distintos</b> podem ser formados com os algarismos de 0 a 9? (Lembre: o número não pode começar com 0.)',
    options: ['648', '720', '504', '900', '1.000'],
    answer: '648',
    solution: 'Centena: 9 opções (1 a 9). Dezena: 9 (volta o 0, sai o já usado). Unidade: 8.<br>9 · 9 · 8 = <b>648</b>.<br>Cuidado: 10 · 9 · 8 = 720 aceita começar com 0.',
  },
];
