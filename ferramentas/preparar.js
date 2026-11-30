// Comando único antes de publicar: roda tudo em ordem e mostra só o resumo de cada etapa.
//   npm run preparar
import { spawnSync } from 'node:child_process';

const ETAPAS = [
  ['Lista offline', ['ferramentas/offline.js']],
  ['Catálogo', ['ferramentas/catalogo.js']],
  ['Ícones', ['ferramentas/icones.cjs', '--conferir']],
  ['Motor de teoria', ['ferramentas/teoria.js']],
  ['Todos os testes', ['tests/rodar.js', '--tudo']],
];

const raiz = new URL('..', import.meta.url).pathname;
let falhou = false;
for (const [nome, args] of ETAPAS) {
  const r = spawnSync('node', args, { cwd: raiz, encoding: 'utf8' });
  const linhas = (r.stdout + r.stderr).trim().split('\n').filter(Boolean);
  console.log(`${r.status === 0 ? '✔' : '✘'} ${nome}`);
  for (const l of linhas.slice(-6)) console.log('   ' + l);
  if (r.status !== 0) { falhou = true; break; }
}
console.log(falhou ? '\nParou na etapa com ✘. Corrija antes de publicar.' : '\nTudo pronto para publicar.');
process.exit(falhou ? 1 : 0);
