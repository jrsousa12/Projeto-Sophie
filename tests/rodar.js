// Roda os testes e mostra só o resumo.
//   node tests/rodar.js          → testes rápidos (conteúdo e estrutura)
//   node tests/rodar.js --mudou  → só os testes ligados aos arquivos alterados (git), pelo tests/mapa.json
//   node tests/rodar.js --tudo   → todos, inclusive os do navegador (*.test.cjs; antes de publicar)
import { execSync, spawnSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const pasta = new URL('.', import.meta.url).pathname;
const { rapidos, mapa } = JSON.parse(readFileSync(pasta + 'mapa.json', 'utf8'));
const modo = process.argv[2] || '';

let testes;
if (modo === '--tudo') testes = [...rapidos, ...readdirSync(pasta).filter((f) => f.endsWith('.test.cjs')).sort()];
else if (modo === '--mudou') {
  const git = (c) => execSync(c, { cwd: pasta + '..', encoding: 'utf8' }).split('\n').filter(Boolean);
  const mudados = [...new Set([...git('git diff --name-only HEAD'), ...git('git ls-files --others --exclude-standard')])];
  testes = new Set();
  for (const f of mudados) {
    if (f.startsWith('tests/') && /\.test\.c?js$/.test(f)) testes.add(f.slice(6)); // o próprio teste mudou
    for (const [chave, lista] of Object.entries(mapa)) if (f.startsWith(chave)) lista.forEach((t) => testes.add(t));
  }
  testes = [...testes].filter((t) => existsSync(pasta + t));
  console.log(`${mudados.length} arquivo(s) alterado(s) → ${testes.length ? testes.join(', ') : 'nenhum teste ligado'}`);
} else testes = rapidos;

let falhou = false;
for (const t of testes) {
  let r = spawnSync('node', [pasta + t], { encoding: 'utf8' });
  // Teste de navegador pode tropeçar por lentidão da máquina: tenta de novo uma vez e avisa.
  let segunda = false;
  if (r.status !== 0 && t.endsWith('.cjs')) { r = spawnSync('node', [pasta + t], { encoding: 'utf8' }); segunda = r.status === 0; }
  const saida = (r.stdout + r.stderr).trim().split('\n');
  if (r.status === 0) console.log(saida.at(-1) + (segunda ? ' (passou na 2ª tentativa: instável)' : ''));
  else { falhou = true; console.log(`FALHOU ${t}:\n` + saida.filter((l) => /Error|FALHOU|falta|!==|expected|actual|^- /.test(l)).slice(0, 8).join('\n')); }
}
process.exit(falhou ? 1 : 0);
