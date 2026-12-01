// Estrutura do app: lista offline do sw.js, links do HTML e importações entre módulos.
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const ler = (f) => readFileSync(join(raiz, f), 'utf8');
const todos = (d) => readdirSync(join(raiz, d)).flatMap((n) => {
  const f = join(d, n);
  return statSync(join(raiz, f)).isDirectory() ? todos(f) : [f];
});

// 1) Todo arquivo do app está na lista offline, e todo item da lista existe.
const sw = ler('sw.js');
const lista = [...sw.slice(sw.indexOf('['), sw.indexOf('];')).matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((f) => f !== './');
for (const f of lista) assert.ok(existsSync(join(raiz, f)), `sw.js lista um arquivo que não existe: ${f}`);
const app = [...todos('js'), ...todos('css'), ...todos('icons')].filter((f) => /\.(js|css|png|svg)$/.test(f));
for (const f of app) assert.ok(lista.includes(f), `falta no sw.js (modo offline): ${f}`);

// 2) Arquivos citados no HTML existem.
for (const h of ['index.html', 'painel.html', 'imprimir.html', 'professor/index.html']) {
  for (const [, f] of ler(h).matchAll(/(?:href|src)="([^"#:]+)"/g)) assert.ok(existsSync(join(raiz, dirname(h), f)), `${h} aponta para ${f}, que não existe`);
}

// 3) Toda importação relativa entre módulos aponta para um arquivo que existe.
for (const f of todos('js').filter((x) => x.endsWith('.js'))) {
  for (const [, imp] of ler(f).matchAll(/from '(\.[^']+)'/g)) {
    assert.ok(existsSync(join(raiz, normalize(join(dirname(f), imp)))), `${f} importa ${imp}, que não existe`);
  }
}

// 4) Limite do protocolo-token: nenhum arquivo de código acima de 300 linhas.
for (const f of [...todos('js'), ...todos('css'), ...todos('tests'), ...todos('ferramentas')].filter((x) => /\.(c?js|css)$/.test(x))) {
  const n = ler(f).split('\n').length - 1;
  assert.ok(n <= 300, `${f} tem ${n} linhas (limite 300): propor divisão ao dono`);
}

console.log(`OK estrutura: ${lista.length} arquivos na lista offline, ${app.length} arquivos do app conferidos.`);
