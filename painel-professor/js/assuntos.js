// App do professor: os 3 assuntos com mais erros e o atalho "mandar tarefa sobre isso".
import { esc, pct } from '../../app-conta-comigo/js/util.js';

// sk = { habilidade: [certas, tentativas] } → as n com mais erros (empate: menor acerto primeiro).
export function maisErros(sk, n = 3) {
  return Object.entries(sk || {})
    .map(([k, [c = 0, t = 0]]) => ({ k, c, t, erros: t - c, p: pct(c, t) }))
    .filter((s) => s.erros > 0)
    .sort((a, b) => b.erros - a.erros || a.p - b.p)
    .slice(0, n);
}

// Em quais trilhas e níveis a habilidade aparece (HAB = habilidades(TRILHAS)).
export function ondeEsta(skill, HAB) {
  const tr = [], nv = new Set();
  for (const [t, niveis] of Object.entries(HAB)) {
    const achados = Object.entries(niveis).filter(([, sks]) => sks.includes(skill)).map(([n]) => n);
    if (achados.length) { tr.push(t); achados.forEach((n) => nv.add(n)); }
  }
  return { tr, nv: [...nv] };
}

// Link da aba Tarefas já preenchida com o aluno e o assunto; e a leitura dele.
export const linkAssunto = (aluno, skill) => `#/tarefas?al=${encodeURIComponent(aluno)}&sk=${encodeURIComponent(skill)}`;
export function lerLink(hash) {
  const q = new URLSearchParams(String(hash).split('?')[1] || '');
  return q.get('sk') ? { al: q.get('al') || '', sk: q.get('sk') } : null;
}

export function secaoAssuntos(r, SKILLS) {
  const top = maisErros(r.sk);
  return `<section class="card full">
    <h2>🎯 Assuntos com mais erros</h2>
    ${top.length ? `<ol class="assuntos">
      ${top.map((s) => `<li>
        <div><b>${esc(SKILLS[s.k] || s.k)}</b>
          <small class="muted">${s.erros} ${s.erros === 1 ? 'erro' : 'erros'} em ${s.t} ${s.t === 1 ? "tentativa" : "tentativas"} · acerto ${s.p}%</small></div>
        <a class="btn" href="${linkAssunto(r.n, s.k)}">📋 Mandar tarefa sobre isso</a>
      </li>`).join('')}
    </ol>
    <p class="small muted">O botão abre a aba Tarefas já com a trilha, os níveis e o assunto marcados. É só conferir e gerar o link.</p>`
    : '<p class="muted">Nenhum erro registrado ainda. 🎉</p>'}
  </section>`;
}
