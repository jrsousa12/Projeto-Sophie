// Trilha 2 — Combinações simples. As partes ficam em js/content/combinacoes/.
import { criarSessao } from './sessao.js';
import { BASICO, INTERMEDIARIO } from './combinacoes/exercicios-base.js';
import { DIFICIL } from './combinacoes/exercicios-dificil.js';

export { LICOES } from './combinacoes/licoes.js';
export { SITUACOES } from './combinacoes/situacoes.js';

export const SKILLS = {
  'c-pfc': 'Princípio fundamental da contagem',
  'c-ordem': 'Decidir se a ordem importa',
  'c-arranjo': 'Arranjos simples',
  'c-formula': 'Calcular C(n, p)',
  'c-propriedade': 'Propriedades de C(n, p)',
  'c-problemas': 'Problemas de combinação',
  'c-restricao': 'Combinações com restrição',
};

export const GERADORES = { basico: BASICO, intermediario: INTERMEDIARIO, dificil: DIFICIL };

export const sessao = criarSessao(GERADORES, 'combinacoes');
