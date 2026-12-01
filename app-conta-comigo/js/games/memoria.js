// Jogo da Memória — encontre os pares expressão ↔ valor (fatorial, combinações ou misturado).
// Antes de começar, todas as cartas ficam abertas durante a contagem 3, 2, 1 (a "espiada").
import { paresDoModo, MODOS_MEMORIA, PARES } from './memoria-pares.js';
import { shuffle, fmt } from '../util.js';

const ESPIADA = 3; // segundos com as cartas abertas antes de começar

export function jogoMemoria(ctx) {
  const { app, St } = ctx;
  const S = St.S;
  const g = S.games.memoria;
  // Recorde antigo era de 6 pares: com 8 pares começa um recorde novo.
  if (g.pares !== PARES) { g.best = null; g.pares = PARES; St.save(); }
  let timers = [];
  const parar = () => { timers.forEach(clearInterval); timers = []; };
  ctx.setCleanup(parar);

  function jogar() {
    parar();
    const modo = MODOS_MEMORIA[g.modo] ? g.modo : 'fatorial';
    const pares = paresDoModo(modo);
    const cartas = shuffle(
      pares.flatMap((p, i) => [
        { par: i, html: p.expr, tipo: 'expr' },
        { par: i, html: fmt(p.val), tipo: 'val' },
      ])
    );
    let abertas = [], achados = 0, jogadas = 0, travado = true, inicio = 0;

    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Jogo da Memória</h1></header>
      <div class="modos" role="group" aria-label="Modo do jogo">
        ${Object.entries(MODOS_MEMORIA).map(([id, nome]) => `<button class="btn${id === modo ? ' primary' : ''}" data-modo="${id}" aria-pressed="${id === modo}">${nome}</button>`).join('')}
      </div>
      <div class="mem-placar">
        <span class="mem-chip">🎯 Pares <b id="ach">0</b>/${PARES}</span>
        <span class="mem-chip">👆 Jogadas <b id="jog">0</b></span>
        <span class="mem-chip">🏆 ${g.best ?? '—'}</span>
      </div>
      <div class="mem-mesa">
        <div class="mem-contagem" aria-live="assertive"><span id="aviso">👀 Memorize as cartas!</span><b id="num">${ESPIADA}</b></div>
        <div class="memoria">
          ${cartas.map((c, i) => `<button class="carta virada" data-i="${i}" aria-label="Carta"><span class="frente ${c.tipo}"><i class="mem-tag">${c.tipo === 'expr' ? 'conta' : 'valor'}</i><span class="mem-txt">${c.html}</span></span><span class="verso"><span>🐶</span></span></button>`).join('')}
        </div>
      </div>
      <p class="muted center small">Junte cada conta com o seu valor.</p>`;

    app.querySelectorAll('[data-modo]').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.modo === modo) return;
        g.modo = b.dataset.modo;
        St.save();
        jogar();
      })
    );
    const $jog = app.querySelector('#jog'), $ach = app.querySelector('#ach');
    const $mesa = app.querySelector('.mem-mesa'), $num = app.querySelector('#num');
    const els = [...app.querySelectorAll('.carta')];

    // Espiada: contagem regressiva com as cartas abertas; depois elas viram e o jogo começa.
    let falta = ESPIADA;
    const relogio = setInterval(() => {
      falta--;
      if (falta > 0) { $num.textContent = falta; $num.classList.remove('pulo'); void $num.offsetWidth; $num.classList.add('pulo'); return; }
      clearInterval(relogio);
      els.forEach((el) => el.classList.remove('virada'));
      $mesa.classList.add('jogando');
      app.querySelector('#aviso').textContent = '🚀 Valendo! Ache os pares.';
      $num.remove();
      travado = false;
      inicio = Date.now();
    }, 1000);
    timers.push(relogio);

    els.forEach((el) =>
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
          $ach.textContent = achados;
          if (achados === pares.length) setTimeout(() => fim(jogadas, Math.round((Date.now() - inicio) / 1000)), 600);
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
    const recorde = g.best == null || jogadas < g.best;
    g.best = g.best == null ? jogadas : Math.min(g.best, jogadas);
    g.plays++;
    St.marcarAtividade();
    const xp = St.ganharXP(jogadas <= 11 ? 40 : jogadas <= 16 ? 30 : 20);
    ctx.checar();
    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Você conseguiu!</h1></header>
      <section class="card center">
        <div class="game-icon">${recorde ? '🏆' : '🧠'}</div>
        <h2>${jogadas} jogadas</h2>
        <p class="muted">em ${segundos} segundos</p>
        ${recorde ? '<p><b>Novo recorde!</b></p>' : `<p>Recorde: ${g.best} jogadas</p>`}
        <p class="muted">O mínimo possível é ${PARES} jogadas.</p>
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
