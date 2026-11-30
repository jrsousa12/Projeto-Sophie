// Peças comuns das telas: estado, toasts, medalhas e trechos de HTML.
import * as St from '../store.js';

export { St };
export const S = St.S;
export const app = document.getElementById('app');

export function toast(html, ms = 2800) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = html;
  document.getElementById('toasts').appendChild(t);
  setTimeout(() => t.classList.add('sai'), ms);
  setTimeout(() => t.remove(), ms + 400);
}

export function checar() {
  for (const m of St.verificarMedalhas()) toast(`<span class="toast-icon">${m.icon}</span><div><b>Medalha nova!</b><br>${m.nome}</div>`, 3500);
}

export const pipoca = (msg) => `<div class="mascote"><div class="dog" aria-hidden="true">🐶</div><div class="balao">${msg}</div></div>`;

export const topbar = (titulo, voltar) =>
  `<header class="topbar">${voltar ? `<a href="${voltar}" class="voltar" aria-label="Voltar">←</a>` : ''}<h1>${titulo}</h1></header>`;

export const barra = (p) => `<div class="progress"><div style="width:${p}%"></div></div>`;

// Guarda de saída: a tela atual pode pedir confirmação antes de sair.
// fn() devolve o texto da pergunta, ou null quando pode sair sem perguntar.
let guarda = null;
export const definirGuarda = (fn) => (guarda = fn);
export const lerGuarda = () => guarda;
