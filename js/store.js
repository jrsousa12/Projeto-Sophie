// Estado do aluno, salvo no próprio aparelho (localStorage).
import { hoje, ontem, plain, fmt } from './util.js';
export { plain };
import { NIVEIS, TRILHAS } from './content/index.js';
import { paraRelatorio } from './tarefas.js';

const KEY = 'conta-comigo-v1';

const base = () => ({
  name: '',
  xp: 0,
  streak: { n: 0, last: null },
  days: {},            // { 'AAAA-MM-DD': { a: respondidas, c: certas, m: minutos } }
  lessons: {},         // { fatorial: { f1: true } }
  best: {},            // { fatorial: { basico: 8 } }
  skills: {},          // { 'f-calculo': [certas, total] }
  levels: {},          // { basico: [certas, total] }
  tl: {},              // por trilha: { fatorial: { basico: [certas, total] } }
  errors: [],          // [{ q, dada, at, hits }]
  vistos: {},          // { 'f-calculo': data em ms da última vez } (treino inteligente)
  hadErrors: false,
  games: { relampago: { best: 0, plays: 0 }, memoria: { best: null, plays: 0 }, ordem: { best: 0, plays: 0 },
    espaco: { best: 0, plays: 0 }, sorte: { plays: 0, lanc: 0 } },
  chefao: [],          // Modo Chefão: [{ t: data em ms, a: acertos, n: total, s: segundos, tr: { fatorial: [certas, total] } }]
  tarefas: [],         // tarefas do professor (js/tarefas.js)
  medals: {},
  run: 0,
  bestRun: 0,
  created: hoje(),
});

// Junta um estado salvo (talvez antigo) com os campos novos de base().
export function mesclar(salvo) {
  const b = base();
  return { ...b, ...salvo, games: { ...b.games, ...(salvo.games || {}) } };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return mesclar(JSON.parse(raw));
  } catch { /* sem armazenamento disponível */ }
  return base();
}

export const S = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ignora */ }
}

export function reset() {
  const nome = S.name;
  Object.keys(S).forEach((k) => delete S[k]);
  Object.assign(S, base(), { name: nome });
  save();
}

// Troca todo o progresso por outro (cópia de segurança).
export function substituir(novo) {
  Object.keys(S).forEach((k) => delete S[k]);
  Object.assign(S, mesclar(novo));
  save();
}

export const nivelJogador = () => Math.floor(S.xp / 200) + 1;
export const xpNoNivel = () => S.xp % 200;

function dia() {
  const d = hoje();
  if (!S.days[d]) S.days[d] = { a: 0, c: 0, m: 0 };
  if (S.streak.last !== d) {
    S.streak.n = S.streak.last === ontem() ? S.streak.n + 1 : 1;
    S.streak.last = d;
  }
  return S.days[d];
}

export function marcarAtividade() { dia(); save(); }

export function addMinuto() { dia().m++; save(); }

export function streakAtual() {
  return S.streak.last === hoje() || S.streak.last === ontem() ? S.streak.n : 0;
}

export function ganharXP(x) { S.xp += x; save(); return x; }

const inc = (obj, k, ok) => {
  const v = obj[k] || [0, 0];
  obj[k] = [v[0] + (ok ? 1 : 0), v[1] + 1];
};

const chaveQ = (q) => q.skill + '|' + q.prompt;

// Registra uma resposta e devolve o XP ganho.
export function registrarResposta(q, ok, dada) {
  const d = dia();
  d.a++;
  if (ok) d.c++;
  inc(S.skills, q.skill, ok);
  S.vistos[q.skill] = Date.now();
  if (q.level && NIVEIS[q.level]) {
    inc(S.levels, q.level, ok);
    if (q.trilha) inc((S.tl[q.trilha] = S.tl[q.trilha] || {}), q.level, ok);
  }
  S.run = ok ? S.run + 1 : 0;
  S.bestRun = Math.max(S.bestRun, S.run);

  const k = chaveQ(q);
  const idx = S.errors.findIndex((e) => chaveQ(e.q) === k);
  if (!ok) {
    const { review, ...limpa } = q;
    const reg = { q: limpa, dada: String(dada ?? ''), at: Date.now(), hits: 0 };
    if (idx >= 0) S.errors.splice(idx, 1);
    S.errors.unshift(reg);
    S.errors = S.errors.slice(0, 60);
    S.hadErrors = true;
  } else if (idx >= 0) {
    S.errors[idx].hits++;
    if (S.errors[idx].hits >= 2) S.errors.splice(idx, 1);
  }

  let xp = 0;
  if (ok) xp = Math.round((NIVEIS[q.level]?.xp ?? 10) * (q.review ? 0.5 : 1));
  S.xp += xp;
  save();
  return xp;
}

export function concluirLicao(tid, lid) {
  S.lessons[tid] = S.lessons[tid] || {};
  const nova = !S.lessons[tid][lid];
  S.lessons[tid][lid] = true;
  dia();
  if (nova) S.xp += 20;
  save();
  return nova ? 20 : 0;
}

export function registrarMelhor(tid, nivel, acertos) {
  S.best[tid] = S.best[tid] || {};
  S.best[tid][nivel] = Math.max(S.best[tid][nivel] || 0, acertos);
  save();
}

// Guarda uma tentativa do Modo Chefão (as 20 últimas).
export function registrarChefao(reg) {
  S.chefao = [...S.chefao, reg].slice(-20);
  save();
}

export function progressoTrilha(t) {
  if (!t.ativa) return 0;
  const lidas = t.licoes.filter((l) => S.lessons[t.id]?.[l.id]).length;
  const niveis = Object.keys(NIVEIS).filter((n) => (S.best[t.id]?.[n] || 0) >= 7).length;
  return Math.round(50 * (lidas / t.licoes.length) + 50 * (niveis / 3));
}

/* ---------------------------- MEDALHAS ---------------------------- */

export const MEDALHAS = [
  { id: 'primeira-licao', icon: '📖', nome: 'Primeira lição', desc: 'Concluiu uma lição' },
  { id: 'fatorial-leitora', icon: '📚', nome: 'Leitora dedicada', desc: 'Concluiu todas as lições de Fatorial' },
  { id: 'fatorial-basico', icon: '🥉', nome: 'Básico no bolso', desc: '7+ acertos no Básico de Fatorial' },
  { id: 'fatorial-intermediario', icon: '🥈', nome: 'Subindo de nível', desc: '7+ acertos no Intermediário de Fatorial' },
  { id: 'fatorial-dificil', icon: '🥇', nome: 'Fatorial dominado', desc: '7+ acertos no Difícil de Fatorial' },
  { id: 'combinacoes-leitora', icon: '📗', nome: 'Leitora de combinações', desc: 'Concluiu todas as lições de Combinações' },
  { id: 'combinacoes-basico', icon: '🧩', nome: 'Primeiros grupos', desc: '7+ acertos no Básico de Combinações' },
  { id: 'combinacoes-intermediario', icon: '🎯', nome: 'Comissão aprovada', desc: '7+ acertos no Intermediário de Combinações' },
  { id: 'combinacoes-dificil', icon: '👑', nome: 'Mestra das combinações', desc: '7+ acertos no Difícil de Combinações' },
  { id: 'probabilidade-leitora', icon: '📘', nome: 'Leitora das chances', desc: 'Concluiu todas as lições de Probabilidade' },
  { id: 'probabilidade-basico', icon: '🪙', nome: 'Cara ou coroa', desc: '7+ acertos no Básico de Probabilidade' },
  { id: 'probabilidade-intermediario', icon: '🎲', nome: 'Rainha dos dados', desc: '7+ acertos no Intermediário de Probabilidade' },
  { id: 'probabilidade-dificil', icon: '🍀', nome: 'Mestra da sorte', desc: '7+ acertos no Difícil de Probabilidade' },
  { id: 'sequencia10', icon: '🔥', nome: 'Em chamas', desc: '10 acertos seguidos' },
  { id: 'relampago15', icon: '⚡', nome: 'Raio', desc: '15+ pontos no Fatorial Relâmpago' },
  { id: 'memoria', icon: '🧠', nome: 'Memória de elefante', desc: 'Jogo da Memória em até 12 jogadas' },
  { id: 'ordem13', icon: '🔀', nome: 'Olho clínico', desc: '13+ acertos no Importa a ordem?' },
  { id: 'espaco5', icon: '🧺', nome: 'Nada escapa', desc: '5 rodadas sem erro no Monte o Espaço Amostral' },
  { id: 'sorte1000', icon: '📊', nome: 'Grandes números', desc: 'Lançou 1.000 vezes no Simulador de Sorte' },
  { id: 'chefao', icon: '🐉', nome: 'Chefão derrotado', desc: '12+ acertos (de 15) no Modo Chefão' },
  { id: 'tarefa1', icon: '📋', nome: 'Combinado é combinado', desc: 'Cumpriu uma tarefa do professor' },
  { id: 'tarefa5', icon: '🏅', nome: 'Aluna exemplar', desc: 'Cumpriu 5 tarefas do professor' },
  { id: 'faxina', icon: '🧹', nome: 'Faxina', desc: 'Zerou o caderno de erros' },
  { id: 'streak3', icon: '📅', nome: 'Constância', desc: 'Estudou 3 dias seguidos' },
];

const REGRAS = {
  'primeira-licao': () => Object.values(S.lessons).some((t) => Object.keys(t).length > 0),
  sequencia10: () => S.bestRun >= 10,
  relampago15: () => S.games.relampago.best >= 15,
  memoria: () => S.games.memoria.best != null && S.games.memoria.best <= 12,
  ordem13: () => S.games.ordem.best >= 13,
  espaco5: () => S.games.espaco.best >= 5,
  sorte1000: () => S.games.sorte.lanc >= 1000,
  chefao: () => S.chefao.some((c) => c.a >= Math.ceil(0.75 * c.n)),
  faxina: () => S.hadErrors && S.errors.length === 0,
  streak3: () => S.streak.n >= 3,
  tarefa1: () => S.tarefas.some((t) => t.ok),
  tarefa5: () => S.tarefas.filter((t) => t.ok).length >= 5,
};
// Medalhas por trilha: leitora (todas as lições) e 7+ em cada nível.
for (const t of TRILHAS.filter((x) => x.ativa)) {
  REGRAS[`${t.id}-leitora`] = () => t.licoes.every((l) => S.lessons[t.id]?.[l.id]);
  for (const n of Object.keys(NIVEIS)) REGRAS[`${t.id}-${n}`] = () => (S.best[t.id]?.[n] || 0) >= 7;
}

// Concede medalhas novas e as devolve.
export function verificarMedalhas() {
  const novas = [];
  for (const m of MEDALHAS) {
    if (!S.medals[m.id] && REGRAS[m.id]?.()) {
      S.medals[m.id] = hoje();
      novas.push(m);
    }
  }
  if (novas.length) save();
  return novas;
}

/* --------------------------- RELATÓRIO ---------------------------- */

export function montarRelatorio() {
  // últimos 30 dias com atividade
  const dias = {};
  Object.keys(S.days).sort().slice(-30).forEach((k) => {
    const v = S.days[k];
    dias[k] = [v.a, v.c, v.m];
  });

  const ls = {};
  for (const [t, l] of Object.entries(S.lessons)) ls[t] = Object.keys(l);

  return {
    v: 1,
    n: S.name,
    t: Date.now(),
    xp: S.xp,
    st: streakAtual(),
    br: S.bestRun,
    ls,
    b: S.best,
    sk: S.skills,
    lv: S.levels,
    tl: S.tl,
    d: dias,
    g: {
      r: S.games.relampago.best, rp: S.games.relampago.plays,
      m: S.games.memoria.best, mp: S.games.memoria.plays,
      o: S.games.ordem.best, op: S.games.ordem.plays,
      e: S.games.espaco.best, ep: S.games.espaco.plays,
      sl: S.games.sorte.lanc, sp: S.games.sorte.plays,
    },
    ch: S.chefao.slice(-10),
    tf: paraRelatorio(S),
    md: Object.keys(S.medals),
    ne: S.errors.length,
    e: S.errors.slice(0, 8).map((e) => ({
      s: e.q.skill,
      l: e.q.level,
      tr: e.q.trilha,
      p: plain(e.q.prompt).slice(0, 240),
      a: e.q.answerText ?? (typeof e.q.answer === 'number' ? fmt(e.q.answer) : e.q.answer),
      g: e.dada.slice(0, 30),
      t: e.at,
    })),
  };
}
