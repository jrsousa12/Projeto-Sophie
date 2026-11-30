// Trilha 2 — Combinações simples: lições, geradores e situações do jogo.
import { fact, rnd, pick, shuffle, fmt, prod, cadeia, frac, comb, arr } from '../util.js';
import { criarSessao } from './sessao.js';

export const SKILLS = {
  'c-pfc': 'Princípio fundamental da contagem',
  'c-ordem': 'Decidir se a ordem importa',
  'c-arranjo': 'Arranjos simples',
  'c-formula': 'Calcular C(n, p)',
  'c-propriedade': 'Propriedades de C(n, p)',
  'c-problemas': 'Problemas de combinação',
  'c-restricao': 'Combinações com restrição',
};

// Conta de C(n, p) pelo atalho: p fatores descendo em cima, p! embaixo.
function contaC(n, p) {
  if (p === 0) return `C(${n}, 0) = <b>1</b>`;
  const v = comb(n, p);
  if (p === 1) return `C(${n}, 1) = ${frac(n, '1')} = <b>${fmt(v)}</b>`;
  return `C(${n}, ${p}) = ${frac(cadeia(n, n - p), cadeia(p, 0))} = ${frac(fmt(prod(n, n - p)), fmt(fact(p)))} = <b>${fmt(v)}</b>`;
}

const OPC_ORDEM = ['Importa → arranjo', 'Não importa → combinação'];

/* ------------------------------------------------------------------ */
/* SITUAÇÕES: a ordem importa?                                         */
/* ------------------------------------------------------------------ */

export const SITUACOES = [
  { s: 'Escolher presidente e vice-presidente do grêmio', a: true, why: 'Os cargos são diferentes: Ana presidente e Bia vice não é o mesmo que Bia presidente e Ana vice.' },
  { s: 'Formar uma senha de 4 dígitos diferentes', a: true, why: '1234 e 4321 são senhas diferentes.' },
  { s: 'Definir o 1º, o 2º e o 3º lugar de uma corrida', a: true, why: 'Pódio tem posições: ouro, prata e bronze são diferentes.' },
  { s: 'Decidir a ordem de apresentação de 4 trabalhos', a: true, why: 'A própria pergunta é sobre a ordem!' },
  { s: 'Formar números de 3 algarismos distintos', a: true, why: '123 e 321 são números diferentes.' },
  { s: 'Escolher o capitão e o goleiro de um time', a: true, why: 'Funções diferentes: trocar as pessoas muda o resultado.' },
  { s: 'Formar anagramas de uma palavra', a: true, why: 'AMOR e ROMA usam as mesmas letras, mas são anagramas diferentes.' },
  { s: 'Sortear o 1º e o 2º prêmio de uma rifa (prêmios diferentes)', a: true, why: 'Ganhar o 1º prêmio é diferente de ganhar o 2º.' },
  { s: 'Escolher presidente, secretário e tesoureiro de um clube', a: true, why: 'Cada cargo é diferente.' },
  { s: 'Montar o roteiro de uma viagem por 4 cidades', a: true, why: 'Visitar Rio e depois SP é um roteiro diferente de SP e depois Rio.' },
  { s: 'Formar placas com 3 letras diferentes', a: true, why: 'ABC e CBA são placas diferentes.' },
  { s: 'Escolher um titular e um reserva para o gol', a: true, why: 'Titular e reserva são papéis diferentes.' },
  { s: 'Organizar 5 amigos em fila para uma foto', a: true, why: 'Cada posição na fila é diferente.' },
  { s: 'Escolher 3 pessoas para formar uma comissão', a: false, why: 'Comissão sem cargos: {Ana, Bia, Caio} é o mesmo grupo em qualquer ordem.' },
  { s: 'Escolher 3 frutas para uma salada de frutas', a: false, why: 'Banana, maçã e uva dão a mesma salada em qualquer ordem.' },
  { s: 'Marcar 6 números em um jogo da Mega-Sena', a: false, why: 'O jogo 1-2-3-4-5-6 é o mesmo que 6-5-4-3-2-1.' },
  { s: 'Contar os apertos de mão entre convidados de uma festa', a: false, why: 'Ana cumprimentar Bia é o mesmo aperto que Bia cumprimentar Ana.' },
  { s: 'Escolher 2 sabores de sorvete para uma taça', a: false, why: 'Morango com chocolate é a mesma taça que chocolate com morango.' },
  { s: 'Escolher 4 de 10 questões para responder numa prova', a: false, why: 'O que importa é quais questões, não a ordem em que você escolheu.' },
  { s: 'Escolher 3 livros para levar na viagem', a: false, why: 'O conjunto de livros é o mesmo em qualquer ordem.' },
  { s: 'Traçar retas ligando 2 de 8 pontos', a: false, why: 'A reta AB é a mesma reta BA.' },
  { s: 'Formar triângulos com vértices em pontos de uma circunferência', a: false, why: 'O triângulo ABC é o mesmo que o CAB.' },
  { s: 'Convidar 2 amigos para ir ao cinema', a: false, why: 'Os dois vão do mesmo jeito: não há posições.' },
  { s: 'Escolher 2 representantes de turma com a mesma função', a: false, why: 'Mesma função: trocar a ordem não muda a dupla.' },
  { s: 'Escolher 3 ingredientes para uma pizza', a: false, why: 'Os ingredientes vão todos juntos na pizza.' },
  { s: 'Escolher 5 jogadores para um time de basquete (sem posições definidas)', a: false, why: 'Sem posições, o time é só o grupo de jogadores.' },
];

/* ------------------------------------------------------------------ */
/* LIÇÕES                                                              */
/* ------------------------------------------------------------------ */

export const LICOES = [
  {
    id: 'c1',
    titulo: 'Princípio fundamental da contagem',
    resumo: 'Quando as escolhas são feitas em etapas, multiplique.',
    html: `
<p>Se uma decisão é feita em <b>etapas</b>, e cada etapa tem um certo número de opções, o total de possibilidades é o <b>produto</b> das opções de cada etapa.</p>
<div class="formula">Total = (opções da 1ª etapa) · (opções da 2ª etapa) · …</div>
<h3>Exemplo resolvido</h3>
<p>Sophia tem 3 camisetas, 2 calças e 2 tênis. Quantos looks diferentes ela consegue montar?</p>
<div class="exemplo">
Etapa 1 (camiseta): 3 opções<br>
Etapa 2 (calça): 2 opções<br>
Etapa 3 (tênis): 2 opções<br>
Total = 3 · 2 · 2 = <b>12 looks</b>
</div>
<h3>Com e sem repetição</h3>
<div class="exemplo">
Senhas de 3 dígitos (0 a 9), <b>podendo repetir</b>: 10 · 10 · 10 = <b>1.000</b><br>
Senhas de 3 dígitos <b>sem repetir</b>: 10 · 9 · 8 = <b>720</b> &nbsp;(cada dígito usado “sai” das opções)
</div>
<p>Reparou? O fatorial é um caso especial do princípio: organizar n objetos em fila é n · (n − 1) · … · 1 = n!.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> etapas que acontecem <u>juntas</u> (“e”) se <b>multiplicam</b>. Alternativas que <u>se excluem</u> (“ou”) se <b>somam</b>. Ex.: ir de ônibus (3 linhas) <b>ou</b> de metrô (2 linhas) = 3 + 2 = 5 opções.</div>`,
    check: {
      skill: 'c-pfc', type: 'mc',
      prompt: 'Um restaurante oferece 4 entradas, 5 pratos principais e 3 sobremesas. Quantas refeições diferentes (uma de cada) são possíveis?',
      options: ['60', '12', '20', '15'],
      answer: '60',
      solution: 'São 3 etapas: 4 · 5 · 3 = <b>60</b>. (12 seria somar 4 + 5 + 3: não se soma quando as escolhas acontecem juntas!)',
    },
  },
  {
    id: 'c2',
    titulo: 'A ordem importa?',
    resumo: 'A pergunta que decide entre arranjo e combinação.',
    html: `
<p>Toda vez que escolhemos <b>alguns</b> elementos de um grupo, precisamos fazer uma pergunta:</p>
<div class="formula">Se eu trocar a ordem dos escolhidos, o resultado muda?</div>
<ul>
  <li><b>Muda</b> → a ordem importa → é <b>ARRANJO</b>.</li>
  <li><b>Não muda</b> → a ordem não importa → é <b>COMBINAÇÃO</b>.</li>
</ul>
<h3>Faça o teste da troca</h3>
<div class="exemplo">
<b>Presidente e vice</b> entre Ana e Bia: (Ana, Bia) ≠ (Bia, Ana) → <b>arranjo</b><br>
<b>Comissão de 2 pessoas</b>: {Ana, Bia} = {Bia, Ana} → <b>combinação</b><br>
<b>Senha</b> 1-2-3 ≠ 3-2-1 → <b>arranjo</b><br>
<b>Salada</b> com maçã e uva = uva e maçã → <b>combinação</b>
</div>
<h3>Pistas no enunciado</h3>
<p>Cargos diferentes, posições, colocações, senhas, números, filas → costuma ser <b>arranjo</b>.<br>
Grupos, comissões, equipes, times sem posição, saladas, jogos de loteria, apertos de mão → costuma ser <b>combinação</b>.</p>
<div class="armadilha"><b>⚠️ Atenção:</b> pistas ajudam, mas o que decide é o <b>teste da troca</b>. Uma “comissão com presidente e secretário” tem cargos, então é arranjo!</div>`,
    check: {
      skill: 'c-ordem', type: 'mc',
      prompt: 'Um técnico vai convocar 4 jogadores, entre 10, para um treino extra. Todos vão treinar juntos, sem posições. A ordem da escolha importa?',
      options: OPC_ORDEM,
      answer: OPC_ORDEM[1],
      solution: 'Todos são apenas “convocados”. Trocar a ordem não muda o grupo, então é <b>combinação</b>.',
    },
  },
  {
    id: 'c3',
    titulo: 'Arranjos simples',
    resumo: 'Escolher p de n quando a ordem importa.',
    html: `
<p>Um <b>arranjo</b> de n elementos tomados p a p é uma escolha <b>ordenada</b> de p elementos entre n.</p>
<p>Pelo princípio da contagem: n opções para o 1º lugar, n − 1 para o 2º, … até completar p lugares.</p>
<div class="formula">A(n, p) = n · (n − 1) · … (p fatores) = ${frac('n!', '(n − p)!')}</div>
<h3>Exemplo resolvido</h3>
<p>Numa corrida com 8 atletas, de quantas formas pode ficar o pódio (ouro, prata e bronze)?</p>
<div class="exemplo">
Ouro: 8 opções · Prata: 7 · Bronze: 6<br>
A(8, 3) = 8 · 7 · 6 = <b>336</b><br>
Pela fórmula: ${frac('8!', '5!')} = ${frac('8 · 7 · 6 · 5!', '5!')} = 336 ✓
</div>
<p>💡 Na prática, é mais rápido usar o princípio da contagem: <b>comece no n e desça p fatores</b>.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> no arranjo <u>não</u> se divide por nada. A divisão por p! é exclusiva da <b>combinação</b> (próxima lição).</div>`,
    check: {
      skill: 'c-arranjo', type: 'mc',
      prompt: 'Uma turma de 10 alunos vai eleger presidente e vice. Quantos resultados são possíveis?',
      options: ['90', '45', '20', '100'],
      answer: '90',
      solution: 'Os cargos são diferentes (arranjo): 10 opções para presidente e 9 para vice → 10 · 9 = <b>90</b>.',
    },
  },
  {
    id: 'c4',
    titulo: 'Combinações simples',
    resumo: 'Escolher p de n quando a ordem não importa.',
    html: `
<p>Uma <b>combinação</b> de n elementos tomados p a p é a escolha de um <b>grupo</b> de p elementos entre n, sem importar a ordem.</p>
<h3>De onde vem a fórmula?</h3>
<p>Quero escolher 3 amigos, entre 5, para ir a um show. Se a ordem importasse, seria A(5, 3) = 5 · 4 · 3 = 60.</p>
<p>Mas o grupo {Ana, Bia, Caio} aparece nesses 60 em todas as suas ordens: ABC, ACB, BAC, BCA, CAB, CBA → <b>3! = 6 vezes</b>.</p>
<div class="exemplo">Grupos diferentes = ${frac('60', '6')} = <b>10</b></div>
<p>Ou seja: <b>combinação = arranjo ÷ p!</b></p>
<div class="formula">C(n, p) = ${frac('n!', 'p! · (n − p)!')}</div>
<h3>Atalho de cálculo</h3>
<p>Em cima, comece no n e desça <b>p fatores</b>. Embaixo, coloque <b>p!</b>.</p>
<div class="exemplo">C(10, 3) = ${frac('10 · 9 · 8', '3 · 2 · 1')} = ${frac('720', '6')} = <b>120</b></div>
<div class="armadilha"><b>⚠️ Armadilha:</b> C(n, p) também é escrito como n em cima de p entre parênteses. Isso <u>não</u> é uma fração: é só outra notação para combinação!</div>`,
    check: {
      skill: 'c-formula', type: 'mc',
      prompt: 'Quanto vale <b>C(6, 2)</b>?',
      options: ['15', '30', '12', '3'],
      answer: '15',
      solution: `C(6, 2) = ${frac('6 · 5', '2 · 1')} = ${frac('30', '2')} = <b>15</b>. (30 seria o arranjo A(6, 2): faltou dividir por 2!)`,
    },
  },
  {
    id: 'c5',
    titulo: 'Propriedades e atalhos',
    resumo: 'C(n, 0), C(n, 1) e as combinações complementares.',
    html: `
<h3>Casos que você calcula de cabeça</h3>
<div class="exemplo">
C(n, 0) = 1 &nbsp;→ só um jeito de não escolher ninguém<br>
C(n, n) = 1 &nbsp;→ só um jeito de escolher todo mundo<br>
C(n, 1) = n &nbsp;→ escolher 1 entre n
</div>
<h3>Combinações complementares</h3>
<div class="formula">C(n, p) = C(n, n − p)</div>
<p>Por quê? Escolher os <b>p que vão</b> é o mesmo que escolher os <b>n − p que ficam</b>.</p>
<div class="exemplo">
C(20, 18) parece difícil… mas é igual a C(20, 2):<br>
C(20, 2) = ${frac('20 · 19', '2')} = <b>190</b>
</div>
<p>💡 Sempre que o p for grande, troque por n − p antes de fazer a conta.</p>
<div class="armadilha"><b>⚠️ Lembra do 0! = 1?</b> É ele que faz a fórmula funcionar em C(n, n) = ${frac('n!', 'n! · 0!')} = 1.</div>`,
    check: {
      skill: 'c-propriedade', type: 'mc',
      prompt: 'Quanto vale <b>C(15, 13)</b>?',
      options: ['105', '210', '15', '2'],
      answer: '105',
      solution: `C(15, 13) = C(15, 2) = ${frac('15 · 14', '2')} = <b>105</b>.`,
    },
  },
  {
    id: 'c6',
    titulo: 'Problemas clássicos',
    resumo: 'Apertos de mão, diagonais, comissões mistas e “pelo menos um”.',
    html: `
<h3>1) Apertos de mão</h3>
<p>Numa festa com 10 pessoas, todos se cumprimentam uma vez. Cada aperto é um <b>par</b> de pessoas (sem ordem):</p>
<div class="exemplo">C(10, 2) = ${frac('10 · 9', '2')} = <b>45 apertos</b></div>
<h3>2) Diagonais de um polígono</h3>
<p>Ligando 2 vértices quaisquer de um polígono de n lados, obtemos lados <b>ou</b> diagonais. Então:</p>
<div class="exemplo">Diagonais = C(n, 2) − n<br>Hexágono: C(6, 2) − 6 = 15 − 6 = <b>9</b></div>
<h3>3) Comissões mistas</h3>
<p>Há 5 homens e 4 mulheres. Quantas comissões com 2 homens <b>e</b> 1 mulher?</p>
<div class="exemplo">C(5, 2) · C(4, 1) = 10 · 4 = <b>40</b> &nbsp;(“e” → multiplica)</div>
<h3>4) “Pelo menos um”</h3>
<p>Comissões de 3 pessoas (dos mesmos 9) com <b>pelo menos 1 mulher</b>? Use o complementar: <b>total − nenhuma mulher</b>.</p>
<div class="exemplo">C(9, 3) − C(5, 3) = 84 − 10 = <b>74</b></div>
<h3>5) Pessoa obrigatória</h3>
<p>Comissão de 3 entre 8 pessoas, e a Ana <b>tem</b> que estar: ela já está dentro, então escolhemos as outras 2 entre as 7 restantes → C(7, 2) = <b>21</b>.</p>
<div class="armadilha"><b>⚠️ Armadilha:</b> em “pelo menos um”, não tente somar caso a caso sem cuidado. O caminho “total − nenhum” é mais curto e evita contar grupos repetidos.</div>`,
    check: {
      skill: 'c-problemas', type: 'mc',
      prompt: 'Quantas diagonais tem um pentágono?',
      options: ['5', '10', '20', '15'],
      answer: '5',
      solution: 'C(5, 2) − 5 = 10 − 5 = <b>5</b>. (10 são todos os segmentos entre vértices, mas 5 deles são lados.)',
    },
  },
];

/* ------------------------------------------------------------------ */
/* GERADORES                                                           */
/* ------------------------------------------------------------------ */

// ---------- BÁSICO ----------

function pfc() {
  const a = rnd(2, 5), b = rnd(2, 4), c = rnd(2, 3);
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Uma pessoa tem ${a} camisetas, ${b} bermudas e ${c} pares de tênis. Quantos looks diferentes ela pode montar usando uma peça de cada tipo?`,
    answer: a * b * c,
    solution: `São 3 etapas que acontecem juntas → multiplica: ${a} · ${b} · ${c} = <b>${a * b * c}</b>`,
  };
}

function senha() {
  const k = rnd(3, 4), rep = Math.random() < 0.5;
  const v = rep ? 10 ** k : prod(10, 10 - k);
  const fatores = rep ? Array(k).fill(10).join(' · ') : cadeia(10, 10 - k);
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Quantas senhas de ${k} dígitos (de 0 a 9) existem ${rep ? '<b>podendo repetir</b> dígitos' : '<b>sem repetir</b> dígitos'}?`,
    answer: v,
    solution: rep
      ? `Cada posição tem 10 opções: ${fatores} = <b>${fmt(v)}</b>`
      : `Cada dígito usado sai das opções: ${fatores} = <b>${fmt(v)}</b>`,
  };
}

function ordemMC() {
  const x = pick(SITUACOES);
  return {
    skill: 'c-ordem', type: 'mc',
    prompt: `${x.s}. A ordem importa?`,
    options: OPC_ORDEM,
    answer: OPC_ORDEM[x.a ? 0 : 1],
    solution: `${x.why} → <b>${x.a ? 'arranjo' : 'combinação'}</b>.`,
  };
}

function cSimples() {
  const n = rnd(4, 8), p = rnd(2, 3);
  return {
    skill: 'c-formula', type: 'num',
    prompt: `Calcule <b>C(${n}, ${p})</b>`,
    answer: comb(n, p),
    solution: contaC(n, p),
  };
}

function cProp() {
  const n = rnd(5, 30);
  const casos = [
    [0, 1, 'Só existe um jeito de não escolher ninguém.'],
    [n, 1, 'Só existe um jeito de escolher todos.'],
    [1, n, `Escolher 1 entre ${n}: ${n} opções.`],
    [n - 1, n, `Escolher ${n - 1} que vão é o mesmo que escolher 1 que fica: C(${n}, ${n - 1}) = C(${n}, 1) = ${n}.`],
  ];
  const [p, v, why] = pick(casos);
  return {
    skill: 'c-propriedade', type: 'num',
    prompt: `Quanto vale <b>C(${n}, ${p})</b>?`,
    answer: v,
    solution: `${why} Resposta: <b>${v}</b>`,
  };
}

// ---------- INTERMEDIÁRIO ----------

function arranjo() {
  if (Math.random() < 0.5) {
    const n = rnd(5, 10);
    return {
      skill: 'c-arranjo', type: 'num',
      prompt: `Uma corrida tem ${n} atletas. De quantas formas diferentes pode ficar o pódio (1º, 2º e 3º lugares)?`,
      answer: arr(n, 3),
      solution: `As posições são diferentes → arranjo.<br>A(${n}, 3) = ${cadeia(n, n - 3)} = <b>${fmt(arr(n, 3))}</b>`,
    };
  }
  const n = rnd(5, 12);
  return {
    skill: 'c-arranjo', type: 'num',
    prompt: `Um clube com ${n} sócios vai eleger um presidente e um tesoureiro. Quantos resultados são possíveis?`,
    answer: arr(n, 2),
    solution: `Cargos diferentes → arranjo.<br>A(${n}, 2) = ${n} · ${n - 1} = <b>${fmt(arr(n, 2))}</b>`,
  };
}

const CONTEXTOS_GRUPO = [
  (n, p) => `De quantas formas uma comissão de ${p} alunos pode ser escolhida numa turma de ${n}?`,
  (n, p) => `Uma sorveteria tem ${n} sabores. Quantas taças diferentes com ${p} sabores distintos podem ser montadas?`,
  (n, p) => `Você vai escolher ${p} livros, entre ${n}, para levar na viagem. Quantas escolhas são possíveis?`,
  (n, p) => `Uma prova tem ${n} questões e você deve escolher ${p} para responder. De quantas formas pode escolher?`,
];

function comissao() {
  const n = rnd(6, 12), p = rnd(2, 4);
  return {
    skill: 'c-problemas', type: 'num',
    prompt: pick(CONTEXTOS_GRUPO)(n, p),
    answer: comb(n, p),
    solution: `A ordem não importa → combinação.<br>${contaC(n, p)}`,
  };
}

function apertos() {
  const n = rnd(5, 15);
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Numa reunião com ${n} pessoas, cada uma cumprimenta todas as outras com um aperto de mão, uma única vez. Quantos apertos de mão acontecem?`,
    answer: comb(n, 2),
    solution: `Cada aperto é um par de pessoas, sem ordem → C(${n}, 2).<br>${contaC(n, 2)}`,
  };
}

function propSim() {
  const n = rnd(10, 30), q = n <= 15 ? pick([2, 3]) : 2, p = n - q;
  return {
    skill: 'c-propriedade', type: 'num',
    prompt: `Calcule <b>C(${n}, ${p})</b>`,
    answer: comb(n, q),
    solution: `Use as complementares: C(${n}, ${p}) = C(${n}, ${n} − ${p}) = C(${n}, ${q}).<br>${contaC(n, q)}`,
  };
}

function decisao() {
  const n = rnd(5, 9);
  const A = arr(n, 2), Cv = comb(n, 2);
  const ehA = Math.random() < 0.5;
  const prompt = ehA
    ? `Entre ${n} alunos, serão escolhidos um <b>representante</b> e um <b>vice-representante</b>. Quantas escolhas são possíveis?`
    : `Entre ${n} alunos, serão escolhidos <b>2 representantes</b> com a mesma função. Quantas escolhas são possíveis?`;
  return {
    skill: 'c-ordem', type: 'mc',
    prompt,
    options: [fmt(A), fmt(Cv), fmt(n * n), fmt(n + 2)],
    answer: fmt(ehA ? A : Cv),
    solution: ehA
      ? `Cargos diferentes → a ordem importa → arranjo: ${n} · ${n - 1} = <b>${A}</b>.`
      : `Mesma função → a ordem não importa → combinação: ${frac(n + ' · ' + (n - 1), '2')} = <b>${Cv}</b>.`,
  };
}

function fixa() {
  const n = rnd(7, 10), p = rnd(3, 4);
  if (Math.random() < 0.5) {
    return {
      skill: 'c-restricao', type: 'num',
      prompt: `Uma comissão de ${p} pessoas será escolhida entre ${n}. Quantas comissões são possíveis se a <b>Ana obrigatoriamente faz parte</b>?`,
      answer: comb(n - 1, p - 1),
      solution: `A Ana já está dentro. Falta escolher ${p - 1} entre as ${n - 1} outras pessoas.<br>${contaC(n - 1, p - 1)}`,
    };
  }
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Uma comissão de ${p} pessoas será escolhida entre ${n}. Quantas comissões são possíveis se o <b>Caio não pode participar</b>?`,
    answer: comb(n - 1, p),
    solution: `Tire o Caio do grupo: sobram ${n - 1} pessoas para escolher ${p}.<br>${contaC(n - 1, p)}`,
  };
}

// ---------- DIFÍCIL ----------

function mista() {
  const h = rnd(4, 7), m = rnd(3, 6), a = rnd(2, 3), b = rnd(1, 2);
  const v = comb(h, a) * comb(m, b);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Um grupo tem ${h} rapazes e ${m} moças. Quantas comissões podem ser formadas com <b>${a} rapazes e ${b} ${b === 1 ? 'moça' : 'moças'}</b>?`,
    answer: v,
    solution: `Escolha os rapazes <b>e</b> as moças (multiplica):<br>${contaC(h, a)}<br>${contaC(m, b)}<br>Total = ${comb(h, a)} · ${comb(m, b)} = <b>${fmt(v)}</b>`,
  };
}

function peloMenos() {
  const h = rnd(4, 6), m = rnd(3, 5), k = rnd(3, 4);
  const tot = comb(h + m, k), nenhuma = comb(h, k), v = tot - nenhuma;
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Há ${h} rapazes e ${m} moças. Quantas comissões de ${k} pessoas têm <b>pelo menos uma moça</b>?`,
    answer: v,
    solution: `Use o complementar: total − comissões sem nenhuma moça.<br>Total: ${contaC(h + m, k)}<br>Só rapazes: ${contaC(h, k)}<br>Pelo menos uma moça = ${fmt(tot)} − ${fmt(nenhuma)} = <b>${fmt(v)}</b>`,
  };
}

const POLIGONOS = { 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octógono', 9: 'eneágono', 10: 'decágono', 12: 'dodecágono', 20: 'icoságono' };

function diagonais() {
  const n = pick([5, 6, 7, 8, 9, 10, 12, 15, 20]);
  const nome = POLIGONOS[n] ? `um <b>${POLIGONOS[n]}</b> (${n} lados)` : `um polígono convexo de <b>${n} lados</b>`;
  const v = comb(n, 2) - n;
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Quantas diagonais tem ${nome}?`,
    answer: v,
    solution: `Segmentos ligando 2 vértices: C(${n}, 2) = ${fmt(comb(n, 2))}. Desses, ${n} são lados.<br>Diagonais = ${fmt(comb(n, 2))} − ${n} = <b>${fmt(v)}</b>`,
  };
}

function triangulos() {
  const n = rnd(7, 12), k = rnd(3, 4);
  const v = comb(n, 3) - comb(k, 3);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `São marcados ${n} pontos em um plano. Exatamente ${k} deles estão sobre uma mesma reta, e não há outros três pontos alinhados. Quantos triângulos podem ser formados com vértices nesses pontos?`,
    answer: v,
    solution: `Todo trio de pontos forma triângulo, exceto trios alinhados.<br>Trios: ${contaC(n, 3)}<br>Trios alinhados (não formam triângulo): C(${k}, 3) = ${comb(k, 3)}<br>Triângulos = ${fmt(comb(n, 3))} − ${comb(k, 3)} = <b>${fmt(v)}</b>`,
  };
}

function eqC2() {
  const m = rnd(5, 14), K = comb(m, 2);
  return {
    skill: 'c-formula', type: 'num',
    prompt: `Se <b>C(n, 2) = ${K}</b>, quanto vale n?`,
    answer: m,
    solution: `C(n, 2) = ${frac('n(n − 1)', '2')} = ${K} → n(n − 1) = ${2 * K}.<br>Dois consecutivos com produto ${2 * K}: ${m - 1} · ${m}. Logo <b>n = ${m}</b>.<br>(Por Bhaskara, a outra raiz é ${1 - m}, negativa.)`,
  };
}

function loteriaPassos() {
  const n = rnd(15, 25), p = rnd(3, 4);
  return {
    skill: 'c-problemas', type: 'steps',
    prompt: `Numa loteria, o apostador marca ${p} números entre 1 e ${n}. Quantos jogos diferentes existem?`,
    steps: [
      { type: 'mc', prompt: '<b>Passo 1:</b> a ordem em que os números são marcados importa?', options: OPC_ORDEM, answer: OPC_ORDEM[1] },
      { type: 'num', prompt: `<b>Passo 2:</b> calcule C(${n}, ${p}).`, answer: comb(n, p) },
    ],
    answer: comb(n, p),
    solution: `Marcar 1-2-3 é o mesmo jogo que 3-2-1 → combinação.<br>${contaC(n, p)}`,
  };
}

export const GERADORES = {
  basico: [pfc, senha, ordemMC, cSimples, cProp],
  intermediario: [arranjo, comissao, apertos, propSim, decisao, fixa],
  dificil: [mista, peloMenos, diagonais, triangulos, eqC2, loteriaPassos],
};

export const sessao = criarSessao(GERADORES, 'combinacoes');
