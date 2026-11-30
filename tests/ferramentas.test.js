// Ferramentas: barra de contexto, lista offline do sw.js e catálogo (gerados em dia).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { montarSw, listaEsperada } from '../ferramentas/offline.js';

const raiz = new URL('..', import.meta.url).pathname;
const rodar = (cmd, args, entrada) => spawnSync(cmd, args, { cwd: raiz, input: entrada, encoding: 'utf8' });

// Barra de contexto (.claude/hooks/barra-contexto.sh): precisa do jq
if (rodar('jq', ['--version']).status === 0) {
  const barra = (json) => rodar('bash', ['.claude/hooks/barra-contexto.sh'], json).stdout.trim();
  assert.equal(barra('{"model":{"display_name":"Opus"},"context_window":{"used_percentage":20.4}}'), 'Opus | contexto: 20%');
  assert.match(barra('{"model":{"display_name":"Opus"},"context_window":{"used_percentage":63}}'), /pense em \/compact/);
  assert.match(barra('{"model":{"display_name":"Opus"},"context_window":{"used_percentage":85}}'), /use \/compact ou \/clear/);
  assert.equal(barra('{"model":{"display_name":"Opus"}}'), 'Opus | contexto: ?');
  const cfg = JSON.parse(rodar('cat', ['.claude/settings.json']).stdout);
  assert.match(cfg.statusLine.command, /barra-contexto\.sh/);
}

// Lista offline: o bloco gerado troca só a lista e detecta quando está desatualizada
const sw = "const CACHE = 'x';\nconst ARQUIVOS = [\n  'velho.js',\n];\nself.addEventListener();";
const { mudou, novo } = montarSw(sw, ['./', 'a.js']);
assert.ok(mudou);
assert.equal(novo, "const CACHE = 'x';\nconst ARQUIVOS = [\n  './',\n  'a.js',\n];\nself.addEventListener();");
assert.equal(montarSw(novo, ['./', 'a.js']).mudou, false);
assert.ok(listaEsperada().includes('js/app.js') && listaEsperada().includes('icons/icon-512.png'));
assert.equal(rodar('node', ['ferramentas/offline.js', '--conferir']).status, 0, 'lista do sw.js desatualizada: rode npm run offline');

// Catálogo em dia com o conteúdo
assert.equal(rodar('node', ['ferramentas/catalogo.js', '--conferir']).status, 0, 'CATALOGO.md desatualizado: rode npm run catalogo');

console.log('OK ferramentas: barra de contexto, lista offline e catálogo em dia.');
