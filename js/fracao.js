// Respostas em fração (tipo 'frac'): aceita frações equivalentes, decimal e porcentagem.
// A resposta da questão é sempre uma fração simplificada em texto, ex.: '1/2' ou '1/50.063.860'.
// Decimal e porcentagem são aceitos arredondados: no mínimo 2 casas no decimal e 1 na porcentagem
// (1/3 aceita 0,33 e 33,3%). Decisão do dono em 30/11/2026.
import { fmt } from './util.js';

export const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));

// Fração simplificada em texto: fracTexto(2, 4) → '1/2'; fracTexto(3, 3) → '1'.
export function fracTexto(num, den) {
  const g = mdc(num, den) || 1;
  return den / g === 1 ? fmt(num / g) : `${fmt(num / g)}/${fmt(den / g)}`;
}

const inteiro = (s) => (/^\d{1,3}(\.\d{3})*$|^\d+$/.test(s) ? Number(s.replace(/\./g, '')) : NaN);

// Lê a resposta da questão ('1/2') como { n, d }.
export function lerFracao(txt) {
  const [n, d] = String(txt).split('/').map((x) => inteiro(x.trim()));
  return { n, d: d ?? 1 };
}

// Lê o que a aluna digitou: { tipo: 'fracao', n, d } | { tipo: 'decimal' | 'pct', v, casas } | null.
export function lerDigitado(txt) {
  const s = String(txt).replace(/\s/g, '');
  if (!s) return null;
  if (s.includes('/')) {
    const partes = s.split('/');
    if (partes.length !== 2) return null;
    const [n, d] = partes.map(inteiro);
    return Number.isFinite(n) && Number.isFinite(d) && d > 0 ? { tipo: 'fracao', n, d } : null;
  }
  const pct = s.endsWith('%');
  let num = pct ? s.slice(0, -1) : s;
  if (num.includes(',')) num = num.replace(/\./g, '').replace(',', '.'); // 0,25 e 1.000,5
  else if (!/^0\.\d+$/.test(num)) num = num.replace(/\./g, ''); // ponto de milhar; '0.25' fica decimal
  if (!/^\d+(\.\d+)?$/.test(num)) return null;
  const casas = (num.split('.')[1] || '').length;
  return { tipo: pct ? 'pct' : 'decimal', v: Number(num), casas };
}

/**
 * Confere a resposta digitada contra a fração certa ('1/2').
 * Devolve { ok, dica }: a dica avisa quando a fração certa ainda dava para simplificar.
 */
export function corrigirFracao(certa, digitado) {
  const { n, d } = lerFracao(certa);
  const r = lerDigitado(digitado);
  if (!r) return { ok: false };
  if (r.tipo === 'fracao') {
    const ok = r.n * d === n * r.d;
    const simplificavel = ok && mdc(r.n, r.d) > 1;
    return { ok, dica: simplificavel ? `Dá para simplificar: ${fmt(r.n)}/${fmt(r.d)} = ${certa}.` : '' };
  }
  const exato = r.tipo === 'pct' ? (100 * n) / d : n / d;
  const casas = Math.max(r.casas, r.tipo === 'pct' ? 1 : 2);
  const tol = 0.5 * 10 ** -casas + 1e-9;
  const ok = Math.abs(r.v - exato) <= tol && (r.v > 0) === (exato > 0);
  return { ok, dica: '' };
}

// Texto da resposta certa, com decimal e porcentagem quando o valor é exato: '1/2 (ou 0,5 ou 50%)'.
export function textoFracao(certa) {
  const { n, d } = lerFracao(certa);
  const v = n / d;
  let r = d;
  while (r % 2 === 0) r /= 2;
  while (r % 5 === 0) r /= 5;
  if (r !== 1 || d === 1 || d > 1000) return certa; // dízima ou muitas casas: só a fração
  const br = (x) => String(+x.toFixed(4)).replace('.', ',');
  return `${certa} (ou ${br(v)} ou ${br(100 * v)}%)`;
}
