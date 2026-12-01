// Jogo: Monte o Espaço Amostral — marque todos os resultados possíveis.
import { EXPERIMENTOS, espaco, escrever, adicionar, conferir, chave } from './espaco-dados.js';
import { shuffle } from '../util.js';
import { pipoca } from '../telas/comum.js';

const RODADAS = 5;
const topo = (t) => `<header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>${t}</h1></header>`;

// Por que são tantos resultados (princípio multiplicativo ou combinação).
function porque(exp, total) {
  const ns = exp.posicoes.map(([, o]) => o.length);
  if (ns.length === 1) return `São ${total} resultados possíveis.`;
  if (exp.ordem && exp.repete) return `Cada etapa multiplica as possibilidades: ${ns.join(' × ')} = <b>${total}</b>.`;
  if (exp.ordem) return `Na 2ª escolha sobra uma opção a menos: ${ns[0]} × ${ns[0] - 1} = <b>${total}</b>.`;
  return `A ordem não importa, então é combinação: C(${ns[0]},2) = <b>${total}</b>.`;
}

export function jogoEspaco(ctx) {
  const { app, St } = ctx;
  const S = St.S;

  app.innerHTML = `${topo('Monte o Espaço Amostral')}
    <section class="card center">
      <div class="game-icon">🧺</div>
      <p>Em cada uma das <b>${RODADAS} rodadas</b>, monte <b>todos</b> os resultados possíveis do experimento.</p>
      <p class="muted">Escolha uma opção em cada etapa e toque em Adicionar. Quando achar que acabou, toque em Conferir.</p>
      <p>Seu recorde: <b>${S.games.espaco.best}/${RODADAS}</b> rodadas sem erro</p>
      <button class="btn primary big" id="comecar">Começar!</button>
    </section>`;
  app.querySelector('#comecar').onclick = jogar;

  function jogar() {
    const rodadas = shuffle(EXPERIMENTOS).slice(0, RODADAS).sort((a, b) => espaco(a).length - espaco(b).length);
    let i = 0, perfeitas = 0;
    rodada();

    function rodada() {
      if (i >= rodadas.length) return fim();
      const exp = rodadas[i];
      const lista = [];
      let escolha = exp.posicoes.map(() => null), erros = 0, tentativas = 0;

      app.innerHTML = `${topo(`🧺 Rodada ${i + 1} de ${rodadas.length}`)}
        <section class="card esp-exp"><span class="game-icon sm">${exp.icon}</span><p>${exp.txt}</p></section>
        <section class="card">
          <p class="small muted" style="margin-top:0">Monte um resultado:</p>
          ${exp.posicoes.map(([nome, ops], p) => `
            <div class="esp-pos"><span class="esp-nome">${nome}</span>
              <div class="esp-ops">${ops.map((o) => `<button class="esp-op" data-p="${p}" data-o="${o}">${o}</button>`).join('')}</div>
            </div>`).join('')}
          <button class="btn primary big" id="add" disabled>➕ Adicionar</button>
        </section>
        <div id="fb"></div>
        <section class="card">
          <p style="margin-top:0"><b>Seus resultados (<span id="qt">0</span>)</b> <span class="small muted">· toque para tirar</span></p>
          <div class="esp-lista" id="lista"><span class="muted small">Nenhum ainda.</span></div>
        </section>
        <button class="btn big" id="conferir">✅ Conferir</button>`;

      const $ = (s) => app.querySelector(s);
      const aviso = (tipo, html) => ($('#fb').innerHTML = `<div class="feedback ${tipo}">${html}</div>`);

      function desenhar() {
        app.querySelectorAll('.esp-op').forEach((b) => b.classList.toggle('sel', escolha[b.dataset.p] === b.dataset.o));
        $('#add').disabled = escolha.includes(null);
        $('#qt').textContent = lista.length;
        $('#lista').innerHTML = lista.map((r, k) => `<button class="esp-res" data-k="${k}">${escrever(exp, r)} <span aria-hidden="true">×</span></button>`).join('')
          || '<span class="muted small">Nenhum ainda.</span>';
        app.querySelectorAll('.esp-res').forEach((b) => (b.onclick = () => { lista.splice(Number(b.dataset.k), 1); desenhar(); }));
      }

      app.querySelectorAll('.esp-op').forEach((b) => (b.onclick = () => {
        escolha[b.dataset.p] = escolha[b.dataset.p] === b.dataset.o ? null : b.dataset.o;
        desenhar();
      }));

      $('#add').onclick = () => {
        const r = [...escolha];
        const st = adicionar(exp, lista, r);
        escolha = exp.posicoes.map(() => null);
        if (st === 'ok') $('#fb').innerHTML = '';
        else if (st === 'invalido') aviso('bad', `<b>Esse não pode acontecer:</b> ${r[0]} aparece duas vezes, e aqui não pode repetir.`);
        else {
          erros++;
          aviso('bad', `<b>Repetido!</b> ${escrever(exp, r)} já está na lista.${exp.ordem ? '' : ' Lembre: a ordem não importa, então trocar a ordem dá o mesmo resultado.'}`);
        }
        desenhar();
      };

      $('#conferir').onclick = () => {
        const { total, faltam } = conferir(exp, lista);
        if (faltam > 0) {
          erros++; tentativas++;
          const falta = espaco(exp).find((r) => !lista.some((x) => chave(exp, x) === chave(exp, r)));
          aviso('bad', `<b>Ainda ${faltam === 1 ? 'falta 1 resultado' : `faltam ${faltam} resultados`}.</b>
            ${tentativas >= 2 ? ` Dica: falta, por exemplo, ${escrever(exp, falta)}.` : ' Tente organizar: fixe a 1ª opção e varie as outras.'}`);
          return;
        }
        if (erros === 0) perfeitas++;
        app.querySelectorAll('.esp-op, .esp-res, #add').forEach((b) => (b.disabled = true));
        $('#conferir').remove();
        $('#fb').innerHTML = `<div class="feedback ok"><b>${erros === 0 ? 'Perfeito! 🎉' : 'Completo! 👍'}</b> ${porque(exp, total)}<br>
          Espaço amostral: Ω = {${lista.map((r) => escrever(exp, r)).join(', ')}}</div>
          <button class="btn primary big" id="prox" style="margin-top:12px">${i + 1 < rodadas.length ? 'Próxima rodada' : 'Ver resultado'}</button>`;
        $('#prox').onclick = () => { i++; rodada(); };
      };
    }

    function fim() {
      const g = S.games.espaco;
      const recorde = perfeitas > g.best;
      g.best = Math.max(g.best, perfeitas);
      g.plays++;
      St.marcarAtividade();
      const xp = St.ganharXP(rodadas.length * 3 + perfeitas * 3);
      ctx.checar();
      app.innerHTML = `${topo('Fim de jogo!')}
        <section class="card center">
          <div class="game-icon">${recorde ? '🏆' : '🧺'}</div>
          <h2>${perfeitas}/${rodadas.length} rodadas sem erro</h2>
          ${recorde ? '<p><b>Novo recorde!</b></p>' : `<p>Recorde: ${g.best}/${rodadas.length}</p>`}
          <span class="xp-pill">+${xp} XP</span>
          <div class="row">
            <button class="btn primary" id="denovo">Jogar de novo</button>
            <a class="btn" href="#/jogos">Outros jogos</a>
          </div>
        </section>
        ${pipoca('O espaço amostral (Ω) é a lista de <b>todos</b> os resultados possíveis. Com ele na mão, a probabilidade é só contar!')}`;
      app.querySelector('#denovo').onclick = jogar;
    }
  }
}
