// Perfil, medalhas e envio do relatório ao professor.
import { esc, fmt, pct, toB64Url } from '../util.js';
import { St, S, app, toast, pipoca, topbar } from './comum.js';
import { perguntar } from './janela.js';
import { podeInstalar, instalar } from '../instalar.js';
import { tituloNivel } from './lousa.js';


export function telaPerfil() {
  const tot = Object.values(S.levels).reduce((a, [c, t]) => [a[0] + c, a[1] + t], [0, 0]);
  const minutos = Object.values(S.days).reduce((a, d) => a + d.m, 0);
  app.innerHTML = `
    ${topbar('Perfil')}
    <section class="card perfil">
      <div class="avatar">${esc(S.name.slice(0, 1).toUpperCase())}</div>
      <div><h2>${esc(S.name)}</h2><span class="perfil-sub">Nível ${St.nivelJogador()} · ${tituloNivel(St.nivelJogador())} · ${fmt(S.xp)} XP</span></div>
    </section>
    <div class="grid3">
      <div class="card kpi"><i aria-hidden="true">✏️</i><b>${tot[1]}</b><span>questões</span></div>
      <div class="card kpi"><i aria-hidden="true">🎯</i><b>${pct(tot[0], tot[1])}%</b><span>de acerto</span></div>
      <div class="card kpi"><i aria-hidden="true">⏱️</i><b>${minutos}</b><span>minutos</span></div>
    </div>
    <a class="card relatorio-cta" href="#/relatorio">
      <span>📤</span><div><b>Enviar progresso ao professor</b><span class="muted">Gera um link para mandar pelo WhatsApp.</span></div>
    </a>
    <div class="sec-linha"><h2 class="sec">Medalhas</h2><span>${St.MEDALHAS.filter((m) => S.medals[m.id]).length} de ${St.MEDALHAS.length}</span></div>
    <div class="medalhas">
      ${St.MEDALHAS.map((m) => `
        <div class="medalha ${S.medals[m.id] ? 'tem' : ''}">
          <span>${m.icon}</span><b>${m.nome}</b><small>${m.desc}</small>
        </div>`).join('')}
    </div>
    <h2 class="sec">Configurações</h2>
    <div class="lista">
      <a class="card menu-item" href="#/ajustes"><span>⚙️</span><b>Ajustes</b><small class="muted">Letra, tema, sons e vibração</small></a>
      <a class="card menu-item" href="#/copia"><span>💾</span><b>Cópia de segurança</b><small class="muted">Guardar ou trazer o progresso de outro celular</small></a>
      <button class="card menu-item" id="instalar" ${podeInstalar() ? '' : 'hidden'} data-instalar><span>📲</span><b>Instalar app</b><small class="muted">Abrir direto da tela do celular</small></button>
    </div>
    <div class="row">
      <button class="btn" id="renomear">Mudar nome</button>
      <button class="btn danger" id="zerar">Apagar progresso</button>
    </div>`;
  app.querySelector('#instalar').onclick = instalar;
  app.querySelector('#renomear').onclick = () => {
    const n = prompt('Como você quer ser chamada?', S.name);
    if (n && n.trim()) { S.name = n.trim().slice(0, 30); St.save(); telaPerfil(); }
  };
  app.querySelector('#zerar').onclick = async () => {
    const ok = await perguntar('Tem certeza? <b>Todo o progresso, XP e medalhas</b> serão apagados. Se quiser, faça antes uma cópia de segurança.', 'Apagar', 'Cancelar');
    if (ok) { St.reset(); telaPerfil(); }
  };
}

/* ---------------------------- relatório ----------------------------- */

export function telaRelatorio() {
  const r = St.montarRelatorio();
  const base = new URL('../painel-professor/index.html', location.href.split('#')[0]).href;
  const link = `${base}#r=${toB64Url(r)}`;
  const texto = `Oi, professor! Segue meu progresso no Conta Comigo 📊\n${link}`;
  app.innerHTML = `
    ${topbar('Enviar ao professor', '#/perfil')}
    ${pipoca('Esse link leva um resumo do seu progresso: acertos, tempo de estudo, medalhas e os erros recentes. Seu professor abre e vê tudo num painel.')}
    <div class="lista">
      <a class="btn whatsapp big" href="https://wa.me/?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
      ${navigator.share ? '<button class="btn big" id="share">Compartilhar…</button>' : ''}
      <button class="btn big" id="copiar">Copiar link</button>
    </div>`;
  app.querySelector('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(link); toast('Link copiado! 📋'); }
    catch { prompt('Copie o link:', link); }
  };
  const sh = app.querySelector('#share');
  if (sh) sh.onclick = () => navigator.share({ title: 'Meu progresso — Conta Comigo', text: texto }).catch(() => {});
}
