// Modo Chefão: tela de entrada e a prova cronometrada (correção só no fim).
import { esc } from '../util.js';
import { TRILHAS, NIVEIS, getTrilha } from '../content/index.js';
import { St, S, app, checar, pipoca, topbar, definirGuarda } from './comum.js';
import { perguntar } from './janela.js';
import { TEMPO, POR_TRILHA, XP_BONUS, montarProva, corrigirProva, restante, relogio, vazia, guardarProva, lerProva, limparProva } from '../chefao.js';
import { telaResultadoChefao } from './chefao-resultado.js';
import { lerMemoria, marcarVistas } from '../memoria.js';

const MSG_SAIR = 'Sair do Modo Chefão? O relógio <b>continua correndo</b>. Para voltar, toque no atalho do Chefão na tela inicial.';
const CAMPO = {
  num: 'inputmode="numeric" placeholder="Digite sua resposta"',
  frac: 'inputmode="text" placeholder="Ex.: 1/2, 0,5 ou 50%"',
};

const dataHora = (t) => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const nomeTrilha = (id) => getTrilha(id)?.titulo ?? id;

export function telaChefao(ctx) {
  const p = lerProva();
  if (p && restante(p.ini) > 0) return rodarProva(ctx, p);
  if (p) return entregar(ctx, p, 'O tempo acabou enquanto você estava fora. Corrigi o que você já tinha respondido. ⏰');
  telaEntrada(ctx);
}

function telaEntrada(ctx) {
  const ult = [...S.chefao].reverse().slice(0, 5);
  const n = TRILHAS.filter((t) => t.ativa).length;
  app.innerHTML = `
    ${topbar('Modo Chefão 🐉', '#/')}
    <section class="arena">
      <span class="arena-dragao" aria-hidden="true">🐉</span>
      <b>O Chefão te espera</b>
      <div class="arena-chips"><span>📝 ${POR_TRILHA * n} questões</span><span>⏱️ ${TEMPO / 60} min</span><span>🏆 75% vence</span></div>
    </section>
    ${pipoca(`Um simulado de verdade! São <b>${POR_TRILHA * n} questões</b> (${POR_TRILHA} de cada trilha, dos 3 níveis) em <b>${TEMPO / 60} minutos</b>.
      Você só vê a correção <b>no fim</b>, como numa prova. Dá para pular e voltar.
      Acertou <b>75% ou mais</b>? Derrotou o Chefão e ganha <b>+${XP_BONUS} XP</b> de bônus!`)}
    <button class="btn primary big" id="comecar">⚔️ Enfrentar o Chefão</button>
    ${ult.length ? `
    <h2 class="sec">Suas últimas tentativas</h2>
    <div class="lista">
      ${ult.map((c) => `
        <div class="card chefao-hist">
          <div><b>${dataHora(c.t)}</b> · ${c.a}/${c.n} ${c.a >= Math.ceil(0.75 * c.n) ? '🏆' : ''}<span class="muted"> · ${relogio(c.s)}</span></div>
          <div class="small muted">${Object.entries(c.tr).map(([id, [a, t]]) => `${esc(nomeTrilha(id))} ${a}/${t}`).join(' · ')}</div>
        </div>`).join('')}
    </div>` : ''}`;
  app.querySelector('#comecar').onclick = () => {
    const nova = { qs: montarProva(TRILHAS, lerMemoria()), ini: Date.now(), atual: 0 };
    nova.resps = nova.qs.map(() => '');
    guardarProva(nova);
    rodarProva(ctx, nova);
  };
}

function campo(q, valor) {
  if (CAMPO[q.type]) return `<input class="num-input" type="text" ${CAMPO[q.type]} autocomplete="off" aria-label="Resposta" value="${esc(valor)}">`;
  return `<div class="options">${q.options
    .map((o) => `<button type="button" class="opt${String(o) === valor ? ' sel' : ''}" data-v="${esc(o)}">${esc(o)}</button>`)
    .join('')}</div>`;
}

function rodarProva(ctx, p) {
  definirGuarda(() => MSG_SAIR);
  const relogioEl = () => app.querySelector('#relogio');
  const tique = () => {
    const s = restante(p.ini);
    const el = relogioEl();
    if (el) { el.textContent = '⏱️ ' + relogio(s); el.classList.toggle('pouco', s <= 120); }
    if (s <= 0) { parar(); entregar(ctx, p, 'Acabou o tempo! ⏰ Corrigi o que você respondeu.'); }
  };
  const timer = setInterval(tique, 1000);
  const parar = () => clearInterval(timer);
  ctx.setCleanup(parar);

  function mostrar() {
    const i = p.atual, q = p.qs[i];
    guardarProva(p);
    app.innerHTML = `
      ${topbar('Modo Chefão 🐉', '#/')}
      <div class="sessao-top"><span>Questão ${i + 1} de ${p.qs.length}</span><span id="relogio" class="relogio"></span></div>
      <div class="chefao-mapa">${p.qs.map((_, k) =>
        `<button type="button" data-k="${k}" class="${k === i ? 'atual' : ''} ${vazia(p.resps[k]) ? '' : 'feita'}" aria-label="Questão ${k + 1}">${k + 1}</button>`).join('')}</div>
      <section class="card q-card">
        <span class="tag nv-${q.level}">${esc(nomeTrilha(q.trilha))} · ${NIVEIS[q.level]?.nome ?? ''}</span>
        <div id="q"><div class="q-prompt">${q.prompt}</div>${campo(q, p.resps[i])}</div>
      </section>
      <div class="row">
        <button class="btn" id="ant" ${i === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn" id="prox" ${i + 1 === p.qs.length ? 'disabled' : ''}>Próxima →</button>
      </div>
      <button class="btn primary big" id="entregar">📝 Entregar prova</button>`;
    tique();

    const ir = (k) => { p.atual = k; mostrar(); };
    const responder = (v) => {
      p.resps[i] = v;
      guardarProva(p);
      app.querySelector(`.chefao-mapa [data-k="${i}"]`).classList.toggle('feita', !vazia(v));
    };
    const input = app.querySelector('#q .num-input');
    if (input) {
      input.addEventListener('input', () => responder(input.value.trim()));
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && i + 1 < p.qs.length) ir(i + 1); });
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    }
    app.querySelectorAll('#q .opt').forEach((b) => (b.onclick = () => {
      app.querySelectorAll('#q .opt').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      responder(b.dataset.v);
    }));
    app.querySelectorAll('.chefao-mapa button').forEach((b) => (b.onclick = () => ir(Number(b.dataset.k))));
    app.querySelector('#ant').onclick = () => ir(i - 1);
    app.querySelector('#prox').onclick = () => ir(i + 1);
    app.querySelector('#entregar').onclick = async () => {
      const brancas = p.resps.filter(vazia).length;
      const txt = brancas
        ? `Entregar a prova? Ainda ${brancas === 1 ? 'tem <b>1 questão' : `tem <b>${brancas} questões`} em branco</b>.`
        : 'Entregar a prova? Você respondeu todas! 💪';
      if (!(await perguntar(txt, 'Entregar', 'Voltar à prova'))) return;
      parar();
      entregar(ctx, p);
    };
  }

  mostrar();
}

// Corrige, registra no progresso e mostra o resultado.
function entregar(ctx, p, aviso) {
  definirGuarda(null);
  limparProva();
  const res = corrigirProva(p.qs, p.resps);
  marcarVistas(p.qs.map((q) => q.prompt));
  let xp = 0;
  for (const it of res.itens) xp += St.registrarResposta(it.q, it.ok, it.dada);
  if (res.venceu) xp += St.ganharXP(XP_BONUS);
  const segundos = Math.min(TEMPO, TEMPO - restante(p.ini));
  St.registrarChefao({ t: Date.now(), a: res.acertos, n: res.total, s: segundos, tr: res.porTrilha });
  checar();
  telaResultadoChefao({ res, xp, segundos, aviso, denovo: () => telaEntrada(ctx) });
  window.scrollTo(0, 0);
}
