// Conferência independente do banco à mão de Probabilidade: lista o espaço amostral inteiro
// e conta os casos favoráveis. Cada função devolve { fav, tot } (ou um número).
import { permutacoes, grupos, sequencias, de, juntos, chance } from '../ajudantes/contagem.js';

const dado = de(1, 6);
const doisDados = sequencias(dado, 2, true);
const moedas = (n) => sequencias(['C', 'K'], n, true);
const primo = (n) => n > 1 && de(2, n - 1).every((d) => n % d);

export const CONFERE = {
  'prb-b1': () => sequencias(['M', 'F'], 3, true).length,
  'prb-b2': () => chance(de(1, 30), (x) => x > 18), // 1–18 meninas, 19–30 meninos
  'prb-b3': () => chance(dado, primo),
  'prb-b4': () => chance(de(1, 100), (x) => x > 35), // 100 dias iguais ao de amanhã: chove em 35
  'prb-b5': () => chance(de(1, 20), (x) => x % 3 === 0),
  'prb-b6': () => chance(moedas(2), (m) => m.filter((x) => x === 'C').length === 1),
  'prb-i1': () => chance(doisDados, ([a, b]) => a + b === 7),
  'prb-i2': () => chance(doisDados, ([a, b]) => a + b === 8),
  'prb-i3': () => chance(moedas(3), (m) => m.includes('C')),
  // tabela: futebol 8 + 5, vôlei 3 + 9, basquete 4 + 1 → lista de alunos pelo esporte
  'prb-i4': () => chance([...Array(13).fill('fut'), ...Array(12).fill('vôlei'), ...Array(5).fill('bas')], (x) => x === 'vôlei'),
  'prb-i5': () => chance(sequencias(de(1, 8), 2), (s) => s.every((x) => x <= 5)), // 1–5 azuis
  'prb-i6': () => chance(doisDados, ([a, b]) => (a * b) % 2 === 0),
  'prb-d1': () => chance(grupos(de(1, 10), 3), (g) => g.every((x) => x > 6)), // 7–10 meninas
  'prb-d2': () => chance(grupos(de(1, 10), 4), (g) => g.join() === '1,2,3,4'), // aposta fixa qualquer
  'prb-d3': () => chance(sequencias(de(1, 10), 2), (s) => s.some((x) => x <= 3)), // 1–3 queimadas
  'prb-d4': () => chance(permutacoes(de(1, 5)), (f) => juntos(f, 1, 2)),
  'prb-d5': () => chance(sequencias(['V', 'F'], 5, true), (s) => s.filter((x) => x === 'V').length >= 4), // gabarito: tudo V
  'prb-d6': () => chance(sequencias(de(0, 9), 4), (s) => s.every((x) => x % 2 === 0)),
};
