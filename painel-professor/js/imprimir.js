// Lista ou prova para imprimir (para o professor), com gabarito em página separada.
// As questões vêm dos mesmos geradores do app: cada folha sai com números novos.
import { TRILHAS, NIVEIS } from '../../app-conta-comigo/js/content/index.js';
import { shuffle, esc } from '../../app-conta-comigo/js/util.js';
import { respostaTexto } from '../../app-conta-comigo/js/quiz.js';

const LETRAS = 'abcdefgh';
const el = document.getElementById('folha');
const form = document.getElementById('opcoes');
const ativas = TRILHAS.filter((t) => t.ativa);

const marca = (nome, valor, texto, checado) =>
  `<label><input type="checkbox" name="${nome}" value="${valor}" ${checado ? 'checked' : ''}> ${texto}</label>`;

form.querySelector('#trilhas').innerHTML = ativas.map((t, i) => marca('trilha', t.id, t.titulo, i === 0)).join('');
form.querySelector('#niveis').innerHTML = Object.entries(NIVEIS).map(([id, n]) => marca('nivel', id, n.nome, true)).join('');

// Sorteia n questões, alternando trilhas e níveis escolhidos.
export function sortearFolha(trilhas, niveis, n) {
  const combos = [];
  for (const t of trilhas) for (const nv of niveis) combos.push(...t.sessao(nv, n));
  const vistos = new Set();
  return shuffle(combos).filter((q) => !vistos.has(q.prompt) && vistos.add(q.prompt)).slice(0, n)
    .sort((a, b) => Object.keys(NIVEIS).indexOf(a.level) - Object.keys(NIVEIS).indexOf(b.level));
}

// Uma pergunta simples: alternativas com letras ou linha para a resposta.
function corpo(sub) {
  if (sub.type === 'mc') {
    sub._ops = shuffle(sub.options);
    return `<ol class="alts" type="a">${sub._ops.map((o) => `<li>${esc(o)}</li>`).join('')}</ol>`;
  }
  return '<div class="linha">Resposta: ______________________</div>';
}

const resposta = (sub) =>
  sub.type === 'mc' ? `${LETRAS[sub._ops.indexOf(String(sub.answer))]}) ${esc(respostaTexto(sub))}` : esc(respostaTexto(sub));

function questao(q, i) {
  const partes = q.type === 'steps'
    ? `<div class="enunc">${q.prompt}</div>${q.steps.map((s) => `<div class="passo-imp"><div>${s.prompt}</div>${corpo(s)}</div>`).join('')}`
    : `<div class="enunc">${q.prompt}</div>${corpo(q)}`;
  return `<li class="q-imp"><span class="nv">${NIVEIS[q.level]?.nome ?? ''}</span>${partes}</li>`;
}

function gabarito(qs, comResolucao) {
  return qs.map((q, i) => {
    const r = q.type === 'steps' ? q.steps.map((s, k) => `passo ${k + 1}: ${resposta(s)}`).join(' · ') : resposta(q);
    const sol = comResolucao && q.solution ? `<div class="sol">${q.solution}</div>` : '';
    return `<li><b>${r}</b>${sol}</li>`;
  }).join('');
}

function gerar() {
  const dados = new FormData(form);
  const trilhas = ativas.filter((t) => dados.getAll('trilha').includes(t.id));
  const niveis = dados.getAll('nivel');
  if (!trilhas.length || !niveis.length) { el.innerHTML = '<p class="aviso">Escolha pelo menos uma trilha e um nível.</p>'; return; }
  const n = Math.max(1, Math.min(30, Number(dados.get('qtd')) || 10));
  const prova = dados.get('formato') === 'prova';
  const qs = sortearFolha(trilhas, niveis, n);
  const titulo = esc(dados.get('titulo') || 'Lista de exercícios');
  const assunto = trilhas.map((t) => t.titulo).join(', ');
  el.innerHTML = `
    <section class="pagina">
      ${prova
        ? `<div class="cabecalho"><div>Nome: ____________________________________</div><div>Data: ___/___/______</div><div>Turma: ________</div><div>Nota: ________</div></div>`
        : ''}
      <h1>${titulo}</h1>
      <p class="sub">${esc(assunto)} · ${qs.length} questões</p>
      <ol class="questoes">${qs.map(questao).join('')}</ol>
    </section>
    ${dados.get('gabarito') ? `
    <section class="pagina gabarito">
      <h1>Gabarito — ${titulo}</h1>
      <ol>${gabarito(qs, dados.get('resolucao'))}</ol>
    </section>` : ''}`;
  document.getElementById('imprimir').disabled = false;
}

form.addEventListener('submit', (e) => { e.preventDefault(); gerar(); });
document.getElementById('imprimir').onclick = () => window.print();
gerar();
