// App do professor: acerto por semana, juntando os dias de todos os relatórios recebidos da aluna.
import { pct } from '../../app-conta-comigo/js/util.js';

const DIA = 86400000;
const doTexto = (k) => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d); };
const texto = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const segunda = (d) => { const s = new Date(d.getFullYear(), d.getMonth(), d.getDate()); s.setDate(s.getDate() - ((s.getDay() + 6) % 7)); return s; };
const curta = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;

// Cada relatório traz só os últimos 30 dias; o mais novo vale quando o mesmo dia aparece em dois.
export function juntarDias(lista) {
  const dias = {};
  [...lista].sort((a, b) => a.t - b.t).forEach((r) => Object.assign(dias, r.d || {}));
  return dias;
}

// Semanas de segunda a domingo, da mais antiga para a atual: [{ inicio: 'AAAA-MM-DD', a, c, m }].
export function porSemana(dias, ate, n = 8) {
  const fim = segunda(new Date(ate));
  const semanas = Array.from({ length: n }, (_, i) => {
    const s = new Date(fim); s.setDate(s.getDate() - 7 * (n - 1 - i));
    return { inicio: texto(s), a: 0, c: 0, m: 0 };
  });
  for (const [k, [a = 0, c = 0, m = 0]] of Object.entries(dias)) {
    const i = n - 1 - Math.round((fim - segunda(doTexto(k))) / (7 * DIA));
    if (i < 0 || i >= n) continue;
    semanas[i].a += a; semanas[i].c += c; semanas[i].m += m;
  }
  return semanas;
}

// Frase curta comparando a semana atual com a anterior (só quando as duas têm questões).
export function tendencia(semanas) {
  const [ant, atual] = semanas.slice(-2);
  if (!ant?.a || !atual?.a) return '';
  const dif = pct(atual.c, atual.a) - pct(ant.c, ant.a);
  if (Math.abs(dif) < 5) return '➡️ Acerto estável em relação à semana passada.';
  return dif > 0 ? `📈 Subiu ${dif} pontos em relação à semana passada.` : `📉 Caiu ${-dif} pontos em relação à semana passada. Vale conversar.`;
}

const classe = (p) => (p >= 75 ? 'bom' : p >= 50 ? 'medio' : 'fraco');

export function secaoSemanas(lista) {
  const r = lista.at(-1);
  const semanas = porSemana(juntarDias(lista), r.t);
  const comQuestoes = semanas.filter((s) => s.a);
  return `<section class="card full">
    <h2>Acerto por semana</h2>
    ${comQuestoes.length ? `
    <div class="semanas">
      ${semanas.map((s, i) => {
        const p = pct(s.c, s.a);
        const rot = i === semanas.length - 1 ? 'esta' : curta(doTexto(s.inicio));
        return `<div class="semana" title="Semana de ${curta(doTexto(s.inicio))}: ${s.a} questões, ${s.c} certas, ${s.m} min">
          <b>${s.a ? p + '%' : '—'}</b>
          <div class="trilho"><div class="${s.a ? classe(p) : 'nada'}" style="height:${s.a ? Math.max(p, 3) : 0}%"></div></div>
          <small>${rot}</small><small class="muted">${s.a ? s.a + ' q' : ''}</small></div>`;
      }).join('')}
    </div>
    <p class="small muted">Barras de segunda a domingo (últimas 8 semanas). Verde: 75% ou mais; amarelo: 50% a 74%; vermelho: abaixo de 50%.</p>
    ${tendencia(semanas) ? `<p style="margin:6px 0 0">${tendencia(semanas)}</p>` : ''}`
    : '<p class="muted">Ainda sem questões respondidas nas últimas 8 semanas.</p>'}
  </section>`;
}
