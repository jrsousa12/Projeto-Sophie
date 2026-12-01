// Trilha 1 — Fatorial. As partes ficam em js/content/fatorial/.
import { criarSessao } from './sessao.js';
import { BASICO, INTERMEDIARIO } from './fatorial/exercicios-base.js';
import { DIFICIL } from './fatorial/exercicios-dificil.js';
import { NOVAS_BASICO } from './fatorial/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from './fatorial/novas-intermediario.js';
import { NOVAS_DIFICIL } from './fatorial/novas-dificil.js';

export { LICOES } from './fatorial/licoes.js';
export { relampagoQ, memoriaPares } from './fatorial/jogos.js';

export const SKILLS = {
  'f-calculo': 'Calcular fatorial',
  'f-zero': '0! e 1!',
  'f-operacoes': 'Somas, produtos e diferenças',
  'f-recursiva': 'n! = n · (n − 1)!',
  'f-fracao': 'Simplificar frações com fatorial',
  'f-letras': 'Fatorial com letras (n)',
  'f-inverso': 'Descobrir n a partir de n!',
  'f-equacao': 'Equações com fatorial',
  'f-aplicacao': 'Problemas de filas (permutações)',
  'f-anagrama': 'Anagramas',
};

export const GERADORES = {
  basico: [...BASICO, ...NOVAS_BASICO],
  intermediario: [...INTERMEDIARIO, ...NOVAS_INTERMEDIARIO],
  dificil: [...DIFICIL, ...NOVAS_DIFICIL],
};

export const sessao = criarSessao(GERADORES, 'fatorial');
