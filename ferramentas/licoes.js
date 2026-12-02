// Motor das lições: monta o relatório de revisão do dono.
//   npm run licoes  → resumo aqui; lições completas em relatorios/licoes.md
// Cada lição aparece cartão por cartão: textos, perguntas rápidas (com a certa marcada), peças, colinha e teste rápido.
import { writeFileSync, mkdirSync } from 'node:fs';
import { TRILHAS } from '../app-conta-comigo/js/content/index.js';
import { texto } from './texto-md.js';

const raiz = new URL('..', import.meta.url).pathname;

const PECA = {
  fatorial: (p) => `🎛️ **Peça:** controle deslizante de n = 0 a ${p.max ?? 10} (começa em ${p.inicio ?? 3}), com ${p.objeto ?? '📚'} e a conta de n!.`,
  arvore: (p) => `🌳 **Peça:** árvore de possibilidades — ${p.etapas.map((e) => `${e.nome} (${e.itens.join(', ')})`).join(' → ')}.`,
  dados: (p) => `🎲 **Peça:** tabela 6 × 6 de dois dados. Desafios: ${p.desafios.map((d) => `“${d.texto}”`).join(', ')}.`,
};

// Mantém as quebras do HTML: parágrafos, itens de lista e <br> viram linhas no Markdown.
function bloco(html) {
  if (/<table/.test(html)) return html.split(/(<table[\s\S]*?<\/table>)/).map((p) => (p.startsWith('<table') ? texto(p) : bloco(p))).join('\n');
  return html
    .replace(/<li>/g, '\u0003').split(/<\/(?:p|div|li|h3|ul)>/)
    .map((par) => par.split(/<br\s*\/?>/).map((l) => texto(l).trim()).filter(Boolean).join('  \n'))
    .filter(Boolean)
    .map((par) => par.replace(/\u0003\s*/g, '- '))
    .join('\n\n');
}

function pergunta(q, rotulo) {
  const l = [`**${rotulo}:** ${texto(q.prompt)}`, ''];
  q.options.forEach((o, i) => l.push(`${'ABCD'[i]}) ${texto(String(o))}${String(o) === String(q.answer) ? '  ← **certa**' : ''}`, ''));
  l.push(`*Resolução:* ${texto(q.solution)}`, '');
  return l.join('\n');
}

function licao(l, i) {
  const linhas = [`### ${l.id} · Lição ${i + 1}: ${l.titulo}`, '', `*${l.resumo}*`, ''];
  if (!l.cartoes) {
    linhas.push('⏳ Ainda em texto corrido (formato antigo).', '', bloco(l.html), '');
  } else {
    l.cartoes.forEach((c, k) => {
      linhas.push(`**Cartão ${k + 1}${c.titulo ? ` — ${c.titulo}` : ''}**`, '');
      if (c.pergunta) linhas.push(pergunta(c.pergunta, '🤔 Pergunta rápida'));
      else linhas.push(bloco(c.html), '');
      if (c.peca) linhas.push(PECA[c.peca.tipo](c.peca), '');
    });
    linhas.push('**📌 Colinha**', '', bloco(l.colinha), '');
  }
  linhas.push(pergunta(l.check, '✅ Teste rápido (vale XP)'), '---', '');
  return linhas.join('\n');
}

function main() {
  const linhas = ['# Lições — revisão do dono', '',
    `Gerado em ${new Date().toLocaleString('pt-BR')}. Não editar à mão.`, '',
    'Cada lição aparece cartão por cartão, como no app. Para mudar algo, diga o código da lição, o cartão e o que trocar (ex.: "f2, cartão 3: trocar o exemplo").',
    'No app, as alternativas aparecem embaralhadas; aqui a certa está marcada.', ''];
  const resumo = [];
  let total = 0, novas = 0;
  for (const t of TRILHAS.filter((x) => x.ativa)) {
    const emCartoes = t.licoes.filter((l) => l.cartoes).length;
    total += t.licoes.length; novas += emCartoes;
    resumo.push(`  ${t.titulo}: ${emCartoes}/${t.licoes.length} em cartões`);
    linhas.push(`## ${t.titulo} (${emCartoes} de ${t.licoes.length} em cartões)`, '', ...t.licoes.map(licao));
  }
  mkdirSync(`${raiz}relatorios`, { recursive: true });
  writeFileSync(`${raiz}relatorios/licoes.md`, linhas.join('\n'));
  console.log(`Lições: ${total}, ${novas} em cartões, ${total - novas} ainda em texto corrido.`);
  console.log(resumo.join('\n'));
  console.log('Para revisar: relatorios/licoes.md');
}

main();
