// Lição p2: Eventos.

export default {
  id: 'p2',
  titulo: 'Eventos',
  resumo: 'Evento é uma parte do espaço amostral: o que você quer que aconteça.',
  html: `
<p>Um <b>evento</b> é qualquer subconjunto do espaço amostral. No dado, “sair número par” é o evento A = {2, 4, 6}.</p>
<ul>
<li><b>Evento certo:</b> é o próprio Ω (sempre acontece). Ex.: “sair número menor que 7” no dado.</li>
<li><b>Evento impossível:</b> é o conjunto vazio ∅ (nunca acontece). Ex.: “sair 8” no dado.</li>
<li><b>Evento complementar</b> de A (Ā ou “não A”): tudo o que está em Ω e <b>não</b> está em A.</li>
</ul>
<div class="formula">A ∪ Ā = Ω &nbsp;&nbsp;e&nbsp;&nbsp; n(A) + n(Ā) = n(Ω)</div>
<h3>Exemplo resolvido</h3>
<div class="exemplo">
Dado: Ω = {1, 2, 3, 4, 5, 6}<br>
A = “sair um número maior que 4” = {5, 6} → n(A) = 2<br>
Ā = “sair um número menor ou igual a 4” = {1, 2, 3, 4} → n(Ā) = 4<br>
Conferindo: 2 + 4 = 6 = n(Ω) ✔️
</div>
<div class="armadilha"><b>⚠️ Armadilha:</b> o contrário de “maior que 4” é “<b>menor ou igual</b> a 4”, e não “menor que 4”. O 4 não pode sumir!</div>`,
  check: {
    skill: 'p-eventos', type: 'mc',
    prompt: 'No lançamento de um dado comum, o evento “sair um número maior que 6” é:',
    answer: 'impossível',
    options: ['impossível', 'certo', 'complementar', 'provável'],
    solution: 'O dado só vai até 6, então esse evento nunca acontece: é o conjunto vazio → <b>impossível</b>.',
  },
};
