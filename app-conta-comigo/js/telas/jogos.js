// Fliperama: lista de jogos em cartões coloridos, cada um com seu recorde.
import { S, app, topbar } from './comum.js';

// [rota, ícone, título, descrição, recorde, cores, largura (1 = meia, 2 = inteira)]
function jogos() {
  const g = S.games;
  return [
    ['relampago', '⚡', 'Fatorial Relâmpago', '60 segundos de contas rápidas.', `🏆 Recorde: ${g.relampago.best} pontos`, '#6c4cf1, #b06bff', 2],
    ['memoria', '🧠', 'Jogo da Memória', 'Junte cada expressão ao seu valor.', `🏆 ${g.memoria.best != null ? `${g.memoria.best} jogadas` : 'Sem recorde'}`, '#0e9fb5, #44d3c3', 2],
    ['ordem', '🔀', 'Importa a ordem?', 'Arranjo ou combinação?', `🏆 ${g.ordem.best}/15`, '#e5533d, #ff9a5a', 1],
    ['espaco', '🧺', 'Espaço Amostral', 'Ache todos os resultados.', `🏆 ${g.espaco.best}/5`, '#d1497e, #ff86b0', 1],
    ['sorte', '🎲', 'Simulador de Sorte', 'Jogue dados mil vezes e veja a probabilidade aparecer.', `🎲 ${g.sorte.lanc.toLocaleString('pt-BR')} lançamentos`, '#2f63e0, #5aa8ff', 2],
  ];
}

export function telaJogos() {
  app.innerHTML = `
    ${topbar('Fliperama 🕹️')}
    <p class="muted fliperama-sub">Treine a memória jogando. Bata seus recordes!</p>
    <div class="fliperama">
      ${jogos().map(([id, ic, tit, desc, rec, cores, larg]) => `
        <a class="jogo ${larg === 2 ? 'largo' : ''}" href="#/jogo/${id}" style="--j:${cores}">
          <b>${tit}</b>
          <span class="jogo-desc">${desc}</span>
          <span class="jogo-rec">${rec}</span>
          <span class="jogo-ic" aria-hidden="true">${ic}</span>
        </a>`).join('')}
    </div>`;
}
