// Trilha 2 — Combinações simples. As partes ficam em js/content/combinacoes/.
import { criarSessao } from './sessao.js';
import { BASICO, INTERMEDIARIO } from './combinacoes/exercicios-base.js';
import { DIFICIL } from './combinacoes/exercicios-dificil.js';
import { NOVAS_BASICO } from './combinacoes/novas-basico.js';
import { NOVAS_INTERMEDIARIO } from './combinacoes/novas-intermediario.js';
import { NOVAS_DIFICIL } from './combinacoes/novas-dificil.js';
import { BANCO_BASICO } from './combinacoes/banco-basico.js';
import { BANCO_INTERMEDIARIO } from './combinacoes/banco-intermediario.js';
import { BANCO_DIFICIL } from './combinacoes/banco-dificil.js';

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

export const GERADORES = {
  basico: [...BASICO, ...NOVAS_BASICO],
  intermediario: [...INTERMEDIARIO, ...NOVAS_INTERMEDIARIO],
  dificil: [...DIFICIL, ...NOVAS_DIFICIL],
};

// Banco à mão (Proposta A): questões fixas; só entram no app as revisadas (js/banco.js).
export const BANCO = { basico: BANCO_BASICO, intermediario: BANCO_INTERMEDIARIO, dificil: BANCO_DIFICIL };

export const sessao = criarSessao(GERADORES, 'combinacoes');
