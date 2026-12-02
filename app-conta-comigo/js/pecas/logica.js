// Peças interativas das lições: só a parte de contas (sem tela), testada no Node (tests/pecas.test.js).
import { fact, fmt } from '../util.js';

export const TIPOS = ['fatorial', 'arvore', 'dados'];

// n! por extenso: "5 · 4 · 3 · 2 · 1" e o valor.
export function passosFatorial(n) {
  const fatores = n <= 1 ? [] : Array.from({ length: n }, (_, i) => n - i);
  return { conta: fatores.length ? fatores.join(' · ') : '1', valor: fact(n), texto: fmt(fact(n)) };
}

// Árvore de possibilidades: todos os caminhos (um item de cada etapa, na ordem).
export function caminhos(etapas) {
  return etapas.reduce((acc, e) => acc.flatMap((c) => e.itens.map((it) => [...c, it])), [[]]);
}

// Multiplicação das etapas já abertas: "3 · 2 = 6".
export function contaArvore(etapas, abertas) {
  const ns = etapas.slice(0, abertas).map((e) => e.itens.length);
  const total = ns.reduce((a, b) => a * b, 1);
  return { conta: ns.length > 1 ? `${ns.join(' · ')} = ${total}` : String(total), total };
}

// Dois dados: casas [a, b] em que o evento acontece.
export const DADOS = [1, 2, 3, 4, 5, 6];
export const casasDoEvento = (teste) => DADOS.flatMap((a) => DADOS.filter((b) => teste(a, b)).map((b) => `${a},${b}`));

const mdc = (a, b) => (b ? mdc(b, a % b) : a);
// Fração simplificada: [num, den].
export function simplificar(num, den) {
  const d = mdc(num, den) || 1;
  return [num / d, den / d];
}

// Confere as casas marcadas com as do evento.
export function conferirDados(marcadas, teste) {
  const certas = new Set(casasDoEvento(teste));
  const sobra = [...marcadas].filter((c) => !certas.has(c));
  const falta = [...certas].filter((c) => !marcadas.has(c));
  return { ok: !sobra.length && !falta.length, sobra, falta, total: certas.size };
}
