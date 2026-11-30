// Continuar de onde parou: guarda a rodada de exercícios em andamento.
// Fica fora do progresso (não vai na cópia de segurança nem no relatório).
const KEY = 'conta-comigo-sessao';

// r = { id, rota, titulo, qs, i, acertos, xpTotal, em }
export function salvarRodada(r) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...r, em: Date.now() })); } catch { /* ignora */ }
}

export function lerRodada() {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (r && Array.isArray(r.qs) && r.i < r.qs.length) return r;
  } catch { /* ignora */ }
  return null;
}

export function limparRodada() {
  try { localStorage.removeItem(KEY); } catch { /* ignora */ }
}
