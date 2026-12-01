// Motor do banco à mão (Proposta A): monta o relatório de revisão do dono.
//   npm run banco  → resumo aqui; questões completas em relatorios/banco.md
// Cada questão aparece com enunciado, alternativas (A a E), gabarito e resolução.
// Para aprovar, o dono diz os códigos (ex.: fat-b1) e o Claude troca revisada: false por true.
import { writeFileSync, mkdirSync } from 'node:fs';
import { TRILHAS, NIVEIS } from '../app-conta-comigo/js/content/index.js';
import { plain } from '../app-conta-comigo/js/util.js';
import { respostaTexto } from '../app-conta-comigo/js/quiz.js';

const raiz = new URL('..', import.meta.url).pathname;
const TIPO = { mc: 'múltipla escolha', num: 'resposta numérica', frac: 'resposta em fração' };

// Tabela HTML vira tabela em Markdown; o resto vira texto simples.
function texto(html) {
  const tabela = (t) => {
    const linhas = [...t.matchAll(/<tr>(.*?)<\/tr>/gs)].map((m) => [...m[1].matchAll(/<t[hd]>(.*?)<\/t[hd]>/g)].map((c) => plain(c[1])));
    const [cab, ...corpo] = linhas;
    return `\n\n| ${cab.join(' | ')} |\n|${cab.map(() => '---').join('|')}|\n${corpo.map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
  };
  return html.split(/(<table[\s\S]*?<\/table>)/).map((p) => (p.startsWith('<table') ? tabela(p) : plain(p))).join('');
}

function questao(q) {
  const l = [`### ${q.revisada ? '✅' : '⏳'} ${q.id} · ${TIPO[q.type]}`, '', texto(q.prompt), ''];
  if (q.options) q.options.forEach((o, i) => l.push(`${'ABCDE'[i]}) ${o}${o === q.answer ? '  ← **certa**' : ''}`, ''));
  l.push(`**Gabarito:** ${respostaTexto(q)}`, '', `**Resolução:** ${texto(q.solution)}`, '');
  return l.join('\n');
}

function main() {
  const linhas = ['# Banco de questões escritas à mão — revisão do dono', '',
    `Gerado em ${new Date().toLocaleString('pt-BR')}. Não editar à mão.`, '',
    '✅ = aprovada (já aparece no app) · ⏳ = aguardando sua revisão.',
    'Para aprovar, diga os códigos (ex.: "aprovo fat-b1, fat-b2"). Para mudar algo, diga o código e o que trocar.',
    'No app, as alternativas aparecem embaralhadas; aqui a certa está marcada.', ''];
  let total = 0, ok = 0;
  const resumo = [];
  for (const t of TRILHAS.filter((x) => x.ativa)) {
    const porNivel = [];
    for (const [nivel, { nome }] of Object.entries(NIVEIS)) {
      const lista = t.banco?.[nivel] || [];
      const aprov = lista.filter((q) => q.revisada).length;
      total += lista.length; ok += aprov;
      porNivel.push(`${nome} ${aprov}/${lista.length}`);
      linhas.push(`## ${t.titulo} · ${nome} (${aprov} de ${lista.length} aprovadas)`, '', ...lista.map(questao));
    }
    resumo.push(`  ${t.titulo}: ${porNivel.join(', ')}`);
  }
  mkdirSync(`${raiz}relatorios`, { recursive: true });
  writeFileSync(`${raiz}relatorios/banco.md`, linhas.join('\n'));
  console.log(`Banco à mão: ${total} questões, ${ok} aprovadas, ${total - ok} aguardando revisão.`);
  console.log(resumo.join('\n'));
  console.log('Para revisar: relatorios/banco.md');
}

main();
