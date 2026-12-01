// Tela de ajustes: tamanho da letra, tema, sons e vibração.
import { A, OPCOES, mudarAjuste } from '../ajustes.js';
import { tocar, vibrar } from '../sons.js';
import { app, pipoca, topbar } from './comum.js';

const grupo = (chave, titulo) => `
  <h2 class="sec">${titulo}</h2>
  <div class="escolhas" role="radiogroup" aria-label="${titulo}">
    ${OPCOES[chave].map(([v, nome]) =>
      `<button class="btn ${A[chave] === v ? 'primary' : ''}" role="radio" aria-checked="${A[chave] === v}" data-k="${chave}" data-v="${v}">${nome}</button>`).join('')}
  </div>`;

const chave = (k, titulo, desc) => `
  <label class="card ajuste-chave">
    <div><b>${titulo}</b><span class="muted small">${desc}</span></div>
    <input type="checkbox" data-k="${k}" ${A[k] ? 'checked' : ''}>
  </label>`;

export function telaAjustes() {
  app.innerHTML = `
    ${topbar('Ajustes', '#/perfil')}
    ${pipoca('Deixe o app do seu jeito! Estes ajustes valem só para este aparelho.')}
    ${grupo('letra', 'Tamanho da letra')}
    ${grupo('tema', 'Tema')}
    <h2 class="sec">Sons e vibração</h2>
    ${chave('sons', '🔊 Sons', 'Um “plim” ao acertar e um som grave ao errar.')}
    ${navigator.vibrate ? chave('vibrar', '📳 Vibração', 'O celular vibra de leve ao responder.') : ''}`;

  app.querySelectorAll('.escolhas button').forEach((b) =>
    b.addEventListener('click', () => { mudarAjuste(b.dataset.k, b.dataset.v); telaAjustes(); }));
  app.querySelectorAll('.ajuste-chave input').forEach((c) =>
    c.addEventListener('change', () => {
      mudarAjuste(c.dataset.k, c.checked);
      if (c.checked && c.dataset.k === 'sons') tocar(true);
      if (c.checked && c.dataset.k === 'vibrar') vibrar(true);
    }));
}
