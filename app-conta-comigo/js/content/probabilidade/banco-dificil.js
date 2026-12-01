// Banco à mão (Proposta A) — Probabilidade, nível difícil. Ver banco-basico.js.
import { frac } from '../../util.js';

export const BANCO_DIFICIL = [
  {
    id: 'prb-d1', revisada: true, skill: 'p-comb', type: 'mc',
    prompt: 'Uma comissão de <b>3 alunos</b> será sorteada entre <b>6 meninos e 4 meninas</b>. Qual é a probabilidade de a comissão ter <b>só meninas</b>?',
    options: ['1/30', '8/125', '3/10', '2/5', '1/120'],
    answer: '1/30',
    solution: `Comissões possíveis: C(10, 3) = 120. Só meninas: C(4, 3) = 4.<br>P = ${frac(4, 120)} = <b>${frac(1, 30)}</b>.<br>Armadilha: (${frac(4, 10)})³ = ${frac(8, 125)} seria com reposição, mas a mesma pessoa não pode ser sorteada duas vezes.`,
  },
  {
    id: 'prb-d2', revisada: true, skill: 'p-comb', type: 'frac',
    prompt: 'Na rifa da formatura, cada aposta escolhe <b>4 números diferentes de 1 a 10</b>, e depois são sorteados 4 números. Quem fizer <b>uma aposta</b>, qual a probabilidade de acertar os 4 sorteados?',
    answer: '1/210',
    solution: `Resultados possíveis do sorteio: C(10, 4) = 210, e só um deles é a aposta feita.<br>P = <b>${frac(1, 210)}</b>.`,
  },
  {
    id: 'prb-d3', revisada: true, skill: 'p-reposicao', type: 'mc',
    prompt: 'Numa caixa com <b>10 lâmpadas</b>, <b>3 estão queimadas</b>. Um técnico testa <b>2 lâmpadas</b> escolhidas ao acaso, sem reposição. Qual é a probabilidade de ele encontrar <b>pelo menos uma queimada</b>?',
    options: ['8/15', '7/15', '51/100', '1/15', '3/10'],
    answer: '8/15',
    solution: `Pelo complementar: nenhuma queimada = C(7, 2) ÷ C(10, 2) = ${frac(21, 45)} = ${frac(7, 15)}.<br>P(pelo menos uma) = 1 − ${frac(7, 15)} = <b>${frac(8, 15)}</b>.<br>Armadilha: 1 − (${frac(7, 10)})² = ${frac(51, 100)} seria com reposição.`,
  },
  {
    id: 'prb-d4', revisada: true, skill: 'p-comb', type: 'frac',
    prompt: '<b>Cinco amigos</b>, entre eles Sophie e Ana, entram numa fila em ordem <b>aleatória</b>. Qual é a probabilidade de Sophie e Ana ficarem <b>lado a lado</b>?',
    answer: '2/5',
    solution: `Filas possíveis: 5! = 120. Com as duas juntas (bloco): 4! · 2! = 48.<br>P = ${frac(48, 120)} = <b>${frac(2, 5)}</b>.`,
  },
  {
    id: 'prb-d5', revisada: true, skill: 'p-comb', type: 'mc',
    prompt: 'Numa prova com <b>5 questões</b>, cada uma com só <b>duas opções</b> (V ou F), um aluno respondeu tudo no chute. Qual é a probabilidade de ele acertar <b>pelo menos 4</b> questões?',
    options: ['3/16', '5/32', '1/32', '1/3', '4/5'],
    answer: '3/16',
    solution: `São 2⁵ = 32 gabaritos de chute possíveis.<br>Exatamente 4 acertos: C(5, 4) = 5. Os 5 acertos: 1.<br>P = ${frac(6, 32)} = <b>${frac(3, 16)}</b>.<br>Erro comum: contar só “exatamente 4” (${frac(5, 32)}).`,
  },
  {
    id: 'prb-d6', revisada: true, skill: 'p-comb', type: 'frac',
    prompt: 'Um aplicativo gera uma senha de <b>4 algarismos distintos</b> (de 0 a 9) ao acaso. Qual é a probabilidade de a senha ter <b>só algarismos pares</b>?',
    answer: '1/42',
    solution: `Senhas possíveis: 10 · 9 · 8 · 7 = 5.040. Só com pares (0, 2, 4, 6, 8): 5 · 4 · 3 · 2 = 120.<br>P = ${frac(120, 5040)} = <b>${frac(1, 42)}</b>.`,
  },
  // ---------- 2º lote (aguarda revisão do dono) ----------
  {
    id: 'prb-d7', revisada: false, skill: 'p-comb', type: 'frac',
    prompt: 'Cinco cartões numerados de <b>1 a 5</b> estão virados para baixo. Sophie pega <b>2 cartões ao mesmo tempo</b>. Qual é a probabilidade de a <b>soma</b> dos números ser <b>par</b>?',
    answer: '2/5',
    solution: `Pares de cartões: C(5, 2) = 10.<br>Soma par = dois ímpares ou dois pares. Ímpares (1, 3, 5): C(3, 2) = 3. Pares (2, 4): C(2, 2) = 1.<br>P = ${frac(4, 10)} = <b>${frac(2, 5)}</b>.`,
  },
  {
    id: 'prb-d8', revisada: false, skill: 'p-comb', type: 'mc',
    prompt: 'Um aplicativo sorteia ao acaso um anagrama da palavra <b>AMIGO</b>. Qual é a probabilidade de o anagrama <b>começar e terminar com vogal</b>?',
    options: ['3/10', '9/25', '3/5', '1/10', '6/25'],
    answer: '3/10',
    solution: `Total: 5! = 120 anagramas. Vogais: A, I, O (3).<br>1ª letra vogal: 3; última vogal: 2; meio: 3! = 6 → 3 · 2 · 6 = 36.<br>P = ${frac(36, 120)} = <b>${frac(3, 10)}</b>.<br>Armadilha: (${frac(3, 5)})² = ${frac(9, 25)} esquece que a vogal usada no começo não pode voltar no fim.`,
  },
  {
    id: 'prb-d9', revisada: false, skill: 'p-comb', type: 'mc',
    prompt: 'Para uma apresentação, serão sorteados <b>4 alunos</b> entre <b>5 meninos e 3 meninas</b>. Qual é a probabilidade de serem sorteadas <b>exatamente 2 meninas</b>?',
    options: ['3/7', '3/8', '1/2', '3/14', '2/7'],
    answer: '3/7',
    solution: `Grupos possíveis: C(8, 4) = 70.<br>2 meninas e 2 meninos: C(3, 2) · C(5, 2) = 3 · 10 = 30.<br>P = ${frac(30, 70)} = <b>${frac(3, 7)}</b>.`,
  },
  {
    id: 'prb-d10', revisada: false, skill: 'p-reposicao', type: 'frac',
    prompt: 'Uma urna tem 5 bolas numeradas de <b>1 a 5</b>. Retiram-se <b>3 bolas</b>, uma após a outra, sem reposição. Qual é a probabilidade de os números saírem em <b>ordem crescente</b>?',
    answer: '1/6',
    solution: `Sequências possíveis: 5 · 4 · 3 = 60.<br>Cada grupo de 3 números (C(5, 3) = 10 grupos) aparece em 3! = 6 ordens, e só uma é crescente → 10 casos.<br>P = ${frac(10, 60)} = <b>${frac(1, 6)}</b>.`,
  },
  {
    id: 'prb-d11', revisada: false, skill: 'p-comb', type: 'mc',
    prompt: 'Três amigas lançam, cada uma, um dado comum. Qual é a probabilidade de as três tirarem <b>números diferentes</b>?',
    options: ['5/9', '4/9', '5/54', '1/2', '2/3'],
    answer: '5/9',
    solution: `Resultados: 6 · 6 · 6 = 216. Todos diferentes: 6 · 5 · 4 = 120.<br>P = ${frac(120, 216)} = <b>${frac(5, 9)}</b>.<br>Cuidado: C(6, 3) = 20 casos daria ${frac(20, 216)} = ${frac(5, 54)}, mas aqui a ordem importa (quem tirou o quê).`,
  },
  {
    id: 'prb-d12', revisada: false, skill: 'p-complementar', type: 'frac',
    prompt: 'Num grupo de <b>3 pessoas</b>, cada uma nasceu num dia da semana qualquer (os 7 dias com a mesma chance). Qual é a probabilidade de <b>pelo menos duas</b> terem nascido no <b>mesmo dia da semana</b>?',
    answer: '19/49',
    solution: `Total: 7 · 7 · 7 = 343. Todos em dias diferentes: 7 · 6 · 5 = 210.<br>P(pelo menos duas iguais) = 1 − ${frac(210, 343)} = 1 − ${frac(30, 49)} = <b>${frac(19, 49)}</b>.`,
  },
];
