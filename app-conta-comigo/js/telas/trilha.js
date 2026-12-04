// Tela da trilha (a lição fica em licao.js).
import { getTrilha, NIVEIS } from '../content/index.js';
import { St, S, app, topbar, barra } from './comum.js';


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
    <div class="lista caminho colunas">
      ${t.licoes.map((l, i) => `
        <a class="card licao-item ${lidas[l.id] ? 'feita' : ''}" href="#/licao/${tid}/${l.id}">
          <span class="num">${lidas[l.id] ? '✓' : i + 1}</span>
          <div><b>${l.titulo}</b><span class="muted">${l.resumo}</span></div>
        </a>`).join('')}
    </div>
    <a class="card atalho largo" href="#/colinhas/${tid}"><span>📌</span><b>Colinhas deste mundo</b><small class="muted">Os resumos das ${t.licoes.length} lições, para reler antes da prova</small></a>
    <h2 class="sec">⚔️ Desafios por nível</h2>
    <div class="lista colunas">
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
