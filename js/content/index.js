// Catálogo de trilhas, níveis e habilidades.
import * as F from './fatorial.js';

export const NIVEIS = {
  basico: { nome: 'Básico', xp: 10, desc: 'Para aquecer: definição e contas diretas.' },
  intermediario: { nome: 'Intermediário', xp: 20, desc: 'Frações, letras e problemas de fila.' },
  dificil: { nome: 'Difícil', xp: 35, desc: 'Equações e problemas com restrições.' },
};

export const TRILHAS = [
  {
    id: 'fatorial',
    titulo: 'Fatorial',
    icone: 'n!',
    desc: 'O que é n!, 0! = 1, frações e equações com fatorial.',
    ativa: true,
    licoes: F.LICOES,
    sessao: F.sessao,
  },
  {
    id: 'combinacoes',
    titulo: 'Combinações simples',
    icone: 'C',
    desc: 'Princípio da contagem, arranjo × combinação e C(n, p).',
    ativa: false,
    licoes: [],
  },
  {
    id: 'probabilidade',
    titulo: 'Probabilidade',
    icone: '🎲',
    desc: 'Espaço amostral, eventos e cálculo de chances.',
    ativa: false,
    licoes: [],
  },
];

export const SKILLS = { ...F.SKILLS };

export const getTrilha = (id) => TRILHAS.find((t) => t.id === id);

export const getLicao = (tid, lid) => getTrilha(tid)?.licoes.find((l) => l.id === lid);
