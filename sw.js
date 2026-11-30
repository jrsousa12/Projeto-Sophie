// Service worker: guarda os arquivos para o app funcionar offline.
// Estratégia "rede primeiro": pega a versão nova quando há internet.
const CACHE = 'conta-comigo-v2';
const ARQUIVOS = [
  './', 'index.html', 'painel.html', 'manifest.json',
  'css/style.css', 'css/painel.css',
  'js/app.js', 'js/painel.js', 'js/util.js', 'js/store.js', 'js/quiz.js',
  'js/content/index.js', 'js/content/fatorial.js', 'js/content/combinacoes.js', 'js/content/sessao.js',
  'js/games/relampago.js', 'js/games/memoria.js', 'js/games/ordem.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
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
