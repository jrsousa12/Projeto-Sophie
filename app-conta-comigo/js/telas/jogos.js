// Lista de jogos.
import { S, app, topbar } from './comum.js';


export function telaJogos() {
  const g = S.games;
  app.innerHTML = `
    ${topbar('Fliperama 🕹️')}
    <div class="lista">
      <a class="card jogo" href="#/jogo/relampago">
        <span class="game-icon sm">⚡</span>
        <div><b>Fatorial Relâmpago</b><span class="muted">60 segundos de contas rápidas.</span><span class="small">Recorde: ${g.relampago.best} pontos</span></div>
      </a>
      <a class="card jogo" href="#/jogo/memoria">
        <span class="game-icon sm">🧠</span>
        <div><b>Jogo da Memória</b><span class="muted">Junte cada expressão ao seu valor: fatorial, combinações ou misturado.</span><span class="small">Recorde: ${g.memoria.best != null ? g.memoria.best + ' jogadas' : '—'}</span></div>
      </a>
      <a class="card jogo" href="#/jogo/ordem">
        <span class="game-icon sm">🔀</span>
        <div><b>Importa a ordem?</b><span class="muted">Arranjo ou combinação? Decida em cada situação.</span><span class="small">Recorde: ${g.ordem.best}/15</span></div>
      </a>
      <a class="card jogo" href="#/jogo/espaco">
        <span class="game-icon sm">🧺</span>
        <div><b>Monte o Espaço Amostral</b><span class="muted">Encontre todos os resultados possíveis.</span><span class="small">Recorde: ${g.espaco.best}/5 rodadas sem erro</span></div>
      </a>
      <a class="card jogo" href="#/jogo/sorte">
        <span class="game-icon sm">🎲</span>
        <div><b>Simulador de Sorte</b><span class="muted">Jogue dados mil vezes e veja a probabilidade aparecer.</span><span class="small">${g.sorte.lanc.toLocaleString('pt-BR')} lançamentos até agora</span></div>
      </a>
    </div>`;
}
