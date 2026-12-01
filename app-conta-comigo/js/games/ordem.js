// Jogo: Importa a ordem? — arranjo ou combinação, decida rápido.
import { SITUACOES } from '../content/combinacoes.js';
import { shuffle } from '../util.js';

const RODADAS = 15;

export function jogoOrdem(ctx) {
  const { app, St } = ctx;
  const S = St.S;

  app.innerHTML = `
    <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Importa a ordem?</h1></header>
    <section class="card center">
      <div class="game-icon">🔀</div>
      <p>Vão aparecer <b>${RODADAS} situações</b>. Para cada uma, decida:</p>
      <p><b>trocar a ordem muda o resultado?</b></p>
      <div class="ordem-legenda">
        <span class="ord-a">Importa → <b>arranjo</b></span>
        <span class="ord-c">Não importa → <b>combinação</b></span>
      </div>
      <p>Seu recorde: <b>${S.games.ordem.best}/${RODADAS}</b></p>
      <button class="btn primary big" id="comecar">Começar!</button>
    </section>`;
  app.querySelector('#comecar').onclick = jogar;

  function jogar() {
    const lista = shuffle(SITUACOES).slice(0, RODADAS);
    let i = 0, pontos = 0, seq = 0;
    const inicio = Date.now();

    function mostrar() {
      if (i >= lista.length) return fim(Math.round((Date.now() - inicio) / 1000));
      const x = lista[i];
      app.innerHTML = `
        <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>🔀 ${pontos} ${pontos === 1 ? 'ponto' : 'pontos'}</h1></header>
        <div class="sessao-top"><span>Situação ${i + 1} de ${lista.length}</span><span>${seq >= 3 ? `🔥 ${seq} seguidas` : ''}</span></div>
        <div class="progress"><div style="width:${(100 * i) / lista.length}%"></div></div>
        <section class="card ordem-card"><p class="ordem-sit">${x.s}</p></section>
        <div class="ordem-botoes">
          <button class="btn ord-a" data-r="1">Importa<br><small>arranjo</small></button>
          <button class="btn ord-c" data-r="0">Não importa<br><small>combinação</small></button>
        </div>
        <div id="fb"></div>`;
      app.querySelectorAll('.ordem-botoes button').forEach((b) =>
        b.addEventListener('click', () => responder(b, b.dataset.r === '1' === x.a, x))
      );
    }

    function responder(botao, ok, x) {
      app.querySelectorAll('.ordem-botoes button').forEach((b) => (b.disabled = true));
      botao.classList.add(ok ? 'certo' : 'errado');
      if (ok) {
        pontos++; seq++;
        setTimeout(() => { i++; mostrar(); }, 550);
        return;
      }
      seq = 0;
      app.querySelector('#fb').innerHTML = `
        <div class="feedback bad"><b>Ops! ${x.a ? 'A ordem importa → arranjo.' : 'A ordem não importa → combinação.'}</b><br>${x.why}</div>
        <button class="btn primary big" id="seguir" style="margin-top:12px">Continuar</button>`;
      app.querySelector('#seguir').onclick = () => { i++; mostrar(); };
    }

    function fim(segundos) {
      const g = S.games.ordem;
      const recorde = pontos > g.best;
      g.best = Math.max(g.best, pontos);
      g.plays++;
      St.marcarAtividade();
      const xp = St.ganharXP(pontos * 3);
      ctx.checar();
      app.innerHTML = `
        <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Fim de jogo!</h1></header>
        <section class="card center">
          <div class="game-icon">${recorde ? '🏆' : '🔀'}</div>
          <h2>${pontos}/${lista.length} acertos</h2>
          <p class="muted">em ${segundos} segundos</p>
          ${recorde ? '<p><b>Novo recorde!</b></p>' : `<p>Recorde: ${g.best}/${lista.length}</p>`}
          <span class="xp-pill">+${xp} XP</span>
          <div class="row">
            <button class="btn primary" id="denovo">Jogar de novo</button>
            <a class="btn" href="#/jogos">Outros jogos</a>
          </div>
        </section>`;
      app.querySelector('#denovo').onclick = jogar;
    }

    mostrar();
  }
}
