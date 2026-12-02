// Peça: tabela 6 × 6 de dois dados; a aluna marca as casas de um evento
// ({ tipo: 'dados', desafios: [{ texto, teste: (a, b) => boolean }] }).
import { DADOS, conferirDados, simplificar } from './logica.js';
import { frac } from '../util.js';

const FACE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

export function pecaDados(el, { desafios }) {
  let d = 0;
  let marcadas = new Set();
  el.innerHTML = `
    <p class="pd-desafio"></p>
    <table class="pd-tabela"><tr><th aria-label="1º dado ↓, 2º dado →"></th>${DADOS.map((b) => `<th>${FACE[b]}</th>`).join('')}</tr>
      ${DADOS.map((a) => `<tr><th>${FACE[a]}</th>${DADOS.map((b) => `<td><button type="button" class="pd-casa" data-c="${a},${b}" aria-pressed="false">${a},${b}</button></td>`).join('')}</tr>`).join('')}
    </table>
    <p class="pd-conta" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn primary pd-conferir">Conferir</button><button type="button" class="btn pd-outro">Outro desafio →</button></div>`;
  const casas = [...el.querySelectorAll('.pd-casa')];
  const conta = el.querySelector('.pd-conta');

  const fracao = (k) => {
    const [n, m] = simplificar(k, 36);
    return k && m !== 36 ? `${frac(k, 36)} = ${frac(n, m)}` : frac(k, 36);
  };
  const contar = () => (conta.innerHTML = `Marcadas: <b>${marcadas.size}</b> de 36 casas → chance ${fracao(marcadas.size)}`);
  const iniciar = () => {
    marcadas = new Set();
    casas.forEach((c) => { c.className = 'pd-casa'; c.setAttribute('aria-pressed', 'false'); });
    el.querySelector('.pd-desafio').innerHTML = `🎯 Toque nas casas em que <b>${desafios[d].texto}</b>.`;
    el.querySelector('.pd-outro').hidden = desafios.length < 2;
    contar();
  };

  casas.forEach((c) => c.addEventListener('click', () => {
    const v = c.dataset.c;
    marcadas.has(v) ? marcadas.delete(v) : marcadas.add(v);
    c.className = `pd-casa${marcadas.has(v) ? ' on' : ''}`;
    c.setAttribute('aria-pressed', String(marcadas.has(v)));
    contar();
  }));
  el.querySelector('.pd-conferir').addEventListener('click', () => {
    const r = conferirDados(marcadas, desafios[d].teste);
    casas.forEach((c) => {
      if (r.falta.includes(c.dataset.c)) c.classList.add('falta');
      if (r.sobra.includes(c.dataset.c)) c.classList.add('sobra');
    });
    conta.innerHTML = r.ok
      ? `🎉 Certinho! São <b>${r.total}</b> casas de 36: chance ${fracao(r.total)}.`
      : `Quase! São <b>${r.total}</b> casas (chance ${fracao(r.total)}). As que faltaram piscam em verde; as que sobraram, em vermelho.`;
  });
  el.querySelector('.pd-outro').addEventListener('click', () => { d = (d + 1) % desafios.length; iniciar(); });
  iniciar();
}
