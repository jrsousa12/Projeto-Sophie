// Tarefas do professor: lista de exercícios ou meta, enviadas por link (#t=...) pelo WhatsApp.
// Lógica pura (sem tela), usada pelo app da aluna e pelo app do professor; testada no Node.
// Tarefa: { v: 1, i: id, k: 'l' (lista) | 'm' (meta), tr: [trilhas], nv: [níveis], sk: [habilidades],
//           n: questões da lista, a: acertos da meta (de 10), p: prazo 'AAAA-MM-DD' ou '', r: recado }
// Na aluna, cada tarefa ganha: rec (data em que chegou), ok (data em que cumpriu), c/q (acertos/questões).
import { toB64Url, fromB64Url, shuffle, hoje } from './util.js';
import { NIVEIS } from './content/index.js';

export const XP_TAREFA = 30;
export const QTD = { min: 5, max: 20 };
export const META = { min: 5, max: 10 };
const ORDEM = Object.keys(NIVEIS);
const limitar = (x, a, b, padrao) => Math.max(a, Math.min(b, Math.round(Number(x)) || padrao));

// Habilidades de cada trilha e nível (um exemplo de cada gerador).
export function habilidades(TRILHAS) {
  const out = {};
  for (const t of TRILHAS.filter((x) => x.ativa)) {
    out[t.id] = {};
    for (const nv of ORDEM) out[t.id][nv] = [...new Set((t.geradores[nv] || []).map((g) => g().skill))];
  }
  return out;
}

// Confere e limpa uma tarefa (vinda do formulário ou de um link). Devolve null se não der para usar.
export function validar(t, TRILHAS) {
  if (!t || t.v !== 1 || !t.i || !['l', 'm'].includes(t.k)) return null;
  const ativas = TRILHAS.filter((x) => x.ativa).map((x) => x.id);
  const tr = [...new Set(t.tr || [])].filter((x) => ativas.includes(x));
  const nv = ORDEM.filter((x) => (t.nv || []).includes(x));
  if (!tr.length || !nv.length) return null;
  const p = /^\d{4}-\d{2}-\d{2}$/.test(t.p || '') ? t.p : '';
  const r = String(t.r || '').slice(0, 200);
  if (t.k === 'm') return { v: 1, i: String(t.i), k: 'm', tr: tr.slice(0, 1), nv: nv.slice(0, 1), a: limitar(t.a, META.min, META.max, 7), p, r };
  const hab = habilidades(TRILHAS);
  const possiveis = new Set(tr.flatMap((x) => nv.flatMap((n) => hab[x][n])));
  const sk = [...new Set(t.sk || [])].filter((s) => possiveis.has(s));
  return { v: 1, i: String(t.i), k: 'l', tr, nv, sk, n: limitar(t.n, QTD.min, QTD.max, 10), p, r };
}

export const novoId = (agora = Date.now()) => agora.toString(36);
export const linkTarefa = (t, base) => `${base.split('#')[0]}#t=${toB64Url(t)}`;

export function lerLink(texto, TRILHAS) {
  const m = String(texto).match(/#t=([A-Za-z0-9_-]+)/);
  try { return m ? validar(fromB64Url(m[1]), TRILHAS) : null; } catch { return null; }
}

const lista = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}` : xs[0]);
const dataBr = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;

// Texto curto da tarefa, igual no app da aluna e no do professor.
export function descrever(t, TRILHAS, SKILLS = {}) {
  const nomeT = lista(t.tr.map((x) => TRILHAS.find((y) => y.id === x)?.titulo || x));
  const nomeN = lista(t.nv.map((x) => NIVEIS[x]?.nome || x));
  if (t.k === 'm') return `Meta: acertar ${t.a} de 10 no ${nomeN} de ${nomeT}`;
  const sk = t.sk?.length ? ` (${lista(t.sk.map((s) => SKILLS[s] || s))})` : '';
  return `Lista: ${t.n} questões de ${nomeT}, nível ${nomeN}${sk}`;
}

export const textoPrazo = (t) => (t.p ? `até ${dataBr(t.p)}` : 'sem prazo');

// 'feita', 'atrasada' (prazo passou) ou 'pendente'.
export function situacao(t, dia = hoje()) {
  if (t.ok) return 'feita';
  return t.p && t.p < dia ? 'atrasada' : 'pendente';
}

// Guarda a tarefa na aluna (S.tarefas). Devolve false se ela já tinha recebido.
export function receber(S, t, dia = hoje()) {
  S.tarefas = S.tarefas || [];
  if (S.tarefas.some((x) => x.i === t.i)) return false;
  S.tarefas.push({ ...t, rec: dia, ok: '' });
  return true;
}

export const pendentes = (S) => (S.tarefas || []).filter((t) => !t.ok);
export const buscar = (S, id) => (S.tarefas || []).find((t) => t.i === id);

// Fim de uma lista: marca como feita (na 1ª vez). Devolve a tarefa se acabou de ser cumprida.
export function concluirLista(S, id, acertos, total, dia = hoje()) {
  const t = buscar(S, id);
  if (!t || t.k !== 'l' || t.ok) return null;
  Object.assign(t, { ok: dia, c: acertos, q: total });
  return t;
}

// Fim de uma rodada de prática: cumpre as metas daquela trilha e nível. Devolve as cumpridas agora.
export function rodadaPratica(S, tid, nivel, acertos, dia = hoje()) {
  const feitas = pendentes(S).filter((t) => t.k === 'm' && t.tr[0] === tid && t.nv[0] === nivel && acertos >= t.a);
  for (const t of feitas) Object.assign(t, { ok: dia, c: acertos, q: 10 });
  return feitas;
}

// Questões da lista, sorteadas pelos geradores (números novos), da mais fácil para a mais difícil.
export function sortearLista(t, TRILHAS, memoria = null) {
  const vistos = new Set();
  const out = [];
  for (let volta = 0; volta < 6 && out.length < t.n; volta++) {
    const pool = [];
    for (const x of t.tr) for (const nv of t.nv) pool.push(...TRILHAS.find((y) => y.id === x).sessao(nv, 20, memoria));
    for (const q of shuffle(pool)) {
      if (out.length >= t.n || vistos.has(q.prompt) || (t.sk.length && !t.sk.includes(q.skill))) continue;
      vistos.add(q.prompt);
      out.push(q);
    }
  }
  return out.sort((a, b) => ORDEM.indexOf(a.level) - ORDEM.indexOf(b.level));
}

// Para o relatório: as 10 últimas tarefas, sem o recado.
export const paraRelatorio = (S) => (S.tarefas || []).slice(-10).map(({ r, ...t }) => t);
