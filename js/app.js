// App do aluno: navegação, telas e gamificação.
import { esc, fmt, pct, toB64Url } from './util.js';
import { TRILHAS, NIVEIS, getTrilha, getLicao } from './content/index.js';
import * as St from './store.js';
import { montarQuestao } from './quiz.js';
import { jogoRelampago } from './games/relampago.js';
import { jogoMemoria } from './games/memoria.js';
import { jogoOrdem } from './games/ordem.js';

const S = St.S;
const app = document.getElementById('app');
const nav = document.getElementById('nav');
let cleanup = null;

/* ---------------------------- utilidades ---------------------------- */

function toast(html, ms = 2800) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = html;
  document.getElementById('toasts').appendChild(t);
  setTimeout(() => t.classList.add('sai'), ms);
  setTimeout(() => t.remove(), ms + 400);
}

function checar() {
  for (const m of St.verificarMedalhas()) toast(`<span class="toast-icon">${m.icon}</span><div><b>Medalha nova!</b><br>${m.nome}</div>`, 3500);
}

const pipoca = (msg) => `<div class="mascote"><div class="dog" aria-hidden="true">🐶</div><div class="balao">${msg}</div></div>`;

const topbar = (titulo, voltar) =>
  `<header class="topbar">${voltar ? `<a href="${voltar}" class="voltar" aria-label="Voltar">←</a>` : ''}<h1>${titulo}</h1></header>`;

const barra = (p) => `<div class="progress"><div style="width:${p}%"></div></div>`;

const ctx = { app, St, toast, checar, setCleanup: (f) => (cleanup = f) };

/* ------------------------------ rotas ------------------------------- */

const rotas = [
  [/^#\/?$/, telaInicio],
  [/^#\/trilha\/(\w+)$/, telaTrilha],
  [/^#\/licao\/(\w+)\/(\w+)$/, telaLicao],
  [/^#\/praticar\/(\w+)\/(\w+)$/, telaPratica],
  [/^#\/jogos$/, telaJogos],
  [/^#\/jogo\/relampago$/, () => jogoRelampago(ctx)],
  [/^#\/jogo\/memoria$/, () => jogoMemoria(ctx)],
  [/^#\/jogo\/ordem$/, () => jogoOrdem(ctx)],
  [/^#\/erros$/, telaErros],
  [/^#\/revisar$/, telaRevisao],
  [/^#\/perfil$/, telaPerfil],
  [/^#\/relatorio$/, telaRelatorio],
];

function router() {
  if (cleanup) { cleanup(); cleanup = null; }
  if (!S.name) { nav.hidden = true; return telaBoasVindas(); }
  nav.hidden = false;
  const h = location.hash || '#/';
  for (const [re, fn] of rotas) {
    const m = h.match(re);
    if (m) {
      fn(...m.slice(1));
      window.scrollTo(0, 0);
      const aba = h.startsWith('#/jogo') ? 'jogos' : h.startsWith('#/erros') || h.startsWith('#/revisar') ? 'erros' : h.startsWith('#/perfil') || h.startsWith('#/relatorio') ? 'perfil' : 'inicio';
      nav.querySelectorAll('a').forEach((a) => a.classList.toggle('ativo', a.dataset.aba === aba));
      return;
    }
  }
  location.hash = '#/';
}

/* ---------------------------- boas-vindas --------------------------- */

function telaBoasVindas() {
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
    router();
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

function telaInicio() {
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
      <a class="card atalho" href="#/jogos"><span>🎮</span><b>Jogos</b></a>
      <a class="card atalho" href="#/erros"><span>📕</span><b>Caderno de erros</b>${S.errors.length ? `<em class="badge">${S.errors.length}</em>` : ''}</a>
    </div>`;
}

/* ------------------------------ trilha ------------------------------ */

function telaTrilha(tid) {
  const t = getTrilha(tid);
  if (!t || !t.ativa) return (location.hash = '#/');
  const lidas = S.lessons[tid] || {};
  app.innerHTML = `
    ${topbar(t.titulo, '#/')}
    <section class="card">
      <div class="nivel-top"><b>Progresso da trilha</b><span class="muted">${St.progressoTrilha(t)}%</span></div>
      ${barra(St.progressoTrilha(t))}
      <p class="muted small">Leia as lições e faça 7 ou mais acertos em cada nível para completar.</p>
    </section>
    <h2 class="sec">📖 Lições</h2>
    <div class="lista">
      ${t.licoes.map((l, i) => `
        <a class="card licao-item ${lidas[l.id] ? 'feita' : ''}" href="#/licao/${tid}/${l.id}">
          <span class="num">${lidas[l.id] ? '✓' : i + 1}</span>
          <div><b>${l.titulo}</b><span class="muted">${l.resumo}</span></div>
        </a>`).join('')}
    </div>
    <h2 class="sec">✏️ Praticar</h2>
    <div class="lista">
      ${Object.entries(NIVEIS).map(([k, n]) => {
        const b = S.best[tid]?.[k];
        return `<a class="card nivel-item nv-${k}" href="#/praticar/${tid}/${k}">
          <div><b>${n.nome}</b><span class="muted">${t.niveis?.[k] ?? n.desc}</span></div>
          <span class="best">${b != null ? `${b >= 7 ? '🏅 ' : ''}${b}/10` : '—'}</span>
        </a>`;
      }).join('')}
    </div>`;
}

/* ------------------------------ lição ------------------------------- */

function telaLicao(tid, lid) {
  const t = getTrilha(tid);
  const l = getLicao(tid, lid);
  if (!l) return (location.hash = `#/trilha/${tid}`);
  const idx = t.licoes.indexOf(l);
  const prox = t.licoes[idx + 1];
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
  montarQuestao(
    app.querySelector('#check'),
    l.check,
    (ok, dada) => St.registrarResposta({ ...l.check, level: 'licao', trilha: tid }, ok, dada),
    () => {
      const xp = St.concluirLicao(tid, lid);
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
  );
}

/* --------------------------- prática/revisão ------------------------ */

function rodarSessao({ titulo, qs, voltar, aoFim, refazer }) {
  let i = 0, acertos = 0, xpTotal = 0;

  function mostrar() {
    if (i >= qs.length) return fim();
    const q = qs[i];
    app.innerHTML = `
      ${topbar(titulo, voltar)}
      <div class="sessao-top"><span>Questão ${i + 1} de ${qs.length}</span><span>✓ ${acertos}</span></div>
      ${barra((100 * i) / qs.length)}
      <section class="card q-card">
        <span class="tag nv-${q.level}">${NIVEIS[q.level]?.nome ?? ''}</span>
        <div id="q"></div>
      </section>
      <div id="next"></div>`;
    montarQuestao(
      app.querySelector('#q'),
      q,
      (ok, dada) => {
        if (ok) acertos++;
        const xp = St.registrarResposta(q, ok, dada);
        xpTotal += xp;
        return xp;
      },
      () => {
        checar();
        const next = app.querySelector('#next');
        next.innerHTML = `<button class="btn primary big">${i + 1 < qs.length ? 'Próxima →' : 'Ver resultado'}</button>`;
        next.querySelector('button').onclick = () => { i++; mostrar(); };
        next.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    );
  }

  function fim() {
    aoFim?.(acertos);
    checar();
    const p = pct(acertos, qs.length);
    const msg = p === 100 ? 'GABARITOU! Que orgulho! 🏆' : p >= 70 ? 'Muito bom! Você está pegando o jeito. 💪' : p >= 40 ? 'Bom treino! Dá uma olhada nas resoluções e tenta de novo.' : 'Calma, faz parte! Relê a lição e tenta outra vez — eu acredito em você. 🐾';
    app.innerHTML = `
      ${topbar('Resultado', voltar)}
      <section class="card center">
        <div class="placar">${acertos}<small>/${qs.length}</small></div>
        <span class="xp-pill">+${xpTotal} XP</span>
      </section>
      ${pipoca(msg)}
      <div class="row">
        <button class="btn primary" id="denovo">Treinar de novo</button>
        <a class="btn" href="${voltar}">Voltar</a>
      </div>`;
    app.querySelector('#denovo').onclick = refazer;
  }

  mostrar();
}

function telaPratica(tid, nivel) {
  const t = getTrilha(tid);
  if (!t?.ativa || !NIVEIS[nivel]) return (location.hash = '#/');
  rodarSessao({
    titulo: `${t.titulo} · ${NIVEIS[nivel].nome}`,
    qs: t.sessao(nivel, 10),
    voltar: `#/trilha/${tid}`,
    aoFim: (a) => St.registrarMelhor(tid, nivel, a),
    refazer: () => telaPratica(tid, nivel),
  });
}

/* ------------------------------ jogos ------------------------------- */

function telaJogos() {
  const g = S.games;
  const embreve = [
    ['🧺', 'Monte o Espaço Amostral', 'Encontre todos os resultados possíveis.'],
    ['🎲', 'Simulador de Sorte', 'Jogue dados mil vezes e veja a probabilidade aparecer.'],
  ];
  app.innerHTML = `
    ${topbar('Jogos')}
    <div class="lista">
      <a class="card jogo" href="#/jogo/relampago">
        <span class="game-icon sm">⚡</span>
        <div><b>Fatorial Relâmpago</b><span class="muted">60 segundos de contas rápidas.</span><span class="small">Recorde: ${g.relampago.best} pontos</span></div>
      </a>
      <a class="card jogo" href="#/jogo/memoria">
        <span class="game-icon sm">🧠</span>
        <div><b>Memória do Fatorial</b><span class="muted">Junte cada expressão ao seu valor.</span><span class="small">Recorde: ${g.memoria.best != null ? g.memoria.best + ' jogadas' : '—'}</span></div>
      </a>
      <a class="card jogo" href="#/jogo/ordem">
        <span class="game-icon sm">🔀</span>
        <div><b>Importa a ordem?</b><span class="muted">Arranjo ou combinação? Decida em cada situação.</span><span class="small">Recorde: ${g.ordem.best}/15</span></div>
      </a>
      ${embreve.map(([i, n, d]) => `
        <div class="card jogo bloqueada">
          <span class="game-icon sm">${i}</span>
          <div><b>${n}</b><span class="muted">${d}</span></div>
          <span class="tag">em breve</span>
        </div>`).join('')}
    </div>`;
}

/* ------------------------- caderno de erros ------------------------- */

function telaErros() {
  const n = S.errors.length;
  app.innerHTML = `
    ${topbar('Caderno de erros')}
    ${n
      ? pipoca(`Errar é o melhor jeito de aprender! Cada questão sai do caderno quando você <b>acertar 2 vezes</b> na revisão.`)
      : pipoca(S.hadErrors ? 'Caderno zerado! 🧹 Você revisou tudo.' : 'Nada por aqui ainda. Quando errar uma questão, ela aparece aqui para revisar.')}
    ${n ? `<button class="btn primary big" onclick="location.hash='#/revisar'">Revisar ${Math.min(n, 10)} ${n === 1 ? 'questão' : 'questões'}</button>` : ''}
    <div class="lista">
      ${S.errors.map((e) => `
        <div class="card erro-item">
          <div class="erro-q">${e.q.prompt}</div>
          <div class="small muted">Você respondeu: <b>${esc(e.dada || '—')}</b> · Acertos na revisão: ${e.hits}/2</div>
        </div>`).join('')}
    </div>`;
}

function telaRevisao() {
  if (!S.errors.length) return (location.hash = '#/erros');
  const qs = S.errors.slice(0, 10).map((e) => ({ ...e.q, review: true }));
  rodarSessao({ titulo: 'Revisão', qs, voltar: '#/erros', refazer: () => telaRevisao() });
}

/* ------------------------------ perfil ------------------------------ */

function telaPerfil() {
  const tot = Object.values(S.levels).reduce((a, [c, t]) => [a[0] + c, a[1] + t], [0, 0]);
  const minutos = Object.values(S.days).reduce((a, d) => a + d.m, 0);
  app.innerHTML = `
    ${topbar('Perfil')}
    <section class="card perfil">
      <div class="avatar">${esc(S.name.slice(0, 1).toUpperCase())}</div>
      <div><h2>${esc(S.name)}</h2><span class="muted">Nível ${St.nivelJogador()} · ${fmt(S.xp)} XP</span></div>
    </section>
    <div class="grid3">
      <div class="card kpi"><b>${tot[1]}</b><span>questões</span></div>
      <div class="card kpi"><b>${pct(tot[0], tot[1])}%</b><span>de acerto</span></div>
      <div class="card kpi"><b>${minutos}</b><span>minutos</span></div>
    </div>
    <a class="card relatorio-cta" href="#/relatorio">
      <span>📤</span><div><b>Enviar progresso ao professor</b><span class="muted">Gera um link para mandar pelo WhatsApp.</span></div>
    </a>
    <h2 class="sec">Medalhas</h2>
    <div class="medalhas">
      ${St.MEDALHAS.map((m) => `
        <div class="medalha ${S.medals[m.id] ? 'tem' : ''}">
          <span>${m.icon}</span><b>${m.nome}</b><small>${m.desc}</small>
        </div>`).join('')}
    </div>
    <h2 class="sec">Configurações</h2>
    <div class="row">
      <button class="btn" id="renomear">Mudar nome</button>
      <button class="btn danger" id="zerar">Apagar progresso</button>
    </div>`;
  app.querySelector('#renomear').onclick = () => {
    const n = prompt('Como você quer ser chamada?', S.name);
    if (n && n.trim()) { S.name = n.trim().slice(0, 30); St.save(); telaPerfil(); }
  };
  app.querySelector('#zerar').onclick = () => {
    if (confirm('Tem certeza? Todo o progresso, XP e medalhas serão apagados.')) { St.reset(); telaPerfil(); }
  };
}

/* ---------------------------- relatório ----------------------------- */

function telaRelatorio() {
  const r = St.montarRelatorio();
  const base = new URL('painel.html', location.href.split('#')[0]).href;
  const link = `${base}#r=${toB64Url(r)}`;
  const texto = `Oi, professor! Segue meu progresso no Conta Comigo 📊\n${link}`;
  app.innerHTML = `
    ${topbar('Enviar ao professor', '#/perfil')}
    ${pipoca('Esse link leva um resumo do seu progresso: acertos, tempo de estudo, medalhas e os erros recentes. Seu professor abre e vê tudo num painel.')}
    <div class="lista">
      <a class="btn whatsapp big" href="https://wa.me/?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
      ${navigator.share ? '<button class="btn big" id="share">Compartilhar…</button>' : ''}
      <button class="btn big" id="copiar">Copiar link</button>
    </div>`;
  app.querySelector('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(link); toast('Link copiado! 📋'); }
    catch { prompt('Copie o link:', link); }
  };
  const sh = app.querySelector('#share');
  if (sh) sh.onclick = () => navigator.share({ title: 'Meu progresso — Conta Comigo', text: texto }).catch(() => {});
}

/* --------------------------- inicialização -------------------------- */

// Conta minutos de estudo enquanto o app está aberto e em uso.
let ultimaInteracao = Date.now();
['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, () => (ultimaInteracao = Date.now()), { passive: true }));
setInterval(() => {
  if (S.name && document.visibilityState === 'visible' && Date.now() - ultimaInteracao < 120000) St.addMinuto();
}, 60000);

window.addEventListener('hashchange', router);
router();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
