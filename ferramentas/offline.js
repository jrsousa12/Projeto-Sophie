// Motor da lista offline: escreve no sw.js de cada app a lista de arquivos guardados para funcionar sem internet.
//   node ferramentas/offline.js            → atualiza as listas (e a versão do cache do app cuja lista mudou)
//   node ferramentas/offline.js --conferir → só confere; sai com erro se alguma lista estiver desatualizada
// O bloco entre "const ARQUIVOS = [" e "];" de app-conta-comigo/sw.js e painel-professor/sw.js é GERADO: não editar à mão.
// O app do professor também guarda os arquivos da aluna que ele usa (trilhas, util…): achados pelas importações.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, normalize, relative } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
export const APPS = {
  'app-conta-comigo': ['./', 'index.html', 'manifest.json'],
  'painel-professor': ['./', 'index.html', 'imprimir.html', 'manifest.json'],
};
const PASTAS = ['css', 'js', 'icons'];
const EXTENSOES = /\.(js|css|png|svg)$/;

const todos = (d) => (existsSync(join(raiz, d)) ? readdirSync(join(raiz, d)).sort().flatMap((n) => {
  const f = join(d, n);
  return statSync(join(raiz, f)).isDirectory() ? todos(f) : [f];
}) : []);

// Arquivos de fora da pasta do app que ele usa: links do HTML e importações (seguidas em cadeia).
function deFora(app) {
  const achados = new Set();
  const fila = [];
  const ver = (de, alvo) => {
    const f = normalize(join(dirname(de), alvo));
    if (f.startsWith(app + '/') || !existsSync(join(raiz, f))) return;
    if (!achados.has(f)) { achados.add(f); if (f.endsWith('.js')) fila.push(f); }
  };
  for (const h of APPS[app].filter((x) => x.endsWith('.html'))) {
    for (const [, a] of readFileSync(join(raiz, app, h), 'utf8').matchAll(/(?:href|src)="(\.\.\/[^"#]+)"/g)) ver(join(app, h), a);
  }
  const imports = (f) => [...readFileSync(join(raiz, f), 'utf8').matchAll(/(?:from|import)\s*\(?\s*'(\.[^']+)'/g)].map((m) => m[1]);
  for (const f of todos(join(app, 'js')).filter((x) => x.endsWith('.js'))) imports(f).forEach((a) => ver(f, a));
  while (fila.length) { const f = fila.pop(); imports(f).forEach((a) => ver(f, a)); }
  return [...achados].sort().map((f) => relative(app, f));
}

export function listaEsperada(app = 'app-conta-comigo') {
  const proprios = PASTAS.flatMap((p) => todos(join(app, p))).filter((f) => EXTENSOES.test(f)).map((f) => relative(app, f));
  return [...APPS[app], ...proprios, ...deFora(app)];
}

export function montarSw(sw, lista) {
  const ini = sw.indexOf('const ARQUIVOS = [');
  const fim = sw.indexOf('];', ini) + 2;
  if (ini < 0 || fim < 2) throw new Error('sw.js sem o bloco "const ARQUIVOS = [ ... ];"');
  const bloco = ['const ARQUIVOS = [', ...lista.map((f) => `  '${f}',`), '];'].join('\n');
  return { mudou: sw.slice(ini, fim) !== bloco, novo: sw.slice(0, ini) + bloco + sw.slice(fim) };
}

function main() {
  const conferir = process.argv.includes('--conferir');
  let falhou = false;
  for (const app of Object.keys(APPS)) {
    const arq = join(raiz, app, 'sw.js');
    const lista = listaEsperada(app);
    const { mudou, novo } = montarSw(readFileSync(arq, 'utf8'), lista);
    if (conferir) {
      if (mudou) { falhou = true; console.log(`FALHOU offline: lista de ${app}/sw.js desatualizada (rode npm run offline)`); }
      continue;
    }
    if (!mudou) { console.log(`Lista offline de ${app} já estava em dia (${lista.length} arquivos).`); continue; }
    // Lista mudou → nova versão do cache, para o celular apagar a cópia antiga.
    const comVersao = novo.replace(/const CACHE = '([a-z-]+)-v(\d+)'/, (_, n, v) => `const CACHE = '${n}-v${+v + 1}'`);
    writeFileSync(arq, comVersao);
    console.log(`Lista offline de ${app} atualizada: ${lista.length} arquivos; ${comVersao.match(/const CACHE = '([^']+)'/)[1]}.`);
  }
  if (conferir) {
    if (!falhou) console.log(`OK offline: listas em dia (${Object.keys(APPS).map((a) => `${a} ${listaEsperada(a).length}`).join(', ')})`);
    process.exit(falhou ? 1 : 0);
  }
}

if (process.argv[1]?.endsWith('offline.js')) main();
