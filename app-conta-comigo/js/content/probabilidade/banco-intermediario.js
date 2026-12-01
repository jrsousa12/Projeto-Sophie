// Banco à mão (Proposta A) — Probabilidade, nível intermediário. Ver banco-basico.js.
import { frac } from '../../util.js';

const TABELA = `<table class="tabela">
  <tr><th>Esporte</th><th>Meninos</th><th>Meninas</th></tr>
  <tr><td>Futebol</td><td>8</td><td>5</td></tr>
  <tr><td>Vôlei</td><td>3</td><td>9</td></tr>
  <tr><td>Basquete</td><td>4</td><td>1</td></tr>
</table>`;

const TABELA_OCULOS = `<table class="tabela">
  <tr><th>Turma</th><th>Usam óculos</th><th>Não usam</th></tr>
  <tr><td>2º A</td><td>6</td><td>24</td></tr>
  <tr><td>2º B</td><td>9</td><td>21</td></tr>
</table>`;

export const BANCO_INTERMEDIARIO = [
  {
    id: 'prb-i1', revisada: true, skill: 'p-dados', type: 'mc',
    prompt: 'No jogo de tabuleiro, Sophie lança <b>dois dados</b> e ganha um bônus se a <b>soma for 7</b>. Qual é a probabilidade de ela ganhar o bônus?',
    options: ['1/6', '1/11', '7/36', '1/12', '1/36'],
    answer: '1/6',
    solution: `São 6 · 6 = 36 resultados. Soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 casos.<br>P = ${frac(6, 36)} = <b>${frac(1, 6)}</b>.<br>Armadilha: as somas de 2 a 12 (11 valores) <b>não</b> são igualmente prováveis, então ${frac(1, 11)} está errado.`,
  },
  {
    id: 'prb-i2', revisada: true, skill: 'p-dados', type: 'frac',
    prompt: 'Lançando <b>dois dados</b> comuns, qual é a probabilidade de a <b>soma ser 8</b>?',
    answer: '5/36',
    solution: `Soma 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 casos em 36.<br>P = <b>${frac(5, 36)}</b>.`,
  },
  {
    id: 'prb-i3', revisada: true, skill: 'p-complementar', type: 'mc',
    prompt: 'Num desafio, Sophie lança <b>3 moedas</b>. Ela vence se sair <b>pelo menos uma cara</b>. Qual é a probabilidade de ela vencer?',
    options: ['7/8', '3/8', '1/8', '1/2', '3/4'],
    answer: '7/8',
    solution: `É mais fácil pelo complementar: o único caso sem cara é KKK.<br>P(nenhuma cara) = ${frac(1, 8)} → P(pelo menos uma) = 1 − ${frac(1, 8)} = <b>${frac(7, 8)}</b>.`,
  },
  {
    id: 'prb-i4', revisada: true, skill: 'p-simples', type: 'mc',
    prompt: `Uma pesquisa com os <b>30 alunos</b> da turma perguntou o esporte preferido de cada um:${TABELA}Sorteando um aluno da turma ao acaso, qual é a probabilidade de ele preferir <b>vôlei</b>?`,
    options: ['2/5', '3/10', '3/5', '1/3', '1/5'],
    answer: '2/5',
    solution: `Preferem vôlei: 3 + 9 = 12 alunos, de 30.<br>P = ${frac(12, 30)} = <b>${frac(2, 5)}</b>.<br>Erros comuns: contar só as meninas do vôlei (${frac(9, 30)} = ${frac(3, 10)}) ou achar que cada esporte tem chance ${frac(1, 3)}.`,
  },
  {
    id: 'prb-i5', revisada: true, skill: 'p-reposicao', type: 'frac',
    prompt: 'Uma urna tem <b>5 bolas azuis e 3 vermelhas</b>. Retiram-se <b>2 bolas, uma após a outra, sem reposição</b>. Qual é a probabilidade de as duas serem <b>azuis</b>?',
    answer: '5/14',
    solution: `1ª azul: ${frac(5, 8)}. Sem repor, restam 4 azuis em 7 bolas: ${frac(4, 7)}.<br>P = ${frac(5, 8)} · ${frac(4, 7)} = ${frac(20, 56)} = <b>${frac(5, 14)}</b>.`,
  },
  {
    id: 'prb-i6', revisada: true, skill: 'p-dados', type: 'mc',
    prompt: 'Num jogo, lançam-se <b>dois dados</b> e multiplicam-se os números. Qual é a probabilidade de o <b>produto ser par</b>?',
    options: ['3/4', '1/2', '1/4', '2/3', '5/6'],
    answer: '3/4',
    solution: `O produto só é ímpar se os dois números forem ímpares: 3 · 3 = 9 casos em 36.<br>P(par) = 1 − ${frac(9, 36)} = 1 − ${frac(1, 4)} = <b>${frac(3, 4)}</b>.`,
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'prb-i7', revisada: false, skill: 'p-dados', type: 'frac',
    prompt: 'Lançando <b>dois dados</b> comuns, qual é a probabilidade de saírem <b>números diferentes</b>?',
    answer: '5/6',
    solution: `São 36 resultados. Números iguais: (1,1), (2,2), …, (6,6) → 6 casos.<br>Diferentes: 36 − 6 = 30. P = ${frac(30, 36)} = <b>${frac(5, 6)}</b>.`,
  },
  {
    id: 'prb-i8', revisada: false, skill: 'p-complementar', type: 'mc',
    prompt: 'Sophie lança <b>4 moedas</b>. Qual é a probabilidade de sair <b>pelo menos uma coroa</b>?',
    options: ['15/16', '1/16', '1/2', '3/4', '4/5'],
    answer: '15/16',
    solution: `São 2⁴ = 16 resultados. O único sem coroa é “cara, cara, cara, cara”.<br>P = 1 − ${frac(1, 16)} = <b>${frac(15, 16)}</b>.`,
  },
  {
    id: 'prb-i9', revisada: false, skill: 'p-reposicao', type: 'frac',
    prompt: 'Uma urna tem <b>3 bolas brancas e 2 pretas</b>. Retira-se uma bola, anota-se a cor, ela <b>volta para a urna</b> e retira-se outra. Qual é a probabilidade de as <b>duas serem pretas</b>?',
    answer: '4/25',
    solution: `Com reposição, a urna é a mesma nas duas retiradas: ${frac(2, 5)} cada vez.<br>P = ${frac(2, 5)} · ${frac(2, 5)} = <b>${frac(4, 25)}</b>.`,
  },
  {
    id: 'prb-i10', revisada: false, skill: 'p-simples', type: 'mc',
    prompt: `A escola fez um levantamento de quem usa óculos nas turmas do 2º ano:${TABELA_OCULOS}Sorteando ao acaso um aluno do <b>2º B</b>, qual é a probabilidade de ele usar óculos?`,
    options: ['3/10', '3/20', '1/4', '3/7', '3/5'],
    answer: '3/10',
    solution: `O sorteio é só no 2º B: 9 + 21 = 30 alunos, e 9 usam óculos.<br>P = ${frac(9, 30)} = <b>${frac(3, 10)}</b>.<br>Armadilhas: dividir por todos os 60 alunos (${frac(3, 20)}) ou pelos que não usam (${frac(3, 7)}).`,
  },
  {
    id: 'prb-i11', revisada: false, skill: 'p-eventos', type: 'mc',
    prompt: 'No bingo, as bolas vão de <b>1 a 20</b>. Qual é a probabilidade de a primeira bola ser <b>par ou múltiplo de 5</b>?',
    options: ['3/5', '7/10', '1/2', '1/10', '4/5'],
    answer: '3/5',
    solution: `Pares: 10. Múltiplos de 5: 5, 10, 15, 20 → 4. Os dois ao mesmo tempo: 10 e 20 → 2 (contados duas vezes!).<br>10 + 4 − 2 = 12 casos. P = ${frac(12, 20)} = <b>${frac(3, 5)}</b>.<br>Armadilha: somar sem descontar dá ${frac(14, 20)} = ${frac(7, 10)}.`,
  },
  {
    id: 'prb-i12', revisada: false, skill: 'p-reposicao', type: 'mc',
    prompt: 'Na gaveta há <b>4 meias pretas e 2 brancas</b>. No escuro, Sophie tira <b>2 meias</b>, uma depois da outra, sem devolver. Qual é a probabilidade de as duas serem da <b>mesma cor</b>?',
    options: ['7/15', '5/9', '2/5', '1/2', '1/15'],
    answer: '7/15',
    solution: `Duas pretas: ${frac(4, 6)} · ${frac(3, 5)} = ${frac(12, 30)}. Duas brancas: ${frac(2, 6)} · ${frac(1, 5)} = ${frac(2, 30)}.<br>P = ${frac(14, 30)} = <b>${frac(7, 15)}</b>.<br>Cuidado: ${frac(5, 9)} seria com reposição; ${frac(2, 5)} conta só as pretas.`,
  },
];
