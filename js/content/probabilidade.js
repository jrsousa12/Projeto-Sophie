// Trilha Probabilidade. As partes ficam em js/content/probabilidade/.
import { criarSessao } from './sessao.js';
import { BASICO, INTERMEDIARIO } from './probabilidade/exercicios-base.js';
import { DIFICIL } from './probabilidade/exercicios-dificil.js';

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

export const GERADORES = { basico: BASICO, intermediario: INTERMEDIARIO, dificil: DIFICIL };

export const sessao = criarSessao(GERADORES, 'probabilidade');
