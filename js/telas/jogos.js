// Lista de jogos.
import { S, app, topbar } from './comum.js';


export function telaJogos() {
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
