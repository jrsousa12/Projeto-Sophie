// Regras do motor de teoria: conferem uma questão de múltipla escolha e devolvem avisos.
// Nunca alteram questões. O app EMBARALHA as alternativas, então não se confere a letra do gabarito.
//
// Item conferido: { id, prompt (texto simples), certa, erradas: [..], explicacao }

export const TIPOS = {
  certa_longa: 'Certa bem mais longa que as erradas',
  absolutas: 'Palavras absolutas só nas erradas',
  eco: 'Só a certa repete palavras do enunciado',
  repetidas: 'Alternativas repetidas',
  todas_nenhuma: '"Todas/nenhuma das anteriores" com alternativas embaralhadas',
  negativa: 'Pergunta negativa sem destaque em MAIÚSCULAS',
  sem_explicacao: 'Sem resolução comentada',
  sugestao: 'Sugestão da ficha (ideia errada comum)',
};

// Limites de palavra que entendem acentos (\b do JavaScript não entende "é", "ã"…).
const ABSOLUTAS = /(?<!\p{L})(sempre|nunca|apenas|somente|jamais|nenhum|nenhuma|todos|todas)(?!\p{L})/iu;
const TODAS_NENHUMA = /(todas as (anteriores|alternativas)|nenhuma das (anteriores|alternativas)|todas estão corretas)/i;
const NEGATIVA = /(?<!\p{L})(não é|não está|incorreta|incorreto|exceto|falsa|falso)(?!\p{L})/iu;
const NUMERO = /^[\d.,\s−-]+$/;
// Ajudantes que as fichas podem usar no campo "erro": fatorial, combinação e arranjo.
const f = (n) => (n <= 1 ? 1 : n * f(n - 1));
const A = (n, p) => (p <= 0 ? 1 : n * A(n - 1, p - 1));
const C = (n, p) => A(n, Math.min(p, n - p)) / f(Math.min(p, n - p));
const sem = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const palavras = (s) => new Set(sem(s).match(/[a-z]{5,}/g) || []);
const cru = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
const contem = (texto, termo) => sem(texto).includes(sem(termo));

export function conferir(item, ficha = { teoria: [] }) {
  const avisos = [];
  const add = (tipo, detalhe) => avisos.push({ tipo, detalhe });
  const { prompt, certa, erradas } = item;

  // 1) certa muito mais longa
  const media = erradas.reduce((a, e) => a + String(e).length, 0) / erradas.length;
  if (String(certa).length > 1.6 * media && String(certa).length - media > 15)
    add('certa_longa', `certa com ${String(certa).length} letras; média das erradas ${Math.round(media)}`);

  // 2) palavras absolutas em 2+ erradas e não na certa
  const comAbs = erradas.filter((e) => ABSOLUTAS.test(e)).length;
  if (comAbs >= 2 && !ABSOLUTAS.test(certa)) add('absolutas', `${comAbs} erradas com "sempre/nunca/apenas…"`);

  // 3) eco: só a certa repete palavras do enunciado
  const doEnunciado = palavras(prompt);
  const ecos = (alt) => [...palavras(alt)].filter((p) => doEnunciado.has(p)).length;
  if (ecos(certa) >= 2 && erradas.every((e) => ecos(e) === 0)) add('eco', 'a certa repete palavras do enunciado e as erradas não');

  // 4) repetidas (texto cru: normalizar demais apagaria diferenças como 10⁶ e 10³)
  const todas = [certa, ...erradas].map(cru);
  if (new Set(todas).size < todas.length) add('repetidas', todas.join(' | '));

  // 5) todas/nenhuma das anteriores (o app embaralha)
  if ([certa, ...erradas].some((a) => TODAS_NENHUMA.test(a))) add('todas_nenhuma', 'trocar por uma alternativa concreta');

  // 6) pergunta negativa sem destaque
  const neg = prompt.match(NEGATIVA);
  if (neg && neg[0] !== neg[0].toUpperCase()) add('negativa', `destacar "${neg[0].toUpperCase()}"`);

  // 7) sem resolução comentada
  if (!item.explicacao || item.explicacao.trim().length < 20) add('sem_explicacao', 'escrever a resolução');

  // 8a) erros de conta da ficha: refaz a conta com o erro típico; se o resultado
  //     não estiver entre as alternativas, sugere usá-lo como alternativa errada.
  let n = 0;
  for (const c of ficha.calculo || []) {
    const m = prompt.match(new RegExp(c.enunciado));
    if (!m || n >= 2) continue;
    const valor = Function('n', 'f', 'C', 'A', `return ${c.erro}`)(m.slice(1).map(Number), f, C, A);
    const texto = Number(valor).toLocaleString('pt-BR');
    if (Number.isFinite(valor) && cru(texto) !== cru(certa) && !erradas.some((e) => cru(e) === cru(texto))) {
      add('sugestao', `alternativa ${texto} — ${c.frase}`);
      n++;
    }
  }

  // 8b) ideias erradas da ficha: 2+ termos no enunciado e a ideia ainda não está nas alternativas.
  //     Só em questões com 4 alternativas em texto (com números, valem os erros de conta do 8a).
  const textuais = erradas.length >= 3 && ![certa, ...erradas].every((x) => NUMERO.test(x));
  for (const t of textuais ? ficha.teoria || [] : []) {
    if (n >= 2) break;
    const bate = t.palavras.filter((p) => contem(prompt, p)).length;
    if (bate >= 2 && ![certa, ...erradas].some((a) => contem(a, t.ideia))) {
      add('sugestao', `${t.ideia} — ${t.por_que}`);
      n++;
    }
  }
  return avisos;
}

// Confere o formato de uma ficha. Devolve a lista de problemas (vazia = ok).
export function checarFicha(f, nome = 'ficha') {
  const erros = [];
  if (typeof f._leia !== 'string') erros.push(`${nome}: falta "_leia"`);
  if (!Array.isArray(f.teoria) || !f.teoria.length) erros.push(`${nome}: "teoria" precisa ser uma lista com itens`);
  (f.teoria || []).forEach((t, i) => {
    if (!Array.isArray(t.palavras) || t.palavras.length < 2) erros.push(`${nome}: teoria[${i}] precisa de 2+ palavras`);
    if (!t.ideia || !t.por_que) erros.push(`${nome}: teoria[${i}] sem "ideia" ou "por_que"`);
  });
  (f.calculo || []).forEach((c, i) => {
    if (!c.enunciado || !c.erro || !c.frase) erros.push(`${nome}: calculo[${i}] precisa de "enunciado", "erro" e "frase"`);
  });
  return erros;
}
