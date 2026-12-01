// Combinações — geradores novos do nível básico (ampliação de variedade).
import { fact, rnd, fmt, frac, comb, arr, cadeia, prod } from '../../util.js';

function caminhos() {
  const a = rnd(2, 5), b = rnd(2, 5);
  if (Math.random() < 0.5) {
    return {
      skill: 'c-pfc', type: 'num',
      prompt: `Da cidade A até a cidade B há ${a} estradas, e de B até C há ${b} estradas. De quantas formas dá para ir de A até C passando por B?`,
      answer: a * b,
      solution: `São duas etapas: A → B (${a} opções) e B → C (${b} opções). Pelo princípio multiplicativo: ${a} · ${b} = <b>${a * b}</b>.`,
    };
  }
  const v = a * b * (b - 1) * (a - 1);
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Da cidade A até a cidade B há ${a} estradas, e de B até C há ${b} estradas. Quantos roteiros de <b>ida e volta</b> (A → C → A, passando por B) existem <b>sem repetir nenhuma estrada</b> na volta?`,
    answer: v,
    solution: `Ida: ${a} · ${b}. Na volta, a estrada usada não pode repetir: C → B tem ${b - 1} opções e B → A tem ${a - 1}.<br>Total = ${a} · ${b} · ${b - 1} · ${a - 1} = <b>${fmt(v)}</b>`,
  };
}

function senhaRepete() {
  const r = Math.random();
  if (r < 0.25) {
    const n = rnd(4, 10), v = 2 ** n;
    return {
      skill: 'c-pfc', type: 'num',
      prompt: `Uma prova tem ${n} questões de <b>verdadeiro ou falso</b>. De quantas maneiras diferentes dá para preencher o gabarito, respondendo todas?`,
      answer: v,
      solution: `Cada questão tem 2 opções (V ou F), e as respostas podem se repetir: ${Array(n).fill(2).join(' · ')} = <b>${fmt(v)}</b>.`,
    };
  }
  if (r < 0.5) {
    const k = rnd(2, 5), v = 5 ** k;
    return {
      skill: 'c-pfc', type: 'num',
      prompt: `Quantos códigos de ${k} vogais (A, E, I, O, U) existem se as vogais <b>podem se repetir</b>?`,
      answer: v,
      solution: `Cada posição tem 5 opções: ${Array(k).fill(5).join(' · ')} = <b>${fmt(v)}</b>.`,
    };
  }
  if (r < 0.75) {
    const k = rnd(2, 6), v = 10 ** k;
    return {
      skill: 'c-pfc', type: 'num',
      prompt: `Quantas senhas de ${k} dígitos (de 0 a 9) existem se os dígitos <b>podem se repetir</b>?`,
      answer: v,
      solution: `Cada posição tem 10 opções, porque pode repetir: ${Array(k).fill(10).join(' · ')} = <b>${fmt(v)}</b>.`,
    };
  }
  const k = rnd(2, 3), v = 26 ** k;
  return {
    skill: 'c-pfc', type: 'num',
    prompt: `Quantos códigos de ${k} letras (usando as 26 letras do alfabeto) existem se as letras <b>podem se repetir</b>?`,
    answer: v,
    solution: `Cada posição tem 26 opções: ${Array(k).fill(26).join(' · ')} = <b>${fmt(v)}</b>.`,
  };
}

// Erros típicos: esquecer de dividir por 3!, dividir só por 3 e multiplicar n · 3.
function cMC() {
  const n = rnd(5, 12);
  if (Math.random() < 0.5) {
    // Erros típicos com p = 2: esquecer de dividir por 2, fazer n · n e fazer n · (n + 1) / 2.
    const certa = fmt(comb(n, 2));
    return {
      skill: 'c-formula', type: 'mc',
      prompt: `Quanto vale <b>C(${n}, 2)</b>?`,
      options: [certa, fmt(arr(n, 2)), fmt(n * n), fmt((n * (n + 1)) / 2)],
      answer: certa,
      solution: `C(${n}, 2) = ${frac(`${n} · ${n - 1}`, '2 · 1')} = ${frac(fmt(n * (n - 1)), 2)} = <b>${certa}</b>.<br>Lembre: o de cima desce ${n} · ${n - 1} (não ${n} · ${n}), e divide por 2! = 2.`,
    };
  }
  const certa = fmt(comb(n, 3));
  return {
    skill: 'c-formula', type: 'mc',
    prompt: `Quanto vale <b>C(${n}, 3)</b>?`,
    options: [certa, fmt(arr(n, 3)), fmt(arr(n, 3) / 3), fmt(3 * n)],
    answer: certa,
    solution: `C(${n}, 3) = ${frac(cadeia(n, n - 3), '3 · 2 · 1')} = ${frac(fmt(prod(n, n - 3)), 6)} = <b>${certa}</b>.<br>Lembre: divide por 3! = 6, não só por 3.`,
  };
}

function arranjoCalc() {
  const n = rnd(4, 12), p = rnd(2, 4);
  const v = arr(n, p);
  return {
    skill: 'c-arranjo', type: 'num',
    prompt: `Calcule <b>A(${n}, ${p})</b>`,
    answer: v,
    solution: `A(${n}, ${p}) são ${p} fatores descendo a partir do ${n}: ${cadeia(n, n - p)} = <b>${fmt(v)}</b>.<br>(Pela fórmula: ${frac(n + '!', (n - p) + '!')} = ${frac(fmt(fact(n)), fmt(fact(n - p)))} = ${fmt(v)}.)`,
  };
}

// Erros típicos: trocar n por n − p, somar 1 no p ou inverter a ordem dos números.
function complementarMC() {
  const p = rnd(2, 4), n = rnd(2 * p + 2, 15);
  const certa = `C(${n}, ${n - p})`;
  return {
    skill: 'c-propriedade', type: 'mc',
    prompt: `Qual destas combinações é igual a <b>C(${n}, ${p})</b>?`,
    options: [certa, `C(${n - p}, ${p})`, `C(${n}, ${p + 1})`, `C(${p}, ${n})`],
    answer: certa,
    solution: `Escolher ${p} pessoas entre ${n} é o mesmo que escolher as ${n - p} que ficam de fora.<br>Por isso C(${n}, ${p}) = <b>C(${n}, ${n - p})</b> (combinações complementares: ${p} + ${n - p} = ${n}).`,
  };
}

export const NOVAS_BASICO = [caminhos, senhaRepete, cMC, arranjoCalc, complementarMC];
