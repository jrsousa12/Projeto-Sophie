// Ajustes do aparelho: tamanho da letra, tema, sons e vibração.
// Ficam fora do progresso (não vão na cópia de segurança nem no relatório).
const KEY = 'conta-comigo-ajustes';

export const OPCOES = {
  letra: [['normal', 'Normal'], ['grande', 'Grande'], ['maior', 'Maior']],
  tema: [['auto', 'Automático'], ['claro', 'Claro'], ['escuro', 'Escuro']],
};

const PADRAO = { letra: 'normal', tema: 'auto', sons: true, vibrar: true };

export const A = (() => {
  try { return { ...PADRAO, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return { ...PADRAO }; }
})();

// Põe os ajustes na página: <html data-letra="grande" data-tema="escuro">.
export function aplicarAjustes() {
  const h = document.documentElement;
  h.dataset.letra = A.letra;
  if (A.tema === 'auto') delete h.dataset.tema;
  else h.dataset.tema = A.tema;
}

export function mudarAjuste(chave, valor) {
  A[chave] = valor;
  try { localStorage.setItem(KEY, JSON.stringify(A)); } catch { /* ignora */ }
  aplicarAjustes();
}
