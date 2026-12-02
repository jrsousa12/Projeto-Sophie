// App do professor, aba Tarefas: montar uma lista ou meta, gerar o link para o WhatsApp e acompanhar.
import { esc, hoje } from '../../app-conta-comigo/js/util.js';
import { TRILHAS, NIVEIS, SKILLS } from '../../app-conta-comigo/js/content/index.js';
import { validar, novoId, linkTarefa, descrever, textoPrazo, habilidades, QTD, META } from '../../app-conta-comigo/js/tarefas.js';
import { alunos, ultimoRelatorio } from './relatorios.js';
import { guardarEnviada, removerEnviada, juntar, linhaTarefa } from './tarefas-lista.js';
import { lerLink, ondeEsta } from './assuntos.js';

const el = document.getElementById('painel');
const ativas = TRILHAS.filter((t) => t.ativa);
const HAB = habilidades(TRILHAS);
let aluno = alunos()[0] || '';

const opcao = (tipo, nome, valor, texto, marcado) =>
  `<label class="opcao"><input type="${tipo}" name="${nome}" value="${esc(valor)}" ${marcado ? 'checked' : ''}> ${texto}</label>`;

function assuntos(f) {
  const tr = f.getAll('tr'), nv = f.getAll('nv'), marcados = f.getAll('sk');
  const sks = [...new Set(tr.flatMap((t) => nv.flatMap((n) => HAB[t]?.[n] || [])))];
  return sks.length ? sks.map((s) => opcao('checkbox', 'sk', s, esc(SKILLS[s] || s), marcados.includes(s))).join('') : '<span class="muted small">Escolha trilha e nível.</span>';
}

function campos(tipo) {
  const lista = tipo === 'l';
  const marca = lista ? 'checkbox' : 'radio';
  return `
    <fieldset><legend>Trilha${lista ? 's' : ''}</legend>${ativas.map((t, i) => opcao(marca, 'tr', t.id, t.titulo, i === 0)).join('')}</fieldset>
    <fieldset><legend>Níve${lista ? 'is' : 'l'}</legend>${Object.entries(NIVEIS).map(([id, n], i) => opcao(marca, 'nv', id, n.nome, i === 0)).join('')}</fieldset>
    ${lista
      ? `<fieldset><legend>Assuntos <small class="muted">(opcional: em branco = todos)</small></legend><div id="sks"></div></fieldset>
         <label class="campo">Quantas questões? <input type="number" name="n" min="${QTD.min}" max="${QTD.max}" value="10"></label>`
      : `<label class="campo">Acertar quantas de 10? <select name="a">${Array.from({ length: META.max - META.min + 1 }, (_, k) => META.min + k).map((x) => `<option ${x === 7 ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`}`;
}

export function telaTarefas(hash) {
  const pre = lerLink(hash);
  if (pre?.al) aluno = pre.al;
  const nomes = alunos();
  el.innerHTML = `
    <header class="p-top"><div><p class="muted" style="margin:0">App do professor</p><h1>📋 Mandar tarefa</h1></div></header>
    <form id="ft" class="card form-tarefa">
      <label class="campo">Para quem?
        ${nomes.length ? `<select name="al">${nomes.map((n) => `<option ${n === aluno ? 'selected' : ''}>${esc(n)}</option>`).join('')}<option value="">Outro aluno…</option></select>` : ''}
        <input name="novo" maxlength="30" placeholder="Nome do aluno" ${nomes.length ? 'hidden' : ''}></label>
      <fieldset><legend>Tipo</legend>
        ${opcao('radio', 'k', 'l', '<b>Lista</b> de exercícios', true)}
        ${opcao('radio', 'k', 'm', '<b>Meta</b> de acertos numa rodada de prática', false)}</fieldset>
      <div id="campos">${campos('l')}</div>
      <label class="campo">Prazo <small class="muted">(opcional)</small> <input type="date" name="p" min="${hoje()}"></label>
      <label class="campo">Recado <small class="muted">(opcional)</small> <textarea name="r" maxlength="200" placeholder="Ex.: Capricha nas combinações! 😉"></textarea></label>
      <button class="btn primary big">Gerar link da tarefa</button>
    </form>
    <div id="pronto"></div>
    <section class="card"><h2 id="tit-lista"></h2><ul class="tarefas-p" id="lista"></ul></section>`;

  const form = el.querySelector('#ft');
  const atualizarAssuntos = () => { const s = el.querySelector('#sks'); if (s) s.innerHTML = assuntos(new FormData(form)); };
  const nomeAluno = () => (form.al?.value || form.novo.value).trim();
  form.addEventListener('change', (e) => {
    if (e.target.name === 'k') { el.querySelector('#campos').innerHTML = campos(e.target.value); el.querySelector('#pronto').innerHTML = ''; }
    if (e.target.name === 'al') { form.novo.hidden = !!form.al.value; aluno = form.al.value; mostrarLista(); }
    if (['k', 'tr', 'nv'].includes(e.target.name)) atualizarAssuntos();
  });
  form.novo.addEventListener('input', () => { aluno = nomeAluno(); mostrarLista(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); gerar(form, nomeAluno()); });
  atualizarAssuntos();
  if (pre) preencher(form, pre, atualizarAssuntos);
  mostrarLista();
}

// Veio do botão "Mandar tarefa sobre isso": marca trilha(s), níveis e o assunto.
function preencher(form, { al, sk }, atualizarAssuntos) {
  const { tr, nv } = ondeEsta(sk, HAB);
  if (!tr.length) return;
  if (al && !alunos().includes(al)) { form.novo.value = al; if (form.al) { form.al.value = ''; form.novo.hidden = false; } }
  form.querySelectorAll('[name="tr"]').forEach((c) => (c.checked = tr.includes(c.value)));
  form.querySelectorAll('[name="nv"]').forEach((c) => (c.checked = nv.includes(c.value)));
  atualizarAssuntos();
  form.querySelectorAll('[name="sk"]').forEach((c) => (c.checked = c.value === sk));
  form.r.value = `Vamos reforçar: ${SKILLS[sk] || sk}. Você consegue! 💪`;
  form.insertAdjacentHTML('afterbegin', `<p class="alerta ok">🎯 Tarefa preparada sobre <b>${esc(SKILLS[sk] || sk)}</b>. Confira e toque em "Gerar link da tarefa".</p>`);
}

function gerar(form, nome) {
  const f = new FormData(form);
  if (!nome) return alert('Escreva o nome do aluno.');
  const t = validar({ v: 1, i: novoId(), k: f.get('k'), tr: f.getAll('tr'), nv: f.getAll('nv'), sk: f.getAll('sk'),
    n: f.get('n'), a: f.get('a'), p: f.get('p'), r: (f.get('r') || '').trim() }, TRILHAS);
  if (!t) return alert('Escolha pelo menos uma trilha e um nível.');
  aluno = nome;
  guardarEnviada(nome, t, hoje());
  const link = linkTarefa(t, new URL('../app-conta-comigo/index.html', location.href).href);
  const texto = `Oi, ${nome}! 📋 Tarefa nova no Conta Comigo: ${descrever(t, TRILHAS)} (${textoPrazo(t)}). Toque no link para abrir:\n${link}`;
  const pronto = el.querySelector('#pronto');
  pronto.innerHTML = `
    <section class="card pronto">
      <h2>✅ Tarefa pronta para ${esc(nome)}</h2>
      <p>${esc(descrever(t, TRILHAS, SKILLS))} · ${textoPrazo(t)}</p>
      <a class="btn whatsapp big" href="https://wa.me/?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
      <input class="link-tarefa" readonly value="${esc(link)}">
      <button class="btn" id="copiar">Copiar link</button>
    </section>`;
  pronto.querySelector('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(link); alert('Link copiado!'); } catch { pronto.querySelector('input').select(); }
  };
  pronto.scrollIntoView({ behavior: 'smooth' });
  mostrarLista();
}

function mostrarLista() {
  const ts = aluno ? juntar(aluno, ultimoRelatorio(aluno)) : [];
  el.querySelector('#tit-lista').textContent = aluno ? `Tarefas de ${aluno}` : 'Tarefas';
  const ul = el.querySelector('#lista');
  ul.innerHTML = ts.length ? ts.map((t) => linhaTarefa(t, true)).join('')
    : '<li class="muted">Nenhuma tarefa ainda. A situação (feita ou não) aparece quando chega um relatório novo da aluna.</li>';
  ul.querySelectorAll('[data-remover]').forEach((b) => (b.onclick = () => {
    if (confirm('Tirar esta tarefa da lista? (Não apaga do celular da aluna.)')) { removerEnviada(aluno, b.dataset.remover); mostrarLista(); }
  }));
}
