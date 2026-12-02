// Ferramentas: barra de contexto, trava dos gerados, lista offline, catálogo, ícones e molde de trilha nova.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, cpSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { criarTrilha } from '../ferramentas/nova-trilha.js';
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

  // Trava dos gerados (.claude/hooks/trava-gerados.sh): 2 = bloqueia, 0 = libera
  assert.match(JSON.stringify(cfg.hooks.PreToolUse), /trava-gerados\.sh/);
  const trava = (tool_name, rel, extra = {}) => rodar('bash', ['.claude/hooks/trava-gerados.sh'],
    JSON.stringify({ tool_name, tool_input: { file_path: raiz + rel, ...extra } })).status;
  assert.equal(trava('Edit', 'CATALOGO.md', { old_string: 'a' }), 2);
  assert.equal(trava('Write', 'relatorios/teoria.md'), 2);
  assert.equal(trava('Edit', 'app-conta-comigo/icons/icon-192.png'), 2);
  assert.equal(trava('Write', 'app-conta-comigo/sw.js'), 2);
  assert.equal(trava('Edit', 'painel-professor/sw.js', { old_string: "  'js/app.js'," }), 2);
  assert.equal(trava('MultiEdit', 'app-conta-comigo/sw.js', { edits: [{ old_string: 'const ARQUIVOS = [' }] }), 2);
  assert.equal(trava('Edit', 'app-conta-comigo/sw.js', { old_string: "self.addEventListener('fetch'" }), 0);
  assert.equal(trava('Edit', 'app-conta-comigo/icons/icon.svg', { old_string: 'a' }), 0);
  assert.equal(trava('Write', 'app-conta-comigo/js/app.js'), 0);
  assert.equal(trava('Edit', 'sw.js', { old_string: 'a' }), 0, 'sw.js da raiz (limpeza) não é gerado');
}

// Lista offline: o bloco gerado troca só a lista e detecta quando está desatualizada
const sw = "const CACHE = 'x';\nconst ARQUIVOS = [\n  'velho.js',\n];\nself.addEventListener();";
const { mudou, novo } = montarSw(sw, ['./', 'a.js']);
assert.ok(mudou);
assert.equal(novo, "const CACHE = 'x';\nconst ARQUIVOS = [\n  './',\n  'a.js',\n];\nself.addEventListener();");
assert.equal(montarSw(novo, ['./', 'a.js']).mudou, false);
assert.ok(listaEsperada('app-conta-comigo').includes('js/app.js') && listaEsperada('app-conta-comigo').includes('icons/icon-512.png'));
const prof = listaEsperada('painel-professor');
assert.ok(prof.includes('js/tarefas.js') && prof.includes('../app-conta-comigo/js/content/index.js') && prof.includes('../app-conta-comigo/css/base.css'), 'professor sem os arquivos da aluna que ele usa');
assert.ok(!prof.includes('../app-conta-comigo/js/telas/inicio.js'), 'professor guardando telas da aluna que não usa');
assert.equal(rodar('node', ['ferramentas/offline.js', '--conferir']).status, 0, 'lista do sw.js desatualizada: rode npm run offline');

// Catálogo em dia com o conteúdo
assert.equal(rodar('node', ['ferramentas/catalogo.js', '--conferir']).status, 0, 'CATALOGO.md desatualizado: rode npm run catalogo');

// Ícones gerados a partir do icon.svg atual
assert.equal(rodar('node', ['ferramentas/icones.cjs', '--conferir']).status, 0, 'ícones desatualizados: rode npm run icones');

// Molde de trilha nova: cria numa cópia do projeto e o teste gerado precisa passar
const copia = mkdtempSync(join(tmpdir(), 'trilha-'));
try {
  for (const d of ['app-conta-comigo/js', 'package.json', 'tests/ajudantes', 'tests/mapa.json', 'ferramentas/moldes']) cpSync(join(raiz, d), join(copia, d), { recursive: true });
  const r = criarTrilha({ id: 'teste-molde', titulo: 'Teste do molde', raiz: copia, usados: ['t'] });
  assert.equal(r.prefixo, 'te');
  assert.equal(r.criados.length, 5);
  const mapa = JSON.parse(readFileSync(join(copia, 'tests/mapa.json'), 'utf8'));
  assert.ok(mapa.rapidos.includes('teste-molde.test.js') && mapa.mapa['app-conta-comigo/js/content/teste-molde']);
  const t = spawnSync('node', [join(copia, 'tests/teste-molde.test.js')], { encoding: 'utf8' });
  assert.equal(t.status, 0, 'teste gerado pelo molde falhou:\n' + t.stderr.slice(0, 400));
  assert.throws(() => criarTrilha({ id: 'teste-molde', titulo: 'X', raiz: copia }), /já existe/);
  assert.throws(() => criarTrilha({ id: 'Prob ção', titulo: 'X', raiz: copia }), /id inválido/);
} finally { rmSync(copia, { recursive: true, force: true }); }

// Site publicado (ferramentas/montar-site.sh): só arquivos do app, tudo da lista offline e cache com impressão digital.
const site = mkdtempSync(join(tmpdir(), 'site-'));
try {
  const m = rodar('bash', ['ferramentas/montar-site.sh', site]);
  assert.equal(m.status, 0, 'montar-site falhou: ' + m.stdout + m.stderr);
  for (const app of ['app-conta-comigo', 'painel-professor']) {
    assert.match(readFileSync(join(site, app, 'sw.js'), 'utf8'), /const CACHE = 'cc-[a-z]+-v\d+-[0-9a-f]{8}';/);
    for (const f of listaEsperada(app).filter((x) => x !== './')) assert.ok(existsSync(join(site, app, f)), `site publicado sem ${app}/${f}`);
  }
  for (const f of ['index.html', 'painel.html', 'professor/index.html', 'imprimir.html', 'sw.js']) assert.ok(existsSync(join(site, f)), `site sem o endereço ${f}`);
  for (const f of ['tests', 'ferramentas', 'CLAUDE.md', 'app-conta-comigo/js/content/CLAUDE.md', 'package.json']) assert.ok(!existsSync(join(site, f)), `site publicado com ${f}`);
  const wf = readFileSync(join(raiz, '.github/workflows/publicar.yml'), 'utf8');
  assert.ok(wf.includes('npm run conferir') && wf.includes('montar-site.sh') && wf.includes('playwright@'), 'workflow sem conferir, montar-site ou Playwright');
} finally { rmSync(site, { recursive: true, force: true }); }

// Relatório das lições: roda, conta as 18 e mostra cartões, perguntas e colinha.
{
  const r = rodar('node', ['ferramentas/licoes.js']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Lições: 18,/);
  const md = readFileSync(join(raiz, 'relatorios/licoes.md'), 'utf8');
  for (const trecho of ['### f1 ·', '**Cartão 1', '← **certa**', '**📌 Colinha**', '✅ Teste rápido']) assert.ok(md.includes(trecho), `licoes.md sem ${trecho}`);
}

console.log('OK ferramentas: relatório das lições, barra, trava dos gerados, lista offline, catálogo, ícones, molde de trilha e site publicado em dia.');
