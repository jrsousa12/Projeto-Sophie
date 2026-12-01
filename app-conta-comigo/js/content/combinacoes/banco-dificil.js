// Banco à mão (Proposta A) — Combinações, nível difícil. Ver banco-basico.js.
export const BANCO_DIFICIL = [
  {
    id: 'cmb-d1', revisada: true, skill: 'c-restricao', type: 'mc',
    prompt: 'Para a gincana, será formada uma equipe com <b>2 meninos e 2 meninas</b>, escolhidos entre <b>6 meninos e 4 meninas</b>. Quantas equipes diferentes são possíveis?',
    options: ['90', '210', '21', '180', '360'],
    answer: '90',
    solution: 'Meninos: C(6, 2) = 15. Meninas: C(4, 2) = 6.<br>As duas escolhas acontecem juntas, então multiplicamos: 15 · 6 = <b>90</b>.<br>Erros comuns: somar (21) ou escolher 4 entre os 10 sem olhar o sexo (210).',
  },
  {
    id: 'cmb-d2', revisada: true, skill: 'c-restricao', type: 'mc',
    prompt: 'Uma comissão de <b>3 pessoas</b> será escolhida entre <b>5 meninos e 4 meninas</b>, com <b>pelo menos uma menina</b>. Quantas comissões são possíveis?',
    options: ['74', '84', '112', '40', '10'],
    answer: '74',
    solution: 'Total: C(9, 3) = 84. Sem nenhuma menina (só meninos): C(5, 3) = 10.<br>Pelo menos uma menina: 84 − 10 = <b>74</b>.<br>Armadilha: “escolher 1 menina e depois 2 quaisquer” (4 · C(8, 2) = 112) conta a mesma comissão mais de uma vez.',
  },
  {
    id: 'cmb-d3', revisada: true, skill: 'c-problemas', type: 'num',
    prompt: 'O piso de um salão tem a forma de um <b>polígono convexo de 12 lados</b>. O arquiteto quer passar uma faixa decorativa por <b>todas as diagonais</b>. Quantas diagonais tem esse polígono?',
    answer: 54,
    solution: 'Cada par de vértices forma um segmento: C(12, 2) = 66. Desses, 12 são lados.<br>Diagonais: 66 − 12 = <b>54</b>.<br>Confira pela fórmula: <span class="frac"><span>12 · (12 − 3)</span><span>2</span></span> = 54. ✔',
  },
  {
    id: 'cmb-d4', revisada: true, skill: 'c-problemas', type: 'mc',
    prompt: 'Numa folha, há <b>5 pontos numa reta r</b> e <b>4 pontos numa reta s</b>, paralela a r. Quantos <b>triângulos</b> podem ser formados com vértices nesses 9 pontos?',
    options: ['70', '84', '74', '80', '40'],
    answer: '70',
    solution: 'Todos os trios: C(9, 3) = 84. Trios na mesma reta não formam triângulo:<br>em r: C(5, 3) = 10; em s: C(4, 3) = 4.<br>Triângulos: 84 − 10 − 4 = <b>70</b>.',
  },
  {
    id: 'cmb-d5', revisada: true, skill: 'c-restricao', type: 'num',
    prompt: 'O time de vôlei da escola tem <b>10 jogadoras</b>, sendo <b>2 levantadoras</b>. A técnica vai escalar <b>6 jogadoras</b> com <b>exatamente uma levantadora</b>. Quantas escalações são possíveis?',
    answer: 112,
    solution: 'Levantadora: C(2, 1) = 2. As outras 5 vêm das 8 que não são levantadoras: C(8, 5) = 56.<br>Total: 2 · 56 = <b>112</b>.',
  },
  {
    id: 'cmb-d6', revisada: true, skill: 'c-problemas', type: 'mc',
    prompt: 'São marcados <b>8 pontos</b> num plano, dos quais <b>exatamente 4 estão alinhados</b> (e não há outros 3 alinhados). Quantas <b>retas diferentes</b> passam por pelo menos 2 desses pontos?',
    options: ['23', '28', '22', '25', '56'],
    answer: '23',
    solution: 'Se não houvesse pontos alinhados: C(8, 2) = 28 retas.<br>Os 4 alinhados geram C(4, 2) = 6 pares, mas todos estão na <b>mesma</b> reta: tiramos 6 e somamos 1.<br>28 − 6 + 1 = <b>23</b>.',
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'cmb-d7', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Uma equipe de <b>5 pessoas</b> será formada entre <b>7 meninos e 5 meninas</b>, com <b>pelo menos 2 meninas</b>. Quantas equipes são possíveis?',
    options: ['596', '792', '350', '771', '617'],
    answer: '596',
    solution: 'Total: C(12, 5) = 792. Tiramos as que têm menos de 2 meninas:<br>0 meninas: C(7, 5) = 21. 1 menina: 5 · C(7, 4) = 5 · 35 = 175.<br>792 − 21 − 175 = <b>596</b>.<br>Cuidado: 350 conta só “exatamente 2”; 771 esquece o caso de 1 menina.',
  },
  {
    id: 'cmb-d8', revisada: false, skill: 'c-problemas', type: 'num',
    prompt: 'Um <b>decágono convexo</b> (10 lados) foi desenhado no quadro. Quantas <b>diagonais</b> ele tem?',
    answer: 35,
    solution: 'Cada par de vértices forma um segmento: C(10, 2) = 45.<br>Desses, 10 são os lados. Diagonais: 45 − 10 = <b>35</b>.',
  },
  {
    id: 'cmb-d9', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'No mapa do bairro (ruas em quadriculado), Sophie vai de casa até a escola andando <b>4 quarteirões para o leste</b> e <b>3 para o norte</b>, em qualquer ordem, sem voltar. Quantos caminhos diferentes ela pode fazer?',
    options: ['35', '12', '210', '5.040', '7'],
    answer: '35',
    solution: 'Todo caminho tem 7 passos, sendo 3 para o norte. Basta escolher <b>quais</b> dos 7 passos são para o norte.<br>C(7, 3) = (7 · 6 · 5) ÷ 6 = <b>35</b>.<br>Cuidado: 4 · 3 = 12 não conta as ordens; 7! = 5.040 trata passos iguais como diferentes.',
  },
  {
    id: 'cmb-d10', revisada: false, skill: 'c-restricao', type: 'num',
    prompt: 'A sorveteria tem <b>8 sabores</b> e o pote leva <b>3 sabores diferentes</b>. Sophie quer que o pote tenha <b>pelo menos um</b> entre chocolate e morango. Quantos potes ela pode montar?',
    answer: 36,
    solution: 'Total de potes: C(8, 3) = 56.<br>Potes sem chocolate e sem morango (só os outros 6 sabores): C(6, 3) = 20.<br>56 − 20 = <b>36</b>.',
  },
  {
    id: 'cmb-d11', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'São marcados <b>10 pontos</b> num plano, dos quais exatamente <b>4 estão alinhados</b> (e não há outros 3 alinhados). Quantos <b>triângulos</b> podem ser formados com vértices nesses pontos?',
    options: ['116', '120', '112', '720', '84'],
    answer: '116',
    solution: 'Trios de pontos: C(10, 3) = 120.<br>Trios dentro dos 4 alinhados não formam triângulo: C(4, 3) = 4.<br>120 − 4 = <b>116</b>.',
  },
  {
    id: 'cmb-d12', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Seis amigas vão se dividir em <b>dois times de 3</b> para um jogo (os times não têm nome nem cor). De quantas maneiras a divisão pode ser feita?',
    options: ['10', '20', '720', '40', '15'],
    answer: '10',
    solution: 'Escolher 3 para um time dá C(6, 3) = 20, e o outro time fica com as que sobraram.<br>Mas cada divisão foi contada 2 vezes (time A/B e time B/A são a mesma divisão): 20 ÷ 2 = <b>10</b>.<br>Armadilha: responder 20.',
  },
];
