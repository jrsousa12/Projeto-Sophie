// Telas de boas-vindas e início.
import { esc, fmt } from '../util.js';
import { TRILHAS } from '../content/index.js';
import { St, S, app, pipoca, barra } from './comum.js';
import { lerRodada } from '../ondeparou.js';
import { lerProva, restante, relogio, POR_TRILHA, TEMPO } from '../chefao.js';
import { TAMANHO } from '../treino.js';
import { cartaoInstalar } from '../instalar.js';
import { cartaoTarefas } from './tarefas.js';


export function telaBoasVindas(aoEntrar) {
  app.innerHTML = `
    <section class="welcome">
      <div class="logo">n!</div>
      <h1>Conta Comigo</h1>
      <p class="muted">Fatorial, combinações e probabilidade — do jeito leve.</p>
      ${pipoca('Oi! Eu sou o <b>Pipoca</b> e vou estudar com você. Como você se chama?')}
      <form id="f" class="card">
        <input id="nome" class="num-input" maxlength="30" placeholder="Seu nome" autocomplete="given-name" required>
        <button class="btn primary big">Começar</button>
      </form>
    </section>`;
  app.querySelector('#f').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = app.querySelector('#nome').value.trim();
    if (!n) return;
    S.name = n;
    St.marcarAtividade();
    location.hash = '#/';
    aoEntrar();
  });
}

/* ------------------------------ início ------------------------------ */

function frasePipoca() {
  const d = S.days[Object.keys(S.days).sort().pop()];
  if (S.errors.length >= 5) return `Você tem <b>${S.errors.length} questões</b> no caderno de erros. Que tal revisar?`;
  if (!S.lessons.fatorial) return 'Comece pela lição <b>“O que é fatorial?”</b>. É rapidinho!';
  if (Object.keys(S.lessons.fatorial).length >= 6 && !S.lessons.combinacoes) return 'Fatorial lido! Bora para <b>Combinações simples</b>? 🧩';
  if (St.streakAtual() >= 2) return `<b>${St.streakAtual()} dias seguidos</b> estudando! Não deixa a sequência cair 🔥`;
  if (d && d.a >= 10) return 'Hoje o treino foi bom! Que tal uma partida de Relâmpago? ⚡';
  return 'Bora treinar um pouquinho hoje?';
}

function cartaoContinuar() {
  const r = lerRodada();
  if (!r) return '';
  return `<a class="card continuar" href="${esc(r.rota)}">
      <span class="trilha-ic">▶️</span>
      <div class="trilha-txt"><b>Continuar de onde parou</b><span class="muted">${esc(r.titulo)} · questão ${r.i + 1} de ${r.qs.length}</span></div>
    </a>`;
}

function cartaoChefao() {
  const p = lerProva();
  const s = p ? restante(p.ini) : 0;
  const sub = p ? (s ? `Prova em andamento · resta ${relogio(s)}` : 'O tempo acabou: toque para ver o resultado') : `Simulado: ${POR_TRILHA * TRILHAS.filter((t) => t.ativa).length} questões em ${TEMPO / 60} minutos`;
  return `<a class="card atalho largo chefao-atalho" href="#/chefao"><span>🐉</span><b>Modo Chefão</b><small class="muted">${sub}</small></a>`;
}

export function telaInicio() {
  const nv = St.nivelJogador();
  app.innerHTML = `
    <header class="hero">
      <div>
        <p class="muted">Olá,</p>
        <h1>${esc(S.name)} 👋</h1>
      </div>
      <div class="stats-mini">
        <span title="Sequência de dias">🔥 ${St.streakAtual()}</span>
        <span title="XP">⭐ ${fmt(S.xp)}</span>
      </div>
    </header>
    <section class="card nivel">
      <div class="nivel-top"><b>Nível ${nv}</b><span class="muted">${St.xpNoNivel()}/200 XP</span></div>
      ${barra(St.xpNoNivel() / 2)}
    </section>
    ${pipoca(frasePipoca())}
    ${cartaoContinuar()}
    ${cartaoTarefas()}
    ${cartaoInstalar()}
    <h2 class="sec">Trilhas</h2>
    <div class="lista">
      ${TRILHAS.map((t) => {
        const p = St.progressoTrilha(t);
        return t.ativa
          ? `<a class="card trilha" href="#/trilha/${t.id}">
               <div class="trilha-ic">${t.icone}</div>
               <div class="trilha-txt"><b>${t.titulo}</b><span class="muted">${t.desc}</span>${barra(p)}</div>
               <span class="pct">${p}%</span>
             </a>`
          : `<div class="card trilha bloqueada">
               <div class="trilha-ic">${t.icone}</div>
               <div class="trilha-txt"><b>${t.titulo}</b><span class="muted">${t.desc}</span></div>
               <span class="tag">em breve</span>
             </div>`;
      }).join('')}
    </div>
    <h2 class="sec">Atalhos</h2>
    <div class="grid2">
      <a class="card atalho largo" href="#/treino"><span>🧠</span><b>Treino inteligente</b><small class="muted">${TAMANHO} questões escolhidas para você</small></a>
      ${cartaoChefao()}
      <a class="card atalho" href="#/jogos"><span>🎮</span><b>Jogos</b></a>
      <a class="card atalho" href="#/erros"><span>📕</span><b>Caderno de erros</b>${S.errors.length ? `<em class="badge">${S.errors.length}</em>` : ''}</a>
    </div>`;
}
