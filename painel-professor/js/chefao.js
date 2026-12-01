// App do professor: tentativas do Modo Chefão (simulado das 3 trilhas).
import { esc, pct } from '../../app-conta-comigo/js/util.js';
import { TRILHAS, getTrilha } from '../../app-conta-comigo/js/content/index.js';

const data = (t) => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
const tempo = (s) => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
const nota = ([a, t]) => `${a}/${t}`;

// r = relatório da aluna; r.ch = [{ t, a, n, s, tr: { trilha: [certas, total] } }]
export function secaoChefao(r) {
  const ch = r.ch || [];
  if (!ch.length) {
    return `<section class="card full"><h2>🐉 Modo Chefão (simulado)</h2>
      <p class="muted">Ainda não fez nenhum simulado. São 15 questões (5 de cada trilha) em 25 minutos, com correção só no fim.</p></section>`;
  }
  const vistos = new Set(ch.flatMap((c) => Object.keys(c.tr || {})));
  const ids = TRILHAS.map((t) => t.id).filter((id) => vistos.has(id));
  const venceu = (c) => c.a >= Math.ceil(0.75 * c.n);
  return `<section class="card full"><h2>🐉 Modo Chefão (simulado)</h2>
    <p style="margin-top:0">${ch.length} ${ch.length === 1 ? 'tentativa' : 'tentativas'} · melhor nota <b>${Math.max(...ch.map((c) => c.a))}/${ch[0].n}</b> · derrotou o Chefão ${ch.filter(venceu).length}×</p>
    <div class="scroll"><table class="t"><tr><th>Data</th><th>Nota</th>${ids.map((id) => `<th>${esc(getTrilha(id)?.titulo ?? id)}</th>`).join('')}<th>Tempo</th></tr>
    ${[...ch].reverse().map((c) => `<tr><td>${data(c.t)}</td><td><b>${c.a}/${c.n}</b> (${pct(c.a, c.n)}%)${venceu(c) ? ' 🏆' : ''}</td>${ids.map((id) => `<td>${c.tr?.[id] ? nota(c.tr[id]) : '—'}</td>`).join('')}<td>${tempo(c.s)}</td></tr>`).join('')}
    </table></div></section>`;
}
