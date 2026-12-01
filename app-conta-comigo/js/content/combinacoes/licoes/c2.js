// Lição c2: A ordem importa?
import { OPC_ORDEM } from '../situacoes.js';

export default {
  id: 'c2',
  titulo: 'A ordem importa?',
  resumo: 'A pergunta que decide entre arranjo e combinação.',
  cartoes: [
    {
      titulo: 'A pergunta-chave',
      html: `
<p>Toda vez que escolhemos <b>alguns</b> elementos de um grupo, precisamos fazer uma pergunta:</p>
<div class="formula">Se eu trocar a ordem dos escolhidos, o resultado muda?</div>
<ul>
<li><b>Muda</b> → a ordem importa → é <b>ARRANJO</b>.</li>
<li><b>Não muda</b> → a ordem não importa → é <b>COMBINAÇÃO</b>.</li>
</ul>`,
    },
    {
      titulo: 'O teste da troca',
      html: `
<div class="exemplo">
<b>Presidente e vice</b> entre Ana e Bia: (Ana, Bia) ≠ (Bia, Ana) → <b>arranjo</b><br>
<b>Comissão de 2 pessoas</b>: {Ana, Bia} = {Bia, Ana} → <b>combinação</b><br>
<b>Senha</b> 1-2-3 ≠ 3-2-1 → <b>arranjo</b><br>
<b>Salada</b> com maçã e uva = uva e maçã → <b>combinação</b>
</div>`,
    },
    {
      pergunta: {
        skill: 'c-ordem', type: 'mc',
        prompt: 'Vamos sortear <b>1º, 2º e 3º lugar</b> de uma rifa entre 20 pessoas (cada lugar ganha um prêmio diferente). A ordem importa?',
        options: OPC_ORDEM,
        answer: OPC_ORDEM[0],
        solution: 'Ganhar o 1º prêmio é diferente de ganhar o 3º. Trocando a ordem, o resultado muda: é <b>arranjo</b>.',
      },
    },
    {
      titulo: 'Pistas no enunciado',
      html: `
<p>Cargos diferentes, posições, colocações, senhas, números, filas → costuma ser <b>arranjo</b>.</p>
<p>Grupos, comissões, equipes, times sem posição, saladas, jogos de loteria, apertos de mão → costuma ser <b>combinação</b>.</p>`,
    },
    {
      titulo: 'Cuidado com a pegadinha',
      html: `
<div class="armadilha"><b>⚠️ Atenção:</b> pistas ajudam, mas o que decide é o <b>teste da troca</b>. Uma “comissão com presidente e secretário” tem cargos, então é arranjo!</div>`,
    },
    {
      pergunta: {
        skill: 'c-ordem', type: 'mc',
        prompt: 'Numa aposta, você marca <b>6 números</b> entre 60. A ordem em que você marca os números importa?',
        options: OPC_ORDEM,
        answer: OPC_ORDEM[1],
        solution: 'Marcar 5, 12, 30… ou 30, 12, 5… dá a mesma aposta. Trocar a ordem não muda nada: é <b>combinação</b>.',
      },
    },
  ],
  colinha: `
<ul>
<li>Teste da troca: trocou a ordem e <b>mudou</b> → <b>arranjo</b></li>
<li>Trocou e <b>não mudou</b> → <b>combinação</b></li>
<li>Cargos, posições, senhas → arranjo; grupos, comissões → combinação</li>
</ul>`,
  check: {
    skill: 'c-ordem', type: 'mc',
    prompt: 'Um técnico vai convocar 4 jogadores, entre 10, para um treino extra. Todos vão treinar juntos, sem posições. A ordem da escolha importa?',
    options: OPC_ORDEM,
    answer: OPC_ORDEM[1],
    solution: 'Todos são apenas “convocados”. Trocar a ordem não muda o grupo, então é <b>combinação</b>.',
  },
};
