// Peça: árvore de possibilidades que abre etapa por etapa ({ tipo: 'arvore', etapas: [{ nome, itens }] }).
import { contaArvore } from './logica.js';
import { esc } from '../util.js';

export function pecaArvore(el, { etapas, unidade = 'possibilidades' }) {
  let abertas = 1;
  el.innerHTML = `<div class="arv"></div><p class="arv-conta" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn arv-abrir"></button><button type="button" class="btn arv-zerar">↺ Recomeçar</button></div>`;
  const abrir = el.querySelector('.arv-abrir');
  const zerar = el.querySelector('.arv-zerar');

  let folha = 0;
  const galhos = (k) => {
    const e = etapas[k];
    const ultimo = k === abertas - 1;
    return `<ul${k === etapas.length - 1 ? ' class="folhas"' : ''}>${e.itens.map((it) => `<li><span class="arv-no${ultimo && k === etapas.length - 1 ? ' fim' : ''}">${
      ultimo && k === etapas.length - 1 ? `<i>${++folha}</i>` : ''}${esc(it)}</span>${ultimo ? '' : galhos(k + 1)}</li>`).join('')}</ul>`;
  };

  const mostrar = () => {
    folha = 0;
    el.querySelector('.arv').innerHTML = `<p class="small muted">${etapas.slice(0, abertas).map((e) => esc(e.nome)).join(' → ')}</p>${galhos(0)}`;
    const { conta, total } = contaArvore(etapas, abertas);
    const fim = abertas === etapas.length;
    el.querySelector('.arv-conta').innerHTML = fim ? `Total: <b>${conta}</b> ${esc(unidade)} 🎉` : `Até agora: ${conta} ${total === 1 ? 'caminho' : 'caminhos'}`;
    abrir.hidden = fim;
    zerar.hidden = abertas === 1;
    if (!fim) abrir.textContent = `🌱 Abrir: ${etapas[abertas].nome}`;
  };
  abrir.addEventListener('click', () => { abertas++; mostrar(); });
  zerar.addEventListener('click', () => { abertas = 1; mostrar(); });
  mostrar();
}
