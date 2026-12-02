// Tela de lição. Formato novo: um cartão por vez (cartoes + colinha + teste rápido).
// Formato antigo (só `html`): texto corrido, como antes, até a lição ser reescrita.
import { getTrilha, getLicao } from '../content/index.js';
import { montarQuestao } from '../quiz.js';
import { montarPeca } from '../pecas/index.js';
import { St, app, checar, topbar } from './comum.js';

export function telaLicao(tid, lid) {
  const t = getTrilha(tid);
  const l = getLicao(tid, lid);
  if (!l) return (location.hash = `#/trilha/${tid}`);
  const idx = t.licoes.indexOf(l);
  const prox = t.licoes[idx + 1];
  const fim = () => concluir(tid, l, prox);
  if (l.cartoes) return licaoEmCartoes(t, l, idx, fim);
  app.innerHTML = `
    ${topbar(`Lição ${idx + 1}`, `#/trilha/${tid}`)}
    <article class="card licao">
      <h2>${l.titulo}</h2>
      ${l.html}
    </article>
    <section class="card">
      <h3 class="check-title">✅ Teste rápido</h3>
      <div id="check"></div>
    </section>
    <div id="fim"></div>`;
  testeRapido(app.querySelector('#check'), tid, l, fim);
}

// O teste rápido vale XP e entra no caderno de erros (como antes).
function testeRapido(el, tid, l, fim) {
  montarQuestao(el, l.check, (ok, dada) => St.registrarResposta({ ...l.check, level: 'licao', trilha: tid }, ok, dada), fim);
}

function concluir(tid, l, prox) {
  const xp = St.concluirLicao(tid, l.id);
  checar();
  app.querySelector('#fim').innerHTML = `
    <div class="card center">
      <p><b>Lição concluída!</b> ${xp ? `<span class="xp-pill">+${xp} XP</span>` : ''}</p>
      <div class="row">
        ${prox ? `<a class="btn primary" href="#/licao/${tid}/${prox.id}">Próxima lição →</a>` : `<a class="btn primary" href="#/praticar/${tid}/basico">Praticar agora →</a>`}
        <a class="btn" href="#/trilha/${tid}">Voltar à trilha</a>
      </div>
    </div>`;
}

/* ------------------------- lição em cartões -------------------------- */

function licaoEmCartoes(t, l, idx, fim) {
  // Sequência: cartões da lição → colinha → teste rápido.
  const passos = [...l.cartoes, { colinha: l.colinha }, { teste: true }];
  const respondidas = new Set();
  let i = 0;

  app.innerHTML = `
    ${topbar(`Lição ${idx + 1}`, `#/trilha/${t.id}`)}
    <div class="lc-topo">
      <h2 class="lc-titulo">${l.titulo}</h2>
      <div class="lc-barra" aria-hidden="true">${passos.map(() => '<span></span>').join('')}</div>
      <p class="lc-conta small muted" aria-live="polite"></p>
    </div>
    <article class="card licao lc-cartao"></article>
    <nav class="lc-nav row">
      <button type="button" class="btn lc-volta">← Voltar</button>
      <button type="button" class="btn primary lc-prox">Próximo →</button>
    </nav>
    <div id="fim"></div>`;

  const cartao = app.querySelector('.lc-cartao');
  const volta = app.querySelector('.lc-volta');
  const segue = app.querySelector('.lc-prox');
  const nav = app.querySelector('.lc-nav');

  const mostrar = () => {
    const p = passos[i];
    app.querySelectorAll('.lc-barra span').forEach((s, k) => s.classList.toggle('on', k <= i));
    app.querySelector('.lc-conta').textContent = `Cartão ${i + 1} de ${passos.length}`;
    cartao.classList.remove('entra');
    void cartao.offsetWidth; // reinicia a animação
    cartao.classList.add('entra');
    volta.disabled = i === 0;
    segue.hidden = !!p.teste;
    segue.disabled = !!p.pergunta && !respondidas.has(i);

    if (p.pergunta) {
      cartao.innerHTML = `<h3 class="lc-rotulo">🤔 Pergunta rápida</h3><div class="lc-q"></div>`;
      const k = i;
      // Sem XP e sem caderno de erros: é só para pensar junto.
      montarQuestao(cartao.querySelector('.lc-q'), p.pergunta, () => 0, () => {
        respondidas.add(k);
        if (i === k) segue.disabled = false;
      });
    } else if (p.colinha) {
      cartao.innerHTML = `<h3 class="lc-rotulo">📌 Colinha</h3><div class="colinha">${p.colinha}</div>
        <p class="small muted">Esse é o resumo da lição. Na hora da prova, é isso que você precisa lembrar.</p>`;
    } else if (p.teste) {
      cartao.innerHTML = `<h3 class="lc-rotulo">✅ Teste rápido</h3><div id="check"></div>`;
      testeRapido(cartao.querySelector('#check'), t.id, l, () => {
        nav.hidden = true;
        fim();
      });
    } else {
      cartao.innerHTML = `${p.titulo ? `<h3 class="lc-rotulo">${p.titulo}</h3>` : ''}${p.html}${p.peca ? '<div class="peca"></div>' : ''}`;
      if (p.peca) montarPeca(cartao.querySelector('.peca'), p.peca);
    }
    cartao.scrollIntoView?.({ block: 'nearest' });
  };

  volta.addEventListener('click', () => { if (i > 0) { i--; mostrar(); } });
  segue.addEventListener('click', () => { if (i < passos.length - 1) { i++; mostrar(); } });
  mostrar();
}
