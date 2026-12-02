// Peça: controle deslizante que mostra n! crescendo ({ tipo: 'fatorial', inicio?, max?, objeto?, nome? }).
import { passosFatorial } from './logica.js';

export function pecaFatorial(el, { inicio = 3, max = 10, objeto = '📚', nome = 'livros' }) {
  el.innerHTML = `
    <p class="pf-rotulo">Arraste para mudar o <b>n</b>: <b class="pf-n"></b></p>
    <input type="range" class="pf-range" min="0" max="${max}" value="${inicio}" aria-label="Valor de n">
    <div class="pf-itens" aria-hidden="true"></div>
    <div class="pf-conta" aria-live="polite"></div>
    <p class="pf-frase small"></p>`;
  const range = el.querySelector('.pf-range');
  const mostrar = () => {
    const n = Number(range.value);
    const { conta, texto, valor } = passosFatorial(n);
    el.querySelector('.pf-n').textContent = n;
    el.querySelector('.pf-itens').textContent = n ? objeto.repeat(n) : '∅';
    el.querySelector('.pf-conta').innerHTML = n <= 1 ? `${n}! = <b>1</b>` : `${n}! = ${conta} = <b>${texto}</b>`;
    el.querySelector('.pf-frase').textContent =
      n === 0 ? `Nenhum objeto: só 1 jeito (não fazer nada).`
        : `${texto} ${valor === 1 ? 'jeito' : 'jeitos'} de arrumar ${n} ${n === 1 ? nome.replace(/s$/, '') : nome} em fila.`;
  };
  range.addEventListener('input', mostrar);
  mostrar();
}
