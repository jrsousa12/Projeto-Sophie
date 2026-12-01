// Motor de varredura: faxina do código antes de publicar. Mostra só o resumo; detalhes em relatorios/varredura.md.
//   node ferramentas/varrer.js             → confere tudo; sai com erro se houver PROBLEMA
//   node ferramentas/varrer.js --corrigir  → corrige sozinho o que é seguro (espaço no fim da linha, última linha)
// PROBLEMA (bloqueia): segredo, e-mail pessoal, marca de conflito do git, console.log/debugger no app,
//   link quebrado em .md, espaço no fim da linha, arquivo sem quebra de linha no fim, tabulação, arquivo enorme.
// AVISO (não bloqueia): anotação de pendência esquecida no código (TO-DO, FIX-ME).
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname, normalize } from 'node:path';

const TEXTO = /\.(c?js|json|css|html|md|sh|txt|svg|yml|yaml)$/;
const GERADOS = ['CATALOGO.md', 'app-conta-comigo/icons/origem.txt', 'painel-professor/icons/origem.txt'];
const LIMITE_KB = 500;
const SEGREDOS = [
  [/gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}/, 'token do GitHub'],
  [/\bsk-[A-Za-z0-9_-]{20,}/, 'chave de API (sk-…)'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'chave da AWS'],
  [/AIza[0-9A-Za-z_-]{35}/, 'chave do Google'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'chave privada'],
  [/(senha|password|api_?key|secret|token)\s*[:=]\s*['"][^'"\s]{8,}['"]/i, 'senha ou chave escrita no código'],
];
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const EMAIL_OK = /noreply|no-reply|exemplo|example/i;

// Confere um arquivo e devolve [{ nivel: 'PROBLEMA'|'AVISO', linha, msg }]. Função pura (testada).
export function varrerTexto(nome, texto, existe = () => true) {
  const achados = [];
  const p = (linha, msg) => achados.push({ nivel: 'PROBLEMA', linha, msg });
  const linhas = texto.split('\n');
  const md = nome.endsWith('.md');
  const appJs = /^(app-conta-comigo|painel-professor)\/(js\/.*\.js|sw\.js)$/.test(nome) || nome === 'sw.js';
  linhas.forEach((l, i) => {
    const n = i + 1;
    if (/[ \t]+$/.test(l) && !md) p(n, 'espaço no fim da linha');
    if (/\t/.test(l) && /\.(c?js|css|html)$/.test(nome)) p(n, 'tabulação (use espaços)');
    if (/^(<{7}|={7}|>{7})( |$)/.test(l)) p(n, 'marca de conflito do git');
    for (const [re, tipo] of SEGREDOS) if (re.test(l)) p(n, `parece ${tipo}: nunca publicar segredos`);
    for (const [e] of l.matchAll(EMAIL)) if (!EMAIL_OK.test(e) && !/@[\d.]+$/.test(e)) p(n, `e-mail no arquivo (${e}): dado pessoal, tirar antes de publicar`);
    if (appJs && /\bconsole\.log\(|^\s*debugger;?\s*$/.test(l)) p(n, 'console.log/debugger esquecido no app');
    if (/\b(TOD[O]|FIXM[E])\b/.test(l)) achados.push({ nivel: 'AVISO', linha: n, msg: 'anotação de pendência (TO-DO/FIX-ME)' });
    if (md) {
      for (const [, alvo] of l.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
        if (/^[a-z]+:/i.test(alvo)) continue;
        const f = normalize(join(dirname(nome), decodeURIComponent(alvo)));
        if (!existe(f)) p(n, `link quebrado para ${alvo}`);
      }
    }
  });
  if (texto.length && !texto.endsWith('\n')) p(linhas.length, 'falta quebra de linha no fim do arquivo');
  return achados;
}

// Correções seguras: tira espaço no fim das linhas (menos .md) e garante a quebra de linha final.
export function corrigirTexto(nome, texto) {
  let t = nome.endsWith('.md') ? texto : texto.replace(/[ \t]+$/gm, '');
  if (t.length && !t.endsWith('\n')) t += '\n';
  return t;
}

function main() {
  const raiz = new URL('..', import.meta.url).pathname;
  const corrigir = process.argv.includes('--corrigir');
  const arquivos = execSync('git ls-files --cached --others --exclude-standard', { cwd: raiz, encoding: 'utf8' })
    .split('\n').filter((f) => f && existsSync(join(raiz, f)) && !GERADOS.includes(f) && !f.startsWith('relatorios/'));
  const existe = (f) => existsSync(join(raiz, f));
  const todos = [];
  let corrigidos = 0;
  for (const f of arquivos) {
    const kb = statSync(join(raiz, f)).size / 1024;
    if (kb > LIMITE_KB) todos.push({ f, nivel: 'PROBLEMA', linha: 0, msg: `arquivo enorme (${Math.round(kb)} KB; limite ${LIMITE_KB} KB)` });
    if (!TEXTO.test(f)) continue;
    let texto = readFileSync(join(raiz, f), 'utf8');
    if (corrigir) {
      const novo = corrigirTexto(f, texto);
      if (novo !== texto) { writeFileSync(join(raiz, f), novo); texto = novo; corrigidos++; }
    }
    for (const a of varrerTexto(f, texto, existe)) todos.push({ f, ...a });
  }
  const probs = todos.filter((a) => a.nivel === 'PROBLEMA');
  const avisos = todos.length - probs.length;
  const rel = ['# Varredura do código', '', `Gerado por \`npm run varrer\`. ${arquivos.length} arquivos, ${probs.length} problema(s), ${avisos} aviso(s).`, ''];
  for (const a of todos) rel.push(`- **${a.nivel}** \`${a.f}${a.linha ? ':' + a.linha : ''}\`: ${a.msg}`);
  mkdirSync(join(raiz, 'relatorios'), { recursive: true });
  writeFileSync(join(raiz, 'relatorios/varredura.md'), rel.join('\n') + '\n');
  if (corrigidos) console.log(`Corrigidos sozinhos: ${corrigidos} arquivo(s).`);
  for (const a of probs.slice(0, 5)) console.log(`- ${a.f}${a.linha ? ':' + a.linha : ''}: ${a.msg}`);
  console.log(probs.length
    ? `FALHOU varredura: ${probs.length} problema(s) em ${arquivos.length} arquivos (detalhes em relatorios/varredura.md; espaços: npm run varrer -- --corrigir)`
    : `OK varredura: ${arquivos.length} arquivos limpos${avisos ? `, ${avisos} aviso(s) em relatorios/varredura.md` : ''}.`);
  process.exit(probs.length ? 1 : 0);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
