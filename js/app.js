// App do aluno: rotas e inicialização. As telas ficam em js/telas/.
import { St, S, app, toast, checar } from './telas/comum.js';
import { telaBoasVindas, telaInicio } from './telas/inicio.js';
import { telaTrilha, telaLicao } from './telas/trilha.js';
import { telaPratica, telaErros, telaRevisao } from './telas/sessao.js';
import { telaJogos } from './telas/jogos.js';
import { telaPerfil, telaRelatorio } from './telas/perfil.js';
import { jogoRelampago } from './games/relampago.js';
import { jogoMemoria } from './games/memoria.js';
import { jogoOrdem } from './games/ordem.js';

const nav = document.getElementById('nav');
let cleanup = null;

const ctx = { app, St, toast, checar, setCleanup: (f) => (cleanup = f) };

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
  if (!S.name) { nav.hidden = true; return telaBoasVindas(router); }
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
