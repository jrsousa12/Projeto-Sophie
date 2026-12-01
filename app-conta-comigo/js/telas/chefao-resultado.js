// Modo Chefão: resultado por trilha e correção de cada questão.
import { esc, pct } from '../util.js';
import { TRILHAS, getTrilha, NIVEIS } from '../content/index.js';
import { respostaTexto } from '../quiz.js';
import { relogio, XP_BONUS } from '../chefao.js';
import { app, pipoca, topbar, barra } from './comum.js';

function mensagem(res) {
  const fracas = Object.entries(res.porTrilha)
    .map(([id, [a, t]]) => ({ id, p: pct(a, t) }))
    .sort((x, y) => x.p - y.p);
  const reforco = fracas[0] && fracas[0].p < 75 ? ` Para a próxima, vale reforçar <b>${esc(getTrilha(fracas[0].id)?.titulo ?? '')}</b>.` : '';
  if (res.acertos === res.total) return 'GABARITOU O CHEFÃO! 🏆🐉 Você está pronta para a prova!';
  if (res.venceu) return `Chefão derrotado! 🐉💥 Ganhou <b>+${XP_BONUS} XP</b> de bônus.${reforco}`;
  if (pct(res.acertos, res.total) >= 50) return `Foi por pouco! O Chefão está quase caindo. 💪${reforco}`;
  return `O Chefão venceu desta vez, mas cada tentativa te deixa mais forte. Confira a correção abaixo. 🐾${reforco}`;
}

export function telaResultadoChefao({ res, xp, segundos, aviso, denovo }) {
  app.innerHTML = `
    ${topbar('Resultado do Chefão', '#/')}
    ${aviso ? `<div class="card aviso-chefao">${aviso}</div>` : ''}
    <section class="card resultado chefao-res ${res.venceu ? 'venceu' : ''}">
      <div class="chefao-res-ic" aria-hidden="true">${res.venceu ? '🏆' : '🐉'}</div>
      <h2>${res.venceu ? 'Chefão derrotado!' : 'O Chefão resistiu'}</h2>
      <div class="placar">${res.acertos}<small>/${res.total}</small></div>
      <span class="xp-pill">+${xp} XP</span>
      <p class="small muted">Tempo usado: ${relogio(segundos)}</p>
    </section>
    ${pipoca(mensagem(res))}
    <section class="card">
      <h2 class="sec" style="margin-top:0">Por trilha</h2>
      ${TRILHAS.filter((t) => res.porTrilha[t.id]).map(({ id, titulo }) => [titulo, ...res.porTrilha[id]]).map(([titulo, a, t]) => `
        <div class="chefao-trilha"><span>${esc(titulo)}</span><b>${a}/${t}</b></div>
        ${barra(pct(a, t))}`).join('')}
    </section>
    <h2 class="sec">Correção</h2>
    <div class="lista">
      ${res.itens.map(({ q, dada, ok }, k) => `
        <div class="card chefao-corr ${ok ? 'ok' : 'bad'}">
          <div class="small muted">${k + 1}. ${ok ? '✅' : '❌'} ${esc(getTrilha(q.trilha)?.titulo ?? '')} · ${NIVEIS[q.level]?.nome ?? ''}</div>
          <div class="erro-q">${q.prompt}</div>
          <div class="small">Você respondeu: <b>${esc(dada || 'em branco')}</b>${ok ? '' : ` · Resposta certa: <b>${esc(respostaTexto(q))}</b>`}</div>
          ${q.solution ? `<details class="solucao"><summary>Ver resolução</summary><div>${q.solution}</div></details>` : ''}
        </div>`).join('')}
    </div>
    <div class="row">
      <button class="btn primary" id="denovo">Enfrentar de novo</button>
      <a class="btn" href="#/">Voltar ao início</a>
    </div>`;
  app.querySelector('#denovo').onclick = denovo;
}
