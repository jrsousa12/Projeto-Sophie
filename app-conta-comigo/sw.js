// Service worker do app da aluna: guarda os arquivos para funcionar offline.
// Estratégia "rede primeiro": pega a versão nova quando há internet.
const CACHE = 'cc-aluna-v13';
const ARQUIVOS = [
  './',
  'index.html',
  'manifest.json',
  'css/base.css',
  'css/chefao.css',
  'css/extras.css',
  'css/inicio.css',
  'css/jogos-mesa.css',
  'css/jogos.css',
  'css/licao.css',
  'css/questao.css',
  'css/tablet.css',
  'css/telas.css',
  'css/tema.css',
  'css/trilha.css',
  'js/ajustes.js',
  'js/app.js',
  'js/atualizar.js',
  'js/backup.js',
  'js/banco.js',
  'js/chefao.js',
  'js/content/combinacoes/banco-basico.js',
  'js/content/combinacoes/banco-dificil.js',
  'js/content/combinacoes/banco-intermediario.js',
  'js/content/combinacoes/exercicios-base.js',
  'js/content/combinacoes/exercicios-dificil.js',
  'js/content/combinacoes/jogos.js',
  'js/content/combinacoes/licoes/c1.js',
  'js/content/combinacoes/licoes/c2.js',
  'js/content/combinacoes/licoes/c3.js',
  'js/content/combinacoes/licoes/c4.js',
  'js/content/combinacoes/licoes/c5.js',
  'js/content/combinacoes/licoes/c6.js',
  'js/content/combinacoes/licoes.js',
  'js/content/combinacoes/novas-basico.js',
  'js/content/combinacoes/novas-dificil.js',
  'js/content/combinacoes/novas-intermediario.js',
  'js/content/combinacoes/situacoes.js',
  'js/content/combinacoes.js',
  'js/content/fatorial/banco-basico.js',
  'js/content/fatorial/banco-dificil.js',
  'js/content/fatorial/banco-intermediario.js',
  'js/content/fatorial/exercicios-base.js',
  'js/content/fatorial/exercicios-dificil.js',
  'js/content/fatorial/jogos.js',
  'js/content/fatorial/licoes/f1.js',
  'js/content/fatorial/licoes/f2.js',
  'js/content/fatorial/licoes/f3.js',
  'js/content/fatorial/licoes/f4.js',
  'js/content/fatorial/licoes/f5.js',
  'js/content/fatorial/licoes/f6.js',
  'js/content/fatorial/licoes.js',
  'js/content/fatorial/novas-basico.js',
  'js/content/fatorial/novas-dificil.js',
  'js/content/fatorial/novas-intermediario.js',
  'js/content/fatorial.js',
  'js/content/index.js',
  'js/content/probabilidade/banco-basico.js',
  'js/content/probabilidade/banco-dificil.js',
  'js/content/probabilidade/banco-intermediario.js',
  'js/content/probabilidade/exercicios-base.js',
  'js/content/probabilidade/exercicios-dificil.js',
  'js/content/probabilidade/licoes/p1.js',
  'js/content/probabilidade/licoes/p2.js',
  'js/content/probabilidade/licoes/p3.js',
  'js/content/probabilidade/licoes/p4.js',
  'js/content/probabilidade/licoes/p5.js',
  'js/content/probabilidade/licoes/p6.js',
  'js/content/probabilidade/licoes.js',
  'js/content/probabilidade/novas-basico.js',
  'js/content/probabilidade/novas-dificil.js',
  'js/content/probabilidade/novas-intermediario.js',
  'js/content/probabilidade.js',
  'js/content/sessao.js',
  'js/fracao.js',
  'js/games/espaco-dados.js',
  'js/games/espaco.js',
  'js/games/memoria-pares.js',
  'js/games/memoria.js',
  'js/games/ordem.js',
  'js/games/relampago.js',
  'js/games/sorte-calc.js',
  'js/games/sorte-mesa.js',
  'js/games/sorte.js',
  'js/instalar.js',
  'js/memoria.js',
  'js/ondeparou.js',
  'js/pecas/arvore.js',
  'js/pecas/dados.js',
  'js/pecas/fatorial.js',
  'js/pecas/index.js',
  'js/pecas/logica.js',
  'js/quiz.js',
  'js/sons.js',
  'js/store.js',
  'js/tarefas.js',
  'js/telas/ajustes.js',
  'js/telas/chefao-resultado.js',
  'js/telas/chefao.js',
  'js/telas/colinhas.js',
  'js/telas/comum.js',
  'js/telas/copia.js',
  'js/telas/inicio.js',
  'js/telas/janela.js',
  'js/telas/jogos.js',
  'js/telas/licao.js',
  'js/telas/lousa.js',
  'js/telas/perfil.js',
  'js/telas/rodada.js',
  'js/telas/sessao.js',
  'js/telas/tarefas.js',
  'js/telas/treino.js',
  'js/telas/trilha.js',
  'js/treino.js',
  'js/util.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});
