// Motor de teoria: confere as questões de múltipla escolha de todas as trilhas.
//   node ferramentas/teoria.js                 → pente-fino de tudo (resumo aqui, detalhes em relatorios/teoria.md)
//   node ferramentas/teoria.js <trilha>        → só uma trilha (ex.: fatorial, combinacoes, probabilidade)
// Usa as fichas de ferramentas/fichas/<trilha>.json. Só avisa; nunca altera questões.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { conferir, checarFicha, TIPOS } from './teoria/regras.js';
import { TRILHAS } from '../app-conta-comigo/js/content/index.js';
import { plain } from '../app-conta-comigo/js/util.js';

const raiz = new URL('..', import.meta.url).pathname;
const AMOSTRAS = 150; // questões sorteadas por gerador

function lerFicha(id) {
  const f = `${raiz}ferramentas/fichas/${id}.json`;
  if (!existsSync(f)) return { teoria: [], calculo: [] };
  const ficha = JSON.parse(readFileSync(f, 'utf8'));
  const erros = checarFicha(ficha, id);
  if (erros.length) { console.log('FICHA COM PROBLEMA:\n' + erros.join('\n')); process.exit(1); }
  return ficha;
}

// Transforma uma questão do app no formato conferido pelas regras.
const item = (id, q, explicacao) => ({
  id,
  prompt: plain(q.prompt),
  certa: String(q.answer),
  erradas: q.options.filter((o) => String(o) !== String(q.answer)),
  explicacao: plain(explicacao || ''),
});

// Junta as questões de múltipla escolha: teste rápido das lições + amostras dos geradores + banco à mão.
export function coletar(trilha) {
  const itens = [];
  for (const l of trilha.licoes) itens.push(item(`${trilha.id}/${l.id}`, l.check, l.check.solution));
  for (const l of trilha.licoes) (l.cartoes || []).filter((c) => c.pergunta).forEach((c, i) => itens.push(item(`${trilha.id}/${l.id}/p${i + 1}`, c.pergunta, c.pergunta.solution)));
  const vistos = new Set();
  for (const nivel of ['basico', 'intermediario', 'dificil']) {
    for (let i = 0; i < AMOSTRAS; i++) {
      for (const q of trilha.sessao(nivel, 3)) {
        const mcs = q.type === 'mc' ? [q] : (q.steps || []).filter((s) => s.type === 'mc');
        for (const s of mcs) {
          const chave = s.prompt + '|' + s.options.join();
          if (vistos.has(chave)) continue;
          vistos.add(chave);
          itens.push(item(`${trilha.id}/${nivel}`, s, q.solution));
        }
      }
    }
  }
  // Banco à mão (Proposta A): todas as de múltipla escolha, aprovadas ou não.
  for (const nivel of ['basico', 'intermediario', 'dificil']) {
    for (const q of trilha.banco?.[nivel] || []) if (q.type === 'mc') itens.push(item(`${trilha.id}/banco/${q.id}`, q, q.solution));
  }
  return itens;
}

function main() {
  const filtro = process.argv[2];
  const trilhas = TRILHAS.filter((t) => t.ativa && (!filtro || t.id === filtro));
  if (!trilhas.length) { console.log(`Trilha não encontrada ou ainda inativa: ${filtro}`); process.exit(1); }

  const contagem = Object.fromEntries(Object.keys(TIPOS).map((k) => [k, 0]));
  const linhas = ['# Relatório do motor de teoria', '', `Gerado em ${new Date().toLocaleString('pt-BR')}. Não editar à mão.`, ''];
  let total = 0;
  for (const t of trilhas) {
    const ficha = lerFicha(t.id);
    const itens = coletar(t);
    total += itens.length;
    linhas.push(`## ${t.titulo} (${itens.length} questões de múltipla escolha)`, '');
    const grupos = new Map(); // mesma questão com os mesmos avisos aparece uma vez só, com a contagem
    for (const it of itens) {
      const avisos = conferir(it, ficha);
      if (!avisos.length) continue;
      avisos.forEach((a) => contagem[a.tipo]++);
      const texto = [`- **${it.id}**: ${it.prompt}`, ...avisos.map((a) => `  - ${TIPOS[a.tipo]}: ${a.detalhe}`)].join('\n');
      grupos.set(texto, (grupos.get(texto) || 0) + 1);
    }
    for (const [texto, n] of grupos) linhas.push(n > 1 ? texto.replace('\n', ` (×${n})\n`) : texto);
    linhas.push('');
  }

  mkdirSync(`${raiz}relatorios`, { recursive: true });
  writeFileSync(`${raiz}relatorios/teoria.md`, linhas.join('\n'));
  const problemas = Object.entries(contagem).filter(([k, v]) => v && k !== 'sugestao');
  console.log(`Motor de teoria: ${total} questões de múltipla escolha conferidas.`);
  for (const [k, v] of Object.entries(contagem)) if (v) console.log(`  ${v} × ${TIPOS[k]}`);
  if (!problemas.length) console.log('  Nenhum problema (só sugestões, se houver).');
  console.log('Detalhes: relatorios/teoria.md');
  process.exit(problemas.length ? 1 : 0);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) main();
