// Motor do catálogo: gera CATALOGO.md com tudo o que já existe (trilhas, lições, geradores,
// habilidades, jogos e medalhas), para achar o que reaproveitar sem abrir os arquivos de conteúdo.
//   node ferramentas/catalogo.js            → regenera CATALOGO.md
//   node ferramentas/catalogo.js --conferir → só confere; sai com erro se o catálogo estiver desatualizado
// CATALOGO.md é GERADO: não editar à mão.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const raiz = new URL('..', import.meta.url).pathname;

// Sorteio com semente fixa: os exemplos de enunciado saem sempre iguais.
let semente = 42;
Math.random = () => {
  semente = (semente + 0x6d2b79f5) | 0;
  let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const { TRILHAS, NIVEIS, SKILLS } = await import('../app-conta-comigo/js/content/index.js');
const { plain } = await import('../app-conta-comigo/js/util.js');
const { MEDALHAS } = await import('../app-conta-comigo/js/store.js');

const curto = (s, n = 90) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

function gerar() {
  const L = ['# Catálogo do conteúdo', '', '> Gerado por `npm run catalogo`. Não editar à mão.', ''];
  for (const t of TRILHAS) {
    L.push(`## ${t.titulo} (\`${t.id}\`)${t.ativa ? '' : ' — em breve'}`, '');
    if (!t.ativa) continue;
    L.push('**Lições**', '');
    for (const l of t.licoes) L.push(`- \`${l.id}\` ${l.titulo} — ${l.resumo}`);
    L.push('', '**Exercícios** (gerador → habilidade: exemplo)', '');
    const mod = t.geradores || {};
    for (const nivel of Object.keys(NIVEIS)) {
      L.push(`- ${NIVEIS[nivel].nome}:`);
      for (const g of mod[nivel] || []) {
        const q = g();
        L.push(`  - \`${g.name}\` → ${SKILLS[q.skill] || q.skill} (${q.type}): ${curto(plain(q.prompt))}`);
      }
    }
    L.push('');
  }
  L.push('## Habilidades', '', ...Object.entries(SKILLS).map(([k, v]) => `- \`${k}\` ${v}`), '');
  const jogos = readdirSync(`${raiz}app-conta-comigo/js/games`).filter((f) => f.endsWith('.js')).sort();
  L.push('## Jogos', '', ...jogos.map((f) => `- \`app-conta-comigo/js/games/${f}\` — ${readFileSync(`${raiz}app-conta-comigo/js/games/${f}`, 'utf8').split('\n')[0].replace(/^\/\/\s*Jogo:\s*/, '')}`), '');
  L.push('## Medalhas', '', ...MEDALHAS.map((m) => `- ${m.icon} \`${m.id}\` ${m.nome} — ${m.desc}`), '');
  return L.join('\n');
}

const arq = `${raiz}CATALOGO.md`;
const novo = gerar();
const atual = existsSync(arq) ? readFileSync(arq, 'utf8') : '';
if (process.argv.includes('--conferir')) {
  console.log(novo === atual ? 'OK catálogo: em dia' : 'FALHOU catálogo: desatualizado (rode npm run catalogo)');
  process.exit(novo === atual ? 0 : 1);
}
writeFileSync(arq, novo);
console.log(novo === atual ? 'Catálogo já estava em dia.' : `CATALOGO.md atualizado (${novo.split('\n').length} linhas).`);
