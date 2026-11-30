// Componente de questão: múltipla escolha, numérica e passo a passo.
import { esc, shuffle, fmt } from './util.js';

const norm = (s) => String(s).trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.');

export const respostaTexto = (q) =>
  q.answerText ?? (typeof q.answer === 'number' ? fmt(q.answer) : q.answer);

function corrigir(sub, dada) {
  if (sub.type === 'num') return dada !== '' && Number(norm(dada)) === Number(sub.answer);
  return dada === String(sub.answer);
}

// Monta uma pergunta simples (num/mc). cb(ok, dada) após verificar.
function montarSimples(el, sub, cb) {
  const campo =
    sub.type === 'num'
      ? `<input class="num-input" type="text" inputmode="numeric" autocomplete="off" placeholder="Digite sua resposta" aria-label="Resposta">`
      : `<div class="options">${shuffle(sub.options)
          .map((o) => `<button type="button" class="opt" data-v="${esc(o)}">${esc(o)}</button>`)
          .join('')}</div>`;
  el.innerHTML = `<div class="q-prompt">${sub.prompt}</div>${campo}
    <button type="button" class="btn primary verificar" disabled>Verificar</button>`;

  const btn = el.querySelector('.verificar');
  let escolha = null;

  const input = el.querySelector('.num-input');
  if (input) {
    input.addEventListener('input', () => (btn.disabled = input.value.trim() === ''));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !btn.disabled) btn.click(); });
    setTimeout(() => input.focus({ preventScroll: true }), 50);
  }
  el.querySelectorAll('.opt').forEach((b) =>
    b.addEventListener('click', () => {
      el.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      escolha = b.dataset.v;
      btn.disabled = false;
    })
  );

  btn.addEventListener('click', () => {
    const dada = input ? input.value.trim() : escolha;
    const ok = corrigir(sub, dada);
    btn.remove();
    if (input) {
      input.disabled = true;
      input.classList.add(ok ? 'ok' : 'bad');
    }
    el.querySelectorAll('.opt').forEach((b) => {
      b.disabled = true;
      if (b.dataset.v === String(sub.answer)) b.classList.add('ok');
      else if (b.dataset.v === dada) b.classList.add('bad');
    });
    cb(ok, dada);
  });
}

function feedback(ok, q, xp) {
  const solucao = q.solution
    ? `<details class="solucao" ${ok ? '' : 'open'}><summary>${ok ? 'Ver resolução' : 'Resolução comentada'}</summary><div>${q.solution}</div></details>`
    : '';
  return ok
    ? `<div class="feedback ok"><b>Mandou bem! 🎉</b>${xp ? ` <span class="xp-pill">+${xp} XP</span>` : ''}${solucao}</div>`
    : `<div class="feedback bad"><b>Quase! A resposta certa é ${esc(respostaTexto(q))}.</b>${solucao}</div>`;
}

/**
 * Monta a questão `q` dentro de `el`.
 * onAnswer(ok, dada) deve registrar e devolver o XP ganho (número).
 * onFim() é chamado depois que o feedback aparece.
 */
export function montarQuestao(el, q, onAnswer, onFim) {
  if (q.type === 'steps') return montarPassos(el, q, onAnswer, onFim);
  el.innerHTML = `<div class="q-body"></div><div class="q-fb"></div>`;
  montarSimples(el.querySelector('.q-body'), q, (ok, dada) => {
    const xp = onAnswer(ok, dada);
    el.querySelector('.q-fb').innerHTML = feedback(ok, q, xp);
    onFim?.(ok);
  });
}

function montarPassos(el, q, onAnswer, onFim) {
  el.innerHTML = `<div class="q-prompt">${q.prompt}</div><div class="passos"></div><div class="q-fb"></div>`;
  const cont = el.querySelector('.passos');
  let i = 0, todasCertas = true, ultima = '';
  const proximo = () => {
    if (i >= q.steps.length) {
      const xp = onAnswer(todasCertas, ultima);
      el.querySelector('.q-fb').innerHTML = feedback(todasCertas, q, xp);
      onFim?.(todasCertas);
      return;
    }
    const sub = q.steps[i];
    const box = document.createElement('div');
    box.className = 'passo';
    cont.appendChild(box);
    montarSimples(box, sub, (ok, dada) => {
      todasCertas = todasCertas && ok;
      ultima = dada;
      if (!ok) {
        const n = document.createElement('div');
        n.className = 'passo-nota';
        n.innerHTML = `Resposta deste passo: <b>${esc(respostaTexto(sub))}</b>`;
        box.appendChild(n);
      }
      i++;
      setTimeout(proximo, 350);
    });
  };
  proximo();
}
