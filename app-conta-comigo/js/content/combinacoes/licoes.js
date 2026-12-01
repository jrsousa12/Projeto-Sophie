// Combinações — lições (c1 já no formato em cartões; ver js/content/CLAUDE.md).
import { frac } from '../../util.js';
import { OPC_ORDEM } from './situacoes.js';

export const LICOES = [
  {
    id: 'c1',
    titulo: 'Princípio fundamental da contagem',
    resumo: 'Quando as escolhas são feitas em etapas, multiplique.',
    cartoes: [
      {
        titulo: 'A ideia',
        html: `
<p>Se uma decisão é feita em <b>etapas</b>, e cada etapa tem um certo número de opções, o total de possibilidades é o <b>produto</b> das opções de cada etapa.</p>
<div class="formula">Total = (opções da 1ª etapa) · (opções da 2ª etapa) · …</div>`,
      },
      {
        titulo: 'Exemplo resolvido',
        html: `
<p>Sophia tem 3 camisetas, 2 calças e 2 tênis. Quantos looks diferentes ela consegue montar?</p>
<div class="exemplo">
Etapa 1 (camiseta): 3 opções<br>
Etapa 2 (calça): 2 opções<br>
Etapa 3 (tênis): 2 opções<br>
Total = 3 · 2 · 2 = <b>12 looks</b>
</div>
<p>Abra a árvore etapa por etapa e conte os galhos do fim:</p>`,
        peca: {
          tipo: 'arvore', unidade: 'looks',
          etapas: [
            { nome: 'Camiseta', itens: ['👕 azul', '👕 verde', '👕 branca'] },
            { nome: 'Calça', itens: ['👖 jeans', '👖 preta'] },
            { nome: 'Tênis', itens: ['👟 branco', '👟 preto'] },
          ],
        },
      },
      {
        pergunta: {
          skill: 'c-pfc', type: 'mc',
          prompt: 'Uma sorveteria tem <b>4 sabores</b> e <b>3 coberturas</b>. Quantos sorvetes diferentes, com 1 sabor e 1 cobertura, dá para montar?',
          options: ['12', '7', '4', '64'],
          answer: '12',
          solution: 'Escolher o sabor <b>e</b> a cobertura são etapas que acontecem juntas: 4 · 3 = <b>12</b>. (7 seria somar 4 + 3.)',
        },
      },
      {
        titulo: 'Com e sem repetição',
        html: `
<div class="exemplo">
Senhas de 3 dígitos (0 a 9), <b>podendo repetir</b>: 10 · 10 · 10 = <b>1.000</b><br>
Senhas de 3 dígitos <b>sem repetir</b>: 10 · 9 · 8 = <b>720</b> &nbsp;(cada dígito usado “sai” das opções)
</div>
<p>Reparou? O fatorial é um caso especial do princípio: organizar n objetos em fila é n · (n − 1) · … · 1 = n!.</p>`,
      },
      {
        titulo: 'Cuidado com a pegadinha',
        html: `
<div class="armadilha"><b>⚠️ Armadilha:</b> etapas que acontecem <u>juntas</u> (“e”) se <b>multiplicam</b>. Alternativas que <u>se excluem</u> (“ou”) se <b>somam</b>. Ex.: ir de ônibus (3 linhas) <b>ou</b> de metrô (2 linhas) = 3 + 2 = 5 opções.</div>`,
      },
      {
        pergunta: {
          skill: 'c-pfc', type: 'mc',
          prompt: 'Para ir à escola, Lia pode pegar <b>uma</b> de 3 linhas de ônibus <b>ou</b> uma de 2 linhas de metrô. Quantas opções de caminho ela tem?',
          options: ['5', '6', '3', '2'],
          answer: '5',
          solution: 'Ela vai de ônibus <b>ou</b> de metrô: as alternativas se excluem, então se <b>somam</b>: 3 + 2 = <b>5</b>. (6 seria multiplicar, como se ela usasse os dois.)',
        },
      },
    ],
    colinha: `
<ul>
  <li>Etapas que acontecem juntas (“e”): <b>multiplique</b></li>
  <li>Alternativas que se excluem (“ou”): <b>some</b></li>
  <li>Com repetição: 10 · 10 · 10; sem repetição: 10 · 9 · 8</li>
</ul>`,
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
<div class="formula">Diagonais = C(n, 2) − n = ${frac('n(n − 3)', '2')}</div>
<div class="exemplo">Hexágono: C(6, 2) − 6 = 15 − 6 = <b>9</b></div>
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
