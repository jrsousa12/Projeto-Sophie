// Motor da lista offline: escreve no sw.js a lista de arquivos guardados para o app funcionar sem internet.
//   node ferramentas/offline.js            → atualiza a lista (e a versão do cache, se a lista mudou)
//   node ferramentas/offline.js --conferir → só confere; sai com erro se a lista estiver desatualizada
// O bloco entre "const ARQUIVOS = [" e "];" no sw.js é GERADO: não editar à mão.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const FIXOS = ['./', 'index.html', 'painel.html', 'imprimir.html', 'manifest.json', 'professor/index.html', 'professor/manifest.json'];
const PASTAS = ['css', 'js', 'icons'];
const EXTENSOES = /\.(js|css|png|svg)$/;

const todos = (d) => readdirSync(join(raiz, d)).sort().flatMap((n) => {
  const f = join(d, n);
  return statSync(join(raiz, f)).isDirectory() ? todos(f) : [f];
});

export function listaEsperada() {
  return [...FIXOS, ...PASTAS.flatMap(todos).filter((f) => EXTENSOES.test(f))];
}

export function montarSw(sw, lista) {
  const ini = sw.indexOf('const ARQUIVOS = [');
  const fim = sw.indexOf('];', ini) + 2;
  if (ini < 0 || fim < 2) throw new Error('sw.js sem o bloco "const ARQUIVOS = [ ... ];"');
  const bloco = ['const ARQUIVOS = [', ...lista.map((f) => `  '${f}',`), '];'].join('\n');
  return { mudou: sw.slice(ini, fim) !== bloco, novo: sw.slice(0, ini) + bloco + sw.slice(fim) };
}

function main() {
  const arq = join(raiz, 'sw.js');
  const sw = readFileSync(arq, 'utf8');
  const lista = listaEsperada();
  const { mudou, novo } = montarSw(sw, lista);
  if (process.argv.includes('--conferir')) {
    console.log(mudou ? 'FALHOU offline: lista do sw.js desatualizada (rode npm run offline)' : `OK offline: ${lista.length} arquivos na lista`);
    process.exit(mudou ? 1 : 0);
  }
  if (!mudou) return console.log(`Lista offline já estava em dia (${lista.length} arquivos).`);
  // Lista mudou → nova versão do cache, para o celular apagar a cópia antiga.
  const comVersao = novo.replace(/conta-comigo-v(\d+)/, (_, v) => `conta-comigo-v${+v + 1}`);
  writeFileSync(arq, comVersao);
  console.log(`Lista offline atualizada: ${lista.length} arquivos; ${comVersao.match(/conta-comigo-v\d+/)[0]}.`);
}

if (process.argv[1]?.endsWith('offline.js')) main();
