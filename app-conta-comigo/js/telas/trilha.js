// Telas de trilha e de lição.
import { getTrilha, getLicao, NIVEIS } from '../content/index.js';
import { montarQuestao } from '../quiz.js';
import { St, S, app, checar, topbar, barra } from './comum.js';


export function telaTrilha(tid) {
  const t = getTrilha(tid);
  if (!t || !t.ativa) return (location.hash = '#/');
  const lidas = S.lessons[tid] || {};
  app.innerHTML = `
    ${topbar(t.titulo, '#/')}
    <section class="card mundo-banner" style="--c1:var(--t-${tid}, var(--pri));--c2:var(--t-${tid}-2, var(--pri-2))">
      <div class="mundo-banner-topo">
        <div class="mundo-ic">${t.icone}</div>
        <div><b>${t.titulo}</b><small>${t.desc}</small></div>
      </div>
      <div class="nivel-top"><span>Progresso do mundo</span><b>${St.progressoTrilha(t)}%</b></div>
      ${barra(St.progressoTrilha(t))}
      <p class="small">Leia as lições e faça 7 ou mais acertos em cada nível para ganhar as 3 medalhas.</p>
    </section>
    <h2 class="sec">📖 Lições do caderno</h2>
    <div class="lista caminho">
      ${t.licoes.map((l, i) => `
        <a class="card licao-item ${lidas[l.id] ? 'feita' : ''}" href="#/licao/${tid}/${l.id}">
          <span class="num">${lidas[l.id] ? '✓' : i + 1}</span>
          <div><b>${l.titulo}</b><span class="muted">${l.resumo}</span></div>
        </a>`).join('')}
    </div>
    <h2 class="sec">⚔️ Desafios por nível</h2>
    <div class="lista">
      ${Object.entries(NIVEIS).map(([k, n]) => {
        const b = S.best[tid]?.[k];
        const metal = { basico: 'bronze', intermediario: 'prata', dificil: 'ouro' }[k];
        return `<a class="card nivel-item nv-${k} ${b >= 7 ? 'ganhou' : ''}" href="#/praticar/${tid}/${k}">
          <span class="nivel-med ${metal}" aria-hidden="true">${n.nome[0]}</span>
          <div><b>${n.nome}</b><span class="muted">${t.niveis?.[k] ?? n.desc}</span></div>
          <span class="best">${b != null ? `${b}/10` : '—'}<small>${b >= 7 ? 'medalha!' : 'recorde'}</small></span>
        </a>`;
      }).join('')}
    </div>`;
}

/* ------------------------------ lição ------------------------------- */

export function telaLicao(tid, lid) {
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
