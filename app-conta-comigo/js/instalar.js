// Botão "Instalar app": Android/Chrome usa o aviso do navegador;
// iPhone/iPad mostra o passo a passo do Safari.
import { perguntar } from './telas/janela.js';

const KEY = 'conta-comigo-instalar-fechado';
let aviso = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  aviso = e;
  document.querySelectorAll('[data-instalar]').forEach((b) => (b.hidden = false));
});
window.addEventListener('appinstalled', () => {
  aviso = null;
  document.querySelectorAll('.cartao-instalar').forEach((c) => c.remove());
});

export const instalado = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;

const ehIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export const podeInstalar = () => !instalado() && (!!aviso || ehIOS());

export async function instalar() {
  if (aviso) {
    aviso.prompt();
    await aviso.userChoice.catch(() => {});
    aviso = null;
    return;
  }
  await perguntar('No iPhone ou iPad: toque em <b>Compartilhar</b> (o quadrado com a seta ⬆️) e depois em <b>“Adicionar à Tela de Início”</b>.', 'Entendi', 'Fechar');
}

function fechadoRecente() {
  try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < 14 * 864e5; } catch { return false; }
}

// Cartão do início. Some por 14 dias ao tocar no ✕.
export function cartaoInstalar() {
  if (instalado() || fechadoRecente()) return '';
  setTimeout(() => {
    const c = document.querySelector('.cartao-instalar');
    if (!c) return;
    c.querySelector('[data-instalar]').onclick = instalar;
    c.querySelector('.fechar').onclick = () => {
      try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignora */ }
      c.remove();
    };
  });
  return `<div class="card cartao-instalar" ${podeInstalar() ? '' : 'hidden data-instalar'}>
      <span class="trilha-ic">📲</span>
      <div class="trilha-txt"><b>Instale o Conta Comigo</b><span class="muted">Abre direto da tela do celular e funciona sem internet.</span></div>
      <button class="btn primary" data-instalar>Instalar</button>
      <button class="fechar" aria-label="Fechar">✕</button>
    </div>`;
}
