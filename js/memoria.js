// Memória das questões que a aluna já viu, para o sorteio preferir as inéditas.
// Fica fora do progresso (chave conta-comigo-vistas): não vai no relatório nem na cópia.
// Guarda só uma impressão digital curta de cada enunciado → quando foi vista.
const KEY = 'conta-comigo-vistas';
export const LIMITE = 2000; // acima disso, saem as vistas há mais tempo

// Impressão digital (FNV-1a de 32 bits, em base 36): 6 ou 7 letras por enunciado.
export function impressao(txt) {
  let h = 0x811c9dc5;
  for (let i = 0; i < txt.length; i++) {
    h ^= txt.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

// Memória pura (sem localStorage), usada pelo sorteio e pelos testes.
export function criarMemoria(dados = {}) {
  return {
    dados,
    quando: (prompt) => dados[impressao(prompt)],
    marcar(prompt, agora = Date.now()) {
      dados[impressao(prompt)] = agora;
      const chaves = Object.keys(dados);
      if (chaves.length > LIMITE) {
        chaves.sort((a, b) => dados[a] - dados[b]);
        for (const k of chaves.slice(0, chaves.length - LIMITE)) delete dados[k];
      }
    },
  };
}

// Entre as versões geradas, fica com uma inédita; se todas já foram vistas,
// com a vista há mais tempo. `evitar` = enunciados que já estão na rodada.
export function escolherVersao(gerar, memoria, evitar, tentativas = 10) {
  if (!memoria) return gerar();
  let melhor = null;
  let quandoMelhor = Infinity;
  for (let k = 0; k < tentativas; k++) {
    const q = gerar();
    if (evitar.has(q.prompt)) { melhor = melhor || q; continue; }
    const t = memoria.quando(q.prompt);
    if (t == null) return q;
    if (t < quandoMelhor || evitar.has(melhor?.prompt)) { melhor = q; quandoMelhor = t; }
  }
  return melhor;
}

/* ------------------------- no aparelho da aluna ------------------------ */
export function lerMemoria() {
  let dados = {};
  try { dados = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { /* ignora */ }
  return criarMemoria(dados);
}

export function marcarVistas(prompts, agora = Date.now()) {
  const m = lerMemoria();
  for (const p of prompts) m.marcar(p, agora);
  try { localStorage.setItem(KEY, JSON.stringify(m.dados)); } catch { /* ignora */ }
}
