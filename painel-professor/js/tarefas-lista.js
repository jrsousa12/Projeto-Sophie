// App do professor: tarefas enviadas (guardadas neste aparelho) e a situação de cada uma pelo último relatório.
import { esc } from '../../app-conta-comigo/js/util.js';
import { TRILHAS, SKILLS } from '../../app-conta-comigo/js/content/index.js';
import { descrever, textoPrazo, situacao } from '../../app-conta-comigo/js/tarefas.js';

const KEY = 'conta-comigo-professor-tarefas';
const carregar = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const salvar = (x) => { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch { /* ignora */ } };

// enviadas = { [aluno]: [tarefa + { env: 'AAAA-MM-DD' }] }
export const enviadas = (aluno) => carregar()[aluno] || [];

export function guardarEnviada(aluno, t, dia) {
  const x = carregar();
  x[aluno] = [...(x[aluno] || []).filter((y) => y.i !== t.i), { ...t, env: dia }];
  salvar(x);
}

export function removerEnviada(aluno, id) {
  const x = carregar();
  x[aluno] = (x[aluno] || []).filter((y) => y.i !== id);
  salvar(x);
}

const dataBr = (d) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}` : '');

// Junta as enviadas daqui com as que vieram no relatório (que dizem se a aluna cumpriu).
export function juntar(aluno, relatorio) {
  const doRel = new Map((relatorio?.tf || []).map((t) => [t.i, t]));
  const daqui = enviadas(aluno).map((t) => ({ ...t, ...(doRel.get(t.i) || {}), chegou: doRel.has(t.i) }));
  const ids = new Set(daqui.map((t) => t.i));
  const deFora = [...doRel.values()].filter((t) => !ids.has(t.i)).map((t) => ({ ...t, chegou: true }));
  return [...daqui, ...deFora].sort((a, b) => (a.i < b.i ? 1 : -1));
}

export function selo(t) {
  if (!t.chegou) return '<span class="selo env">📨 Enviada</span>';
  const s = situacao(t);
  if (s === 'feita') return `<span class="selo ok">✅ Feita em ${dataBr(t.ok)} · ${t.c}/${t.q}</span>`;
  return s === 'atrasada' ? '<span class="selo atraso">⚠️ Prazo passou</span>' : '<span class="selo pend">⏳ Pendente</span>';
}

export const linhaTarefa = (t, comRemover) => `
  <li class="tarefa-p">
    <div><b>${esc(descrever(t, TRILHAS, SKILLS))}</b>
      <small class="muted">${t.env ? `enviada em ${dataBr(t.env)} · ` : ''}${textoPrazo(t)}${t.r ? ` · “${esc(t.r)}”` : ''}</small></div>
    <div class="tarefa-acoes">${selo(t)}${comRemover && t.env ? `<button class="btn mini" data-remover="${esc(t.i)}" title="Tirar da lista">✕</button>` : ''}</div>
  </li>`;

// Cartão no relatório do aluno (aba Relatórios).
export function secaoTarefas(r) {
  const ts = juntar(r.n, r);
  if (!ts.length) return '';
  const feitas = ts.filter((t) => t.ok).length;
  return `<section class="card full">
    <h2>Tarefas do professor (${feitas} de ${ts.length} feitas)</h2>
    <ul class="tarefas-p">${ts.slice(0, 6).map((t) => linhaTarefa(t, false)).join('')}</ul>
    <p class="small"><a href="#/tarefas">Mandar uma tarefa nova →</a></p>
  </section>`;
}
