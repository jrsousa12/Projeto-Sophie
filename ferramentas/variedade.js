// Motor de variedade: conta quantas versões diferentes (enunciados distintos) cada tipo de questão gera.
//   node ferramentas/variedade.js            → resumo aqui, tabela completa em relatorios/variedade.md
//   node ferramentas/variedade.js <trilha>   → só uma trilha (ex.: fatorial)
// Meta do banco sem repetição: todo tipo com 15+ versões (PLANO.md, Etapa 2). Só mede; nunca altera questões.
import { writeFileSync, mkdirSync } from 'node:fs';
import { TRILHAS, NIVEIS } from '../app-conta-comigo/js/content/index.js';
import { plain } from '../app-conta-comigo/js/util.js';

const raiz = new URL('..', import.meta.url).pathname;
export const META = 15;
const AMOSTRAS = 4000; // sorteios por tipo
const TETO = 999; // acima disso, conta como "999+"

// Conta enunciados distintos de um gerador (para cedo quando passa do teto).
export function contarVersoes(g, amostras = AMOSTRAS) {
  const vistos = new Set();
  for (let i = 0; i < amostras && vistos.size <= TETO; i++) vistos.add(plain(g().prompt));
  return vistos.size;
}

export function medir(filtro) {
  const linhas = [];
  for (const t of TRILHAS) {
    if (!t.ativa || (filtro && t.id !== filtro)) continue;
    for (const nivel of Object.keys(NIVEIS)) {
      for (const g of t.geradores[nivel] || []) {
        linhas.push({ trilha: t.id, nivel, nome: g.name, versoes: contarVersoes(g) });
      }
    }
  }
  return linhas;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const filtro = process.argv[2];
  const linhas = medir(filtro);
  const pobres = linhas.filter((l) => l.versoes < META).sort((a, b) => a.versoes - b.versoes);
  const fmt = (n) => (n > TETO ? `${TETO}+` : String(n));
  const md = ['# Variedade dos tipos de questão', '', '> Gerado por `npm run variedade`. Não editar à mão.', '',
    `Meta: ${META}+ versões por tipo. Abaixo da meta: **${pobres.length}** de ${linhas.length}.`, '',
    '| Trilha | Nível | Tipo | Versões | |', '|---|---|---|---|---|'];
  for (const l of linhas) md.push(`| ${l.trilha} | ${l.nivel} | \`${l.nome}\` | ${fmt(l.versoes)} | ${l.versoes < META ? '⚠️' : '✔'} |`);
  mkdirSync(`${raiz}relatorios`, { recursive: true });
  writeFileSync(`${raiz}relatorios/variedade.md`, md.join('\n') + '\n');
  const porTrilha = {};
  for (const l of pobres) porTrilha[l.trilha] = (porTrilha[l.trilha] || 0) + 1;
  console.log(`Tipos: ${linhas.length}. Abaixo de ${META} versões: ${pobres.length}` +
    (pobres.length ? ` (${Object.entries(porTrilha).map(([k, v]) => `${k} ${v}`).join(', ')})` : '') + '.');
  for (const l of pobres.slice(0, 8)) console.log(`  ${l.versoes} → ${l.trilha}/${l.nivel} ${l.nome}`);
  if (pobres.length > 8) console.log(`  … e mais ${pobres.length - 8} (ver relatorios/variedade.md)`);
}
