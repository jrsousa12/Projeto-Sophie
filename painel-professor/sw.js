// Service worker do app do professor: guarda os arquivos para funcionar offline.
// Estratégia "rede primeiro": pega a versão nova quando há internet.
const CACHE = 'cc-professor-v7';
const ARQUIVOS = [
  './',
  'index.html',
  'imprimir.html',
  'manifest.json',
  'css/imprimir.css',
  'css/painel.css',
  'css/professor.css',
  'js/app.js',
  'js/assuntos.js',
  'js/chefao.js',
  'js/imprimir.js',
  'js/relatorios.js',
  'js/semanas.js',
  'js/tarefas-lista.js',
  'js/tarefas.js',
  'icons/professor-192.png',
  'icons/professor-512.png',
  'icons/professor.svg',
  '../app-conta-comigo/css/base.css',
  '../app-conta-comigo/css/tema.css',
  '../app-conta-comigo/js/content/combinacoes.js',
  '../app-conta-comigo/js/content/combinacoes/banco-basico.js',
  '../app-conta-comigo/js/content/combinacoes/banco-dificil.js',
  '../app-conta-comigo/js/content/combinacoes/banco-intermediario.js',
  '../app-conta-comigo/js/content/combinacoes/exercicios-base.js',
  '../app-conta-comigo/js/content/combinacoes/exercicios-dificil.js',
  '../app-conta-comigo/js/content/combinacoes/licoes.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c1.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c2.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c3.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c4.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c5.js',
  '../app-conta-comigo/js/content/combinacoes/licoes/c6.js',
  '../app-conta-comigo/js/content/combinacoes/novas-basico.js',
  '../app-conta-comigo/js/content/combinacoes/novas-dificil.js',
  '../app-conta-comigo/js/content/combinacoes/novas-intermediario.js',
  '../app-conta-comigo/js/content/combinacoes/situacoes.js',
  '../app-conta-comigo/js/content/fatorial.js',
  '../app-conta-comigo/js/content/fatorial/banco-basico.js',
  '../app-conta-comigo/js/content/fatorial/banco-dificil.js',
  '../app-conta-comigo/js/content/fatorial/banco-intermediario.js',
  '../app-conta-comigo/js/content/fatorial/exercicios-base.js',
  '../app-conta-comigo/js/content/fatorial/exercicios-dificil.js',
  '../app-conta-comigo/js/content/fatorial/jogos.js',
  '../app-conta-comigo/js/content/fatorial/licoes.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f1.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f2.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f3.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f4.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f5.js',
  '../app-conta-comigo/js/content/fatorial/licoes/f6.js',
  '../app-conta-comigo/js/content/fatorial/novas-basico.js',
  '../app-conta-comigo/js/content/fatorial/novas-dificil.js',
  '../app-conta-comigo/js/content/fatorial/novas-intermediario.js',
  '../app-conta-comigo/js/content/index.js',
  '../app-conta-comigo/js/content/probabilidade.js',
  '../app-conta-comigo/js/content/probabilidade/banco-basico.js',
  '../app-conta-comigo/js/content/probabilidade/banco-dificil.js',
  '../app-conta-comigo/js/content/probabilidade/banco-intermediario.js',
  '../app-conta-comigo/js/content/probabilidade/exercicios-base.js',
  '../app-conta-comigo/js/content/probabilidade/exercicios-dificil.js',
  '../app-conta-comigo/js/content/probabilidade/licoes.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p1.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p2.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p3.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p4.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p5.js',
  '../app-conta-comigo/js/content/probabilidade/licoes/p6.js',
  '../app-conta-comigo/js/content/probabilidade/novas-basico.js',
  '../app-conta-comigo/js/content/probabilidade/novas-dificil.js',
  '../app-conta-comigo/js/content/probabilidade/novas-intermediario.js',
  '../app-conta-comigo/js/content/sessao.js',
  '../app-conta-comigo/js/fracao.js',
  '../app-conta-comigo/js/memoria.js',
  '../app-conta-comigo/js/quiz.js',
  '../app-conta-comigo/js/store.js',
  '../app-conta-comigo/js/tarefas.js',
  '../app-conta-comigo/js/util.js',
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
