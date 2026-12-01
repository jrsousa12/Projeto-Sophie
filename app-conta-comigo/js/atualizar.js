// Registra o service worker e avisa quando há uma versão nova do app.
// O sw.js troca de versão sozinho (skipWaiting); aqui só mostramos o aviso
// para recarregar quando ela já assumiu.

function mostrarAviso() {
  if (document.querySelector('.aviso-versao')) return;
  const d = document.createElement('div');
  d.className = 'aviso-versao';
  d.setAttribute('role', 'status');
  d.innerHTML = `<span>🐶 Tem novidade no app!</span><button class="btn primary">Atualizar</button>`;
  d.querySelector('button').onclick = () => location.reload();
  document.body.appendChild(d);
}

export function registrarServiceWorker() {
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  const tinhaVersao = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (tinhaVersao) mostrarAviso();
  });
  navigator.serviceWorker.register('sw.js').then((reg) => {
    // Procura versão nova sempre que o app volta para a tela.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
}
