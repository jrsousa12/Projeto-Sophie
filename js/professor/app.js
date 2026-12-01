// App do professor: abas Relatórios e Tarefas (rotas pelo hash) e modo offline.
import { abrirRelatorios, render } from './relatorios.js';
import { telaTarefas } from './tarefas.js';

const abas = document.querySelectorAll('#abas a');

function rota() {
  const h = location.hash;
  if (h.startsWith('#r=')) {
    abrirRelatorios(h);
    history.replaceState(null, '', '#/relatorios');
  } else if (h === '#/tarefas') telaTarefas();
  else render();
  const aba = location.hash === '#/tarefas' ? 'tarefas' : 'relatorios';
  abas.forEach((a) => a.classList.toggle('ativo', a.dataset.aba === aba));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', rota);
rota();

// O mesmo service worker do app da aluna guarda os arquivos para funcionar sem internet.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(() => {});
