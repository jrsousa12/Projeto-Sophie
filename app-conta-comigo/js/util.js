// Funções utilitárias compartilhadas pelo app e pelo painel do professor.

export const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const fmt = (n) => Number(n).toLocaleString('pt-BR');

// Produto a · (a−1) · … · (b+1)  (ou seja, a! / b!)
export function prod(a, b) {
  let p = 1;
  for (let i = a; i > b; i--) p *= i;
  return p;
}

// Texto "a · (a−1) · … · (b+1)"
export function cadeia(a, b) {
  const nums = [];
  for (let i = a; i > b; i--) nums.push(i);
  return nums.join(' · ');
}

// Fração empilhada em HTML
export const frac = (num, den) =>
  `<span class="frac"><span>${num}</span><span>${den}</span></span>`;

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Converte o HTML de um enunciado em texto simples (para relatórios).
export function plain(html) {
  return String(html)
    .replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, (_, a, b) => {
      const p = (x) => (/^[\w!]+$/.test(x) ? x : `(${x})`);
      return `${p(a)}/${p(b)}`;
    })
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function dataLocal(d = new Date()) {
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export const hoje = () => dataLocal();

export function ontem() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dataLocal(d);
}

export function toB64Url(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function fromB64Url(str) {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export const pct = (ok, total) => (total ? Math.round((100 * ok) / total) : 0);

// Combinação C(n, p) e arranjo A(n, p)
export const arr = (n, p) => prod(n, n - p);
export const comb = (n, p) => (p < 0 || p > n ? 0 : prod(n, n - p) / fact(p));

// Notação C(n, p) em HTML
export const C = (n, p) => `C(${n}, ${p})`;
