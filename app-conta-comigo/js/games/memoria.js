// Jogo da Memória — encontre os pares expressão ↔ valor (fatorial, combinações ou misturado).
import { paresDoModo, MODOS_MEMORIA } from './memoria-pares.js';
import { shuffle, fmt } from '../util.js';

export function jogoMemoria(ctx) {
  const { app, St } = ctx;
  const S = St.S;

  function jogar() {
    const modo = MODOS_MEMORIA[S.games.memoria.modo] ? S.games.memoria.modo : 'fatorial';
    const pares = paresDoModo(modo);
    const cartas = shuffle(
      pares.flatMap((p, i) => [
        { par: i, html: p.expr, tipo: 'expr' },
        { par: i, html: fmt(p.val), tipo: 'val' },
      ])
    );
    let abertas = [], achados = 0, jogadas = 0, travado = false;
    const inicio = Date.now();

    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Jogo da Memória</h1></header>
      <div class="modos" role="group" aria-label="Modo do jogo">
        ${Object.entries(MODOS_MEMORIA).map(([id, nome]) => `<button class="btn${id === modo ? ' primary' : ''}" data-modo="${id}" aria-pressed="${id === modo}">${nome}</button>`).join('')}
      </div>
      <p class="muted center">Junte cada expressão com o seu valor. Jogadas: <b id="jog">0</b> · Recorde: ${S.games.memoria.best ?? '—'}</p>
      <div class="memoria">
        ${cartas.map((c, i) => `<button class="carta" data-i="${i}" aria-label="Carta"><span class="frente ${c.tipo}">${c.html}</span><span class="verso">?</span></button>`).join('')}
      </div>`;

    app.querySelectorAll('[data-modo]').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.modo === modo) return;
        S.games.memoria.modo = b.dataset.modo;
        St.save();
        jogar();
      })
    );
    const $jog = app.querySelector('#jog');
    app.querySelectorAll('.carta').forEach((el) =>
      el.addEventListener('click', () => {
        const i = Number(el.dataset.i);
        if (travado || el.classList.contains('virada')) return;
        el.classList.add('virada');
        abertas.push({ el, c: cartas[i] });
        if (abertas.length < 2) return;
        jogadas++;
        $jog.textContent = jogadas;
        const [a, b] = abertas;
        abertas = [];
        if (a.c.par === b.c.par) {
          a.el.classList.add('certa');
          b.el.classList.add('certa');
          achados++;
          if (achados === pares.length) setTimeout(() => fim(jogadas, Math.round((Date.now() - inicio) / 1000)), 500);
        } else {
          travado = true;
          a.el.classList.add('errada');
          b.el.classList.add('errada');
          setTimeout(() => {
            a.el.classList.remove('virada', 'errada');
            b.el.classList.remove('virada', 'errada');
            travado = false;
          }, 900);
        }
      })
    );
  }

  function fim(jogadas, segundos) {
    const g = S.games.memoria;
    const recorde = g.best == null || jogadas < g.best;
    g.best = g.best == null ? jogadas : Math.min(g.best, jogadas);
    g.plays++;
    St.marcarAtividade();
    const xp = St.ganharXP(jogadas <= 8 ? 40 : jogadas <= 12 ? 30 : 20);
    ctx.checar();
    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Você conseguiu!</h1></header>
      <section class="card center">
        <div class="game-icon">${recorde ? '🏆' : '🧠'}</div>
        <h2>${jogadas} jogadas</h2>
        <p class="muted">em ${segundos} segundos</p>
        ${recorde ? '<p><b>Novo recorde!</b></p>' : `<p>Recorde: ${g.best} jogadas</p>`}
        <p class="muted">O mínimo possível é 6 jogadas.</p>
        <span class="xp-pill">+${xp} XP</span>
        <div class="row">
          <button class="btn primary" id="denovo">Jogar de novo</button>
          <a class="btn" href="#/jogos">Outros jogos</a>
        </div>
      </section>`;
    app.querySelector('#denovo').onclick = jogar;
  }

  jogar();
}
