// App do professor, aba Relatórios: lê o relatório vindo no link e guarda o histórico.
import { esc, fmt, pct, fromB64Url } from '../../app-conta-comigo/js/util.js';
import { TRILHAS, NIVEIS, SKILLS } from '../../app-conta-comigo/js/content/index.js';
import { MEDALHAS } from '../../app-conta-comigo/js/store.js';
import { secaoChefao } from './chefao.js';
import { secaoTarefas } from './tarefas-lista.js';
import { secaoSemanas } from './semanas.js';
import { secaoAssuntos } from './assuntos.js';

const KEY = 'conta-comigo-painel-v1';
const el = document.getElementById('painel');

const carregar = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const salvar = (h) => { try { localStorage.setItem(KEY, JSON.stringify(h)); } catch { /* ignora */ } };

// historico = { [nomeAluno]: [relatório, ...] (ordenado por data) }
let historico = carregar();
export const alunos = () => Object.keys(historico);
export const ultimoRelatorio = (nome) => historico[nome]?.at(-1) || null;

function importar(codigo) {
  const m = String(codigo).match(/#r=([A-Za-z0-9_-]+)/);
  const r = fromB64Url(m ? m[1] : codigo.trim());
  if (!r || r.v !== 1 || !r.n) throw new Error('relatório inválido');
  const lista = historico[r.n] || [];
  if (!lista.some((x) => x.t === r.t)) lista.push(r);
  lista.sort((a, b) => a.t - b.t);
  historico[r.n] = lista;
  salvar(historico);
  return r;
}

const dataHora = (t) => new Date(t).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const dataCurta = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);
const classe = (p, n) => (!n ? 'nada' : p >= 75 ? 'bom' : p >= 50 ? 'medio' : 'fraco');

function barRow(rotulo, c, t) {
  const p = pct(c, t);
  return `<div class="bar-row"><span>${rotulo}</span><div class="bar"><div class="${classe(p, t)}" style="width:${t ? Math.max(p, 3) : 0}%"></div></div><span class="v">${t ? `${p}% <small class="muted">(${c}/${t})</small>` : '—'}</span></div>`;
}

export function render(nome) {
  const alunos = Object.keys(historico);
  if (!alunos.length) return telaVazia();
  nome = nome && historico[nome] ? nome : alunos[0];
  const lista = historico[nome];
  const r = lista[lista.length - 1];

  const tot = Object.values(r.lv || {}).reduce((a, [c, t]) => [a[0] + c, a[1] + t], [0, 0]);
  const ult14 = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(r.t);
    d.setDate(d.getDate() - i);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    ult14.push([k, r.d?.[k] || [0, 0, 0]]);
  }
  const min7 = ult14.slice(-7).reduce((a, [, v]) => a + v[2], 0);
  const maxA = Math.max(1, ...ult14.map(([, v]) => v[0]));

  // habilidades ordenadas da mais fraca para a mais forte
  const skills = Object.entries(r.sk || {})
    .map(([k, [c, t]]) => ({ k, c, t, p: pct(c, t) }))
    .sort((a, b) => a.p - b.p);
  const fracas = skills.filter((s) => s.t >= 3 && s.p < 60);

  const ativas = TRILHAS.filter((t) => t.ativa);
  const nomeTrilha = (id) => TRILHAS.find((t) => t.id === id)?.titulo || '';
  const totLicoes = (x) => Object.values(x.ls || {}).reduce((a, l) => a + l.length, 0);

  el.innerHTML = `
    <header class="p-top">
      <div>
        <p class="muted" style="margin:0">Painel do professor</p>
        <h1>${esc(r.n)}</h1>
        <span class="muted small">Relatório de ${dataHora(r.t)} · ${lista.length} ${lista.length === 1 ? 'relatório recebido' : 'relatórios recebidos'}</span>
      </div>
      ${alunos.length > 1 ? `<select id="aluno">${alunos.map((a) => `<option ${a === nome ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select>` : ''}
    </header>

    <div class="kpis">
      <div class="card"><b>${pct(tot[0], tot[1])}%</b><span>acerto geral (${tot[1]} questões)</span></div>
      <div class="card"><b>${min7} min</b><span>estudados nos últimos 7 dias</span></div>
      <div class="card"><b>🔥 ${r.st}</b><span>dias seguidos</span></div>
      <div class="card"><b>${fmt(r.xp)}</b><span>XP · nível ${Math.floor(r.xp / 200) + 1}</span></div>
    </div>

    ${fracas.length
      ? `<div class="alerta">⚠️ <b>Pontos de atenção:</b> ${fracas.map((s) => `${esc(SKILLS[s.k] || s.k)} (${s.p}%)`).join(', ')}. Vale retomar em aula.</div>`
      : tot[1] >= 10 ? `<div class="alerta ok">✅ Nenhuma habilidade abaixo de 60% (com 3+ tentativas).</div>` : ''}

    <div class="cols">
      <section class="card">
        <h2>Acerto por nível</h2>
        ${r.tl
          ? ativas.map((t) => `
            <h3 class="sub">${t.titulo}</h3>
            ${Object.entries(NIVEIS).map(([k, n]) => barRow(n.nome, ...(r.tl[t.id]?.[k] || [0, 0]))).join('')}
            <p class="small muted">Melhor sessão (de 10): ${Object.entries(NIVEIS).map(([k, n]) => `${n.nome} ${r.b?.[t.id]?.[k] ?? '—'}`).join(' · ')}</p>`).join('')
          : Object.entries(NIVEIS).map(([k, n]) => barRow(n.nome, ...(r.lv?.[k] || [0, 0]))).join('')}
      </section>

      <section class="card">
        <h2>Atividade (14 dias)</h2>
        <div class="atividade">
          ${ult14.map(([k, v]) => `<div class="dia" title="${dataCurta(k)}: ${v[0]} questões, ${v[1]} certas, ${v[2]} min">
            <div class="col" style="height:${(100 * v[0]) / maxA}%"><i style="height:${v[0] ? (100 * v[1]) / v[0] : 0}%"></i></div>
            <small>${k.slice(8, 10)}</small></div>`).join('')}
        </div>
        <div class="legenda"><span><i style="background:var(--pri)"></i>respondidas</span><span><i style="background:var(--ok)"></i>certas</span></div>
      </section>

      ${secaoAssuntos(r, SKILLS)}
      ${secaoSemanas(lista)}

      <section class="card full">
        <h2>Acerto por habilidade</h2>
        ${skills.length ? skills.map((s) => barRow(esc(SKILLS[s.k] || s.k), s.c, s.t)).join('') : '<p class="muted">Ainda sem exercícios feitos.</p>'}
      </section>

      <section class="card">
        <h2>Lições</h2>
        ${ativas.map((t) => {
          const lidas = new Set(r.ls?.[t.id] || []);
          return `<h3 class="sub">${t.titulo} (${lidas.size}/${t.licoes.length})</h3>
            <ul class="chk">${t.licoes.map((l) => `<li>${lidas.has(l.id) ? '✅' : '⬜'} ${l.titulo}</li>`).join('')}</ul>`;
        }).join('')}
      </section>

      <section class="card">
        <h2>Jogos e medalhas</h2>
        <p style="margin-top:0">⚡ Relâmpago: recorde <b>${r.g?.r ?? 0}</b> pontos · ${r.g?.rp ?? 0} partidas<br>
        🧠 Memória: recorde <b>${r.g?.m ?? '—'}</b> jogadas · ${r.g?.mp ?? 0} partidas<br>
        🔀 Importa a ordem?: recorde <b>${r.g?.o ?? 0}/15</b> · ${r.g?.op ?? 0} partidas<br>
        🧺 Espaço Amostral: recorde <b>${r.g?.e ?? 0}/5</b> rodadas sem erro · ${r.g?.ep ?? 0} partidas<br>
        🎲 Simulador de Sorte: <b>${(r.g?.sl ?? 0).toLocaleString('pt-BR')}</b> lançamentos · ${r.g?.sp ?? 0} simulações<br>
        🔥 Maior sequência de acertos: <b>${r.br ?? 0}</b></p>
        <div class="medalhas-p">${MEDALHAS.filter((m) => r.md?.includes(m.id)).map((m) => `<span>${m.icon} ${m.nome}</span>`).join('') || '<span class="muted">Nenhuma ainda</span>'}</div>
      </section>

      ${secaoChefao(r)}
      ${secaoTarefas(r)}

      <section class="card full">
        <h2>Erros recentes (${r.ne} no caderno de erros)</h2>
        ${r.e?.length
          ? `<div class="scroll"><table class="t"><tr><th>Questão</th><th>Respondeu</th><th>Correta</th><th>Trilha</th></tr>
            ${r.e.map((e) => `<tr><td>${esc(e.p)}</td><td>${esc(e.g || '—')}</td><td><b>${esc(e.a)}</b></td><td>${esc(nomeTrilha(e.tr))}<br><small class="muted">${esc(NIVEIS[e.l]?.nome || 'Lição')}</small></td></tr>`).join('')}
            </table></div>`
          : '<p class="muted">Nenhum erro pendente. 🎉</p>'}
      </section>

      ${lista.length > 1 ? `
      <section class="card full">
        <h2>Evolução</h2>
        <div class="scroll"><table class="t"><tr><th>Data</th><th>XP</th><th>Questões</th><th>Acerto</th><th>Lições</th></tr>
        ${[...lista].reverse().map((x) => {
          const tt = Object.values(x.lv || {}).reduce((a, [c, t]) => [a[0] + c, a[1] + t], [0, 0]);
          return `<tr><td>${dataHora(x.t)}</td><td>${fmt(x.xp)}</td><td>${tt[1]}</td><td>${pct(tt[0], tt[1])}%</td><td>${totLicoes(x)}</td></tr>`;
        }).join('')}
        </table></div>
      </section>` : ''}
    </div>

    <div class="acoes">
      <button class="btn" id="colar">Importar outro relatório</button>
      <button class="btn danger" id="apagar">Apagar histórico de ${esc(nome)}</button>
    </div>
    `;

  el.querySelector('#aluno')?.addEventListener('change', (e) => render(e.target.value));
  el.querySelector('#colar').onclick = () => telaVazia(true);
  el.querySelector('#apagar').onclick = () => {
    if (confirm(`Apagar todos os relatórios de ${nome} deste aparelho?`)) {
      delete historico[nome];
      salvar(historico);
      render();
    }
  };
}

function telaVazia(comVoltar) {
  el.innerHTML = `
    <header class="p-top"><div><p class="muted" style="margin:0">Conta Comigo</p><h1>Painel do professor</h1></div></header>
    <section class="card vazio">
      <div style="font-size:48px">📊</div>
      <p>Abra o link que a aluna enviou pelo WhatsApp, ou cole ele aqui:</p>
      <textarea id="cod" placeholder="Cole o link do relatório"></textarea>
      <button class="btn primary big" id="ok">Abrir relatório</button>
      ${comVoltar ? '<button class="btn big" id="voltar" style="margin-top:10px">Voltar</button>' : ''}
      <p class="small muted">Os relatórios ficam guardados neste aparelho, para você acompanhar a evolução.</p>
    </section>`;
  el.querySelector('#ok').onclick = () => {
    try {
      const r = importar(el.querySelector('#cod').value);
      render(r.n);
    } catch {
      alert('Não consegui ler esse link. Confira se copiou ele inteiro.');
    }
  };
  el.querySelector('#voltar')?.addEventListener('click', () => render());
}

// Abre a aba; se veio um link #r=..., guarda o relatório e mostra esse aluno.
export function abrirRelatorios(hash) {
  let nome;
  if (hash?.startsWith('#r=')) {
    try {
      nome = importar(hash).n;
    } catch {
      alert('Este link de relatório parece estar incompleto.');
    }
  }
  render(nome);
}
