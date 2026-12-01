// Motor de varredura (ferramentas/varrer.js): acha o que não pode ser publicado e corrige o que é seguro.
import assert from 'node:assert/strict';
import { varrerTexto, corrigirTexto } from '../ferramentas/varrer.js';

const msgs = (nome, texto, existe) => varrerTexto(nome, texto, existe).map((a) => `${a.nivel} ${a.linha} ${a.msg}`);
const tem = (nome, texto, trecho, existe) => assert.ok(msgs(nome, texto, existe).some((m) => m.includes(trecho)), `${nome}: esperava "${trecho}"`);

// Problemas
tem('app-conta-comigo/js/a.js', 'const x = 1;  \n', 'espaço no fim');
tem('app-conta-comigo/js/a.js', 'const x = 1;', 'quebra de linha no fim');
tem('css/a.css', '\tcolor: red;\n', 'tabulação');
tem('app-conta-comigo/js/a.js', 'console.log(1);\n', 'console.log');
tem('app-conta-comigo/js/a.js', '  debugger;\n', 'debugger');
tem('README.md', '<<<<<<< HEAD\n', 'conflito');
tem('app-conta-comigo/js/a.js', `const t = '${'ghp_' + 'a'.repeat(36)}';\n`, 'token do GitHub');
tem('app-conta-comigo/js/a.js', `const k = '${'sk-' + 'b'.repeat(30)}';\n`, 'chave de API');
tem('app-conta-comigo/js/a.js', "const pass" + "word = 'segredo123';\n", 'senha');
tem('NOTAS.md', 'falar com fulano' + '@gmail.com\n', 'e-mail');
tem('NOTAS.md', 'veja [aqui](nao-existe.md)\n', 'link quebrado', () => false);
tem('app-conta-comigo/js/a.js', '// TOD' + 'O: terminar\n', 'pendência');

// O que é permitido
assert.deepEqual(msgs('app-conta-comigo/js/a.js', 'const x = 1;\n'), []);
assert.deepEqual(msgs('tests/a.test.js', 'console.log("OK");\n'), [], 'console.log em teste é permitido');
assert.deepEqual(msgs('NOTAS.md', 'linha com quebra  \n'), [], 'espaço no fim em .md é quebra de linha');
assert.deepEqual(msgs('README.md', '[site](https://exemplo.com) e [tópico](#topo)\n', () => false), [], 'links externos e âncoras não são conferidos');
assert.deepEqual(msgs('README.md', 'Co-Authored-By: x <noreply@anthropic.com>\n'), [], 'e-mail noreply é permitido');
assert.deepEqual(msgs('README.md', '[catálogo](CATALOGO.md)\n', (f) => f === 'CATALOGO.md'), []);
assert.deepEqual(msgs('js/content/CLAUDE.md', '[raiz](../../CLAUDE.md)\n', (f) => f === 'CLAUDE.md'), [], 'link relativo à pasta do arquivo');

// Correção automática
assert.equal(corrigirTexto('app-conta-comigo/js/a.js', 'a  \nb\t'), 'a\nb\n');
assert.equal(corrigirTexto('NOTAS.md', 'a  \nb'), 'a  \nb\n', '.md mantém os espaços do fim');

console.log('OK varrer: segredos, e-mails, conflitos, console.log, links, espaços e correção automática.');
