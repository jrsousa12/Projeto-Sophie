// Sessões de exercícios, prática por nível e caderno de erros.
import { esc, pct } from '../util.js';
import { getTrilha, NIVEIS } from '../content/index.js';
import { montarQuestao } from '../quiz.js';
import { St, S, app, checar, pipoca, topbar, barra } from './comum.js';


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

export function telaPratica(tid, nivel) {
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

export function telaErros() {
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

export function telaRevisao() {
  if (!S.errors.length) return (location.hash = '#/erros');
  const qs = S.errors.slice(0, 10).map((e) => ({ ...e.q, review: true }));
  rodarSessao({ titulo: 'Revisão', qs, voltar: '#/erros', refazer: () => telaRevisao() });
}
