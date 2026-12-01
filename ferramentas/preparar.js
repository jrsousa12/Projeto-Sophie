// Comando único antes de publicar: roda tudo em ordem e mostra só o resumo de cada etapa.
//   npm run preparar  → atualiza os gerados (lista offline, catálogo) e confere tudo
//   npm run conferir  → só confere, sem mudar arquivo nenhum (é o que o GitHub roda a cada envio)
import { spawnSync } from 'node:child_process';

const conferir = process.argv.includes('--conferir');
const so = (args) => (conferir ? [...args, '--conferir'] : args);
const ETAPAS = [
  ['Lista offline', so(['ferramentas/offline.js'])],
  ['Catálogo', so(['ferramentas/catalogo.js'])],
  ['Ícones', ['ferramentas/icones.cjs', '--conferir']],
  ['Motor de teoria', ['ferramentas/teoria.js']],
  ['Banco à mão (relatório de revisão)', ['ferramentas/banco.js']],
  ['Lições (relatório de revisão)', ['ferramentas/licoes.js']],
  ['Varredura do código', ['ferramentas/varrer.js']],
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
if (falhou) console.log(conferir ? '\nAlgo falhou: rode npm run preparar no computador e veja a etapa com ✘.' : '\nParou na etapa com ✘. Corrija antes de publicar.');
else console.log(conferir ? '\nTudo conferido.' : '\nTudo pronto para publicar.');
process.exit(falhou ? 1 : 0);
