// Lição p2: Eventos.

export default {
  id: 'p2',
  titulo: 'Eventos',
  resumo: 'Evento é uma parte do espaço amostral: o que você quer que aconteça.',
  cartoes: [
    {
      titulo: 'O que é um evento',
      html: `
<p>Um <b>evento</b> é qualquer subconjunto do espaço amostral. No dado, “sair número par” é o evento A = {2, 4, 6}.</p>`,
    },
    {
      pergunta: {
        skill: 'p-eventos', type: 'mc',
        prompt: 'No lançamento de um dado, quantos elementos tem o evento “sair número <b>ímpar</b>”?',
        options: ['3', '6', '2', '4'],
        answer: '3',
        solution: 'Ímpares de 1 a 6: {1, 3, 5} → <b>3</b> elementos. (6 é o espaço amostral inteiro, não o evento.)',
      },
    },
    {
      titulo: 'Certo e impossível',
      html: `
<ul>
<li><b>Evento certo:</b> é o próprio Ω (sempre acontece). Ex.: “sair número menor que 7” no dado.</li>
<li><b>Evento impossível:</b> é o conjunto vazio ∅ (nunca acontece). Ex.: “sair 8” no dado.</li>
</ul>`,
    },
    {
      titulo: 'Evento complementar',
      html: `
<p>O <b>complementar</b> de A (Ā ou “não A”) é tudo o que está em Ω e <b>não</b> está em A.</p>
<div class="formula">A ∪ Ā = Ω &nbsp;&nbsp;e&nbsp;&nbsp; n(A) + n(Ā) = n(Ω)</div>`,
    },
    {
      titulo: 'Exemplo resolvido',
      html: `
<div class="exemplo">
Dado: Ω = {1, 2, 3, 4, 5, 6}<br>
A = “sair um número maior que 4” = {5, 6} → n(A) = 2<br>
Ā = “sair um número menor ou igual a 4” = {1, 2, 3, 4} → n(Ā) = 4<br>
Conferindo: 2 + 4 = 6 = n(Ω) ✔️
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> o contrário de “maior que 4” é “<b>menor ou igual</b> a 4”, e não “menor que 4”. O 4 não pode sumir!</div>`,
    },
    {
      pergunta: {
        skill: 'p-eventos', type: 'mc',
        prompt: 'No dado, qual é o complementar de “sair um número <b>menor que 3</b>”?',
        options: ['sair 3, 4, 5 ou 6', 'sair 4, 5 ou 6', 'sair 1 ou 2', 'sair 3'],
        answer: 'sair 3, 4, 5 ou 6',
        solution: 'A = {1, 2}. O complementar é o resto de Ω: {3, 4, 5, 6}. (Esquecer o 3 é a pegadinha: o contrário de “menor que 3” é “maior <b>ou igual</b> a 3”.)',
      },
    },
  ],
  colinha: `
<ul>
<li>Evento = parte de Ω (o que eu quero)</li>
<li>Certo = Ω; impossível = ∅</li>
<li>Complementar: <b>n(A) + n(Ā) = n(Ω)</b></li>
<li>Contrário de “maior que 4” é “menor <b>ou igual</b> a 4”</li>
</ul>`,
  check: {
    skill: 'p-eventos', type: 'mc',
    prompt: 'No lançamento de um dado comum, o evento “sair um número maior que 6” é:',
    answer: 'impossível',
    options: ['impossível', 'certo', 'complementar', 'provável'],
    solution: 'O dado só vai até 6, então esse evento nunca acontece: é o conjunto vazio → <b>impossível</b>.',
  },
};
