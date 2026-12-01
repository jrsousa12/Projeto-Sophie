// Sessões de exercícios, prática por nível e caderno de erros.
import { esc, pct } from '../util.js';
import { getTrilha, NIVEIS } from '../content/index.js';
import { montarQuestao } from '../quiz.js';
import { St, S, app, checar, pipoca, topbar, definirGuarda } from './comum.js';
import { salvarRodada, lerRodada, limparRodada } from '../ondeparou.js';
import { avisar } from '../sons.js';
import { lerMemoria, marcarVistas } from '../memoria.js';
import { comBanco } from '../banco.js';
import { conferirMetas } from './tarefas.js';
import { trilhaRodada, cartaoResultado } from './rodada.js';


const MSG_SAIR = 'Sair do exercício? Pode ficar tranquila: <b>eu guardo onde você parou</b> e dá para continuar depois. 🐾';

// Rodada de exercícios. `id` identifica a rodada para continuar de onde parou.
export function rodarSessao({ id, titulo, qs, voltar, aoFim, refazer, inicio }) {
  let i = 0, acertos = 0, xpTotal = 0, res = [];
  if (inicio) ({ i, acertos, xpTotal, res = [] } = inicio);
  const guardar = (pos) =>
    salvarRodada({ id, rota: location.hash, titulo, voltar, qs, i: pos, acertos, xpTotal, res });

  function mostrar() {
    if (i >= qs.length) return fim();
    const q = qs[i];
    guardar(i);
    definirGuarda(() => (i > 0 ? MSG_SAIR : null));
    app.innerHTML = `
      ${topbar(titulo, voltar)}
      ${trilhaRodada(qs.length, i, res)}
      <div class="sessao-top"><span>Questão ${i + 1} de ${qs.length}</span><span class="sessao-placar">✓ ${acertos} · <b>+${xpTotal} XP</b></span></div>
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
        res[i] = ok ? 1 : 0;
        const xp = St.registrarResposta(q, ok, dada);
        marcarVistas([q.prompt]);
        xpTotal += xp;
        avisar(ok);
        guardar(i + 1);
        definirGuarda(() => (i + 1 < qs.length ? MSG_SAIR : null));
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
    limparRodada();
    definirGuarda(null);
    aoFim?.(acertos);
    checar();
    const p = pct(acertos, qs.length);
    const msg = p === 100 ? 'GABARITOU! Que orgulho! 🏆' : p >= 70 ? 'Muito bom! Você está pegando o jeito. 💪' : p >= 40 ? 'Bom treino! Dá uma olhada nas resoluções e tenta de novo.' : 'Calma, faz parte! Relê a lição e tenta outra vez — eu acredito em você. 🐾';
    app.innerHTML = `
      ${topbar('Resultado', voltar)}
      ${cartaoResultado(acertos, qs.length, xpTotal, res)}
      ${pipoca(msg)}
      <div class="row">
        <button class="btn primary" id="denovo">Treinar de novo</button>
        <a class="btn" href="${voltar}">Voltar</a>
      </div>`;
    app.querySelector('#denovo').onclick = () => refazer(true);
  }

  mostrar();
}

// Se há uma rodada guardada com este id, pergunta se quer continuar.
// Devolve true quando a tela de escolha foi mostrada.
export function oferecerContinuar(id, opcoes, nova) {
  const r = lerRodada();
  if (!r || r.id !== id) return false;
  app.innerHTML = `
    ${topbar(r.titulo, opcoes.voltar)}
    ${pipoca(`Você parou na <b>questão ${r.i + 1} de ${r.qs.length}</b> (${r.acertos} ${r.acertos === 1 ? 'acerto' : 'acertos'} até agora). Quer continuar de onde parou?`)}
    <div class="lista">
      <button class="btn primary big" id="continuar">▶️ Continuar</button>
      <button class="btn big" id="nova">Começar uma nova</button>
    </div>`;
  app.querySelector('#continuar').onclick = () => rodarSessao({ ...opcoes, id, qs: r.qs, inicio: r });
  app.querySelector('#nova').onclick = () => { limparRodada(); nova(); };
  return true;
}

// 10 questões geradas, com 1 ou 2 do banco à mão (só as revisadas pelo dono).
function comPraticaBanco(t, nivel) {
  const mem = lerMemoria();
  return comBanco(t.sessao(nivel, 10, mem), t, nivel, mem);
}

export function telaPratica(tid, nivel, novo) {
  const t = getTrilha(tid);
  if (!t?.ativa || !NIVEIS[nivel]) return (location.hash = '#/');
  const opcoes = {
    titulo: `${t.titulo} · ${NIVEIS[nivel].nome}`,
    voltar: `#/trilha/${tid}`,
    aoFim: (a) => { St.registrarMelhor(tid, nivel, a); conferirMetas(tid, nivel, a); },
    refazer: () => telaPratica(tid, nivel, true),
  };
  const id = `pratica/${tid}/${nivel}`;
  const comecar = () => rodarSessao({ ...opcoes, id, qs: comPraticaBanco(t, nivel) });
  if (novo || !oferecerContinuar(id, opcoes, comecar)) comecar();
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

export function telaRevisao(novo) {
  const opcoes = { titulo: 'Revisão', voltar: '#/erros', refazer: () => telaRevisao(true) };
  const comecar = () => {
    if (!S.errors.length) return (location.hash = '#/erros');
    const qs = S.errors.slice(0, 10).map((e) => ({ ...e.q, review: true }));
    rodarSessao({ ...opcoes, id: 'revisao', qs });
  };
  if (novo || !oferecerContinuar('revisao', opcoes, comecar)) comecar();
}
