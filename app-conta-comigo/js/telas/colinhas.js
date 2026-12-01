// Tela "Minhas colinhas": os resumos de todas as lições num lugar só (#/colinhas ou #/colinhas/<trilha>).
import { TRILHAS, getTrilha } from '../content/index.js';
import { S, app, topbar, pipoca } from './comum.js';

// Trilhas mostradas: todas as ativas ou só a escolhida no filtro.
export function trilhasDaTela(tid) {
  const ativas = TRILHAS.filter((t) => t.ativa);
  return tid ? ativas.filter((t) => t.id === tid) : ativas;
}

function frase() {
  const total = TRILHAS.reduce((n, t) => n + t.licoes.filter((l) => l.colinha).length, 0);
  const lidas = TRILHAS.reduce((n, t) => n + t.licoes.filter((l) => l.colinha && S.lessons[t.id]?.[l.id]).length, 0);
  if (!lidas) return 'Aqui ficam os resumos de todas as lições. Estude uma lição e a colinha dela ganha o ✓!';
  if (lidas === total) return `Você estudou <b>todas as ${total} lições</b>! Dá uma lida aqui antes da prova 📌`;
  return `Você já estudou <b>${lidas} de ${total}</b> lições. Releia as colinhas antes da prova!`;
}

const filtro = (tid) => `
  <nav class="col-filtro row" aria-label="Escolher o mundo">
    <a class="btn ${tid ? '' : 'primary'}" href="#/colinhas">Todas</a>
    ${TRILHAS.filter((t) => t.ativa).map((t) => `<a class="btn ${tid === t.id ? 'primary' : ''}" href="#/colinhas/${t.id}">${t.icone} ${t.titulo.split(' ')[0]}</a>`).join('')}
  </nav>`;

const cartao = (t, l, i) => {
  const lida = !!S.lessons[t.id]?.[l.id];
  return `
    <article class="card col-item ${lida ? 'feita' : ''}">
      <div class="col-topo">
        <span class="num">${lida ? '✓' : i + 1}</span>
        <b>${l.titulo}</b>
      </div>
      <div class="colinha">${l.colinha}</div>
      <a class="small" href="#/licao/${t.id}/${l.id}">${lida ? 'Rever a lição' : 'Estudar a lição'} →</a>
    </article>`;
};

export function telaColinhas(tid) {
  if (tid && !getTrilha(tid)) return (location.hash = '#/colinhas');
  const voltar = tid ? `#/trilha/${tid}` : '#/';
  app.innerHTML = `
    ${topbar('📌 Minhas colinhas', voltar)}
    ${pipoca(frase())}
    ${filtro(tid)}
    ${trilhasDaTela(tid).map((t) => `
      <h2 class="sec">${t.icone} ${t.titulo}</h2>
      <div class="lista">${t.licoes.map((l, i) => (l.colinha ? cartao(t, l, i) : '')).join('')}</div>`).join('')}
    <div class="row center col-imprimir"><button type="button" class="btn">🖨️ Imprimir ou salvar em PDF</button></div>`;
  app.querySelector('.col-imprimir button').addEventListener('click', () => window.print());
}
