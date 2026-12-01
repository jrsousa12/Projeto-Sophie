// Catálogo de trilhas, níveis e habilidades.
import * as F from './fatorial.js';
import * as Cb from './combinacoes.js';
import * as P from './probabilidade.js';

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
    geradores: F.GERADORES,
    banco: F.BANCO,
    niveis: {
      basico: 'Definição, 0! e pegadinhas de contas.',
      intermediario: 'Frações, letras e problemas de fila.',
      dificil: 'Equações e filas com restrições.',
    },
  },
  {
    id: 'combinacoes',
    titulo: 'Combinações simples',
    icone: 'C',
    desc: 'Princípio da contagem, arranjo × combinação e C(n, p).',
    ativa: true,
    licoes: Cb.LICOES,
    sessao: Cb.sessao,
    geradores: Cb.GERADORES,
    banco: Cb.BANCO,
    niveis: {
      basico: 'Princípio da contagem, ordem importa? e C(n, p).',
      intermediario: 'Pódios, comissões, apertos de mão e restrições.',
      dificil: 'Comissões mistas, “pelo menos um”, diagonais e triângulos.',
    },
  },
  {
    id: 'probabilidade',
    titulo: 'Probabilidade',
    icone: '🎲',
    desc: 'Espaço amostral, eventos e cálculo de chances.',
    ativa: true,
    licoes: P.LICOES,
    sessao: P.sessao,
    geradores: P.GERADORES,
    banco: P.BANCO,
    niveis: {
      basico: 'Espaço amostral, moedas, dados, urnas e cartas.',
      intermediario: 'Dois dados, complementar e “pelo menos uma”.',
      dificil: 'Combinações, comitês e retiradas sem reposição.',
    },
  },
];

export const SKILLS = { ...F.SKILLS, ...Cb.SKILLS, ...P.SKILLS };

export const getTrilha = (id) => TRILHAS.find((t) => t.id === id);

export const getLicao = (tid, lid) => getTrilha(tid)?.licoes.find((l) => l.id === lid);
