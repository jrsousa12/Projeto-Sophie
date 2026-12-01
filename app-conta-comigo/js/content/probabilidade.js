// Trilha Probabilidade. As partes ficam em js/content/probabilidade/.
import { criarSessao } from './sessao.js';
import { BASICO, INTERMEDIARIO } from './probabilidade/exercicios-base.js';
import { DIFICIL } from './probabilidade/exercicios-dificil.js';
import { NOVAS_BASICO } from './probabilidade/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from './probabilidade/novas-intermediario.js';
import { NOVAS_DIFICIL } from './probabilidade/novas-dificil.js';
import { BANCO_BASICO } from './probabilidade/banco-basico.js';
import { BANCO_INTERMEDIARIO } from './probabilidade/banco-intermediario.js';
import { BANCO_DIFICIL } from './probabilidade/banco-dificil.js';

export { LICOES } from './probabilidade/licoes.js';

export const SKILLS = {
  'p-espaco': 'Espaço amostral',
  'p-eventos': 'Eventos',
  'p-simples': 'Calcular P(A)',
  'p-complementar': 'Evento complementar',
  'p-dados': 'Dois dados',
  'p-comb': 'Probabilidade com combinações',
  'p-reposicao': 'Retiradas com e sem reposição',
};

export const GERADORES = {
  basico: [...BASICO, ...NOVAS_BASICO],
  intermediario: [...INTERMEDIARIO, ...NOVAS_INTERMEDIARIO],
  dificil: [...DIFICIL, ...NOVAS_DIFICIL],
};

// Banco à mão (Proposta A): questões fixas; só entram no app as revisadas (js/banco.js).
export const BANCO = { basico: BANCO_BASICO, intermediario: BANCO_INTERMEDIARIO, dificil: BANCO_DIFICIL };

export const sessao = criarSessao(GERADORES, 'probabilidade');
