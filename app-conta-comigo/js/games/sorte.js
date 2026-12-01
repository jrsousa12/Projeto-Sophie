// Jogo: Simulador de Sorte — lançar muitas vezes e comparar com a probabilidade teórica.
import { SIMULACOES, simular, comparar } from './sorte-calc.js';
import { pipoca } from '../telas/comum.js';
import { mesaHTML, animarMesa, facesDoResultado } from './sorte-mesa.js';

const VEZES = [10, 100, 1000];
const XP_MAX = 15; // XP por visita ao simulador (1 por simulação)
const pct = (x) => (x * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
const num = (n) => n.toLocaleString('pt-BR');

function grafico(sim, cont, freq) {
  const n = cont.reduce((a, b) => a + b, 0);
  const topo = Math.max(...freq, ...sim.teorica) * 1.1;
  const pos = (x) => `${(100 * x) / topo}%`;
  return `
    <div class="sim-legenda small"><span><i class="sim-cor"></i> obtido</span><span><i class="sim-linha"></i> teórico</span></div>
    <div class="sim-graf" role="table" aria-label="Frequência obtida e probabilidade teórica">
      ${sim.rotulos.map((r, i) => `
        <div class="sim-linha-g" role="row" title="${r}: saiu ${num(cont[i])} de ${num(n)} vezes (${pct(freq[i])}) · teórico ${pct(sim.teorica[i])}">
          <span class="sim-rot" role="cell">${r}</span>
          <span class="sim-trilho" role="cell"><span class="sim-barra" style="width:${pos(freq[i])}"></span><span class="sim-marca" style="left:${pos(sim.teorica[i])}"></span></span>
          <span class="sim-val small" role="cell"><b>${pct(freq[i])}</b> <span class="muted">/ ${pct(sim.teorica[i])}</span></span>
        </div>`).join('')}
    </div>`;
}

function conselho(n, dif) {
  const d = `${(dif * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} pontos`;
  if (n <= 10) return `Com só ${n} lançamentos a sorte bagunça tudo: a maior diferença para a teoria foi de <b>${d}</b>. Tente 1.000!`;
  if (n <= 100) return `Com ${n} lançamentos já melhora: a maior diferença foi de <b>${d}</b>.`;
  return `Com ${num(n)} lançamentos as barras quase encostam nas linhas (diferença máxima de <b>${d}</b>). É a <b>Lei dos Grandes Números</b>: quanto mais vezes, mais a frequência se aproxima da probabilidade!`;
}

export function jogoSorte(ctx) {
  const { app, St } = ctx;
  const S = St.S;
  let atual = 'moeda', xpVisita = 0;
  const historico = { moeda: [], dado: [], soma: [] };

  function tela(res) {
    const sim = SIMULACOES[atual];
    const hist = historico[atual];
    const ult = res && `Último lançamento: <b>${sim.rotulos[res.ultimo]}</b>`;
    app.innerHTML = `
      <header class="topbar"><a href="#/jogos" class="voltar" aria-label="Voltar">←</a><h1>Simulador de Sorte</h1></header>
      <div class="sim-abas" role="tablist">
        ${Object.entries(SIMULACOES).map(([id, s]) => `<button class="sim-aba${id === atual ? ' sel' : ''}" data-s="${id}" role="tab" aria-selected="${id === atual}"${res ? ' disabled' : ''}>${s.icon} ${s.nome}</button>`).join('')}
      </div>
      ${mesaHTML(atual, res?.faces, ult)}
      <section class="card">
        <p style="margin-top:0">Quantas vezes lançar?</p>
        <div class="sim-vezes">${VEZES.map((v) => `<button class="btn primary" data-n="${v}"${res ? ' disabled' : ''}>${num(v)}×</button>`).join('')}</div>
        ${res ? `<div class="sim-res espera">${grafico(sim, res.cont, res.freq)}</div>` : `<p class="muted small">Toque em um botão para lançar. Depois compare a barra (o que saiu) com a linha (a probabilidade teórica).</p>`}
      </section>
      ${res ? `<div class="sim-res espera">${pipoca(conselho(res.n, res.dif))}</div>` : ''}
      ${hist.length ? `<section class="card"><p style="margin-top:0"><b>Suas simulações</b></p>
        <table class="sim-hist"><tr><th>Lançamentos</th><th>Maior diferença</th></tr>
        ${hist.slice(-6).reverse().map((h) => `<tr><td>${num(h.n)}</td><td>${(h.dif * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} pontos</td></tr>`).join('')}</table></section>` : ''}`;

    app.querySelectorAll('.sim-aba').forEach((b) => (b.onclick = () => { atual = b.dataset.s; tela(); }));
    app.querySelectorAll('.sim-vezes button').forEach((b) => (b.onclick = () => lancar(Number(b.dataset.n))));
    if (!res) return;
    // Lançamento na mesa; o gráfico e os botões aparecem quando os dados param.
    const $leg = app.querySelector('.mesa-legenda');
    animarMesa(app.querySelector('.sim-mesa'), atual, res.n, (k) => { $leg.innerHTML = `Lançando… <b>${num(k)}</b> de ${num(res.n)}`; })
      .then(() => {
        $leg.innerHTML = `${num(res.n)} lançamentos · ${ult}`;
        app.querySelectorAll('.sim-res').forEach((el) => el.classList.remove('espera'));
        app.querySelectorAll('.sim-vezes button, .sim-aba').forEach((b) => (b.disabled = false));
      });
  }

  function lancar(n) {
    const sim = SIMULACOES[atual];
    // O último lançamento é o que aparece parado na mesa (e também entra na contagem).
    const ultimo = sim.sortear(Math.random);
    const cont = simular(sim, n - 1);
    cont[ultimo]++;
    const { freq, dif } = comparar(sim, cont);
    historico[atual].push({ n, dif });
    const g = S.games.sorte;
    g.plays++;
    g.lanc += n;
    St.marcarAtividade();
    if (xpVisita < XP_MAX) xpVisita += St.ganharXP(1);
    ctx.checar();
    tela({ n, cont, freq, dif, ultimo, faces: facesDoResultado(atual, ultimo) });
  }

  tela();
}
