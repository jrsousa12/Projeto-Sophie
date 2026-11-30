// Janela de pergunta do Pipoca (no lugar do confirm() do navegador).
// perguntar(html, sim, nao) → Promise<boolean>. Esc ou toque fora = "não".

let aberta = null;

export function perguntar(html, sim = 'Sim', nao = 'Cancelar') {
  if (aberta) aberta(false);
  return new Promise((resolve) => {
    const fundo = document.createElement('div');
    fundo.className = 'janela-fundo';
    fundo.innerHTML = `
      <div class="janela card" role="dialog" aria-modal="true" aria-labelledby="janela-txt">
        <div class="janela-dog" aria-hidden="true">🐶</div>
        <p id="janela-txt">${html}</p>
        <div class="row">
          <button class="btn" data-r="0">${nao}</button>
          <button class="btn primary" data-r="1">${sim}</button>
        </div>
      </div>`;
    const fechar = (r) => {
      aberta = null;
      document.removeEventListener('keydown', tecla);
      fundo.remove();
      resolve(r);
    };
    const tecla = (e) => { if (e.key === 'Escape') fechar(false); };
    aberta = fechar;
    fundo.addEventListener('click', (e) => {
      if (e.target === fundo) fechar(false);
      else if (e.target.dataset.r) fechar(e.target.dataset.r === '1');
    });
    document.addEventListener('keydown', tecla);
    document.body.appendChild(fundo);
    fundo.querySelector('[data-r="1"]').focus();
  });
}
