// Banco à mão (Proposta A) — Probabilidade, nível difícil. Ver banco-basico.js.
import { frac } from '../../util.js';

export const BANCO_DIFICIL = [
  {
    id: 'prb-d1', revisada: false, skill: 'p-comb', type: 'mc',
    prompt: 'Uma comissão de <b>3 alunos</b> será sorteada entre <b>6 meninos e 4 meninas</b>. Qual é a probabilidade de a comissão ter <b>só meninas</b>?',
    options: ['1/30', '8/125', '3/10', '2/5', '1/120'],
    answer: '1/30',
    solution: `Comissões possíveis: C(10, 3) = 120. Só meninas: C(4, 3) = 4.<br>P = ${frac(4, 120)} = <b>${frac(1, 30)}</b>.<br>Armadilha: (${frac(4, 10)})³ = ${frac(8, 125)} seria com reposição, mas a mesma pessoa não pode ser sorteada duas vezes.`,
  },
  {
    id: 'prb-d2', revisada: false, skill: 'p-comb', type: 'frac',
    prompt: 'Na rifa da formatura, cada aposta escolhe <b>4 números diferentes de 1 a 10</b>, e depois são sorteados 4 números. Quem fizer <b>uma aposta</b>, qual a probabilidade de acertar os 4 sorteados?',
    answer: '1/210',
    solution: `Resultados possíveis do sorteio: C(10, 4) = 210, e só um deles é a aposta feita.<br>P = <b>${frac(1, 210)}</b>.`,
  },
  {
    id: 'prb-d3', revisada: false, skill: 'p-reposicao', type: 'mc',
    prompt: 'Numa caixa com <b>10 lâmpadas</b>, <b>3 estão queimadas</b>. Um técnico testa <b>2 lâmpadas</b> escolhidas ao acaso, sem reposição. Qual é a probabilidade de ele encontrar <b>pelo menos uma queimada</b>?',
    options: ['8/15', '7/15', '51/100', '1/15', '3/10'],
    answer: '8/15',
    solution: `Pelo complementar: nenhuma queimada = C(7, 2) ÷ C(10, 2) = ${frac(21, 45)} = ${frac(7, 15)}.<br>P(pelo menos uma) = 1 − ${frac(7, 15)} = <b>${frac(8, 15)}</b>.<br>Armadilha: 1 − (${frac(7, 10)})² = ${frac(51, 100)} seria com reposição.`,
  },
  {
    id: 'prb-d4', revisada: false, skill: 'p-comb', type: 'frac',
    prompt: '<b>Cinco amigos</b>, entre eles Sophie e Ana, entram numa fila em ordem <b>aleatória</b>. Qual é a probabilidade de Sophie e Ana ficarem <b>lado a lado</b>?',
    answer: '2/5',
    solution: `Filas possíveis: 5! = 120. Com as duas juntas (bloco): 4! · 2! = 48.<br>P = ${frac(48, 120)} = <b>${frac(2, 5)}</b>.`,
  },
  {
    id: 'prb-d5', revisada: false, skill: 'p-comb', type: 'mc',
    prompt: 'Numa prova com <b>5 questões</b>, cada uma com só <b>duas opções</b> (V ou F), um aluno respondeu tudo no chute. Qual é a probabilidade de ele acertar <b>pelo menos 4</b> questões?',
    options: ['3/16', '5/32', '1/32', '1/3', '4/5'],
    answer: '3/16',
    solution: `São 2⁵ = 32 gabaritos de chute possíveis.<br>Exatamente 4 acertos: C(5, 4) = 5. Os 5 acertos: 1.<br>P = ${frac(6, 32)} = <b>${frac(3, 16)}</b>.<br>Erro comum: contar só “exatamente 4” (${frac(5, 32)}).`,
  },
  {
    id: 'prb-d6', revisada: false, skill: 'p-comb', type: 'frac',
    prompt: 'Um aplicativo gera uma senha de <b>4 algarismos distintos</b> (de 0 a 9) ao acaso. Qual é a probabilidade de a senha ter <b>só algarismos pares</b>?',
    answer: '1/42',
    solution: `Senhas possíveis: 10 · 9 · 8 · 7 = 5.040. Só com pares (0, 2, 4, 6, 8): 5 · 4 · 3 · 2 = 120.<br>P = ${frac(120, 5040)} = <b>${frac(1, 42)}</b>.`,
  },
];
