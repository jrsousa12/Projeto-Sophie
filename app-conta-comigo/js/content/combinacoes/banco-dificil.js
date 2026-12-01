// Banco à mão (Proposta A) — Combinações, nível difícil. Ver banco-basico.js.
export const BANCO_DIFICIL = [
  {
    id: 'cmb-d1', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Para a gincana, será formada uma equipe com <b>2 meninos e 2 meninas</b>, escolhidos entre <b>6 meninos e 4 meninas</b>. Quantas equipes diferentes são possíveis?',
    options: ['90', '210', '21', '180', '360'],
    answer: '90',
    solution: 'Meninos: C(6, 2) = 15. Meninas: C(4, 2) = 6.<br>As duas escolhas acontecem juntas, então multiplicamos: 15 · 6 = <b>90</b>.<br>Erros comuns: somar (21) ou escolher 4 entre os 10 sem olhar o sexo (210).',
  },
  {
    id: 'cmb-d2', revisada: false, skill: 'c-restricao', type: 'mc',
    prompt: 'Uma comissão de <b>3 pessoas</b> será escolhida entre <b>5 meninos e 4 meninas</b>, com <b>pelo menos uma menina</b>. Quantas comissões são possíveis?',
    options: ['74', '84', '112', '40', '10'],
    answer: '74',
    solution: 'Total: C(9, 3) = 84. Sem nenhuma menina (só meninos): C(5, 3) = 10.<br>Pelo menos uma menina: 84 − 10 = <b>74</b>.<br>Armadilha: “escolher 1 menina e depois 2 quaisquer” (4 · C(8, 2) = 112) conta a mesma comissão mais de uma vez.',
  },
  {
    id: 'cmb-d3', revisada: false, skill: 'c-problemas', type: 'num',
    prompt: 'O piso de um salão tem a forma de um <b>polígono convexo de 12 lados</b>. O arquiteto quer passar uma faixa decorativa por <b>todas as diagonais</b>. Quantas diagonais tem esse polígono?',
    answer: 54,
    solution: 'Cada par de vértices forma um segmento: C(12, 2) = 66. Desses, 12 são lados.<br>Diagonais: 66 − 12 = <b>54</b>.<br>Confira pela fórmula: <span class="frac"><span>12 · (12 − 3)</span><span>2</span></span> = 54. ✔',
  },
  {
    id: 'cmb-d4', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'Numa folha, há <b>5 pontos numa reta r</b> e <b>4 pontos numa reta s</b>, paralela a r. Quantos <b>triângulos</b> podem ser formados com vértices nesses 9 pontos?',
    options: ['70', '84', '74', '80', '40'],
    answer: '70',
    solution: 'Todos os trios: C(9, 3) = 84. Trios na mesma reta não formam triângulo:<br>em r: C(5, 3) = 10; em s: C(4, 3) = 4.<br>Triângulos: 84 − 10 − 4 = <b>70</b>.',
  },
  {
    id: 'cmb-d5', revisada: false, skill: 'c-restricao', type: 'num',
    prompt: 'O time de vôlei da escola tem <b>10 jogadoras</b>, sendo <b>2 levantadoras</b>. A técnica vai escalar <b>6 jogadoras</b> com <b>exatamente uma levantadora</b>. Quantas escalações são possíveis?',
    answer: 112,
    solution: 'Levantadora: C(2, 1) = 2. As outras 5 vêm das 8 que não são levantadoras: C(8, 5) = 56.<br>Total: 2 · 56 = <b>112</b>.',
  },
  {
    id: 'cmb-d6', revisada: false, skill: 'c-problemas', type: 'mc',
    prompt: 'São marcados <b>8 pontos</b> num plano, dos quais <b>exatamente 4 estão alinhados</b> (e não há outros 3 alinhados). Quantas <b>retas diferentes</b> passam por pelo menos 2 desses pontos?',
    options: ['23', '28', '22', '25', '56'],
    answer: '23',
    solution: 'Se não houvesse pontos alinhados: C(8, 2) = 28 retas.<br>Os 4 alinhados geram C(4, 2) = 6 pares, mas todos estão na <b>mesma</b> reta: tiramos 6 e somamos 1.<br>28 − 6 + 1 = <b>23</b>.',
  },
];
