// Service worker antigo (de quando o app da aluna ficava na raiz do site). Agora cada app tem o seu,
// dentro da própria pasta. Este só apaga a cópia antiga do celular e se desliga.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('conta-comigo-v')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
