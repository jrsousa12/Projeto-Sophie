// Treino inteligente: escolhe TAMANHO (15) questões para a aluna.
// Prioridade: caderno de erros (até 4), habilidades com mais erros,
// habilidades nunca vistas e as que ela não vê há mais tempo.
// Função pura (recebe o estado), para poder ser testada fora do navegador.
import { shuffle } from './util.js';

const DIA = 864e5;
export const TAMANHO = 15;

// Níveis liberados numa trilha: o próximo abre com 5+ acertos no anterior
// ou quando ela já treinou nele.
export function niveisLiberados(S, tid, niveis) {
  const ok = [niveis[0]];
  for (let k = 1; k < niveis.length; k++) {
    const antes = S.best[tid]?.[niveis[k - 1]] || 0;
    if (antes >= 5 || S.tl[tid]?.[niveis[k]]) ok.push(niveis[k]);
    else break;
  }
  return ok;
}

// Trilhas em que ela já começou; se nenhuma, a primeira ativa.
export function trilhasDoTreino(S, trilhas) {
  const ativas = trilhas.filter((t) => t.ativa);
  const comecadas = ativas.filter((t) => Object.keys(S.lessons[t.id] || {}).length || S.tl[t.id]);
  return comecadas.length ? comecadas : ativas.slice(0, 1);
}

export function prioridade(S, skill, agora = Date.now(), sorte = Math.random()) {
  const [c, t] = S.skills[skill] || [0, 0];
  const erro = t ? 1 - c / t : 0.6;               // nunca vista conta como 60% de erro
  const visto = S.vistos?.[skill];
  const dias = visto ? Math.min((agora - visto) / DIA, 14) : 14;
  return 0.8 * erro + 0.4 * (dias / 14) + 0.3 * sorte;
}

export function escolherTreino(S, trilhas, niveis, n = TAMANHO, sorte = Math.random, memoria = null) {
  const doCaderno = [...S.errors]
    .sort((a, b) => a.hits - b.hits || a.at - b.at)
    .slice(0, Math.min(4, Math.floor(n / 2)))
    .map((e) => ({ ...e.q, review: true }));

  const pool = [];
  for (const t of trilhasDoTreino(S, trilhas)) {
    for (const nv of niveisLiberados(S, t.id, niveis)) pool.push(...t.sessao(nv, n, memoria));
  }
  const vistos = new Set(doCaderno.map((q) => q.prompt));
  const porSkill = {};
  doCaderno.forEach((q) => (porSkill[q.skill] = (porSkill[q.skill] || 0) + 1));
  const ordenado = pool
    .map((q) => ({ q, p: prioridade(S, q.skill, Date.now(), sorte()) }))
    .sort((a, b) => b.p - a.p);

  const novas = [];
  for (const { q } of ordenado) {
    if (doCaderno.length + novas.length >= n) break;
    if (vistos.has(q.prompt) || (porSkill[q.skill] || 0) >= 2) continue;
    vistos.add(q.prompt);
    porSkill[q.skill] = (porSkill[q.skill] || 0) + 1;
    novas.push(q);
  }
  // Se faltou (poucas habilidades), completa sem o limite por habilidade.
  for (const { q } of ordenado) {
    if (doCaderno.length + novas.length >= n) break;
    if (!vistos.has(q.prompt)) { vistos.add(q.prompt); novas.push(q); }
  }
  return shuffle([...doCaderno, ...novas]);
}
