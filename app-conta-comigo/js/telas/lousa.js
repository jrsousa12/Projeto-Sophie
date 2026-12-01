// Peças do início no visual "caderno de missões": a lousa (nível, XP e missão do dia) e os mundos (trilhas).
import { esc, fmt, hoje } from '../util.js';
import { NIVEIS } from '../content/index.js';
import { St, S } from './comum.js';
import { TAMANHO } from '../treino.js';

// Título de cada nível do jogador (depois do último, fica o último).
const TITULOS = ['Iniciante', 'Aprendiz', 'Calculista', 'Estrategista', 'Mestre das Contas', 'Lenda do Pipoca'];
export const tituloNivel = (nv) => TITULOS[Math.min(nv, TITULOS.length) - 1];

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia,' : h < 18 ? 'Boa tarde,' : 'Boa noite,';
}

// Missão do dia: responder TAMANHO questões hoje (qualquer modo conta).
function missao() {
  const feitas = Math.min(S.days[hoje()]?.a || 0, TAMANHO);
  if (feitas >= TAMANHO) {
    return `<div class="missao feita"><span class="missao-ic">🏅</span>
      <span class="missao-txt"><b>Missão do dia cumprida!</b><small>${TAMANHO} questões respondidas hoje</small></span></div>`;
  }
  return `<a class="missao" href="#/treino"><span class="missao-ic">🎯</span>
      <span class="missao-txt"><b>Missão do dia</b><small>${feitas} de ${TAMANHO} questões hoje</small></span>
      <span class="missao-bt">${feitas ? 'Seguir' : 'Jogar'} ▸</span></a>`;
}

export function lousa() {
  const nv = St.nivelJogador();
  const xp = St.xpNoNivel();
  return `
    <header class="hero lousa">
      <span class="giz giz1" aria-hidden="true">n! = n·(n−1)!</span>
      <span class="giz giz2" aria-hidden="true">C(n, p)</span>
      <span class="giz giz3" aria-hidden="true">P(A) = n(A) / n(Ω)</span>
      <div class="lousa-topo">
        <div class="lousa-avatar" aria-hidden="true">${esc([...S.name][0].toUpperCase())}<span class="selo">Nv ${nv}</span></div>
        <div class="lousa-ola"><small>${saudacao()}</small><h1>${esc(S.name)}</h1></div>
        <div class="stats-mini">
          <span title="Sequência de dias">🔥 ${St.streakAtual()}</span>
          <span title="XP">⭐ ${fmt(S.xp)}</span>
        </div>
      </div>
      <div class="lousa-xp">
        <div class="nivel-top"><span>Nível ${nv} · ${tituloNivel(nv)}</span><span><b>${xp}</b>/200 XP</span></div>
        <div class="xp-ouro"><div style="width:${xp / 2}%"></div></div>
      </div>
      ${missao()}
    </header>`;
}

// Medalhas por nível da trilha: bronze (básico), prata (intermediário), ouro (difícil); ganha com 7+ acertos.
function medalhas(t) {
  const letras = { basico: ['B', 'bronze'], intermediario: ['I', 'prata'], dificil: ['D', 'ouro'] };
  return Object.keys(NIVEIS).map((n) => {
    const tem = (S.best[t.id]?.[n] || 0) >= 7;
    const [l, metal] = letras[n];
    return `<span class="med ${tem ? metal : 'off'}" title="${NIVEIS[n].nome}${tem ? ': conquistada' : ''}">${l}</span>`;
  }).join('');
}

export function mundo(t) {
  const cor = `--c1:var(--t-${t.id}, var(--pri));--c2:var(--t-${t.id}-2, var(--pri-2))`;
  if (!t.ativa) {
    return `<div class="card mundo trilha bloqueada" style="${cor}">
        <div class="mundo-ic">${t.icone}</div>
        <div class="trilha-txt"><b>${t.titulo}</b><span class="muted">${t.desc}</span></div>
        <span class="tag">em breve</span>
      </div>`;
  }
  const p = St.progressoTrilha(t);
  return `<a class="card mundo trilha" href="#/trilha/${t.id}" style="${cor};--v:${p}">
      <div class="mundo-ic">${t.icone}</div>
      <div class="trilha-txt"><b>${t.titulo}</b><span class="muted">${t.desc}</span>
        <div class="medalhas-mini">${medalhas(t)}</div></div>
      <span class="anel pct" aria-label="${p}% da trilha"><b>${p}%</b></span>
    </a>`;
}
