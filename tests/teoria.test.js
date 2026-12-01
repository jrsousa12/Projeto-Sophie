// Motor de teoria: cada aviso dispara no caso certo e NÃO dispara num caso parecido (alarme falso);
// as fichas têm formato válido; e o conteúdo real das trilhas não tem nenhum problema.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { conferir, checarFicha } from '../ferramentas/teoria/regras.js';
import { coletar } from '../ferramentas/teoria.js';
import { TRILHAS } from '../app-conta-comigo/js/content/index.js';

const tipos = (it, ficha) => conferir({ explicacao: 'Resolução comentada com mais de vinte letras.', ...it }, ficha).map((a) => a.tipo);
const tem = (it, tipo, ficha) => assert.ok(tipos(it, ficha).includes(tipo), `deveria avisar "${tipo}": ${JSON.stringify(it)}`);
const naoTem = (it, tipo, ficha) => assert.ok(!tipos(it, ficha).includes(tipo), `alarme falso "${tipo}": ${JSON.stringify(it)}`);
const base = { prompt: 'Qual alternativa descreve a combinação?', certa: 'Grupo sem ordem', erradas: ['Fila com ordem', 'Soma simples', 'Produto de cargos'] };

// 1) certa muito mais longa
tem({ ...base, certa: 'Um grupo escolhido em que trocar a ordem não muda nada' }, 'certa_longa');
naoTem(base, 'certa_longa');
// 2) palavras absolutas só nas erradas
tem({ ...base, erradas: ['Sempre fila', 'Nunca grupo', 'Produto'] }, 'absolutas');
naoTem({ ...base, certa: 'Sempre grupo', erradas: ['Sempre fila', 'Nunca grupo', 'Produto'] }, 'absolutas');
// 3) eco do enunciado
tem({ prompt: 'Numa comissão escolhida, a ordem importa?', certa: 'Comissão escolhida sem ordem', erradas: ['Fila', 'Pódio', 'Senha'] }, 'eco');
naoTem({ prompt: 'Numa comissão escolhida, a ordem importa?', certa: 'Comissão escolhida sem ordem', erradas: ['Comissão com cargos', 'Pódio', 'Senha'] }, 'eco');
// 4) repetidas (texto cru: 10⁶ e 10³ são diferentes)
tem({ ...base, erradas: ['grupo  sem ordem', 'Soma', 'Fila'] }, 'repetidas');
naoTem({ ...base, certa: '10⁶', erradas: ['10³', '10²', '10'] }, 'repetidas');
// 5) todas/nenhuma das anteriores
tem({ ...base, erradas: ['Nenhuma das anteriores', 'Soma', 'Fila'] }, 'todas_nenhuma');
naoTem({ ...base, erradas: ['Nenhuma pessoa', 'Soma', 'Fila'] }, 'todas_nenhuma');
// 6) pergunta negativa sem destaque
tem({ ...base, prompt: 'Qual alternativa não é combinação?' }, 'negativa');
naoTem({ ...base, prompt: 'Qual alternativa NÃO É combinação?' }, 'negativa');
// 7) sem resolução
tem({ ...base, explicacao: '' }, 'sem_explicacao');
naoTem(base, 'sem_explicacao');

// 8) sugestões da ficha
const ficha = {
  teoria: [{ palavras: ['comissão', 'escolh'], ideia: 'usar arranjo', por_que: 'esquecer de dividir por p!.' }],
  calculo: [{ enunciado: '^Quanto vale C\\((\\d+), (\\d+)\\)\\?$', erro: 'A(n[0], n[1])', frase: 'esqueceu de dividir.' }],
};
const pergunta = { prompt: 'Numa comissão escolhida entre 8, qual o raciocínio?', certa: 'usar combinação', erradas: ['somar', 'multiplicar tudo', 'dividir por 2'] };
tem(pergunta, 'sugestao', ficha);
naoTem({ ...pergunta, erradas: ['usar arranjo', 'somar', 'dividir por 2'] }, 'sugestao', ficha); // ideia já está
naoTem({ ...pergunta, prompt: 'Numa comissão, qual o raciocínio?' }, 'sugestao', ficha);      // só 1 termo
naoTem({ prompt: 'Comissão escolhida: ordem importa?', certa: 'Não', erradas: ['Sim'] }, 'sugestao', ficha); // só 2 alternativas
tem({ prompt: 'Quanto vale C(6, 2)?', certa: '15', erradas: ['12', '3', '36'] }, 'sugestao', ficha);         // falta o 30
naoTem({ prompt: 'Quanto vale C(6, 2)?', certa: '15', erradas: ['30', '3', '36'] }, 'sugestao', ficha);

// Fichas: formato válido
const pasta = new URL('../ferramentas/fichas/', import.meta.url).pathname;
for (const f of readdirSync(pasta)) {
  const erros = checarFicha(JSON.parse(readFileSync(pasta + f, 'utf8')), f);
  assert.deepEqual(erros, [], erros.join('\n'));
}
assert.ok(checarFicha({ teoria: [{ palavras: ['só uma'], ideia: 'x', por_que: 'y' }] }).length >= 2, 'checarFicha deixou passar ficha errada');

// Conferência automática do conteúdo real: nenhum problema (sugestões são permitidas)
let total = 0;
for (const t of TRILHAS.filter((x) => x.ativa)) {
  const fichaT = JSON.parse(readFileSync(`${pasta}${t.id}.json`, 'utf8'));
  for (const it of coletar(t)) {
    total++;
    const problemas = conferir(it, fichaT).filter((a) => a.tipo !== 'sugestao');
    assert.deepEqual(problemas, [], `${it.id}: ${it.prompt} → ${problemas.map((p) => p.tipo).join(', ')} (rode npm run teoria)`);
  }
}
console.log(`OK teoria: regras com casos de alarme falso, fichas válidas e ${total} questões reais sem problemas.`);
