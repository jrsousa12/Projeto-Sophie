// Combinações — geradores novos do nível difícil (ampliação de variedade).
import { rnd, fmt, frac, comb } from '../../util.js';

function comissaoPresidente() {
  const n = rnd(5, 12), p = rnd(3, Math.min(5, n - 1));
  const v = comb(n, p) * p;
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Entre ${n} pessoas, será formada uma comissão de ${p} membros, e <b>um deles será o presidente</b>. De quantas formas isso pode ser feito?`,
    answer: v,
    solution: `1) Escolha a comissão (ordem não importa): C(${n}, ${p}) = ${comb(n, p)}.<br>2) Escolha o presidente entre os ${p} membros: ${p} opções.<br>Total = ${comb(n, p)} · ${p} = <b>${fmt(v)}</b>`,
  };
}

function naoJuntas() {
  const n = rnd(6, 12), p = rnd(3, 5);
  const v = comb(n, p) - comb(n - 2, p - 2);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Uma comissão de ${p} pessoas será escolhida entre ${n}, mas <b>Ana e Bia não podem estar juntas</b> na comissão. Quantas comissões são possíveis?`,
    answer: v,
    solution: `Conte todas e tire as proibidas.<br>Todas: C(${n}, ${p}) = ${comb(n, p)}.<br>Com Ana e Bia juntas: as duas já estão dentro, falta escolher ${p - 2} entre ${n - 2}: C(${n - 2}, ${p - 2}) = ${comb(n - 2, p - 2)}.<br>Total = ${comb(n, p)} − ${comb(n - 2, p - 2)} = <b>${fmt(v)}</b>`,
  };
}

function maximoUma() {
  const h = rnd(4, 7), m = rnd(3, 5), k = rnd(3, 4);
  const zero = comb(h, k), uma = m * comb(h, k - 1);
  return {
    skill: 'c-restricao', type: 'num',
    prompt: `Um grupo tem ${h} rapazes e ${m} moças. Quantas comissões de ${k} pessoas podem ser formadas com <b>no máximo uma moça</b>?`,
    answer: zero + uma,
    solution: `“No máximo uma” = nenhuma moça <b>ou</b> exatamente uma.<br>Nenhuma: C(${h}, ${k}) = ${zero}.<br>Exatamente uma: C(${m}, 1) · C(${h}, ${k - 1}) = ${m} · ${comb(h, k - 1)} = ${uma}.<br>Total = ${zero} + ${uma} = <b>${fmt(zero + uma)}</b>`,
  };
}

function eqA2() {
  const m = rnd(4, 20), K = m * (m - 1);
  return {
    skill: 'c-arranjo', type: 'num',
    prompt: `Se <b>A(n, 2) = ${K}</b>, quanto vale n?`,
    answer: m,
    solution: `A(n, 2) = n · (n − 1) = ${K}.<br>Dois números consecutivos com produto ${K}: ${m - 1} · ${m}. Logo <b>n = ${m}</b>.<br>(Por Bhaskara: n² − n − ${K} = 0 dá n = ${m} ou n = ${1 - m}, que é negativo.)`,
  };
}

function ladosDiagonais() {
  const n = rnd(4, 20), D = (n * (n - 3)) / 2;
  return {
    skill: 'c-problemas', type: 'num',
    prompt: `Um polígono convexo tem <b>${D} diagonais</b>. Quantos lados ele tem?`,
    answer: n,
    solution: `Diagonais = C(n, 2) − n = ${frac('n(n − 3)', 2)} (todos os pares de vértices menos os lados).<br>${frac('n(n − 3)', 2)} = ${D} → n(n − 3) = ${2 * D}<br>Procure n e n − 3 com produto ${2 * D}: ${n} · ${n - 3} = ${2 * D}. Logo <b>n = ${n}</b> lados.`,
  };
}

export const NOVAS_DIFICIL = [comissaoPresidente, naoJuntas, maximoUma, eqA2, ladosDiagonais];
