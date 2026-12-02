// App do aluno: rotas e inicialização. As telas ficam em js/telas/.
import { St, S, app, toast, checar, lerGuarda, definirGuarda } from './telas/comum.js';
import { perguntar } from './telas/janela.js';
import { telaBoasVindas, telaInicio } from './telas/inicio.js';
import { telaTrilha } from './telas/trilha.js';
import { telaLicao } from './telas/licao.js';
import { telaColinhas } from './telas/colinhas.js';
import { telaPratica, telaErros, telaRevisao } from './telas/sessao.js';
import { telaJogos } from './telas/jogos.js';
import { telaPerfil, telaRelatorio } from './telas/perfil.js';
import { telaCopia } from './telas/copia.js';
import { telaAjustes } from './telas/ajustes.js';
import { telaTreino } from './telas/treino.js';
import { telaChefao } from './telas/chefao.js';
import { telaTarefa, receberDoLink } from './telas/tarefas.js';
import { aplicarAjustes } from './ajustes.js';
import { registrarServiceWorker } from './atualizar.js';
import { jogoRelampago } from './games/relampago.js';
import { jogoMemoria } from './games/memoria.js';
import { jogoOrdem } from './games/ordem.js';
import { jogoEspaco } from './games/espaco.js';
import { jogoSorte } from './games/sorte.js';

const nav = document.getElementById('nav');
let cleanup = null;

const ctx = { app, St, toast, checar, setCleanup: (f) => (cleanup = f) };

const rotas = [
  [/^#\/?$/, telaInicio],
  [/^#\/trilha\/(\w+)$/, telaTrilha],
  [/^#\/licao\/(\w+)\/(\w+)$/, telaLicao],
  [/^#\/colinhas(?:\/(\w+))?$/, telaColinhas],
  [/^#\/praticar\/(\w+)\/(\w+)$/, telaPratica],
  [/^#\/jogos$/, telaJogos],
  [/^#\/jogo\/relampago$/, () => jogoRelampago(ctx)],
  [/^#\/jogo\/memoria$/, () => jogoMemoria(ctx)],
  [/^#\/jogo\/ordem$/, () => jogoOrdem(ctx)],
  [/^#\/jogo\/espaco$/, () => jogoEspaco(ctx)],
  [/^#\/jogo\/sorte$/, () => jogoSorte(ctx)],
  [/^#\/erros$/, telaErros],
  [/^#\/revisar$/, telaRevisao],
  [/^#\/perfil$/, telaPerfil],
  [/^#\/relatorio$/, telaRelatorio],
  [/^#\/copia$/, telaCopia],
  [/^#\/ajustes$/, telaAjustes],
  [/^#\/treino$/, telaTreino],
  [/^#\/chefao$/, () => telaChefao(ctx)],
  [/^#\/tarefa\/(\w+)$/, telaTarefa],
];

let anterior = location.hash || '#/';

async function router() {
  if (location.hash.startsWith('#t=')) history.replaceState(null, '', receberDoLink(location.hash));
  const g = lerGuarda()?.();
  if (g) {
    const sair = await perguntar(g, 'Sair', 'Continuar aqui');
    if (!sair) return history.pushState(null, '', anterior);
  }
  definirGuarda(null);
  anterior = location.hash || '#/';
  if (cleanup) { cleanup(); cleanup = null; }
  if (!S.name) { nav.hidden = true; return telaBoasVindas(router); }
  nav.hidden = false;
  const h = location.hash || '#/';
  for (const [re, fn] of rotas) {
    const m = h.match(re);
    if (m) {
      fn(...m.slice(1));
      window.scrollTo(0, 0);
      const aba = h.startsWith('#/jogo') ? 'jogos' : h.startsWith('#/erros') || h.startsWith('#/revisar') ? 'erros' : /^#\/(perfil|relatorio|copia|ajustes)/.test(h) ? 'perfil' : 'inicio';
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

aplicarAjustes();
window.addEventListener('hashchange', router);
router();

registrarServiceWorker();
