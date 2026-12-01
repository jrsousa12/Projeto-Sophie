// Motor de trilha nova: cria os arquivos iniciais de uma trilha a partir de ferramentas/moldes/trilha/.
//   npm run nova-trilha -- <id> "Título"     ex.: npm run nova-trilha -- probabilidade "Probabilidade"
// Cria o conteúdo (com exemplos [MODELO] que passam nos testes), o teste e a entrada no tests/mapa.json.
// Nunca sobrescreve: se algum arquivo já existir, para sem mudar nada.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const MOLDES = {
  'juntar.js.molde': 'app-conta-comigo/js/content/__ID__.js',
  'licoes.js.molde': 'app-conta-comigo/js/content/__ID__/licoes.js',
  'exercicios-base.js.molde': 'app-conta-comigo/js/content/__ID__/exercicios-base.js',
  'exercicios-dificil.js.molde': 'app-conta-comigo/js/content/__ID__/exercicios-dificil.js',
  'teste.js.molde': 'tests/__ID__.test.js',
};

// Prefixo das habilidades: 1ª letra do id, ou mais letras se já estiver em uso.
function prefixo(id, usados) {
  for (let n = 1; n <= id.length; n++) if (!usados.includes(id.slice(0, n))) return id.slice(0, n);
  return id;
}

export function criarTrilha({ id, titulo, raiz, usados = [] }) {
  if (!/^[a-z][a-z0-9-]*$/.test(id || '')) throw new Error('id inválido: use letras minúsculas sem acento, ex.: probabilidade');
  if (!titulo) throw new Error('falta o título, ex.: "Probabilidade"');
  const troca = { __ID__: id, __TITULO__: titulo, __TITULO_MIN__: titulo.toLowerCase(), __P__: prefixo(id, usados) };
  const preencher = (s) => s.replace(/__ID__|__TITULO_MIN__|__TITULO__|__P__/g, (k) => troca[k]);
  const pastaMoldes = join(raiz, 'ferramentas/moldes/trilha');
  const alvos = Object.entries(MOLDES).map(([m, a]) => [m, preencher(a)]);
  const existentes = alvos.filter(([, a]) => existsSync(join(raiz, a))).map(([, a]) => a);
  if (existentes.length) throw new Error('já existe, nada foi criado: ' + existentes.join(', '));

  for (const [m, a] of alvos) {
    mkdirSync(dirname(join(raiz, a)), { recursive: true });
    writeFileSync(join(raiz, a), preencher(readFileSync(join(pastaMoldes, m), 'utf8')));
  }
  // Mapa de testes seletivos: teste novo entra na hora.
  const arqMapa = join(raiz, 'tests/mapa.json');
  const mapa = JSON.parse(readFileSync(arqMapa, 'utf8'));
  const teste = `${id}.test.js`;
  if (!mapa.rapidos.includes(teste)) mapa.rapidos.splice(mapa.rapidos.indexOf('teoria.test.js') >>> 0, 0, teste);
  mapa.mapa = { [`app-conta-comigo/js/content/${id}`]: [teste, 'teoria.test.js', 'ferramentas.test.js'], ...mapa.mapa };
  writeFileSync(arqMapa, JSON.stringify(mapa, null, 2) + '\n');
  return { criados: alvos.map(([, a]) => a), prefixo: troca.__P__, ficha: existsSync(join(raiz, `ferramentas/fichas/${id}.json`)) };
}

async function main() {
  const [id, titulo] = process.argv.slice(2);
  const raiz = new URL('..', import.meta.url).pathname;
  const { SKILLS } = await import('../app-conta-comigo/js/content/index.js');
  const usados = [...new Set(Object.keys(SKILLS).map((s) => s.split('-')[0]))];
  try {
    const r = criarTrilha({ id, titulo, raiz, usados });
    console.log(`Trilha "${titulo}" criada (habilidades com prefixo "${r.prefixo}-"):`);
    r.criados.forEach((a) => console.log('  + ' + a));
    console.log('  + entrada em tests/mapa.json');
    console.log('\nFalta (à mão, ver app-conta-comigo/js/content/CLAUDE.md, "Trilha nova"):');
    console.log('  1. Trocar os exemplos [MODELO] pelas lições e questões reais (e as conferências do teste).');
    console.log(`  2. Ativar em app-conta-comigo/js/content/index.js (import, licoes, sessao, geradores, niveis, SKILLS).`);
    console.log('  3. Medalhas em app-conta-comigo/js/store.js.');
    console.log(r.ficha ? `  4. Ficha ferramentas/fichas/${id}.json já existe: revisar com o dono.` : `  4. Criar a ficha ferramentas/fichas/${id}.json (6 a 10 ideias erradas).`);
    console.log('  5. npm run preparar');
  } catch (e) {
    console.log('Não criei a trilha: ' + e.message);
    process.exit(1);
  }
}

if (process.argv[1]?.endsWith('nova-trilha.js')) main();
