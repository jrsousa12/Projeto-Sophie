// Tarefas do professor no app da aluna: receber o link, cartão no início e tela da tarefa.
import { esc } from '../util.js';
import { TRILHAS, SKILLS } from '../content/index.js';
import { St, S, app, toast, pipoca, topbar } from './comum.js';
import { lerMemoria } from '../memoria.js';
import { rodarSessao, oferecerContinuar } from './sessao.js';
import * as T from '../tarefas.js';

const ROTULO = { pendente: '⏳ Pendente', atrasada: '⚠️ Prazo passou', feita: '✅ Feita' };

// Link #t=... aberto no app: guarda a tarefa e devolve a rota para mostrá-la.
export function receberDoLink(hash) {
  const t = T.lerLink(hash, TRILHAS);
  if (!t) { toast('Não consegui ler esse link de tarefa. 😕 Peça para o professor mandar de novo.'); return '#/'; }
  if (T.receber(S, t)) { St.save(); toast('<span class="toast-icon">📋</span><div><b>Tarefa nova do professor!</b></div>'); }
  return `#/tarefa/${t.i}`;
}

function premiar() {
  St.ganharXP(T.XP_TAREFA);
  toast(`<span class="toast-icon">📋</span><div><b>Tarefa cumprida!</b><br>+${T.XP_TAREFA} XP de bônus</div>`, 3500);
}

// Chamado no fim de cada rodada de prática por nível.
export function conferirMetas(tid, nivel, acertos) {
  const feitas = T.rodadaPratica(S, tid, nivel, acertos);
  if (feitas.length) { St.save(); feitas.forEach(premiar); }
}

export function cartaoTarefas() {
  const ps = T.pendentes(S);
  if (!ps.length) return '';
  return `<h2 class="sec">Tarefas do professor</h2><div class="lista">${ps.map((t) => `
    <a class="card continuar tarefa-card" href="#/tarefa/${esc(t.i)}">
      <span class="trilha-ic">📋</span>
      <div class="trilha-txt"><b>${esc(T.descrever(t, TRILHAS))}</b><span class="muted">${ROTULO[T.situacao(t)]} · ${T.textoPrazo(t)}</span></div>
    </a>`).join('')}</div>`;
}

export function telaTarefa(id, novo) {
  const t = T.buscar(S, id);
  if (!t) return (location.hash = '#/');
  const sit = T.situacao(t);
  const recado = t.r ? `<b>Recado do professor:</b> “${esc(t.r)}”` : 'Seu professor mandou uma tarefa para você. Bora? 💪';
  app.innerHTML = `
    ${topbar('📋 Tarefa do professor', '#/')}
    ${pipoca(recado)}
    <section class="card">
      <h2 style="margin-top:0">${esc(T.descrever(t, TRILHAS, SKILLS))}</h2>
      <p class="muted">${ROTULO[sit]} · ${T.textoPrazo(t)}${t.ok ? ` · ${t.c} de ${t.q} acertos` : ''}</p>
      <p class="small muted">${t.k === 'm' ? 'A meta vale para qualquer rodada de prática desse nível.' : 'As questões são sorteadas na hora, com números novos.'} Ao cumprir, você ganha <b>+${T.XP_TAREFA} XP</b>.</p>
      <button class="btn primary big" id="ir">${t.k === 'm' ? 'Ir para a prática' : sit === 'feita' ? 'Fazer de novo (treino)' : 'Começar'}</button>
    </section>`;
  app.querySelector('#ir').onclick = () => (t.k === 'm' ? (location.hash = `#/praticar/${t.tr[0]}/${t.nv[0]}`) : comecarLista(t));
  if (t.k === 'l' && !novo) oferecerContinuar(`tarefa/${t.i}`, opcoesLista(t), () => comecarLista(t));
}

const opcoesLista = (t) => ({
  titulo: '📋 Tarefa do professor',
  voltar: `#/tarefa/${t.i}`,
  refazer: () => comecarLista(t),
  aoFim: (a) => {
    const feita = T.concluirLista(S, t.i, a, t.n);
    if (feita) { St.save(); premiar(); }
  },
});

const comecarLista = (t) => rodarSessao({ ...opcoesLista(t), id: `tarefa/${t.i}`, qs: T.sortearLista(t, TRILHAS, lerMemoria()) });
