// Jogo: Fatorial Relâmpago — 60 segundos de contas rápidas.
import { relampagoQ } from '../content/fatorial.js';
import { fmt } from '../util.js';

const DURACAO = 60;

export function jogoRelampago(ctx) {
  const { app, St } = ctx;
  const S = St.S;

  app.innerHTML = `
    <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Fatorial Relâmpago</h1></header>
    <section class="card center">
      <div class="game-icon">⚡</div>
      <p>Você tem <b>${DURACAO} segundos</b> para acertar o máximo de contas.</p>
      <p class="muted">Quando a resposta estiver certa, a próxima aparece sozinha. Se travar, toque em <b>Pular</b>.</p>
      <p>Seu recorde: <b>${S.games.relampago.best}</b></p>
      <button class="btn primary big" id="comecar">Começar!</button>
    </section>`;
  app.querySelector('#comecar').onclick = jogar;

  function jogar() {
    let pontos = 0, pulos = 0, resto = DURACAO, atual = relampagoQ(), digitado = '';
    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>⚡ <span id="pts">0</span> pontos</h1></header>
      <div class="timer"><div class="timer-bar" id="bar"></div></div>
      <section class="card relampago">
        <div class="rel-q" id="q"></div>
        <div class="rel-ans" id="ans">&nbsp;</div>
      </section>
      <div class="keypad" id="kp">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join('')}
        <button data-k="del" aria-label="Apagar">⌫</button><button data-k="0">0</button><button data-k="skip" class="skip">Pular</button>
      </div>`;
    const $q = app.querySelector('#q'), $ans = app.querySelector('#ans'), $pts = app.querySelector('#pts'), $bar = app.querySelector('#bar');

    const mostrar = () => { $q.innerHTML = atual.p + ' = ?'; $ans.textContent = digitado || ' '; };
    const nova = () => {
      let q;
      do q = relampagoQ(); while (q.p === atual.p);
      atual = q; digitado = ''; mostrar();
    };
    mostrar();

    const tecla = (k) => {
      if (k === 'del') digitado = digitado.slice(0, -1);
      else if (k === 'skip') { pulos++; $ans.classList.add('shake'); setTimeout(() => $ans.classList.remove('shake'), 300); return nova(); }
      else if (digitado.length < 7) digitado += k;
      mostrar();
      if (Number(digitado) === atual.a) {
        pontos++;
        $pts.textContent = pontos;
        $ans.classList.add('flash');
        setTimeout(() => $ans.classList.remove('flash'), 250);
        nova();
      }
    };
    app.querySelector('#kp').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) tecla(b.dataset.k);
    });
    const onKey = (e) => {
      if (/^[0-9]$/.test(e.key)) tecla(e.key);
      else if (e.key === 'Backspace') tecla('del');
    };
    document.addEventListener('keydown', onKey);

    const inicio = Date.now();
    const timer = setInterval(() => {
      resto = DURACAO - (Date.now() - inicio) / 1000;
      $bar.style.width = Math.max(0, (100 * resto) / DURACAO) + '%';
      if (resto <= 0) fim();
    }, 100);

    ctx.setCleanup(() => { clearInterval(timer); document.removeEventListener('keydown', onKey); });

    function fim() {
      clearInterval(timer);
      document.removeEventListener('keydown', onKey);
      const g = S.games.relampago;
      const recorde = pontos > g.best;
      g.best = Math.max(g.best, pontos);
      g.plays++;
      St.marcarAtividade();
      const xp = St.ganharXP(pontos * 3);
      ctx.checar();
      app.innerHTML = `
        <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Fim de jogo!</h1></header>
        <section class="card center">
          <div class="game-icon">${recorde ? '🏆' : '⚡'}</div>
          <h2>${pontos} ${pontos === 1 ? 'ponto' : 'pontos'}</h2>
          ${recorde ? '<p><b>Novo recorde!</b></p>' : `<p>Recorde: ${fmt(g.best)}</p>`}
          <p class="muted">Pulos: ${pulos}</p>
          <span class="xp-pill">+${xp} XP</span>
          <div class="row">
            <button class="btn primary" id="denovo">Jogar de novo</button>
            <a class="btn" href="#/jogos">Outros jogos</a>
          </div>
        </section>`;
      app.querySelector('#denovo').onclick = jogar;
    }
  }
}
