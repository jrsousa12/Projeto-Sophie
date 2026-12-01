// Tela da cópia de segurança: copiar o código, baixar em arquivo ou colar um código.
import { esc, fmt } from '../util.js';
import { gerarCodigo, lerCodigo } from '../backup.js';
import { St, S, app, toast, pipoca, topbar } from './comum.js';
import { perguntar } from './janela.js';

export async function telaCopia() {
  app.innerHTML = `
    ${topbar('Cópia de segurança', '#/perfil')}
    ${pipoca('Guarde este código num lugar seguro (por exemplo, mande para você mesma no WhatsApp). Com ele, você recupera <b>XP, medalhas e caderno de erros</b> em qualquer celular.')}
    <section class="card">
      <h2 class="sec" style="margin-top:0">📤 Guardar meu progresso</h2>
      <textarea id="meu" class="codigo" readonly rows="4">Gerando…</textarea>
      <div class="row">
        <button class="btn primary" id="copiar">Copiar código</button>
        <button class="btn" id="baixar">Baixar arquivo</button>
      </div>
    </section>
    <section class="card">
      <h2 class="sec" style="margin-top:0">📥 Trazer de outro aparelho</h2>
      <textarea id="colar" class="codigo" rows="4" placeholder="Cole aqui o código que começa com CC…"></textarea>
      <div class="row">
        <button class="btn primary" id="usar">Usar este código</button>
        <label class="btn" for="arq">Abrir arquivo</label>
        <input type="file" id="arq" accept=".txt,text/plain" hidden>
      </div>
      <p class="small muted" id="msg" role="status"></p>
    </section>`;

  const meu = app.querySelector('#meu');
  const codigo = await gerarCodigo(S);
  meu.value = codigo;

  app.querySelector('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(codigo); toast('Código copiado! 📋'); }
    catch { meu.select(); toast('Selecionei o código: é só copiar.'); }
  };
  app.querySelector('#baixar').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([codigo], { type: 'text/plain' }));
    a.download = `conta-comigo-${S.name || 'copia'}-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  app.querySelector('#arq').onchange = async (e) => {
    const f = e.target.files[0];
    if (f) app.querySelector('#colar').value = (await f.text()).trim();
  };
  app.querySelector('#usar').onclick = async () => {
    const msg = app.querySelector('#msg');
    try {
      const { estado, em } = await lerCodigo(app.querySelector('#colar').value);
      const quando = em ? new Date(em).toLocaleDateString('pt-BR') : 'data desconhecida';
      const ok = await perguntar(
        `Trocar o progresso deste aparelho pelo de <b>${esc(estado.name)}</b> (${fmt(estado.xp)} XP, cópia de ${quando})? O progresso atual daqui será substituído.`,
        'Sim, trocar', 'Cancelar');
      if (!ok) return;
      St.substituir(estado);
      toast('Progresso recuperado! 🎉');
      location.hash = '#/';
    } catch (err) {
      msg.textContent = err.message;
    }
  };
}
